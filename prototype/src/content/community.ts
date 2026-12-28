/**
 * TEKSTEN EN VOORBEELDDATA VAN NIVEAU 2 (de communityomgeving)
 * ------------------------------------------------------------
 * Gebaseerd op het document "Website MijnInkomen – niveau 2" van Isabella.
 * Niveau 2 is het besloten werkplatform voor communityleden: vergaderingen,
 * besluiten, acties, de stand van zaken per gemeente, de roadmap en initiatieven.
 *
 * LET OP: ALLES hieronder is VOORBEELDDATA. De namen van personen zijn verzonnen
 * (keuze Isabella: geen echte personen in het prototype).
 * Bij de echte bouw komt deze informatie uit GitHub, het CMS of de
 * website-applicatie (zie componenten.md).
 */

// ── Menu (verticaal zijmenu, keuze Isabella) ──
// Elk onderdeel heeft eigen subpagina's, zoals het menu van de NL Design
// System-website (keuze Isabella). De eerste subpagina heeft hetzelfde adres als
// het onderdeel zelf. Home en Account zijn één pagina: Home is juist een overzicht
// in één oogopslag, en Account is kort.
export const communityMenu = {
  titel: 'Communityomgeving',
  items: [
    { label: 'Home', href: '/community' },
    {
      // Survey december (José): de roadmap staat bovenaan, daarna pas de vergaderondersteuning.
      // Zoals in het document. De backlog staat er op het niveau van epics en features;
      // de user stories blijven in Jira en GitHub (feedback Vincent).
      label: 'Roadmap & backlog',
      href: '/community/roadmap',
      sub: [
        { label: 'Tijdlijn', href: '/community/roadmap' },
        { label: 'Backlog', href: '/community/roadmap/backlog' },
        // Survey december (Selmar): vragen en ideeën bij de roadmap, met een vaste statusflow
        { label: 'Vragen en ideeën', href: '/community/roadmap/vragen' },
        // Feedback Hans Eggels (december): waar GBI aan werkt, en waar je dat volgt
        { label: 'GBI-standaarden', href: '/community/roadmap/gbi' },
        { label: 'Koppeling met Jira en GitHub', href: '/community/roadmap/koppeling' },
      ],
    },
    {
      label: 'Vergaderondersteuning',
      href: '/community/vergaderingen',
      sub: [
        { label: "Agenda's", href: '/community/vergaderingen' },
        { label: 'Besluitenlogboek', href: '/community/vergaderingen/besluitenlogboek' },
        { label: 'Actielijst', href: '/community/vergaderingen/actielijst' },
      ],
    },
    {
      label: 'Stand van zaken steden',
      href: '/community/steden',
      sub: [
        { label: 'Rollen en contactpersonen', href: '/community/steden' },
        { label: 'Status per regeling', href: '/community/steden/regelingen' },
        { label: 'Voorwaarden voor deelname', href: '/community/steden/voorwaarden' },
      ],
    },
    {
      // Keuze Isabella: alleen "Initiatieven" (in het document: Initiatieven & innovaties).
      // Een innovatie is hier ook een initiatief, dus één woord is duidelijker.
      label: 'Initiatieven',
      href: '/community/initiatieven',
      sub: [
        { label: 'Ingediende initiatieven', href: '/community/initiatieven' },
        { label: 'Zo beoordelen we', href: '/community/initiatieven/beoordeling' },
        // Zelfde naam als op niveau 1 (heuristische evaluatie A-03)
        { label: 'Initiatief melden', href: '/community/initiatieven/melden' },
      ],
    },
    // Account staat los onderaan (keuze Isabella: de naam staat niet meer in de kop)
    {
      label: 'Account',
      href: '/community/account',
      apart: true,
      sub: [
        { label: 'Mijn gegevens', href: '/community/account' },
        { label: 'Wijziging aanvragen', href: '/community/account/aanvragen' },
        { label: 'Inloggen en beveiliging', href: '/community/account/beveiliging' },
      ],
    },
    // Instellingen: een eigen onderdeel tussen Account en Hulp (17 december, keuze Isabella).
    // Het zijn geen accountgegevens maar hoe je de website wilt zien en hoe vaak je mail krijgt.
    { label: 'Instellingen', href: '/community/instellingen' },
    // Hulp: de handleiding per onderdeel, onderaan bij Account (review 10 december)
    { label: 'Hulp', href: '/community/hulp' },
  ],
};

export const prototypeMelding =
  'Dit is een prototype. Sommige informatie is daarom niet actueel.';

// ── De ingelogde gebruiker (voorbeeld) ──
// Rolgericht (document niveau 2, uitgangspunten): elke rol ziet op Home andere
// snelkoppelingen, overleggen en acties. In het prototype ben je altijd de eerste
// gebruiker (Sanne, informatieanalist in Utrecht); de andere rollen laten zien hoe het per rol
// kan verschillen. Alle personen zijn verzonnen.
export type RolId = 'po' | 'programmamanager' | 'stuurgroep' | 'ontwikkelaar' | 'beleidsadviseur';

export type Gebruiker = {
  id: RolId;
  voornaam: string;
  naam: string;
  rol: string;
  gemeente: Gemeente | 'Programmateam';
  email: string;
  /** Telefoonnummer, dat je zelf kunt wijzigen (keuze Isabella) */
  telefoon: string;
  lidSinds: string;
  /** Welke overleggen deze rol bijwoont (id's uit `overleggen`) */
  overleggen: string[];
  /** Ziet deze rol ook alle landelijke acties? */
  landelijk: boolean;
  /** Snelkoppelingen op Home */
  snelNaar: { label: string; href: string }[];
};

export const voorbeeldGebruikers: Gebruiker[] = [
  {
    id: 'po',
    voornaam: 'Sanne',
    naam: 'Sanne de Vries',
    // Verzonnen gebruiker uit Utrecht (informatieanalist).
    // Een informatieanalist uit iedere gemeente zit in team analyse (Governance MijnInkomen).
    rol: 'Informatieanalist',
    gemeente: 'Utrecht',
    email: 's.devries@voorbeeld.nl',
    telefoon: '06 12 34 56 78',
    lidSinds: '2024',
    // Een informatieanalist schuift aan bij het PO-overleg (team analyse)
    overleggen: ['po-overleg', 'community'],
    landelijk: false,
    snelNaar: [
      { label: 'Actielijst', href: '/community/vergaderingen/actielijst' },
      { label: 'Tijdlijn van de roadmap', href: '/community/roadmap' },
      { label: 'Status per regeling', href: '/community/steden/regelingen' },
    ],
  },
  {
    id: 'programmamanager',
    voornaam: 'Mark',
    naam: 'Mark Visser',
    rol: 'Programmamanager',
    gemeente: 'Programmateam',
    email: 'm.visser@voorbeeld.nl',
    telefoon: '06 23 45 67 89',
    lidSinds: '2024',
    overleggen: ['stuurgroep', 'po-overleg', 'community'],
    landelijk: true,
    snelNaar: [
      { label: 'Actielijst', href: '/community/vergaderingen/actielijst' },
      { label: 'Besluitenlogboek', href: '/community/vergaderingen/besluitenlogboek' },
      { label: 'Ingediende initiatieven', href: '/community/initiatieven' },
    ],
  },
  {
    id: 'stuurgroep',
    voornaam: 'Ingrid',
    naam: 'Ingrid Hoekstra',
    rol: 'Lid van de stuurgroep',
    gemeente: 'Den Haag',
    email: 'i.hoekstra@voorbeeld.nl',
    telefoon: '06 34 56 78 90',
    lidSinds: '2024',
    overleggen: ['stuurgroep', 'community'],
    landelijk: false,
    snelNaar: [
      { label: 'Ingediende initiatieven', href: '/community/initiatieven' },
      { label: 'Besluitenlogboek', href: '/community/vergaderingen/besluitenlogboek' },
      { label: 'Rollen en contactpersonen', href: '/community/steden' },
    ],
  },
  {
    id: 'ontwikkelaar',
    voornaam: 'Daan',
    naam: 'Daan Smit',
    rol: 'Ontwikkelaar',
    gemeente: 'Den Haag',
    email: 'd.smit@voorbeeld.nl',
    telefoon: '06 45 67 89 01',
    lidSinds: '2025',
    overleggen: ['po-overleg'],
    landelijk: false,
    snelNaar: [
      { label: 'Tijdlijn van de roadmap', href: '/community/roadmap' },
      { label: 'Koppeling met Jira en GitHub', href: '/community/roadmap/koppeling' },
      { label: 'Ingediende initiatieven', href: '/community/initiatieven' },
    ],
  },
  {
    id: 'beleidsadviseur',
    voornaam: 'Noor',
    naam: 'Noor Bakker',
    rol: 'Beleidsadviseur',
    gemeente: 'Amsterdam',
    email: 'n.bakker@voorbeeld.nl',
    telefoon: '06 56 78 90 12',
    lidSinds: '2025',
    overleggen: ['community'],
    landelijk: false,
    snelNaar: [
      { label: 'Status per regeling', href: '/community/steden/regelingen' },
      { label: 'Rollen en contactpersonen', href: '/community/steden' },
      { label: 'Agenda', href: '/community/vergaderingen' },
    ],
  },
];

