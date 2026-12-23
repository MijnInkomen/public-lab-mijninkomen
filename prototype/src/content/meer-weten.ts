/**
 * TEKSTEN VAN HET ONDERDEEL "MEER WETEN" (versie 2.1)
 * ----------------------------------------------------
 * Vervangt de pagina "Aansluiten". Informeren, niet werven: de teksten leggen
 * uit, ze sturen niet aan op aanmelden. Vier pagina's met een zijmenu.
 *
 * Gedetailleerde afspraken en vertrouwelijke informatie horen in de besloten
 * communityomgeving (niveau 2), niet hier.
 * LET OP: termijnen en tijden zijn VOORBEELDEN. Het organisatieschema is een interpretatie op basis van het Jaarplan 2027.
 */

export const meerWetenMenu = {
  titel: 'Meer weten',
  items: [
    {
      label: 'Hoe werken we samen?',
      href: '/meer-weten',
      // December: drie korte pagina's in plaats van één lange (feedback Isabella)
      sub: [
        { label: 'Wie doen mee?', href: '/meer-weten' },
        { label: 'Zo is het georganiseerd', href: '/meer-weten/organisatie' },
        { label: 'Waar MijnInkomen op bouwt', href: '/meer-weten/bouwt-op' },
      ],
    },
    { label: 'Webinar', href: '/meer-weten/webinar' },
    { label: 'Kennismakingsgesprek', href: '/meer-weten/kennismaking' },
    { label: 'Communitylid worden', href: '/meer-weten/communitylid' },
  ],
};

