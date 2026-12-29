/**
 * VERGADERINGEN: OPSLAAN IN DE DATABASE
 *
 * Drie tabellen:
 * - overleggen:   de vaste overleggen (met een herhaalregel) en losse overleggen (met één datum)
 * - agendapunten: punten die leden aandragen voor een keer overleg
 * - verslagen:    samenvatting, besluiten en actiepunten van een keer overleg
 *
 * De tabellen worden bij het opstarten aangemaakt als ze er nog niet zijn.
 */
import { randomUUID } from 'node:crypto';
import pg from 'pg';
import type { Herhaling, Overleg } from './datums.ts';
import type { Doel, NieuwAgendapunt, NieuwOverleg } from './validatie.ts';

// Een kolom van het type date komt als tekst terug (2027-01-12), niet als Date met een tijdzone.
pg.types.setTypeParser(pg.types.builtins.DATE, (waarde) => waarde);

export interface Indiener {
  /** Het Keycloak-id. Verandert nooit, ook niet als iemand een ander e-mailadres krijgt. */
  id: string;
  naam: string;
}

export interface Agendapunt extends NieuwAgendapunt {
  id: string;
  door: string;
  indienerId: string | null;
}

export interface Moment {
  datum: string;
  overleg: Overleg;
}

export interface Verslag {
  overlegId: string;
  datum: string;
  bron: 'Teams' | 'Zelf';
  door: string;
  samenvatting: string;
  besluiten: string[];
  acties: { actie: string; eigenaar: string; streefdatum: string }[];
}

export interface Vergaderingen {
  overleggen: Overleg[];
  losseMomenten: Moment[];
  agendapunten: Agendapunt[];
  verslagen: Verslag[];
}

/** Wat de startgegevens (vergaderingen.json) mogen bevatten. */
export interface Startgegevens {
  overleggen: Overleg[];
  agendapunten: { overlegId: string; datum: string; onderwerp: string; toelichting: string; doel: Doel; minuten: number; door: string }[];
  verslagen: Verslag[];
}

export interface Opslag {
  /** Alleen de vaste overleggen, om een agendapunt te controleren. */
  haalVasteOverleggenOp: () => Promise<Overleg[]>;
  haalAllesOp: () => Promise<Vergaderingen>;
  slaAgendapuntOp: (punt: NieuwAgendapunt, indiener: Indiener) => Promise<Agendapunt>;
  slaOverlegOp: (overleg: NieuwOverleg, indiener: Indiener) => Promise<Moment>;
  /**
   * Verwijdert een agendapunt. Met indienerId alleen als dat lid het punt zelf aandroeg;
   * zonder indienerId (een beheerder) elk punt.
   */
  verwijderAgendapunt: (id: string, indienerId?: string) => Promise<'verwijderd' | 'niet-gevonden' | 'niet-van-jou'>;
  /** Verwijdert een los overleg. Een vast overleg kan zo niet weg. Geeft false als het er niet (meer) is. */
  verwijderLosOverleg: (id: string) => Promise<boolean>;
  /** Vult een lege database met de startgegevens. Staat er al iets in, dan gebeurt er niets. */
  vulAlsLeeg: (gegevens: Startgegevens) => Promise<boolean>;
  sluit: () => Promise<void>;
}