/** Welke acties horen bij deze gebruiker? Van hem/haar, van de eigen gemeente, of (bij landelijk) alle landelijke */
export const isMijnActie = (g: Gebruiker, a: { eigenaar: string; eigenaarId?: string; gemeente: string; soort: string }) =>
  a.eigenaarId === g.id || a.eigenaar === g.naam || a.gemeente === g.gemeente || (g.landelijk && a.soort === 'Landelijk');

/** Ben jij zelf de eigenaar van deze actie? Alleen dan kun je hem bijwerken (keuze Isabella) */
export const isEigenaar = (g: Gebruiker, a: { eigenaar: string; eigenaarId?: string }) =>
  a.eigenaarId === g.id || a.eigenaar === g.naam;

// ── ACCOUNT (staat los onderaan in het zijmenu) ──
// Keuze Isabella: je naam, e-mailadres en telefoonnummer wijzig je zelf. Voor al het andere doe
// je een aanvraag bij beheer, en beheer beslist of de wijziging mag.
export const account = {
  titel: 'Account',
  gegevensTitel: 'Mijn gegevens',
  gegevensTekst: 'Hier zie je je gegevens in de communityomgeving. Je naam, e-mailadres en telefoonnummer wijzig je zelf met de knop Wijzigen. Zo kloppen je gegevens altijd.',
  aanvragenTitel: 'Wijziging aanvragen',
  aanvragenTekst: 'Sommige gegevens kun je niet zelf wijzigen, zoals je functie, je gemeente of de app voor je inlogcode. Die wijziging vraag je hier aan. Beheer controleert of de wijziging mag en laat het je per e-mail weten.',
  aanvragenKnop: 'Aanvraag versturen',
  aanvragenBevestiging:
    'Je aanvraag is verstuurd naar beheer. Je krijgt een e-mail als beheer je aanvraag heeft bekeken. Dit is een prototype: er is niets echt verstuurd.',
  beveiligingTitel: 'Inloggen en beveiliging',
  beveiligingTekst: 'Zo log je in, en zo blijft de communityomgeving veilig.',
  // Review 10 december (vraag Isabella: waar is dit goed voor?): uitleggen waarom, en wat je doet als er iets verandert
  beveiligingStappenTitel: 'Zo log je in',
  beveiligingStappen: [
    'Je e-mailadres van je werk.',
    'Je wachtwoord.',
    'Een code van 6 cijfers uit een app op je telefoon, bijvoorbeeld Microsoft Authenticator. De code verandert elke 30 seconden.',
  ],
  beveiligingWaaromTitel: 'Waarom ook een code van je telefoon?',
  beveiligingWaarom:
    'In de communityomgeving staan gegevens die niet openbaar zijn, zoals besluiten en contactgegevens. Lekt je wachtwoord uit, dan kan iemand anders daar niet zomaar bij: hij heeft ook jouw telefoon nodig. Dit heet tweestapsverificatie.',
  beveiligingWatAlsTitel: 'Wat als …',
  beveiligingWatAls: [
    {
      titel: 'Je een nieuwe telefoon hebt',
      tekst: 'De codes komen uit de app op je oude telefoon. Zet de app over naar je nieuwe telefoon voordat je de oude weggeeft. Lukt dat niet? Vraag beheer om het opnieuw in te stellen.',
    },
    {
      titel: 'Je telefoon kwijt is',
      tekst: 'Vraag beheer zo snel mogelijk om je telefoon los te koppelen. Dan kan niemand anders ermee inloggen.',
    },
    {
      titel: 'Je je wachtwoord vergeten bent',
      tekst: 'Vraag beheer om een nieuw wachtwoord. Je krijgt dan een mail om het zelf in te stellen.',
    },
  ],
  beveiligingAanvragen: 'Beheer vragen',
  beveiligingPrototype: 'Prototype: hier hoef je niet echt in te loggen.',
};

export type Gemeente = 'Den Haag' | 'Utrecht' | 'Amsterdam' | "'s-Hertogenbosch" | 'Enschede' | 'Lelystad';
export const alleGemeenten: Gemeente[] = ['Den Haag', 'Utrecht', 'Amsterdam', "'s-Hertogenbosch", 'Enschede', 'Lelystad'];

// ── 1. HOME ──
export const home = {
  welkom: 'Welkom',
  // Keuze Isabella: elke intro zegt kort wat je op de pagina ziet en wat je eraan hebt
  tekst: 'Hier zie je in één oogopslag wat er speelt: het nieuws, je volgende overleggen en je acties. Zo weet je snel wat er voor jou klaarstaat.',
  highlightsTitel: 'Laatste nieuws uit de samenwerking',
  // Keuze Isabella: een levendiger homepage, alleen in groen. Twee kerncijfers in de welkomstbalk.
  statActies: 'Open acties',
  statActiesLink: 'Naar je acties',
  statOverleg: 'Volgend overleg',
  statOverlegLink: 'Naar de agenda',
  nieuw: 'Nieuw',
  overlegTitel: 'Eerstvolgende overleggen',
  overlegLink: 'Naar de agenda',
  actiesTitel: 'Mijn acties',
  // Keuze Isabella: je laatst bekeken pagina's, niet je functie. Nog niets bekeken? Dan handige pagina's om te beginnen.
  snelTitel: 'Verder waar je was',
  snelTekstStart: 'Nog niets bekeken? Begin bijvoorbeeld hier.',
  actiesLink: 'Alle acties',
  besluitenTitel: 'Laatste besluiten',
  besluitenLink: 'Naar het besluitenlogboek',
  // Survey december: 4 van de 7 willen op Home zien wat er verandert in de roadmap
  roadmapTitel: 'Veranderd in de roadmap',
  roadmapLink: 'Naar de Tijdlijn',
  roadmapVoorbeeld: 'Voorbeeld: straks komt dit uit Jira en GitHub.',
};

export const highlights = [
  { datum: '2026-10-30', titel: 'Sprint 3 opgeleverd', tekst: 'De nieuwe statuspagina voor inwoners staat klaar om te testen.' },
  // Check december: gelijkgetrokken met het Jaarplan 2027 (Amsterdam in de stuurgroep sinds augustus, Utrecht live sinds juni)
  { datum: '2026-08-28', titel: 'Amsterdam in de stuurgroep', tekst: 'Amsterdam financiert mee en zit nu in de stuurgroep. Het doel is medio 2027 live met ALO.' },
  { datum: '2026-06-01', titel: 'ALO live in Utrecht', tekst: 'Inwoners van Utrecht vragen algemene bijstand nu aan via MijnInkomen.' },
];

