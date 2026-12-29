/**
 * INVOER CONTROLEREN
 *
 * De website controleert de formulieren ook, maar daar kun je omheen. Daarom controleert de API
 * alles opnieuw. Bij een fout komt er per veld een melding terug, in dezelfde woorden als op de website.
 */
import { isDatum, isOverlegOp, plusDagen, vandaag, type Overleg } from './datums.ts';

export const DOELEN = ['Informeren', 'Meedenken', 'Besluiten'] as const;
export type Doel = (typeof DOELEN)[number];
export const MINUTEN = [5, 10, 15, 30] as const;

export type Fouten = Record<string, string>;

export interface NieuwAgendapunt {
  overlegId: string;
  datum: string;
  onderwerp: string;
  toelichting: string;
  doel: Doel;
  minuten: number;
}

export interface NieuwOverleg {
  naam: string;
  datum: string;
  tijd: string;
  waar: string;
  wie: string;
  waarover: string;
}

const isObject = (waarde: unknown): waarde is Record<string, unknown> =>
  typeof waarde === 'object' && waarde !== null && !Array.isArray(waarde);

/** Tekst zonder spaties aan het begin en eind. Geen tekst wordt een lege tekst. */
const tekst = (waarde: unknown) => (typeof waarde === 'string' ? waarde.trim() : '');

const controleerLengte = (fouten: Fouten, veld: string, waarde: string, max: number) => {
  if (waarde.length > max) fouten[veld] = `Gebruik maximaal ${max} tekens.`;
};

/**
 * Een agendapunt hoort bij een echte, toekomstige keer van een vast overleg.
 * Je kunt maximaal 120 dagen vooruit aandragen, net als op de website.
 */
export const controleerAgendapunt = (
  invoer: unknown,
  overleggen: Overleg[],
): { agendapunt: NieuwAgendapunt; fouten?: undefined } | { agendapunt?: undefined; fouten: Fouten } => {
  if (!isObject(invoer)) return { fouten: { algemeen: 'Ongeldig verzoek.' } };

  const fouten: Fouten = {};
  const overleg = overleggen.find((o) => o.id === invoer.overlegId);
  const datum = tekst(invoer.datum);
  const onderwerp = tekst(invoer.onderwerp);
  const toelichting = tekst(invoer.toelichting);
  const doel = DOELEN.find((d) => d === invoer.doel);
  const minuten = MINUTEN.find((m) => m === invoer.minuten);

  if (!overleg) fouten.overlegId = 'Kies een overleg.';
  if (!isDatum(datum)) fouten.datum = 'Kies een datum.';
  else if (datum < vandaag() || datum > plusDagen(vandaag(), 120)) fouten.datum = 'Kies een datum in de komende vier maanden.';
  else if (overleg && !isOverlegOp(overleg, datum)) fouten.datum = 'Op deze datum is dit overleg er niet.';

  if (!onderwerp) fouten.onderwerp = 'Vul het onderwerp in.';
  controleerLengte(fouten, 'onderwerp', onderwerp, 150);
  controleerLengte(fouten, 'toelichting', toelichting, 2000);
  if (!doel) fouten.doel = 'Kies wat je van het overleg vraagt.';
  if (!minuten) fouten.minuten = 'Kies hoeveel tijd je nodig hebt.';

  if (Object.keys(fouten).length > 0 || !overleg || !doel || !minuten) return { fouten };
  return { agendapunt: { overlegId: overleg.id, datum, onderwerp, toelichting, doel, minuten } };
};

/** Een los overleg, zoals een refinement. Alleen een beheerder mag dit toevoegen; dat controleert de server. */
export const controleerOverleg = (
  invoer: unknown,
): { overleg: NieuwOverleg; fouten?: undefined } | { overleg?: undefined; fouten: Fouten } => {
  if (!isObject(invoer)) return { fouten: { algemeen: 'Ongeldig verzoek.' } };

  const fouten: Fouten = {};
  const overleg: NieuwOverleg = {
    naam: tekst(invoer.naam),
    datum: tekst(invoer.datum),
    tijd: tekst(invoer.tijd),
    waar: tekst(invoer.waar),
    wie: tekst(invoer.wie),
    waarover: tekst(invoer.waarover),
  };

  if (!overleg.naam) fouten.naam = 'Geef het overleg een naam.';
  if (!isDatum(overleg.datum)) fouten.datum = 'Kies een datum.';
  else if (overleg.datum < vandaag()) fouten.datum = 'Kies een datum vanaf vandaag.';
  if (!overleg.tijd) fouten.tijd = 'Vul de tijd in.';
  if (!overleg.waar) fouten.waar = 'Vul in waar het overleg is.';
  if (!overleg.wie) fouten.wie = 'Vul in voor wie het overleg is.';

  controleerLengte(fouten, 'naam', overleg.naam, 100);
  controleerLengte(fouten, 'tijd', overleg.tijd, 50);
  controleerLengte(fouten, 'waar', overleg.waar, 100);
  controleerLengte(fouten, 'wie', overleg.wie, 200);
  controleerLengte(fouten, 'waarover', overleg.waarover, 2000);

  return Object.keys(fouten).length > 0 ? { fouten } : { overleg };
};
