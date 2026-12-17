/**
 * INITIATIEVEN: OPSLAAN IN DE DATABASE
 *
 * Dit bestand maakt de tabel "initiatieven" (als die er nog niet is) en zet nieuwe initiatieven erin.
 * Een beheerder kan de lijst met alle initiatieven ophalen.
 * Het gebruikt dezelfde database als de toegangsaanvragen (toegang-db in docker-compose.yml).
 */
import pg from 'pg';
import type { InitiatiefStatus, NieuwInitiatief } from './initiatieven.ts';

export interface OpgeslagenInitiatief extends NieuwInitiatief {
  id: string;
  status: InitiatiefStatus;
  aangemaaktOp: string;
  bijgewerktOp: string;
}

/**
 * Opslag van initiatieven, los van de toegangsaanvragen.
 * Volgende stappen (zie docs/initiatieven.md): de status wijzigen, en het overzicht in de
 * communityomgeving uit deze tabel halen in plaats van uit community/innovatie-backlog.json.
 */
export interface InitiatiefOpslag {
  slaInitiatiefOp: (initiatief: NieuwInitiatief) => Promise<void>;
  /** Alle initiatieven, nieuwste eerst. Alleen voor beheer. */
  haalInitiatievenOp: () => Promise<OpgeslagenInitiatief[]>;
}

const MAAK_TABEL = `
  CREATE TABLE IF NOT EXISTS initiatieven (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    bron text NOT NULL CHECK (bron IN ('openbaar', 'community')),
    indiener_id text,
    naam text NOT NULL,
    organisatie text,
    email text NOT NULL,
    titel text NOT NULL,
    fase text CHECK (fase IN ('idee', 'bezig', 'klaar')),
    soort text CHECK (soort IN ('functie', 'regeling', 'software', 'anders')),
    omschrijving text NOT NULL,
    link text,
    status text NOT NULL DEFAULT 'ingediend'
      CHECK (status IN ('ingediend', 'in-beoordeling', 'doorgestroomd', 'geparkeerd', 'afgewezen')),
    aangemaakt_op timestamptz NOT NULL DEFAULT now(),
    bijgewerkt_op timestamptz NOT NULL DEFAULT now(),
    -- Een lid dient altijd in met een account, een openbare melding nooit.
    CHECK ((bron = 'community') = (indiener_id IS NOT NULL))
  );
`;

const SLA_OP = `
  INSERT INTO initiatieven (bron, indiener_id, naam, organisatie, email, titel, fase, soort, omschrijving, link)
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
`;

const KOLOMMEN = `
  id, bron, indiener_id AS "indienerId", naam, organisatie, email, titel, fase, soort,
  omschrijving, link, status, aangemaakt_op AS "aangemaaktOp", bijgewerkt_op AS "bijgewerktOp"
`;

export const maakInitiatiefOpslag = async (connectionString: string): Promise<InitiatiefOpslag> => {
  const pool = new pg.Pool({ connectionString });
  await pool.query(MAAK_TABEL);

  return {
    slaInitiatiefOp: async ({ bron, indienerId, naam, organisatie, email, titel, fase, soort, omschrijving, link }) => {
      await pool.query(SLA_OP, [bron, indienerId, naam, organisatie, email, titel, fase, soort, omschrijving, link]);
    },

    haalInitiatievenOp: async () => {
      const { rows } = await pool.query<OpgeslagenInitiatief>(
        `SELECT ${KOLOMMEN} FROM initiatieven ORDER BY aangemaakt_op DESC`,
      );
      return rows;
    },
  };
};