// ── 2. VERGADERINGEN ──
export type Overleg = 'Stuurgroepoverleg' | 'Product Owner-overleg' | 'Community-sessie';

export const vergaderingen = {
  // Naam uit het document voor niveau 2 (keuze Isabella)
  titel: 'Vergaderondersteuning',
  tekst: 'De vaste overleggen met hun agenda, alle besluiten en de openstaande acties op één plek.',
  agendaTitel: "Agenda's",
  // Survey december (José): hier alleen de activiteiten van de community
  agendaTekst: 'De overleggen van de MijnInkomen-community en wat er op de agenda staat. Klik op een overleg voor meer informatie.',
  agendaGebruikers: 'Werk je met MijnInkomen in je gemeente? Releasenotes, uitleg en hulp bij het invoeren staan op een aparte website voor gebruikers. Die website is er nog niet. Zodra hij er is, staat hier de link.',
  besluitenTitel: 'Besluitenlogboek',
  // Feedback 25 november: je kunt hier ook zelf een besluit toevoegen
  besluitenTekst: 'Alle besluiten uit de overleggen op één plek. Zo hoef je niet te zoeken in losse notulen.',
  actiesTitel: 'Actielijst',
  // Feedback 25 november: de actielijst moet echt gericht zijn op de community
  actiesTekst: 'Wie wat doet na de overleggen, en wanneer het klaar moet zijn. Voor de hele MijnInkomen-community.',
};

/**
 * De vaste overleggen. Elk overleg heeft een vast ritme (herhaling), zodat de
 * agenda zelf uitrekent wanneer het overleg is (voorbeelddata).
 * - 'nde-weekdag': bijv. elke 2e donderdag van de maand (eventueel alleen in bepaalde maanden)
 * - 'om-de-twee-weken': vanaf een startdatum, elke twee weken op dezelfde dag
 */
export type Herhaling =
  | { soort: 'nde-weekdag'; n: number; weekdag: number; maanden?: number[] }
  | { soort: 'om-de-twee-weken'; start: string };

export const overleggen: {
  id: string;
  naam: Overleg;
  kort: string;
  wie: string;
  hoeVaak: string;
  tijd: string;
  waar: string;
  herhaling: Herhaling;
  agenda: string[];
}[] = [
  {
    id: 'stuurgroep',
    naam: 'Stuurgroepoverleg',
    kort: 'Stuurgroep',
    wie: 'Vertegenwoordigers van de gemeenten en het programmateam',
    hoeVaak: 'Elke maand, op de tweede donderdag',
    tijd: '10.00–11.30 uur',
    waar: 'Online',
    // weekdag: 0 = zondag, 1 = maandag … 4 = donderdag
    herhaling: { soort: 'nde-weekdag', n: 2, weekdag: 4 },
    agenda: [
      'Opening en vaststellen agenda',
      'Besluiten en acties vorige keer',
      'Voortgang roadmap',
      'Nieuwe initiatieven ter beoordeling',
      'Financiën',
      'Rondvraag',
    ],
  },
  {
    id: 'po-overleg',
    naam: 'Product Owner-overleg',
    kort: 'PO-overleg',
    wie: 'De Product Owners van de gemeenten',
    hoeVaak: 'Elke twee weken, op dinsdag',
    tijd: '14.00–15.00 uur',
    waar: 'Online',
    herhaling: { soort: 'om-de-twee-weken', start: '2026-11-17' },
    agenda: [
      'Wat is er opgeleverd?',
      'Wat staat er in de volgende sprint?',
      'Knelpunten per gemeente',
      'Afspraken over de backlog',
    ],
  },
  {
    id: 'community',
    naam: 'Community-sessie',
    kort: 'Community',
    wie: 'Alle communityleden',
    hoeVaak: 'Elk kwartaal, op de vierde woensdag',
    tijd: '15.00–16.30 uur',
    waar: 'Utrecht en online',
    // maanden: 1 = januari … 12 = december
    herhaling: { soort: 'nde-weekdag', n: 4, weekdag: 3, maanden: [2, 5, 8, 11] },
    agenda: ['Nieuws uit de samenwerking', 'Demo van nieuwe functies', 'Ervaringen delen per gemeente', 'Vragen en ideeën'],
  },
];

export type OverlegMoment = { datum: string; overleg: (typeof overleggen)[number] };

const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// ── Losse overleggen (survey december, Vincent: "Kan ik ook een overleg toevoegen, bijvoorbeeld een refinement?") ──
// Alleen in het prototype: een eenmalig overleg dat iemand zelf in de agenda zet. Na verversen is het weg.
export const losseOverleggen: OverlegMoment[] = [];
let losVolgnummer = 1;
export function voegOverlegToe(o: { naam: string; datum: string; tijd: string; waar: string; wie: string; waarover: string }) {
  losseOverleggen.push({
    datum: o.datum,
    overleg: {
      id: `los-${losVolgnummer++}`,
      naam: o.naam as Overleg,
      kort: o.naam,
      wie: o.wie,
      hoeVaak: 'Eenmalig',
      tijd: o.tijd,
      waar: o.waar,
      herhaling: { soort: 'nde-weekdag', n: 1, weekdag: 1, maanden: [] },
      agenda: o.waarover ? [o.waarover] : ['De agenda volgt'],
    },
  });
}
export const isLosOverleg = (id: string) => id.startsWith('los-');

/** Alle overlegmomenten van datum `van` tot en met `tot` (beide 'JJJJ-MM-DD'), op datum gesorteerd */
export function overlegMomenten(van: string, tot: string): OverlegMoment[] {
  const begin = new Date(`${van}T12:00:00`);
  const eind = new Date(`${tot}T12:00:00`);
  const momenten: OverlegMoment[] = losseOverleggen.filter((m) => m.datum >= van && m.datum <= tot);
  for (const overleg of overleggen) {
    const h = overleg.herhaling;
    if (h.soort === 'om-de-twee-weken') {
      const d = new Date(`${h.start}T12:00:00`);
      // terug naar een datum vóór het begin, in stappen van twee weken
      while (d > begin) d.setDate(d.getDate() - 14);
      for (; d <= eind; d.setDate(d.getDate() + 14)) {
        if (d >= begin) momenten.push({ datum: naarIso(d), overleg });
      }
    } else {
      const maand = new Date(begin.getFullYear(), begin.getMonth(), 1, 12);
      for (; maand <= eind; maand.setMonth(maand.getMonth() + 1)) {
        if (h.maanden && !h.maanden.includes(maand.getMonth() + 1)) continue;
        const d = new Date(maand);
        const verschil = (h.weekdag - d.getDay() + 7) % 7;
        d.setDate(1 + verschil + (h.n - 1) * 7);
        if (d >= begin && d <= eind) momenten.push({ datum: naarIso(d), overleg });
      }
    }
  }
  return momenten.sort((x, y) => x.datum.localeCompare(y.datum));
}

/** De eerstvolgende `aantal` overleggen vanaf vandaag */
export function volgendeOverleggen(aantal: number): OverlegMoment[] {
  const vandaag = new Date();
  const over = new Date(vandaag);
  over.setMonth(over.getMonth() + 4);
  return overlegMomenten(naarIso(vandaag), naarIso(over)).slice(0, aantal);
}

export type BesluitStatus = 'Besloten' | 'In uitvoering' | 'Uitgevoerd' | 'Uitgesteld';
export const besluitStatussen: BesluitStatus[] = ['Besloten', 'In uitvoering', 'Uitgevoerd', 'Uitgesteld'];

