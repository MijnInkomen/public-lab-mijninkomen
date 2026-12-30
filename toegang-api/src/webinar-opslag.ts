/**
 * WEBINAR: AANMELDINGEN OPSLAAN IN DE DATABASE
 *
 * Dit bestand maakt de tabel "webinaraanmeldingen" (als die er nog niet is) en zet nieuwe aanmeldingen erin.
 * Een beheerder kan de lijst met alle aanmeldingen ophalen.
 * Het gebruikt dezelfde database als de toegangsaanvragen (toegang-db in docker-compose.yml).
 */
import pg from 'pg';
import type { WebinarAanmelding } from './webinar.ts';

export interface OpgeslagenWebinarAanmelding extends WebinarAanmelding {
  id: string;
  aangemaaktOp: string;
}

export interface WebinarOpslag {
  /** Is dit e-mailadres al aangemeld voor deze datum, dan gebeurt er niets. */
  slaAanmeldingOp: (aanmelding: WebinarAanmelding) => Promise<void>;
  /** Alle aanmeldingen, nieuwste eerst. Alleen voor beheer. */
  haalAanmeldingenOp: () => Promise<OpgeslagenWebinarAanmelding[]>;
}

const MAAK_TABEL = `
  CREATE TABLE IF NOT EXISTS webinaraanmeldingen (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    naam text NOT NULL,
    organisatie text NOT NULL,
    email text NOT NULL,
    webinar_datum date NOT NULL,
    aangemaakt_op timestamptz NOT NULL DEFAULT now()
  );
  -- Eén aanmelding per e-mailadres per datum. Het e-mailadres staat altijd in kleine letters (zie webinar.ts).
  CREATE UNIQUE INDEX IF NOT EXISTS een_aanmelding_per_email_per_webinar
    ON webinaraanmeldingen (email, webinar_datum);
`;

const SLA_OP = `
  INSERT INTO webinaraanmeldingen (naam, organisatie, email, webinar_datum)
  VALUES ($1, $2, $3, $4)
  ON CONFLICT (email, webinar_datum) DO NOTHING
`;

const KOLOMMEN = `
  id, naam, organisatie, email, webinar_datum::text AS "webinarDatum", aangemaakt_op AS "aangemaaktOp"
`;

export const maakWebinarOpslag = async (connectionString: string): Promise<WebinarOpslag> => {
  const pool = new pg.Pool({ connectionString });
  await pool.query(MAAK_TABEL);

  return {
    slaAanmeldingOp: async ({ naam, organisatie, email, webinarDatum }) => {
      await pool.query(SLA_OP, [naam, organisatie, email, webinarDatum]);
    },

    haalAanmeldingenOp: async () => {
      const { rows } = await pool.query<OpgeslagenWebinarAanmelding>(
        `SELECT ${KOLOMMEN} FROM webinaraanmeldingen ORDER BY aangemaakt_op DESC`,
      );
      return rows;
    },
  };
};
