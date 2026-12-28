/**
 * INITIATIEVEN: CONTROLE VAN WAT IEMAND INVULT
 *
 * Dit bestand controleert een ingevuld initiatiefformulier voordat het wordt opgeslagen.
 * Klopt alles, dan komt er een net initiatief terug (spaties weg, e-mail in kleine letters).
 * Klopt iets niet, dan komt er per veld een foutmelding terug die het formulier kan tonen.
 * De browser controleert ook al, maar dat kan een bezoeker overslaan. Daarom controleren we hier opnieuw.
 */
import { controleerEmail, controleerTekst, leesTekst } from './validatie.ts';

/**
 * Initiatieven komen op twee manieren binnen:
 * - openbaar: via "Initiatief melden" op de website (niveau 1), door iedereen, zonder login;
 * - community: via "Initiatief indienen" in de communityomgeving (niveau 2), door een ingelogd lid.
 * Naam, e-mailadres en organisatie van een lid komen uit het account, niet uit het formulier.
 */
export type Bron = 'openbaar' | 'community';

/** Hoe ver het initiatief is. Houd gelijk met de keuzes in documentatie/src/components/initiatief/content.ts. */
export const FASES = ['idee', 'bezig', 'klaar'] as const;
export type Fase = (typeof FASES)[number];

/** Wat voor initiatief het is. Houd gelijk met de keuzes in documentatie/src/components/initiatief/content.ts. */
export const SOORTEN = ['functie', 'regeling', 'software', 'anders'] as const;
export type Soort = (typeof SOORTEN)[number];

/**
 * De statussen zijn dezelfde als in community/innovatie-backlog.json (de pagina Ingediende initiatieven),
 * zodat die pagina de initiatieven uit de database zonder omzetten kan tonen.
 * Een nieuw initiatief begint altijd als ingediend.
 */
export const STATUSSEN = ['ingediend', 'in-beoordeling', 'doorgestroomd', 'geparkeerd', 'afgewezen'] as const;
export type InitiatiefStatus = (typeof STATUSSEN)[number];

export interface NieuwInitiatief {
  bron: Bron;
  /** Het Keycloak-id van het lid. Leeg bij een openbare melding. */
  indienerId: string | null;
  naam: string;
  organisatie: string | null;
  email: string;
  titel: string;
  fase: Fase | null;
  soort: Soort | null;
  omschrijving: string;
  link: string | null;
}

export type InitiatiefFouten = Partial<
  Record<'naam' | 'organisatie' | 'email' | 'titel' | 'fase' | 'soort' | 'omschrijving' | 'link', string>
>;

type Controle = { initiatief: NieuwInitiatief; fouten?: undefined } | { initiatief?: undefined; fouten: InitiatiefFouten };

const MAX_LENGTE_OMSCHRIJVING = 2000;
const MAX_LENGTE_LINK = 500;

const alsObject = (invoer: unknown) => (typeof invoer === 'object' && invoer !== null ? invoer : {}) as Record<string, unknown>;

/** Zoekt de waarde in de lijst. Zo komt er nooit een onbekende keuze in de database. */
const kies = <T extends string>(lijst: readonly T[], waarde: string) => lijst.find((optie) => optie === waarde);

const controleerOmschrijving = (omschrijving: string) => {
  if (!omschrijving) return 'Beschrijf wat het initiatief is.';
  if (omschrijving.length > MAX_LENGTE_OMSCHRIJVING) {
    return `De omschrijving mag maximaal ${MAX_LENGTE_OMSCHRIJVING} tekens zijn.`;
  }
  return undefined;
};

/** De link is niet verplicht. Is hij ingevuld, dan moet het een veilige webadres zijn (https). */
const controleerLink = (link: string) => {
  if (!link) return undefined;
  if (link.length > MAX_LENGTE_LINK || !URL.canParse(link) || new URL(link).protocol !== 'https:') {
    return 'Vul een geldige link in die begint met https://, bijvoorbeeld https://www.mijninkomen.nl.';
  }
  return undefined;
};

const zonderLeeg = (fouten: InitiatiefFouten) =>
  Object.fromEntries(Object.entries(fouten).filter(([, fout]) => fout)) as InitiatiefFouten;

/** Niveau 1: een openbare melding. Geeft het nette initiatief terug, of per veld de foutmelding. */
export const controleerMelding = (invoer: unknown): Controle => {
  const velden = alsObject(invoer);
  const naam = leesTekst(velden.naam);
  const organisatie = leesTekst(velden.organisatie);
  const email = leesTekst(velden.email).toLowerCase();
  const titel = leesTekst(velden.titel);
  const fase = kies(FASES, leesTekst(velden.fase));
  const omschrijving = leesTekst(velden.omschrijving);
  const link = leesTekst(velden.link);

  const fouten = zonderLeeg({
    naam: controleerTekst(naam, 'Vul je naam in.', 'Je naam is te lang.'),
    organisatie: controleerTekst(organisatie, 'Vul je gemeente of organisatie in.', 'De naam van je gemeente of organisatie is te lang.'),
    email: controleerEmail(email),
    titel: controleerTekst(titel, 'Vul de naam van het initiatief in.', 'De naam van het initiatief is te lang.'),
    fase: fase ? undefined : 'Kies hoe ver het initiatief is.',
    omschrijving: controleerOmschrijving(omschrijving),
    link: controleerLink(link),
  });

  if (!fase || Object.keys(fouten).length > 0) return { fouten };
  return {
    initiatief: {
      bron: 'openbaar',
      indienerId: null,
      naam,
      organisatie,
      email,
      titel,
      fase,
      soort: null,
      omschrijving,
      link: link || null,
    },
  };
};

/** Wie een initiatief indient in de communityomgeving. Komt uit Keycloak en het profiel, niet uit het formulier. */
export interface Indiener {
  id: string;
  naam: string;
  email: string;
  organisatie: string | null;
}

/** Niveau 2: een ingelogd lid dient een initiatief in. */
export const controleerIndiening = (invoer: unknown, indiener: Indiener): Controle => {
  const velden = alsObject(invoer);
  const titel = leesTekst(velden.titel);
  const soort = kies(SOORTEN, leesTekst(velden.soort));
  const omschrijving = leesTekst(velden.omschrijving);
  const link = leesTekst(velden.link);

  const fouten = zonderLeeg({
    titel: controleerTekst(titel, 'Vul de naam van het initiatief in.', 'De naam van het initiatief is te lang.'),
    soort: soort ? undefined : 'Kies wat voor initiatief het is.',
    omschrijving: controleerOmschrijving(omschrijving),
    link: controleerLink(link),
  });

  if (!soort || Object.keys(fouten).length > 0) return { fouten };
  return {
    initiatief: {
      bron: 'community',
      indienerId: indiener.id,
      naam: indiener.naam,
      organisatie: indiener.organisatie,
      email: indiener.email.toLowerCase(),
      titel,
      fase: null,
      soort,
      omschrijving,
      link: link || null,
    },
  };
};