export const besluiten: { datum: string; besluit: string; overleg: Overleg; gemeenten: Gemeente[] | 'Alle'; status: BesluitStatus }[] = [
  // Voorbeeld voor "Bereid mijn overleg voor" (PO-overleg van 1 december)
  { datum: '2026-12-01', besluit: 'Elke gemeente test de nieuwe statuspagina voor inwoners vóór 15 januari.', overleg: 'Product Owner-overleg', gemeenten: 'Alle', status: 'In uitvoering' },
  // Uit het voorbeeldverslag van 12 november (zie pages/community/verslagen.ts)
  { datum: '2026-11-12', besluit: 'De jaarplanning voor 2027 wordt in januari vastgesteld.', overleg: 'Stuurgroepoverleg', gemeenten: 'Alle', status: 'Besloten' },
  { datum: '2026-11-12', besluit: 'Nieuwe initiatieven worden voortaan elk kwartaal beoordeeld.', overleg: 'Stuurgroepoverleg', gemeenten: 'Alle', status: 'In uitvoering' },
  { datum: '2026-10-15', besluit: 'Enschede en Lelystad krijgen een kennismakingsgesprek over deelname.', overleg: 'Stuurgroepoverleg', gemeenten: ['Enschede', 'Lelystad'], status: 'In uitvoering' },
  { datum: '2026-10-15', besluit: 'Het basisproces bijzondere bijstand wordt de standaard voor alle gemeenten.', overleg: 'Stuurgroepoverleg', gemeenten: 'Alle', status: 'In uitvoering' },
  { datum: '2026-10-08', besluit: 'Epics en features houden we bij in Jira; de code en de wijzigingen staan in GitHub.', overleg: 'Product Owner-overleg', gemeenten: 'Alle', status: 'In uitvoering' },
  { datum: '2026-09-24', besluit: 'De bijdrage per gemeente voor 2027 is vastgesteld.', overleg: 'Stuurgroepoverleg', gemeenten: 'Alle', status: 'Besloten' },
  { datum: '2026-09-03', besluit: 'De proef met één aanvraagformulier voor meerdere regelingen schuift op naar 2027.', overleg: 'Community-sessie', gemeenten: ['Den Haag', 'Utrecht'], status: 'Uitgesteld' },
  { datum: '2026-05-14', besluit: 'ALO gaat op 1 juni live in Utrecht.', overleg: 'Product Owner-overleg', gemeenten: ['Utrecht'], status: 'Uitgevoerd' },
];

export type ActieStatus = 'Open' | 'In behandeling' | 'Afgerond';
export const actieStatussen: ActieStatus[] = ['Open', 'In behandeling', 'Afgerond'];

export const acties: {
  actie: string;
  eigenaar: string;
  /** Id van de gebruiker die eigenaar is (blijft kloppen als iemand zijn naam wijzigt) */
  eigenaarId?: string;
  /** Laatste opmerking van de eigenaar bij het bijwerken (keuze Isabella) */
  opmerking?: string;
  /** Uit welk overleg de actie komt (feedback 25 november: acties horen bij het verslag) */
  overleg?: Overleg;
  /** Bij welk besluit de actie hoort (survey december: "actie bijzetten, ook bij besluiten") */
  besluit?: string;
  gemeente: Gemeente | 'Alle';
  soort: 'Landelijk' | 'Lokaal';
  streefdatum: string;
  status: ActieStatus;
}[] = [
  // Voorbeeld voor "Bereid mijn overleg voor": een actie van Sanne uit het PO-overleg van 1 december
  { actie: 'Testscenario’s voor de statuspagina delen met team analyse', eigenaar: 'Sanne de Vries', eigenaarId: 'po', overleg: 'Product Owner-overleg', gemeente: 'Utrecht', soort: 'Lokaal', streefdatum: '2026-12-14', status: 'In behandeling' },
  // Uit het voorbeeldverslag van 12 november (zie pages/community/verslagen.ts)
  { actie: 'Concept-jaarplanning 2027 delen met de stuurgroep', eigenaar: 'Programmateam', overleg: 'Stuurgroepoverleg', besluit: 'De jaarplanning voor 2027 wordt in januari vastgesteld.', gemeente: 'Alle', soort: 'Landelijk', streefdatum: '2026-12-18', status: 'In behandeling' },
  { actie: 'Initiatieven van het afgelopen kwartaal klaarzetten voor beoordeling', eigenaar: 'Programmateam', overleg: 'Stuurgroepoverleg', gemeente: 'Alle', soort: 'Landelijk', streefdatum: '2027-01-08', status: 'Open' },
  { actie: 'Feedback geven op het basisproces bijzondere bijstand', eigenaar: 'Sanne de Vries', eigenaarId: 'po', gemeente: 'Utrecht', soort: 'Lokaal', streefdatum: '2026-11-10', status: 'Open' },
  { actie: 'Export van de Jira-epics omzetten naar CSV voor GitHub', eigenaar: 'Programmateam', gemeente: 'Alle', soort: 'Landelijk', streefdatum: '2026-11-14', status: 'In behandeling' },
  { actie: 'Testscenario’s ALO voor Amsterdam afronden', eigenaar: 'Fatima El Amrani', gemeente: 'Amsterdam', soort: 'Lokaal', streefdatum: '2026-11-21', status: 'Open' },
  { actie: 'Koppeling met de leverancier van de Stadspas testen', eigenaar: 'Sanne de Vries', eigenaarId: 'po', gemeente: 'Utrecht', soort: 'Lokaal', streefdatum: '2026-11-28', status: 'In behandeling' },
  { actie: 'Koppeling Jira–GitHub controleren na de mislukte synchronisatie', eigenaar: 'Daan Smit', gemeente: 'Alle', soort: 'Landelijk', streefdatum: '2026-11-27', status: 'In behandeling' },
  { actie: 'Privacytoets (DPIA) voor Bbz bijwerken', eigenaar: 'Pieter Bakker', gemeente: 'Den Haag', soort: 'Lokaal', streefdatum: '2026-12-05', status: 'Open' },
  { actie: 'Kennismakingsgesprek met Enschede plannen', eigenaar: 'Programmateam', gemeente: 'Enschede', soort: 'Landelijk', streefdatum: '2026-11-07', status: 'Afgerond' },
  { actie: 'Begroting 2027 delen met alle gemeenten', eigenaar: 'Programmateam', gemeente: 'Alle', soort: 'Landelijk', streefdatum: '2026-10-30', status: 'Afgerond' },
];

// ── 3. STAND VAN ZAKEN STEDEN ──
export const steden = {
  titel: 'Stand van zaken steden',
  tekst: 'Welke gemeenten meedoen, wie de mensen achter MijnInkomen zijn, welke regelingen ze gebruiken en wat deelname vraagt.',
  // Feedback Vincent: rollen en contactpersonen samen in één overzicht per gemeente
  rollenTitel: 'Rollen en contactpersonen',
  rollenTekst: 'Welke gemeenten meedoen, in welke rol, en bij wie je terechtkunt.',
  gemeentenTitel: 'Deelnemende gemeenten',
  // Survey december (José): de governance als plaatje
  organisatieTitel: 'Zo is de samenwerking georganiseerd',
  mensenTitel: 'Wie is wie',
  mensenTekst: 'De mensen die meedoen of meedenken in de samenwerking, per gemeente en daarbuiten.',
  leveranciersTitel: 'Leveranciers',
  leveranciersTekst: 'Deze bedrijven leveren de software waar MijnInkomen op draait. Je ziet ze ook terug in de roadmap.',
  // Feedback 25 november: hoe werk je dit overzicht bij?
  bijwerkenTekst: 'Je eigen gegevens wijzig je zelf bij Account. De rol van een gemeente verandert alleen na een besluit van de stuurgroep.',
  privacy: 'De e-mailadressen staan er met toestemming van de mensen zelf (survey december) en van de opdrachtgever.',
  ookBetrokken: 'Ook betrokken',
  // Document Fares Kamel (Public Lab): Aanvaardvoorwaarden deelname MijnInkomen (concept)
  voorwaardenTitel: 'Voorwaarden voor deelname',
  // Survey december (José en Selmar): minder dwingend, en voorlopig houden op de zeven stappen
  voorwaardenTekst: 'Meedoen is maatwerk. Voorlopig werken we met zeven stappen. De rest is een eerste opzet: we willen ook flexibel blijven.',
  // Feedback Vincent: de status van elke regeling per gemeente
  regelingenTitel: 'Status per regeling',
  // José Korwa (28 december): alle regelingen in MijnInkomen zijn landelijke regelingen
  regelingenTekst: 'Hier zie je per gemeente hoe ver elke regeling is. Zo zie je welke gemeente al ervaring heeft, en aan wie je iets kunt vragen. Alle regelingen in MijnInkomen zijn landelijke regelingen.',
};