// ── Hoe werken we samen? ──
export const samenwerken = {
  titel: 'Hoe werken we samen?',
  tekst: 'MijnInkomen is van de gemeenten samen. Op de kaart zie je wie er meedoen, en in welke rol.',
  gemeentenTitel: 'Waar doen gemeenten mee?',
  // De gemeenten zelf (logo + rol) staan in content/gemeenten.ts
  // Zelfde rollen als in de communityomgeving (niveau 2), zodat beide niveaus hetzelfde zeggen
  rollenTitel: 'Wat betekenen de rollen?',
  rollenUitleg: [
    // Survey december (Selmar en José): nieuwe rollen, Amsterdam financiert al mee
    { rol: 'Meefinancierende stad', uitleg: 'Betaalt mee aan de ontwikkeling en zit in de stuurgroep. Dat zijn Den Haag, Utrecht en Amsterdam. Beslist mee over wat er gebouwd wordt, het geld en de planning.' },
    { rol: 'Gebruikende gemeente', uitleg: 'Gebruikt MijnInkomen en betaalt mee, maar zit niet zelf in de stuurgroep.' },
    { rol: 'Kandidaat-lid', uitleg: 'Wil MijnInkomen gaan gebruiken en draagt er al aan bij, bijvoorbeeld met een pilot.' },
    { rol: 'In aantocht', uitleg: 'Oriënteert zich op deelname en is nog geen lid.' },
  ],
  rollenCommunity: 'Alle gemeenten in deze rollen zijn lid van de community.',
  inAantocht: 'Ook Enschede en Lelystad oriënteren zich op deelname.',
  kaartTitel: 'Kaart van de deelnemende gemeenten',
  organisatieTitel: 'Zo is het georganiseerd',
  organisatieTekst: 'Wie beslist er, wie voert het uit, en wat spreken de gemeenten met elkaar af?',
  schemaTitel: 'Van stuurgroep tot community',
  // December: volgens het document "Governance MijnInkomen" (concept 0.9, 2 april 2026, Selmar van Egmond),
  // aangewezen door Vincent. Amsterdam zit sinds augustus 2026 in de stuurgroep (Jaarplan 2027).
  organisatie: [
    { naam: 'Stuurgroep', functie: 'Beslist', icoon: 'tandwiel', tekst: 'Neemt de besluiten. Stelt de roadmap vast en zorgt voor geld, mensen en middelen. Hierin zitten de business owners en informatiemanagers van Den Haag, Utrecht en Amsterdam, en het programmateam.' },
    { naam: 'Programmateam', functie: 'Regie', icoon: 'grafiek', tekst: 'De regie: zorgt dat de roadmap klopt en dat alles samenhangt. Bestaat uit de programmamanager, de product owner, de implementatiemanager en de domeinarchitect.' },
    { naam: 'Teams', functie: 'Voert uit', icoon: 'lamp', tekst: 'Doen het werk, elk met een eigen taak:', teams: [
      { naam: 'Analyse', tekst: 'wat er nodig is, en waarom' },
      { naam: 'Ontwerp en realisatie', tekst: 'hoe het gebouwd wordt' },
      { naam: 'Implementatie', tekst: 'het in gebruik nemen bij gemeenten' },
    ] },
    { naam: 'Community', functie: 'Geeft input', icoon: 'mensen', tekst: 'Gemeenten, leveranciers en landelijke partijen. Geven input op de roadmap, maar beslissen niet mee: ze hebben invloed via het programmateam en de stuurgroep.' },
  ],
  schemaRichting: 'Besluiten gaan van boven naar beneden. Input gaat van onder naar boven: van het team naar het programmateam, en zo nodig naar de stuurgroep.',
  schemaBron: 'Bron: Governance MijnInkomen (concept 0.9, april 2026) en het Jaarplan MijnInkomen 2027.',
  // Survey december (Selmar, Carl, Hans, Gert): waar MijnInkomen op bouwt, in gewone taal
  bouwtTitel: 'Waar MijnInkomen op bouwt',
  bouwtTekst: 'MijnInkomen staat niet op zichzelf. Het bouwt op de ontwerpen van GBI en op landelijke afspraken. En het werkt samen met de systemen die gemeenten al hebben.',
  bouwtVerderTitel: 'En verder',
  bouwt: [
    { titel: 'Common Ground en open source', tekst: 'Gemeenten delen de software met elkaar. Gegevens blijven bij de bron en worden niet steeds gekopieerd.' },
    { titel: 'Aansluiten op wat er al is', tekst: 'MijnInkomen werkt samen met de systemen voor inkomen van de gemeente, zoals CiVision of Socrates. Ook werkt het samen met zaaksystemen, zoals GZAC en Open Zaak.' },
    { titel: 'Eén beeld van de inwoner', tekst: 'MijnInkomen hoort bij het sociaal domein. Via het integraal klantbeeld zien consulenten alles wat ze nodig hebben op één plek.' },
  ],
  bouwtLink: { label: 'Meer over Common Ground', href: 'https://commonground.nl' },
  // Feedback Hans Eggels (informatiearchitect Inkomen / GBI, 15 december): op het openbare deel uitleggen wat GBI is.
  // Bron: zijn mail en "Gemeentelijke domeinarchitectuur Inkomen (GDAI)".
  gbi: {
    titel: 'Wat is GBI?',
    // December (keuze Isabella): minder lap tekst. Eén zin uitleg, dan drie stappen en de ontwerpen als labels.
    intro: 'GBI (Gemeentelijke Basisprocessen Inkomen) is een samenwerking van gemeenten, met het motto "Samen beter". Al ongeveer tien jaar verbeteren ze samen de dienstverlening rond inkomen.',
    stappen: [
      { titel: 'GBI maakt de afspraken', tekst: 'Vaste woorden en gegevens rond inkomen (de ontologie) en bouwbare ontwerpen, gebaseerd op de Participatiewet.' },
      { titel: 'Gemeenten en leveranciers bouwen', tekst: 'Zij maken de software, op basis van die ontwerpen.' },
      { titel: 'MijnInkomen is zo\'n oplossing', tekst: 'Den Haag bouwde MijnInkomen op het ontwerp voor ALO.' },
    ],
    ontwerpenTitel: 'Ontwerpen van GBI',
    ontwerpen: [
      { naam: 'Aanvraag levensonderhoud (ALO)', basis: true },
      { naam: 'Individuele inkomenstoeslag (IIT)' },
      { naam: 'Bijzondere bijstand' },
      { naam: 'Terugvorderen en invorderen' },
    ],
    basisLabel: 'basis van MijnInkomen',
  },
  // Survey december (Paul; Vincent: "gebruik het jaarplan"): wat gemeenten samen doen en wat ze zelf regelen.
  // Bron: Jaarplan MijnInkomen 2027, paragraaf 3.2 en 5.2 (G1-beheer en implementatie).
  samenZelf: {
    titel: 'Wat doen we samen, wat regelt elke gemeente zelf?',
    samenTitel: 'Samen, via MijnInkomen',
    samen: [
      'Eén gezamenlijke versie van MijnInkomen voor alle gemeenten',
      'De gezamenlijke functies bouwen, beheren en onderhouden',
      'Releases, release notes en documentatie',
      'Afspraken over kwaliteit, zodat elke invoering op dezelfde manier gaat',
    ],
    zelfTitel: 'Zelf, als gemeente',
    zelf: [
      'MijnInkomen invoeren in de eigen organisatie',
      'Het beheer van de eigen systemen en infrastructuur',
      'Lokale verschillen in werkwijze',
      'Consulenten en key users betrekken bij nieuwe versies',
    ],
    bron: 'Bron: Jaarplan MijnInkomen 2027.',
  },
  afsprakenTitel: 'Afspraken',
  afspraken: [
    'De afspraken zijn voor alle deelnemende gemeenten gelijk.',
    'Verandert er iets? Dan hoort elke gemeente dat op tijd, voordat het ingaat.',
    'Elke gemeente geeft tijd, mensen en geld. Hoeveel hangt af van de rol.',
  ],
  afsprakenBesloten: 'De uitgebreide afspraken staan in de communityomgeving. Die is alleen voor communityleden.',
};