const MAAK_TABELLEN = `
  CREATE TABLE IF NOT EXISTS overleggen (
    id text PRIMARY KEY,
    naam text NOT NULL,
    kort text NOT NULL,
    wie text NOT NULL,
    hoe_vaak text NOT NULL,
    tijd text NOT NULL,
    waar text NOT NULL,
    -- Een vast overleg heeft een herhaalregel, een los overleg één datum. Nooit allebei.
    herhaling jsonb,
    eenmalig_op date,
    agenda jsonb NOT NULL DEFAULT '[]',
    volgorde integer NOT NULL DEFAULT 0,
    aangemaakt_door text,
    aangemaakt_op timestamptz NOT NULL DEFAULT now(),
    CHECK ((herhaling IS NULL) <> (eenmalig_op IS NULL))
  );

  CREATE TABLE IF NOT EXISTS agendapunten (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    overleg_id text NOT NULL REFERENCES overleggen (id) ON DELETE CASCADE,
    datum date NOT NULL,
    onderwerp text NOT NULL,
    toelichting text NOT NULL DEFAULT '',
    doel text NOT NULL CHECK (doel IN ('Informeren', 'Meedenken', 'Besluiten')),
    minuten integer NOT NULL CHECK (minuten IN (5, 10, 15, 30)),
    -- Goedkeuren komt later; de status staat er alvast in.
    status text NOT NULL DEFAULT 'aangedragen' CHECK (status IN ('aangedragen', 'op-de-agenda', 'afgewezen')),
    indiener_id text,
    indiener_naam text NOT NULL,
    aangemaakt_op timestamptz NOT NULL DEFAULT now()
  );

  CREATE INDEX IF NOT EXISTS agendapunten_per_overleg ON agendapunten (overleg_id, datum);

  CREATE TABLE IF NOT EXISTS verslagen (
    overleg_id text NOT NULL REFERENCES overleggen (id) ON DELETE CASCADE,
    datum date NOT NULL,
    bron text NOT NULL CHECK (bron IN ('Teams', 'Zelf')),
    door text NOT NULL,
    samenvatting text NOT NULL,
    besluiten jsonb NOT NULL DEFAULT '[]',
    acties jsonb NOT NULL DEFAULT '[]',
    PRIMARY KEY (overleg_id, datum)
  );
`;

const OVERLEG_KOLOMMEN = `
  id, naam, kort, wie, hoe_vaak AS "hoeVaak", tijd, waar, herhaling, eenmalig_op AS "eenmaligOp", agenda
`;

const AGENDAPUNT_KOLOMMEN = `
  id, overleg_id AS "overlegId", datum, onderwerp, toelichting, doel, minuten,
  indiener_naam AS door, indiener_id AS "indienerId"
`;

type OverlegRij = Omit<Overleg, 'herhaling'> & { herhaling: Herhaling | null; eenmaligOp: string | null };

/** Een los overleg heeft in de database geen herhaalregel. De website verwacht er wel een. */
const naarMoment = ({ eenmaligOp, herhaling: _herhaling, ...overleg }: OverlegRij): Moment => ({
  datum: eenmaligOp!,
  overleg: { ...overleg, herhaling: { soort: 'nde-weekdag', n: 1, weekdag: 1, maanden: [] } },
});