// Feedback Vincent (24 november): alle stakeholders erin, uit zijn stakeholderanalyse.
// Keuze Isabella: alleen de rollen die relevant zijn voor de communityomgeving.
// Rollen van gemeenten volgen het document "Aanvaardvoorwaarden deelname MijnInkomen"
// (Fares Kamel) en de Governance MijnInkomen (Selmar van Egmond).
// Privacy: in het prototype staan geen e-mailadressen of telefoonnummers van echte mensen.
// Survey december (Selmar en José): stuurgroep = de G3 plus één vertegenwoordiger van de kleinere gemeenten
export type Deelname = 'Meefinancierende stad' | 'Gebruikende gemeente' | 'Kandidaat-lid' | 'In aantocht';

export const deelnameUitleg: Record<Deelname, string> = {
  'Meefinancierende stad': 'Financiert de ontwikkeling mee en zit in de stuurgroep (Den Haag, Utrecht en Amsterdam). Beslist over roadmap, budget en planning.',
  'Gebruikende gemeente': 'Gebruikt MijnInkomen en betaalt mee, maar zit niet zelf in de stuurgroep.',
  'Kandidaat-lid': 'Wil MijnInkomen gaan gebruiken en draagt er al aan bij, bijvoorbeeld met een pilot.',
  'In aantocht': 'Oriënteert zich op deelname. Nog geen afspraken.',
};

export const deelnemers: { gemeente: Gemeente; rol: Deelname; wat: string; teBevestigen?: boolean }[] = [
  { gemeente: 'Den Haag', rol: 'Meefinancierende stad', wat: 'Gebruikt MijnInkomen voor ALO, Bbz en de Stadspas. Bijzondere bijstand wordt gebouwd.' },
  { gemeente: 'Utrecht', rol: 'Meefinancierende stad', wat: 'Live met ALO sinds juni 2026. Bijzondere bijstand, Bbz en de U-pas worden onderzocht.' },
  { gemeente: 'Amsterdam', rol: 'Meefinancierende stad', wat: 'Financiert mee en zit sinds augustus 2026 in de stuurgroep. Wil medio 2027 live met ALO.' },
  { gemeente: "'s-Hertogenbosch", rol: 'Kandidaat-lid', wat: 'Doet een GBI-pilot voor ALO met een koppeling op CiVision, ook voor andere kleinere gemeenten.' },
  { gemeente: 'Enschede', rol: 'In aantocht', wat: 'Oriënteert zich, samen met Dimpact (PodiumD).', teBevestigen: true },
  { gemeente: 'Lelystad', rol: 'In aantocht', wat: 'Oriënteert zich op deelname.', teBevestigen: true },
];

/** Stakeholders uit de stakeholderanalyse van Vincent van Beek (alleen relevante rollen) */
export type Stakeholder = { naam: string; rol: string; organisatie: string; gemeente?: Gemeente; groep: 'gemeente' | 'programma' | 'expert' };
export const stakeholders: Stakeholder[] = [
  { naam: 'Selmar van Egmond', rol: 'Product owner en programmamanager landelijke samenwerking MijnInkomen', organisatie: 'Gemeente Den Haag', gemeente: 'Den Haag', groep: 'gemeente' },
  // José Korwa (28 december): geen product owner bij Utrecht, maar implementatiemanager MijnInkomen, intergemeentelijk
  { naam: 'José Korwa', rol: 'Implementatiemanager MijnInkomen (intergemeentelijk)', organisatie: 'MijnInkomen-samenwerking', groep: 'programma' },
  { naam: 'Hans Eggels', rol: 'Informatiearchitect', organisatie: 'Gemeente Amsterdam', gemeente: 'Amsterdam', groep: 'gemeente' },
  // José Korwa (28 december): Joris Pekel is productmanager bij Amsterdam. Zijn e-mailadres nog niet: daar is hij nog niet over gesproken.
  { naam: 'Joris Pekel', rol: 'Productmanager', organisatie: 'Gemeente Amsterdam', gemeente: 'Amsterdam', groep: 'gemeente' },
  { naam: 'Carl van der Pol', rol: 'Projectmanager pilot MijnInkomen (ALO)', organisatie: "Gemeente 's-Hertogenbosch", gemeente: "'s-Hertogenbosch", groep: 'gemeente' },
  { naam: 'Denise Fresen-van den Brink', rol: 'Programmamanager dienstverlening (PodiumD)', organisatie: 'Gemeente Enschede', gemeente: 'Enschede', groep: 'gemeente' },
  { naam: 'Gert van Norel', rol: 'Adviseur inkomen', organisatie: 'Gemeente Enschede', gemeente: 'Enschede', groep: 'gemeente' },
  { naam: 'Vincent van Beek', rol: 'Begeleider vanuit de samenwerking en opdrachtgever van het Public Lab', organisatie: 'MijnInkomen-samenwerking', groep: 'programma' },
  { naam: 'Paul Ruijgrok', rol: 'Expert inkomensdomein en Gemeentelijke Basis Inrichting (GBI)', organisatie: 'Inforu', groep: 'expert' },
];

/** Leveranciers (uit de stakeholderanalyse en de roadmap) */
export const leveranciers: { naam: string; wat: string }[] = [
  { naam: 'Ritense', wat: 'Zaakafhandeling (GZAC / Valtimo)' },
  { naam: 'Wigo4it', wat: 'Kernsysteem Socrates' },
  { naam: 'Maykin Media', wat: 'OpenFormulieren' },
  { naam: 'Centric', wat: 'Kernsysteem Suite4 Inkomen' },
  { naam: 'Worth', wat: 'Applicatiepartner' },
  { naam: 'Patroon B', wat: 'Applicatiepartner' },
];

// Feedback Vincent: vier statussen per regeling
export type RegelingStatus = 'In gebruik' | 'In ontwikkeling' | 'In onderzoek' | 'Niet in gebruik';
export const regelingStatussen: { status: RegelingStatus; uitleg: string }[] = [
  { status: 'In gebruik', uitleg: 'Inwoners gebruiken de regeling al in MijnInkomen.' },
  { status: 'In ontwikkeling', uitleg: 'De regeling wordt gebouwd of getest.' },
  { status: 'In onderzoek', uitleg: 'De gemeente onderzoekt of en hoe ze de regeling gaat gebruiken.' },
  { status: 'Niet in gebruik', uitleg: 'De gemeente gebruikt deze regeling (nog) niet in MijnInkomen.' },
];

// Bron: Roadmap MijnInkomen 2026–2028 (Vincent van Beek): ALO in Den Haag en Utrecht; Stadspas, Bbz en
// bijzondere bijstand nu alleen in Den Haag. Impactanalyses (Excel roadmap): bijzondere bijstand, Bbz en
// U-pas voor Utrecht, BB Pro met Amsterdam. Pilot ALO in 's-Hertogenbosch.
export const regelingen = ['ALO', 'Bbz', 'Stadspas', 'Bijzondere bijstand'] as const;
export const regelingUitleg: Record<(typeof regelingen)[number], string> = {
  ALO: 'aanvraag levensonderhoud (bijstand)',
  Bbz: 'bijstand voor zelfstandigen',
  Stadspas: 'korting voor inwoners met een laag inkomen (in Utrecht: U-pas)',
  'Bijzondere bijstand': 'geld voor kosten die je echt moet maken',
};

