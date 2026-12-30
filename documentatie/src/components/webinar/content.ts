/**
 * Teksten en velden van de pagina Webinar (niveau 1), src/pages/meer-weten/webinar.tsx.
 * De uitleg over het webinar en de datums staan in ../home/content.ts, zodat de homepage en deze pagina gelijk blijven.
 */

export type VeldNaam = 'naam' | 'organisatie' | 'email' | 'datum';

export interface Veld {
  naam: VeldNaam;
  label: string;
  type: 'text' | 'email' | 'select';
  autoComplete?: string;
  omschrijving?: string;
  /** De melding als het veld leeg is. Alle velden zijn verplicht. */
  fout: string;
  maxLengte?: number;
}

export const velden: Veld[] = [
  { naam: 'naam', label: 'Naam', type: 'text', autoComplete: 'name', fout: 'Vul je naam in.', maxLengte: 200 },
  {
    naam: 'organisatie',
    label: 'Gemeente of organisatie',
    type: 'text',
    autoComplete: 'organization',
    fout: 'Vul je gemeente of organisatie in.',
    maxLengte: 200,
  },
  {
    naam: 'email',
    label: 'E-mailadres',
    type: 'email',
    autoComplete: 'email',
    omschrijving: 'Bijvoorbeeld: naam@gemeente.nl',
    fout: 'Vul je e-mailadres in.',
    maxLengte: 200,
  },
  // De keuzes zijn de komende webinars; het formulier haalt die zelf op.
  { naam: 'datum', label: 'Datum van het webinar', type: 'select', fout: 'Kies een datum.' },
];

export const formulier = {
  privacy: 'Dit formulier vraagt om gegevens over jou, zoals je naam en e-mailadres. Lees wat we daarmee doen in de ',
  privacyLink: 'privacyverklaring',
  uitleg: 'Velden met een * zijn verplicht.',
  kies: 'Maak een keuze',
  knop: 'Aanmelden',
  bezig: 'Bezig met versturen…',
  bevestiging: 'Bedankt! We hebben je aanmelding ontvangen.',
  geenDatums: 'Er zijn nu geen webinars waarvoor je je kunt aanmelden.',
  samenvattingTitel: 'Het formulier is nog niet goed ingevuld',
  samenvattingTekst: 'Controleer de volgende velden:',
  storing: 'Je aanmelding kon niet worden verstuurd. Probeer het later opnieuw.',
  foutEmail: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@gemeente.nl.',
  foutLang: (max: number) => `Dit veld mag maximaal ${max} tekens zijn.`,
};

export const pagina = {
  bovenkop: 'Meer weten',
  titel: 'Webinar',
  formulierTitel: 'Aanmelden voor een webinar',
};