// ── Webinar ──
export const webinar = {
  titel: 'Webinar',
  tekst: 'In een online webinar vertellen we wat MijnInkomen is en hoe de samenwerking werkt. Het webinar is voor iedereen die meer wil weten.',
  leerTitel: 'Wat hoor je in het webinar?',
  leer: ['Wat MijnInkomen is en wat het al kan', 'Hoe de samenwerking tussen de gemeenten werkt', 'Er is ook ruimte voor jouw vragen'],
  wanneer: 'Wanneer?',
  data: 'Eerstvolgende data',
  knop: 'Aanmelden voor een webinar',
  sluiten: 'Aanmelden verbergen',
};

// ── Kennismakingsgesprek ──
export const kennismaking = {
  titel: 'Kennismakingsgesprek',
  tekst: 'Wil je weten wat MijnInkomen voor jouw gemeente of organisatie kan betekenen? Dan kun je een kennismakingsgesprek aanvragen.',
  watTitel: 'Wat is een kennismakingsgesprek?',
  wat: 'Een gesprek met de stuurgroep en het programmateam. Je bespreekt wat jouw gemeente nodig heeft en welke rol past. Ook kijk je samen naar de volgende stappen. Na het gesprek zit je nog nergens aan vast.',
  letOp: 'Een kennismakingsgesprek is voor wie al een webinar heeft gevolgd. Nog geen webinar gevolgd?',
  letOpLink: 'Lees meer over het webinar',
  formulierTitel: 'Kennismakingsgesprek aanvragen',
  bevestiging:
    'Bedankt! Dit is een prototype: je aanvraag is niet echt verstuurd en er zijn geen gegevens opgeslagen.',
  daarnaTitel: 'Wat gebeurt er daarna?',
  daarna: [
    'Binnen 10 werkdagen neemt het programmateam contact met je op om een gesprek te plannen.',
    'Na het gesprek kun je, als jullie dat allebei willen, toegang tot de community aanvragen.',
  ],
  initiatief: 'Wil je alleen een initiatief of idee delen? Dat is iets anders dan een kennismakingsgesprek.',
  initiatiefLink: 'Naar Initiatief melden',
};

// ── Communitylid worden ──
export const communitylid = {
  titel: 'Communitylid worden',
  tekst: 'De community bestaat uit de gemeenten en organisaties die meedoen met MijnInkomen. Je wordt niet direct lid via de website: eerst maak je kennis.',
  watTitel: 'Wat is de community?',
  wat: 'Communityleden werken samen aan MijnInkomen. Ze kunnen inloggen op een besloten omgeving met bijvoorbeeld de volledige planning, afspraken en documenten.',
  // Wat het oplevert staat op de homepage (Waarom samen?), dus hier alleen wat het vraagt
  vraagt: {
    titel: 'Wat het van je gemeente vraagt',
    lijst: ['Tijd om mee te denken en te testen', 'Mensen die helpen als jullie met MijnInkomen gaan werken', 'Geld: een bijdrage in de kosten'],
  },
  stappenTitel: 'Zo word je communitylid',
  stappen: [
    { titel: 'Volg een webinar', tekst: 'Je hoort wat MijnInkomen is en hoe de samenwerking werkt.', link: { label: 'Over het webinar', href: '/meer-weten/webinar' } },
    { titel: 'Plan een kennismakingsgesprek', tekst: 'Je bespreekt met de stuurgroep en het programmateam wat MijnInkomen voor jouw gemeente kan betekenen.', link: { label: 'Over het kennismakingsgesprek', href: '/meer-weten/kennismaking' } },
    { titel: 'Toegang aanvragen', tekst: 'Na het gesprek vraag je toegang aan tot de communityomgeving.', link: { label: 'Toegang aanvragen', href: '/toegang-aanvragen' } },
    { titel: 'Inloggen', tekst: 'Je krijgt een account. Je logt in met je wachtwoord en een code op je telefoon.', link: { label: 'Naar Inloggen', href: '/inloggen' } },
  ],
};