/** Per gemeente de status van elke regeling (in dezelfde volgorde als `regelingen`) */
export const regelingenPerGemeente: Record<Gemeente, RegelingStatus[]> = {
  'Den Haag': ['In gebruik', 'In gebruik', 'In gebruik', 'In ontwikkeling'],
  Utrecht: ['In gebruik', 'In onderzoek', 'In onderzoek', 'In onderzoek'],
  Amsterdam: ['In ontwikkeling', 'Niet in gebruik', 'Niet in gebruik', 'In onderzoek'],
  "'s-Hertogenbosch": ['In ontwikkeling', 'Niet in gebruik', 'Niet in gebruik', 'Niet in gebruik'],
  Enschede: ['Niet in gebruik', 'Niet in gebruik', 'Niet in gebruik', 'Niet in gebruik'],
  Lelystad: ['Niet in gebruik', 'Niet in gebruik', 'Niet in gebruik', 'Niet in gebruik'],
};

// ── 4. ROADMAP & BACKLOG ──
export const roadmap = {
  titel: 'Roadmap & backlog',
  // Feedback Vincent: alleen epics en features, de user stories blijven in Jira en GitHub
  // Feedback Vincent (24 november): alle epics uit de roadmap-Excel, per ontwikkellijn (herkenning)
  // December (Isabella): geen uitleg tussen haakjes; het woord "epic" heeft al een uitleg als je erop klikt (woordenlijst)
  tekst: 'Wat MijnInkomen gaat bouwen, en wanneer. Klik op een epic voor meer informatie.',
  bron: 'Bron: roadmap MijnInkomen van Vincent van Beek (Excel, versie 15 mei 2026). De features en user stories staan in Jira en GitHub.',
  tijdlijnTitel: 'Tijdlijn',
  // Feedback Vincent (24 november): alle epics uit de Jira-export. Keuze Isabella: als eigen pagina
  // "Backlog", want dat is de backlog uit "Roadmap & backlog".
  backlogTitel: 'Backlog',
  backlogTekst: 'Alle epics uit Jira, en hoe ver ze zijn. Klik op een epic voor meer informatie.',
  backlogBron: 'Bron: export uit Jira (project TIO, november 2026). De user stories staan in Jira.',
  fasenTitel: 'Wat betekenen de fasen?',
  synclogTitel: 'Koppeling met Jira en GitHub',
  synclogTekst: 'Hier zie je wanneer de roadmap voor het laatst is bijgewerkt vanuit Jira en GitHub. Zo weet je of je naar de nieuwste planning kijkt.',
};

/**
 * Feedback 25 november (kennisdelingssessie):
 * - "Feedback op roadmap: wil graag high-level de thema's zien"
 * - "Wat er nog niet is, is de doelen van de jaarplanning opnemen"
 * Keuze Isabella: bovenaan de Tijdlijn eerst de doelen van het jaar en de thema's op hoofdlijnen,
 * daarna pas alle epics. De thema's zijn een indeling van de ontwikkellijnen uit de Excel.
 * De doelen en de indeling zijn een voorstel: ze moeten nog worden bevestigd met de jaarplanning.
 */
export const roadmapHoofdlijnen = {
  doelenTitel: 'Doelen voor 2027',
  doelenTekst: 'Dit willen we als MijnInkomen in 2027 bereiken. Elk thema hieronder draagt bij aan deze doelen.',
  themasTitel: "Thema's",
  themasTekst: 'De ontwikkellijnen uit de roadmap, samengevat in vijf thema\'s. Onder de thema\'s zie je alle epics per ontwikkellijn.',
  bron: "De doelen komen uit het Jaarplan MijnInkomen 2027 (versie 1.0, 10 december 2026). De indeling in thema's is een voorstel.",
};

// Bron: Jaarplan MijnInkomen 2027 (versie 1.0, 10 december 2026). Survey december (José): de tijdlijn koppelen aan de jaardoelen.
export const jaardoelen: { doel: string; uitleg: string; icoon: string }[] = [
  { doel: 'ALO: 90% minder administratief werk', icoon: 'vlag', uitleg: "De consulent hoeft een aanvraag niet meer over te typen in Socrates. ALO wordt ook geschikt voor kleinere gemeenten, met een pilot in 's-Hertogenbosch." },
  { doel: 'Bijzondere bijstand: 70% minder administratief werk', icoon: 'stapel', uitleg: 'Bijzondere bijstand aanvragen via MijnInkomen gaat live, en sluit aan op Socrates.' },
  { doel: 'Wijzigingen doorgeven in MijnInkomen', icoon: 'pijl', uitleg: 'Een eerste stap: wijzigingen voor bijzondere bijstand afhandelen in MijnInkomen.' },
  { doel: 'Vijf generieke doelen', icoon: 'blokken', uitleg: 'Een pilot met AI voor bewijsstukken, wettelijke wijzigingen, een losse regelservice, Stadspas en Bbz in de bouwblokken, en herbruikbare formulieren.' },
];

export const themas: { thema: string; uitleg: string; icoon: string; lijnen: string[] }[] = [
  { thema: 'Stevige basis', icoon: 'blokken', uitleg: 'De techniek en de architectuur op orde, zodat MijnInkomen veilig en betrouwbaar werkt.', lijnen: ['Hygiëne', 'Architectuur', "API's", 'Basis'] },
  { thema: 'Nieuwe versies', icoon: 'raket', uitleg: 'Van versie 0.7 naar 1.0: één basisversie voor alle gemeenten.', lijnen: ['MijnInkomen 0.7', 'MijnInkomen 1.0', 'Baseline UT-DH'] },
  { thema: 'Meer regelingen', icoon: 'plus', uitleg: 'Meer regelingen aanvragen via MijnInkomen, en voorbereid zijn op nieuwe wetten.', lijnen: ['Xtra regelingen', 'Xtra processen', 'Participatiewet in Balans'] },
  { thema: 'Inwoner centraal', icoon: 'persoon', uitleg: 'Inwoners houden overzicht, geven wijzigingen door en loggen makkelijk in.', lijnen: ['Inzicht en regie', 'Wijzigingen', 'Toegang'] },
  { thema: 'Verder verbeteren', icoon: 'pijl', uitleg: 'Wat we leren van gebruikers, en wat nog moet worden bepaald.', lijnen: ['Doorontwikkeling', 'Nog te bepalen'] },
];

// De fasen zijn de statussen uit de Excel-roadmap van Vincent (plus "Niet doen")
export type Fase = 'Roadmap' | 'Analyse' | 'Ontwerp' | 'Realisatie' | 'Niet doen';
export const fasen: { fase: Fase; uitleg: string }[] = [
  { fase: 'Roadmap', uitleg: 'Staat op de planning, er is nog niet aan begonnen.' },
  { fase: 'Analyse', uitleg: 'We zoeken uit wat er nodig is.' },
  { fase: 'Ontwerp', uitleg: 'We bedenken hoe het eruit komt te zien en hoe het werkt.' },
  { fase: 'Realisatie', uitleg: 'Het wordt gebouwd en getest.' },
  { fase: 'Niet doen', uitleg: 'Er is besloten om dit (nu) niet te doen.' },
];

export type SyncStatus = 'Gelukt' | 'Waarschuwing' | 'Mislukt';
export const synclog: { bron: string; wat: string; wanneer: string; status: SyncStatus }[] = [
  { bron: 'GitHub – roadmap', wat: 'Status van 12 epics en 31 features bijgewerkt', wanneer: '3 november 2026, 08.00 uur', status: 'Gelukt' },
  { bron: 'GitHub – website', wat: '3 issues gevonden zonder epic', wanneer: '3 november 2026, 08.00 uur', status: 'Waarschuwing' },
  { bron: 'Jira MijnInkomen', wat: '38 epics en 104 features geëxporteerd', wanneer: '2 november 2026, 09.14 uur', status: 'Gelukt' },
  { bron: 'Jira MijnInkomen', wat: 'Geen verbinding, automatisch opnieuw geprobeerd', wanneer: '1 november 2026, 09.00 uur', status: 'Mislukt' },
];

