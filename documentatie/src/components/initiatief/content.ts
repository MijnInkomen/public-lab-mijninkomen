/**
 * Teksten en velden van de initiatiefformulieren, zoals in het prototype van Isabella.
 * - Niveau 1 (openbaar): pagina Initiatief melden, src/pages/initiatief-melden.tsx
 * - Niveau 2 (community): pagina Initiatief melden, docs/communityomgeving/initiatief-melden.mdx
 * Beide pagina's heten Initiatief melden (keuze Isabella), zodat het op beide niveaus hetzelfde heet.
 * De keuzes (waarde) moeten gelijk blijven aan FASES en SOORTEN in toegang-api/src/initiatieven.ts.
 */

export type VeldNaam = 'naam' | 'organisatie' | 'email' | 'titel' | 'fase' | 'soort' | 'omschrijving' | 'link';

export interface Veld {
  naam: VeldNaam;
  label: string;
  type: 'text' | 'email' | 'url' | 'select' | 'textarea';
  autoComplete?: string;
  omschrijving?: string;
  opties?: { waarde: string; label: string }[];
  /** Leeg = niet verplicht. */
  fout?: string;
  maxLengte?: number;
}

const titel: Veld = { naam: 'titel', label: 'Naam van het initiatief', type: 'text', fout: 'Vul de naam van het initiatief in.', maxLengte: 200 };

const link: Veld = {
  naam: 'link',
  label: 'Website of meer informatie',
  type: 'url',
  omschrijving: 'Bijvoorbeeld een link naar een projectpagina of GitHub. Begint met https://',
};

const omschrijving = (uitleg: string): Veld => ({
  naam: 'omschrijving',
  label: 'Wat is het initiatief?',
  type: 'textarea',
  omschrijving: uitleg,
  fout: 'Beschrijf wat het initiatief is.',
  maxLengte: 2000,
});

/** Niveau 1: iedereen, ook zonder account. */
export const meldVelden: Veld[] = [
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
  },
  titel,
  {
    naam: 'fase',
    label: 'Hoe ver is het initiatief?',
    type: 'select',
    opties: [
      { waarde: 'idee', label: 'Het is nog een idee' },
      { waarde: 'bezig', label: 'We zijn ermee bezig' },
      { waarde: 'klaar', label: 'Het werkt al' },
    ],
    fout: 'Kies hoe ver het initiatief is.',
  },
  omschrijving('Beschrijf in een paar zinnen wat het is en voor wie het is.'),
  link,
];

/** Niveau 2: een ingelogd lid. Naam, e-mail en organisatie komen uit het account. */
export const communityVelden: Veld[] = [
  titel,
  {
    naam: 'soort',
    label: 'Wat voor initiatief is het?',
    type: 'select',
    opties: [
      { waarde: 'functie', label: 'Een nieuwe functie in MijnInkomen' },
      { waarde: 'regeling', label: 'Een nieuwe regeling' },
      { waarde: 'software', label: 'Een bestaande software-oplossing' },
      { waarde: 'anders', label: 'Iets anders' },
    ],
    fout: 'Kies wat voor initiatief het is.',
  },
  omschrijving('Beschrijf in een paar zinnen wat het is en wat het oplevert.'),
  link,
];

export const formulier = {
  privacy: 'Dit formulier vraagt om gegevens over jou, zoals je naam en e-mailadres. Lees wat we daarmee doen in de ',
  privacyLink: 'privacyverklaring',
  // Keuze Isabella: een sterretje bij verplichte velden. Schermlezers horen "verplicht" via aria-required.
  uitleg: 'Velden met een * zijn verplicht.',
  kies: 'Maak een keuze',
  bezig: 'Bezig met versturen…',
  samenvattingTitel: 'Het formulier is nog niet goed ingevuld',
  samenvattingTekst: 'Controleer de volgende velden:',
  storing: 'Je initiatief kon niet worden verstuurd. Probeer het later opnieuw.',
  foutEmail: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@gemeente.nl.',
  foutLink: 'Vul een geldige link in die begint met https://, bijvoorbeeld https://www.mijninkomen.nl.',
  foutLang: (max: number) => `Dit veld mag maximaal ${max} tekens zijn.`,
};

export const melden = {
  bovenkop: 'Initiatief melden',
  titel: 'Een initiatief melden',
  tekst: 'Heeft jouw gemeente of organisatie een idee of project dat past bij MijnInkomen? Meld het hier. Je hoeft geen communitylid te zijn.',
  voorWieTitel: 'Voor wie is dit?',
  voorWie: [
    'Gemeenten, ook als ze nog niet meedoen met MijnInkomen',
    'Andere organisaties, zoals organisaties die inwoners helpen, of bedrijven',
    'Communityleden met een nieuw idee',
  ],
  formulierTitel: 'Meld je initiatief',
  knop: 'Initiatief versturen',
  bevestiging: 'Bedankt! We hebben je initiatief ontvangen. Het programmateam neemt contact met je op.',
  daarnaTitel: 'Wat gebeurt er daarna?',
  daarna: [
    'Het programmateam bekijkt je initiatief en neemt binnen 10 werkdagen contact met je op.',
    'Past het initiatief bij MijnInkomen? Dan bespreken we het met de stuurgroep of in de community.',
  ],
};

export const community = {
  knop: 'Initiatief versturen',
  bevestiging: 'Bedankt! We hebben je initiatief ontvangen. Het programmateam bekijkt het en je hoort wat ermee gebeurt.',
  /** Bijvoorbeeld: "Je meldt het initiatief als Sam de Vries, Gemeente Utrecht." */
  alsIndiener: (naam: string, organisatie: string | null) =>
    `Je meldt het initiatief als ${naam}${organisatie ? `, ${organisatie}` : ''}.`,
};
