/**
 * WEBINAR: CONTROLE VAN EEN AANMELDING
 *
 * Dit bestand controleert een ingevuld aanmeldformulier voordat het wordt opgeslagen.
 * Klopt alles, dan komt er een nette aanmelding terug (spaties weg, e-mail in kleine letters).
 * Klopt iets niet, dan komt er per veld een foutmelding terug die het formulier kan tonen.
 * De browser controleert ook al, maar dat kan een bezoeker overslaan. Daarom controleren we hier opnieuw.
 */
import { controleerEmail, controleerTekst, leesTekst, vandaagInNederland } from './validatie.ts';

/**
 * De datums van de webinars (JJJJ-MM-DD). De server accepteert alleen een datum uit deze lijst.
 * Houd gelijk met webinarDatums in documentatie/src/components/home/content.ts: de website en de API
 * worden los van elkaar gebouwd en kunnen daarom niet hetzelfde bestand gebruiken.
 */
export const WEBINAR_DATUMS = ['2026-07-08', '2026-09-09', '2026-10-14', '2026-11-11', '2026-12-09', '2027-01-13'];

export interface WebinarAanmelding {
  naam: string;
  organisatie: string;
  email: string;
  webinarDatum: string;
}

export type WebinarFouten = Partial<Record<'naam' | 'organisatie' | 'email' | 'datum', string>>;

type Controle =
  | { aanmelding: WebinarAanmelding; fouten?: undefined }
  | { aanmelding?: undefined; fouten: WebinarFouten };

const controleerDatum = (datum: string, vandaag: string) => {
  if (!datum) return 'Kies een datum.';
  if (!WEBINAR_DATUMS.includes(datum)) return 'Kies een datum uit de lijst.';
  // Een webinar van vandaag telt nog als komend, net als op de homepage.
  if (datum < vandaag) return 'Dit webinar is al geweest. Kies een andere datum.';
  return undefined;
};

/** Geeft de nette aanmelding terug, of per veld de foutmelding. */
export const controleerWebinarAanmelding = (invoer: unknown, vandaag = vandaagInNederland()): Controle => {
  // De invoer komt van buiten en kan van alles zijn; geen object = alle velden leeg, geen crash.
  const velden = (typeof invoer === 'object' && invoer !== null ? invoer : {}) as Record<string, unknown>;
  const naam = leesTekst(velden.naam);
  const organisatie = leesTekst(velden.organisatie);
  const email = leesTekst(velden.email).toLowerCase();
  const webinarDatum = leesTekst(velden.datum);

  // Controleer elk veld en houd alleen de velden met een fout over: { veld: melding }.
  const fouten: WebinarFouten = Object.fromEntries(
    Object.entries({
      naam: controleerTekst(naam, 'Vul je naam in.', 'Je naam is te lang.'),
      organisatie: controleerTekst(
        organisatie,
        'Vul je gemeente of organisatie in.',
        'De naam van je gemeente of organisatie is te lang.',
      ),
      email: controleerEmail(email),
      datum: controleerDatum(webinarDatum, vandaag),
    }).filter(([, fout]) => fout),
  );

  return Object.keys(fouten).length === 0 ? { aanmelding: { naam, organisatie, email, webinarDatum } } : { fouten };
};