// ── 5. INITIATIEVEN & INNOVATIES ──
export const initiatieven = {
  titel: 'Initiatieven',
  // Keuze Isabella: kort en duidelijk, één intro in plaats van twee alinea's
  tekst: 'Nieuwe ideeën uit het land, en hoe ver de beoordeling is. Je eigen initiatief werk je hier bij.',
  // December (Isabella): het verschil met Vragen en ideeën
  verschil: 'Een initiatief is een eigen project of nieuw idee, ook van buiten MijnInkomen. Heb je een vraag of idee over iets op de roadmap?',
  verschilLink: 'Ga naar Vragen en ideeën',
  backlogTitel: 'Ingediende initiatieven',
  procesTitel: 'Zo beoordelen we',
  procesTekst: 'Hier zie je welke stappen een initiatief doorloopt en waar we op letten. Zo weet je vooraf of je idee kans maakt.',
  criteriaTitel: 'Waar letten we op?',
  formulierTitel: 'Initiatief melden',
  formulierKnop: 'Initiatief versturen',
  bevestiging: 'Bedankt! Dit is een prototype: je initiatief is niet echt verstuurd en er zijn geen gegevens opgeslagen.',
  // Feedback Vincent: welke vragen in het formulier komen, wordt nog afgestemd
  formulierVoorbeeld: 'Meld een nieuw idee. Het programmateam bekijkt het, en je hoort wat ermee gebeurt. De vragen zijn een voorbeeld: ze worden nog afgestemd.',
  // Feedback Vincent: de indiener werkt zijn initiatief zelf bij en krijgt daarvoor regelmatig een e-mail.
  // Keuze Isabella: dat doe je direct in het overzicht (de aparte pagina Initiatief bijwerken is weg),
  // en alleen bij initiatieven die je zelf hebt ingediend.
  jij: '(door jou)',
  alleenMijn: 'Alleen mijn initiatieven tonen',
  bijwerkenKnop: 'Bijwerken versturen',
  bijwerkenBevestiging: 'Bedankt! Dit is een prototype: er is niets echt bijgewerkt en er zijn geen gegevens opgeslagen.',
  // Keuze Isabella: direct vanuit het overzicht bijwerken, en bij een afwijzing het hele bericht kunnen lezen
  bijwerkenKnopKort: 'Bijwerken',
  afwijzingKnop: 'Lees waarom',
  sluiten: 'Sluiten',
};

export type Beoordeling = 'Ingediend' | 'In beoordeling' | 'Naar de roadmap' | 'Afgewezen';

// afwijzing: het volledige bericht waarom een initiatief is afgewezen (keuze Isabella: te openen met een knop)
// fase: hoe ver een initiatief op de roadmap is (review 9 december: 'van idee tot inwoner').
// Alleen bij status "Naar de roadmap": "In ontwikkeling" of "Live" (bij inwoners in gebruik).
export type IdeeFase = 'In ontwikkeling' | 'Live';
// Survey december: laten zien wie een initiatief oppakt (opgepaktDoor), en één voorbeeld helemaal uitgewerkt (voorbeeld)
export const ingediend: { naam: string; door: string; indiener: string; datum: string; bijgewerkt: string; status: Beoordeling; fase?: IdeeFase; toelichting?: string; opgepaktDoor?: string; voorbeeld?: boolean; afwijzing?: { van: string; datum: string; tekst: string[] } }[] = [
  { naam: 'Herinnering als een aanvraag bijna verloopt', door: 'Gemeente Utrecht', indiener: 'Sanne de Vries', datum: '2026-11-02', bijgewerkt: '2026-11-16', status: 'In beoordeling', opgepaktDoor: 'Mark Visser (programmateam)', voorbeeld: true },
  { naam: 'Chatbot voor vragen over bijzondere bijstand', door: 'Gemeente Enschede', indiener: 'Lotte Meijer', datum: '2026-10-20', bijgewerkt: '2026-11-03', status: 'In beoordeling', opgepaktDoor: 'Mark Visser (programmateam)' },
  { naam: 'Koppeling met schuldhulpverlening', door: 'Stichting Schuldhulp (voorbeeld)', indiener: 'Stichting Schuldhulp', datum: '2026-10-05', bijgewerkt: '2026-10-05', status: 'Ingediend' },
  { naam: 'Inkomen automatisch ophalen bij een aanvraag', door: 'Gemeente Utrecht', indiener: 'Sanne de Vries', datum: '2026-09-12', bijgewerkt: '2026-10-28', status: 'Naar de roadmap', fase: 'In ontwikkeling', opgepaktDoor: 'Ontwikkelteam MijnInkomen' },
  { naam: 'Status van je aanvraag zien in MijnInkomen', door: 'Gemeente Den Haag', indiener: 'Programmateam', datum: '2026-03-10', bijgewerkt: '2026-10-30', status: 'Naar de roadmap', fase: 'Live' },
  { naam: 'Eigen app voor de Stadspas', door: 'Leverancier (voorbeeld)', indiener: 'Leverancier', datum: '2026-08-30', bijgewerkt: '2026-09-24', status: 'Afgewezen',
    toelichting: 'Kan al met de bestaande Stadspas in MijnInkomen.',
    afwijzing: {
      van: 'Stuurgroep MijnInkomen',
      datum: '2026-09-24',
      tekst: [
        'Bedankt voor je initiatief. De stuurgroep heeft het besproken in het stuurgroepoverleg.',
        'We hebben besloten om het initiatief niet op de roadmap te zetten. Inwoners kunnen de Stadspas al gebruiken in MijnInkomen. Een eigen app zou hetzelfde doen, en dan moeten gemeenten twee systemen onderhouden.',
        'Ook voldoet het initiatief niet aan twee criteria: meerdere gemeenten kunnen het niet zomaar gebruiken, en de app is niet open source.',
        'Heb je een idee om de Stadspas in MijnInkomen beter te maken? Dan dienen we dat graag als nieuw initiatief in.',
      ],
    },
  },
];

export const beoordelingStappen = [
  { titel: 'Ingediend', tekst: 'Je initiatief komt binnen bij het programmateam.' },
  { titel: 'Eerste check', tekst: 'Het programmateam kijkt of alles compleet is en of het bij MijnInkomen past.' },
  { titel: 'Beoordeling', tekst: 'De stuurgroep bespreekt het initiatief in het stuurgroepoverleg.' },
  { titel: 'Besluit', tekst: 'Het initiatief gaat naar de roadmap, of je hoort waarom niet.' },
];

export const criteria = [
  'Het helpt inwoners met een laag inkomen.',
  'Meerdere gemeenten kunnen het gebruiken.',
  'Het is open source en volgt de standaarden (zoals NL Design System).',
  'Het is haalbaar in tijd en geld.',
  'Het is veilig en gaat goed om met privacy.',
];

/** Recente wijzigingen in de roadmap, voor Home (voorbeeld; bij de echte bouw uit Jira en GitHub) */
export const roadmapWijzigingen: { datum: string; epic: string; wat: string }[] = [
  { datum: '2026-12-08', epic: 'Scanstraat aansluiten op GZAC', wat: 'Van Ontwerp naar Realisatie' },
  { datum: '2026-12-03', epic: 'Printstraat geschikt maken voor SZW', wat: 'Verschoven naar 2027' },
  { datum: '2026-11-28', epic: 'Geharmoniseerd aanvraagformulier bijzondere bijstand', wat: 'Nieuw op de roadmap' },
];

/**
 * Eén initiatief helemaal uitgewerkt, als voorbeeld (survey december: "werk er één fictief uit en maak het
 * klikbaar, met een banner dat het voorbeelddata is"). Dezelfde vragen als in het formulier Initiatief melden.
 */