export const maakOpslag = async (databaseUrl: string): Promise<Opslag> => {
  const pool = new pg.Pool({ connectionString: databaseUrl });
  await pool.query(MAAK_TABELLEN);

  const haalVasteOverleggenOp = async () => {
    const { rows } = await pool.query<Overleg>(
      `SELECT ${OVERLEG_KOLOMMEN} FROM overleggen WHERE herhaling IS NOT NULL ORDER BY volgorde, naam`,
    );
    return rows;
  };

  return {
    haalVasteOverleggenOp,

    haalAllesOp: async () => {
      const [overleggen, losse, agendapunten, verslagen] = await Promise.all([
        haalVasteOverleggenOp(),
        pool.query<OverlegRij>(`SELECT ${OVERLEG_KOLOMMEN} FROM overleggen WHERE eenmalig_op IS NOT NULL ORDER BY eenmalig_op`),
        // Afgewezen punten tonen we niet. Oude punten ook niet: die zijn al besproken.
        pool.query<Agendapunt>(
          `SELECT ${AGENDAPUNT_KOLOMMEN} FROM agendapunten
           WHERE status <> 'afgewezen' AND datum >= current_date - 365
           ORDER BY aangemaakt_op`,
        ),
        pool.query<Verslag>(
          `SELECT overleg_id AS "overlegId", datum, bron, door, samenvatting, besluiten, acties
           FROM verslagen ORDER BY datum DESC`,
        ),
      ]);
      return {
        overleggen,
        losseMomenten: losse.rows.map(naarMoment),
        agendapunten: agendapunten.rows,
        verslagen: verslagen.rows,
      };
    },

    slaAgendapuntOp: async (punt, indiener) => {
      const { rows } = await pool.query<Agendapunt>(
        `INSERT INTO agendapunten (overleg_id, datum, onderwerp, toelichting, doel, minuten, indiener_id, indiener_naam)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING ${AGENDAPUNT_KOLOMMEN}`,
        [punt.overlegId, punt.datum, punt.onderwerp, punt.toelichting, punt.doel, punt.minuten, indiener.id, indiener.naam],
      );
      return rows[0];
    },

    slaOverlegOp: async (overleg, indiener) => {
      // De naam begint met "los-", zodat de website het als los overleg herkent (grijs, met een stippellijn).
      const { rows } = await pool.query<OverlegRij>(
        `INSERT INTO overleggen (id, naam, kort, wie, hoe_vaak, tijd, waar, eenmalig_op, agenda, aangemaakt_door)
         VALUES ($1, $2, $2, $3, 'Eenmalig', $4, $5, $6, $7, $8)
         RETURNING ${OVERLEG_KOLOMMEN}`,
        [
          `los-${randomUUID()}`,
          overleg.naam,
          overleg.wie,
          overleg.tijd,
          overleg.waar,
          overleg.datum,
          JSON.stringify(overleg.waarover ? [overleg.waarover] : ['De agenda volgt']),
          indiener.id,
        ],
      );
      return naarMoment(rows[0]);
    },

    verwijderAgendapunt: async (id, indienerId) => {
      const { rowCount } = await pool.query(
        'DELETE FROM agendapunten WHERE id = $1 AND ($2::text IS NULL OR indiener_id = $2)',
        [id, indienerId ?? null],
      );
      if (rowCount) return 'verwijderd';
      // Niets verwijderd: bestaat het punt niet, of is het van iemand anders?
      const { rowCount: bestaat } = await pool.query('SELECT 1 FROM agendapunten WHERE id = $1', [id]);
      return bestaat ? 'niet-van-jou' : 'niet-gevonden';
    },

    verwijderLosOverleg: async (id) => {
      // Alleen een overleg met één datum. Een vast overleg (met herhaalregel) blijft staan.
      const { rowCount } = await pool.query('DELETE FROM overleggen WHERE id = $1 AND eenmalig_op IS NOT NULL', [id]);
      return Boolean(rowCount);
    },

    vulAlsLeeg: async (gegevens) => {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        // Slot op de tabel: starten er twee API's tegelijk, dan vult maar één ervan de database.
        await client.query('LOCK TABLE overleggen IN EXCLUSIVE MODE');
        const { rows } = await client.query<{ aantal: number }>('SELECT count(*)::int AS aantal FROM overleggen');
        if (rows[0].aantal > 0) {
          await client.query('ROLLBACK');
          return false;
        }

        for (const [volgorde, o] of gegevens.overleggen.entries()) {
          await client.query(
            `INSERT INTO overleggen (id, naam, kort, wie, hoe_vaak, tijd, waar, herhaling, agenda, volgorde)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [o.id, o.naam, o.kort, o.wie, o.hoeVaak, o.tijd, o.waar, JSON.stringify(o.herhaling), JSON.stringify(o.agenda), volgorde],
          );
        }
        for (const p of gegevens.agendapunten) {
          await client.query(
            `INSERT INTO agendapunten (overleg_id, datum, onderwerp, toelichting, doel, minuten, indiener_naam)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [p.overlegId, p.datum, p.onderwerp, p.toelichting, p.doel, p.minuten, p.door],
          );
        }
        for (const v of gegevens.verslagen) {
          await client.query(
            `INSERT INTO verslagen (overleg_id, datum, bron, door, samenvatting, besluiten, acties)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [v.overlegId, v.datum, v.bron, v.door, v.samenvatting, JSON.stringify(v.besluiten), JSON.stringify(v.acties)],
          );
        }
        await client.query('COMMIT');
        return true;
      } catch (fout) {
        await client.query('ROLLBACK');
        throw fout;
      } finally {
        client.release();
      }
    },

    sluit: () => pool.end(),
  };
};
