/**
 * TEKSTEN VAN DE PAGINA "INITIATIEF MELDEN" (versie 2.1)
 * -------------------------------------------------------
 * Een aparte actie, los van de informatie onder "Meer weten" (keuze Isabella).
 * Voor gemeenten en andere organisaties, ook als ze nog geen communitylid zijn.
 * LET OP: termijnen zijn VOORBEELDEN.
 */

export const initiatiefIntro = {
  bovenkop: 'Initiatief melden',
  titel: 'Een initiatief melden',
  // December: korter en duidelijker (feedback Isabella: de pagina was te vol)
  tekst: 'Heb je een idee dat MijnInkomen beter kan maken? Meld het hier. Dat kan ook als je gemeente of organisatie nog niet meedoet.',
};

// Survey december: uitleggen wat een initiatief kan zijn, en dat het om het inkomensdomein gaat
export const watMelden = {
  titel: 'Wat kun je melden?',
  // December (Isabella): een initiatief is altijd een idee. Een ontwerp is een idee dat al verder is uitgewerkt.
  // Een vraag is geen initiatief: daarvoor is de contactpagina.
  soorten: [
    { titel: 'Een idee', tekst: 'Iets wat beter of handiger kan.' },
    { titel: 'Een uitgewerkt idee', tekst: 'Een ontwerp, of iets wat jullie al hebben gebouwd.' },
  ],
  // December: de twee pagina's (melden en al gemeld) verwijzen naar elkaar
  naarGemeld: 'Kijk eerst of jouw idee er al is.',
  naarGemeldLink: 'Bekijk de al gemelde initiatieven',
  vraag: 'Heb je een vraag?',
  vraagLink: 'Neem contact op',
  onder: 'Het gaat altijd om inkomensondersteuning. We kijken bij elk idee naar wat het oplevert voor de inwoner en de consulent. Ook een klein idee kan veel waard zijn.',
  tekst: 'Een initiatief is altijd een idee: van een losse gedachte tot een ontwerp of software die al werkt. Het gaat altijd om inkomensondersteuning: iets wat MijnInkomen beter of groter kan maken voor inwoners en consulenten.',
};

// Survey december (Vincent, José): waar we naar zoeken, en waarop we een idee beoordelen
export const waarNaar = {
  titel: 'Waar zoeken we naar?',
  tekst: [
    'Gemeenten in heel Nederland werken aan inkomensondersteuning. Goede resultaten van andere projecten kunnen een deel van MijnInkomen worden. Zo wordt de oplossing steeds beter, voor alle gemeenten.',
    'We kijken bij elk idee naar wat het oplevert voor de inwoner en de consulent. Ook een klein idee van één gemeente kan veel waard zijn.',
  ],
};

export const voorWie = {
  titel: 'Voor wie is dit?',
  lijst: [
    'Gemeenten, ook als ze nog niet meedoen met MijnInkomen',
    'Andere organisaties, zoals organisaties die inwoners helpen, of bedrijven',
    'Communityleden met een nieuw idee',
  ],
};

export const initiatiefFormulier = {
  titel: 'Meld je initiatief',
  knop: 'Initiatief versturen',
  bevestiging: 'Bedankt! Dit is een prototype: je initiatief is niet echt verstuurd en er zijn geen gegevens opgeslagen.',
};

export const initiatiefDaarna = {
  titel: 'Zo gaat het verder',
  stappen: [
    'Je vult het formulier hieronder in.',
    'Binnen 10 werkdagen neemt het programmateam contact met je op.',
    'Past het bij MijnInkomen? Dan bespreken we het in de community of de stuurgroep.',
  ],
  tekst: [
    'Het programmateam bekijkt je initiatief en neemt binnen 10 werkdagen contact met je op.',
    'Past het initiatief bij MijnInkomen? Dan bespreken we het met de stuurgroep of in de community.',
  ],
};

// Survey december (Paul; must have volgens Vincent, 15 december): de initiatieven die al gemeld zijn,
// zodat niemand hetzelfde twee keer meldt. We hebben nog geen echte initiatieven van buiten MijnInkomen,
// dus dit is VOORBEELDDATA met alle velden van het formulier ingevuld (geen e-mailadressen op de openbare site).
// December (feedback Isabella): een zijmenu, zodat je makkelijk wisselt tussen kijken en melden.
// "Al gemeld" staat bovenaan: eerst kijken of je idee er al is.
export const initiatiefMenu = {
  titel: 'Initiatieven',
  items: [
    { label: 'Al gemelde initiatieven', href: '/initiatief-melden/gemeld' },
    { label: 'Initiatief melden', href: '/initiatief-melden' },
  ],
};

export const alGemeld = {
  titel: 'Al gemelde initiatieven',
  // December (feedback Isabella): zoeken in plaats van scrollen, met hetzelfde zoekveld als op niveau 2
  geenResultaat: 'Geen initiatieven gevonden. Probeer een ander woord, of meld je idee.',
  naarMelden: 'Staat jouw idee er niet tussen?',
  naarMeldenLink: 'Meld je initiatief',
  tekst: 'Kijk eerst of jouw idee er al tussen staat. Dan kun je contact opnemen en samen verder.',
  voorbeeld: 'Voorbeelddata: dit zijn geen echte initiatieven.',
  lijst: [
    {
      naam: 'Voorbeeldinitiatief 1: formulier vooraf invullen',
      organisatie: 'Gemeente Voorbeeldstad',
      contact: 'J. de Vries',
      fase: 'We zijn ermee bezig',
      omschrijving: 'Een aanvraagformulier dat gegevens die de gemeente al heeft, vooraf invult. De inwoner controleert alleen nog.',
      link: 'Projectpagina (voorbeeld)',
      status: 'In beoordeling',
      gemeld: '2026-11-18',
    },
    {
      naam: 'Voorbeeldinitiatief 2: herinnering voor ontbrekende stukken',
      organisatie: 'Stichting Voorbeeld',
      contact: 'A. Bakker',
      fase: 'Het is nog een idee',
      omschrijving: 'Een bericht aan de inwoner als er nog een bewijsstuk ontbreekt, met een link om het meteen te uploaden.',
      link: '',
      status: 'Gemeld',
      gemeld: '2026-12-02',
    },
    {
      naam: 'Voorbeeldinitiatief 3: uitleg in eenvoudige taal',
      organisatie: 'Gemeente Voorbeelddorp',
      contact: 'M. Jansen',
      fase: 'Het werkt al',
      omschrijving: 'Korte filmpjes en teksten op taalniveau B1 die uitleggen wat bijzondere bijstand is en hoe je het aanvraagt.',
      link: '',
      status: 'Opgepakt',
      gemeld: '2026-10-07',
    },
    {
      naam: 'Voorbeeldinitiatief 4: samen aanvragen met een hulpverlener',
      organisatie: 'Voorbeeld Schuldhulp',
      contact: 'S. Öztürk',
      fase: 'We zijn ermee bezig',
      omschrijving: 'Een inwoner kan een hulpverlener toegang geven om samen een aanvraag in te vullen, bijvoorbeeld bij schulden.',
      link: '',
      status: 'In beoordeling',
      gemeld: '2026-11-25',
    },
  ],
};