export const initiatiefVoorbeeld = {
  slug: 'herinnering-aanvraag',
  naam: 'Herinnering als een aanvraag bijna verloopt',
  banner: 'Voorbeelddata: dit initiatief is verzonnen om te laten zien hoe het werkt.',
  gegevens: [
    { vraag: 'Wat voor initiatief is het?', antwoord: 'Een nieuwe functie in MijnInkomen' },
    { vraag: 'Wat is het initiatief?', antwoord: 'Inwoners krijgen een bericht als hun aanvraag bijna verloopt, bijvoorbeeld omdat er nog een bewijsstuk ontbreekt. Zo hoeven ze niet opnieuw te beginnen, en hoeven consulenten minder na te bellen.' },
    { vraag: 'Voor wie is het?', antwoord: 'Inwoners die een aanvraag doen, en consulenten die aanvragen afhandelen' },
    { vraag: 'Hoe ver is het initiatief nu?', antwoord: 'Het is nog een idee' },
    { vraag: 'Ingediend door', antwoord: 'Sanne de Vries, Gemeente Utrecht' },
    { vraag: 'Opgepakt door', antwoord: 'Mark Visser (programmateam)' },
    { vraag: 'Hoort bij', antwoord: 'Ontwikkellijn "Inwoner centraal": de status van je aanvraag zien' },
  ],
  geschiedenis: [
    { datum: '2026-11-02', wat: 'Ingediend door Sanne de Vries' },
    { datum: '2026-11-05', wat: 'Opgepakt door Mark Visser van het programmateam' },
    { datum: '2026-11-12', wat: 'Besproken in het stuurgroepoverleg: past bij de ontwikkellijn Inwoner centraal' },
    { datum: '2026-11-16', wat: 'In beoordeling: de product owners kijken hoeveel werk het is' },
  ],
  volgende: 'Het initiatief komt op de agenda van het PO-overleg. Daarna hoort Sanne of het op de roadmap komt.',
};


// ── Roadmap & backlog › Vragen en ideeën (survey december, Selmar) ──
export const vragenPagina = {
  titel: 'Vragen en ideeën',
  tekst: 'Stel een vraag of draag een idee aan bij de roadmap. Het programmateam beantwoordt elke vraag, zodat je altijd weet wat ermee gebeurt.',
  stroom: ['Je stuurt een vraag of idee in', 'Het programmateam bekijkt het', 'Je krijgt een antwoord: beantwoord, afgewezen of opgenomen in de roadmap'],
  agendapunt: 'Nieuwe vragen en ideeën zijn een vast agendapunt in de community-vergadering.',
  formulierTitel: 'Vraag of idee insturen',
  versturen: 'Insturen',
  wieAntwoordt: 'Alleen het programmateam beantwoordt vragen en zet de status. In het prototype kun je het zelf uitproberen.',
  epicLink: 'Vraag of idee bij deze epic',
  // December (Isabella): het verschil met een initiatief
  verschil: 'Gaat het over iets wat MijnInkomen al bouwt of plant? Stel dan hier je vraag of idee. Heb je zelf een project of een nieuw idee dat er nog niet is?',
  verschilLink: 'Meld een initiatief',
};

// ── Home › Wat MijnInkomen al kan (survey december, José) ──
export const homeAlKan = {
  titel: 'Wat MijnInkomen al kan',
  link: 'Alles wat MijnInkomen al kan',
};

// ── Home › Meedoen (survey december, Gert; must have volgens Vincent, 15 december) ──
export const homeMeedoen = {
  titel: 'Meedoen met MijnInkomen',
  tekst: 'Wat vraagt meedoen van een gemeente, en wat levert het op?',
  knop: 'Voorwaarden voor deelname',
};

// ── Roadmap & backlog › GBI-standaarden (feedback Hans Eggels, 15 december) ──
// Waar GBI aan werkt en waar je het kunt volgen. De GitHub-links van Hans nog invullen bij `href`.
export const gbiPagina = {
  titel: 'GBI-standaarden',
  tekst: 'MijnInkomen bouwt op de ontwerpen van GBI. Hier zie je waar GBI aan werkt, en waar je het kunt volgen.',
  ontologieTitel: 'De ontologie van Inkomen',
  ontologieTekst: 'De ontologie legt vast welke woorden en gegevens gemeenten gebruiken rond inkomen. Zo bedoelt iedereen hetzelfde, en kunnen systemen met elkaar praten.',
  ontologie: [
    { label: 'De ontologie van Inkomen (officiële versie)', href: 'https://vng-realisatie.github.io/Ontologie-Inkomen/' },
    { label: 'De werkversie, beter doorzoekbaar', href: 'https://vngr-gbi.gitlab.io/ontologie-inkomen-werkversie/' },
  ],
  volgenTitel: 'Wijzigingen volgen',
  volgenTekst: 'Over aanpassingen wordt gepraat op GitHub. Daar kun je meelezen en meepraten.',
  volgen: [
    { titel: 'De ontologie', uitleg: 'Algemene wijzigingen in de woorden en gegevens.', href: 'https://github.com/vng-gbi/gbi-ontologie/issues' },
    { titel: 'Koppelvlak Aanvragen', uitleg: 'Hoe een aanvraag van de inwoner binnenkomt.', href: 'https://github.com/vng-gbi/Levensonderhoud-aanvraag/issues' },
    { titel: 'Koppelvlak Behandelen', uitleg: 'Hoe de consulent de aanvraag beoordeelt.', href: 'https://github.com/vng-gbi/Levensonderhoud-behandelen/issues' },
    { titel: 'Koppelvlak Beslissen', uitleg: 'Hoe het besluit en de beschikking tot stand komen.', href: 'https://github.com/vng-gbi/Levensonderhoud-beslissen/issues' },
  ],
  linkVolgt: 'Link volgt',
  mijnInkomenTitel: 'Wat betekent dit voor MijnInkomen?',
  mijnInkomenTekst: "Een jaardoel voor 2027 is ALO geschikt maken voor kleinere gemeenten, met een aansluiting op het koppelvlak Beslissen. Dat gebeurt in de GBI-pilot met 's-Hertogenbosch.",
  bron: 'Bron: Hans Eggels, informatiearchitect Inkomen / GBI (december 2026), en het Jaarplan MijnInkomen 2027.',
};

// ── Initiatieven › waarom los van de backlog? (survey december, Paul; should have, voorbeeldtekst) ──
export const initiatievenBacklog = {
  vraag: 'Waarom staan initiatieven niet in de backlog?',
  tekst: [
    'Een initiatief is een idee dat nog wordt bekeken. Het programmateam beoordeelt het, samen met de community.',
    'Zegt de stuurgroep ja, dan wordt het een epic op de roadmap. Pas dan komt het in de backlog in Jira, waar het team het bouwt.',
    'Zo blijft de backlog alleen voor werk waarover al is besloten, en zie je hier alles wat nog in beoordeling is.',
  ],
};

// ── Besluitenlogboek › afspraken (survey december, Hans en Paul; voorbeeldtekst) ──
// MijnInkomen maakt de echte afspraken. Het handboek legt uit waar je deze tekst aanpast.
export const besluitenAfspraken = {
  vraag: 'Afspraken over dit logboek',
  items: [
    'Wat komt erin: besluiten uit de stuurgroep, het PO-overleg en de community-vergadering.',
    'Wat niet: werkafspraken binnen één team, en besluiten die alleen voor één gemeente gelden.',
    'Wie houdt het bij: de notulist van het overleg zet het besluit erin, binnen een week na het overleg.',
    'Wie mag het wijzigen: alleen het programmateam.',
  ],
  noot: 'Dit zijn voorbeeldafspraken. MijnInkomen maakt de echte afspraken; in het handboek staat hoe je ze hier aanpast.',
};
