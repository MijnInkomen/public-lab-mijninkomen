/**
 * Inhoud van de pagina "Voorwaarden voor deelname" (niveau 2 › Stand van zaken steden).
 * Bron: "Aanvaardvoorwaarden deelname MijnInkomen", Fares Kamel (Public Lab team), 27 oktober 2026.
 * Status: concept. José Korwa (implementatiemanager MijnInkomen) vult de definitieve voorwaarden aan en bevestigt ze.
 * Feedback Vincent (24 november): dit document moet in het samenwerkdeel staan,
 * omdat het belangrijk is voor collega's van MijnInkomen.
 * teBevestigen: in het document gemarkeerd met [te bevestigen] of [aan te vullen door José].
 * De teksten zijn licht ingekort naar taalniveau B1.
 */
export const bron = {
  titel: 'Aanvaardvoorwaarden deelname MijnInkomen',
  door: 'Fares Kamel, Public Lab team',
  datum: '2026-10-27',
  status: 'José Korwa (implementatiemanager MijnInkomen) vult de voorwaarden aan en bevestigt ze. Wat nog niet zeker is, heeft het label "Nog te bevestigen".',
};

export const uitgangspunten: { titel: string; tekst: string }[] = [
  { titel: 'Deelname is een vrije keuze', tekst: 'Elke gemeente beslist zelf of ze meedoet. Er komen geen verplichtingen bij die je vooraf niet kent.' },
  { titel: 'Alles is vooraf duidelijk', tekst: 'Kosten, tijd, besluitvorming en verplichtingen staan vooraf op papier. Zo zijn de regels voor iedereen eerlijk.' },
  { titel: 'Eén gezamenlijke versie', tekst: 'We werken samen aan één oplossing. Wat lokaal afwijkt, bespreken en betalen we apart.' },
  { titel: 'Gebouwd op gezamenlijke standaarden', tekst: 'MijnInkomen volgt Common Ground en de landelijke afspraken. Zo kunnen gemeenten het hergebruiken.' },
  { titel: 'Meedenken is niet hetzelfde als beslissen', tekst: 'Iedereen mag ideeën en wensen inbrengen. De stuurgroep beslist over prioriteit, budget en planning.' },
];

export const vormen: { rol: string; wat: string; invloed: string }[] = [
  { rol: 'Geïnteresseerde gemeente', wat: 'Oriënteert zich op MijnInkomen, nog geen afspraken', invloed: 'Geen, alleen informatie en contact' },
  { rol: 'Kandidaat-lid', wat: 'Wil MijnInkomen gaan gebruiken en eraan bijdragen', invloed: 'Brengt ideeën en wensen in via de community' },
  { rol: 'Gebruikende gemeente', wat: 'Gebruikt MijnInkomen en betaalt mee, maar zit niet in de stuurgroep', invloed: 'Brengt ideeën in via de community. Later mogelijk één vertegenwoordiger in de stuurgroep namens de kleinere gemeenten' },
  { rol: 'Meefinancierende stad (stuurgroep)', wat: 'Financiert de ontwikkeling mee en zit in de stuurgroep: Den Haag, Utrecht en Amsterdam', invloed: 'Beslist over roadmap, budget en planning' },
];

export type Voorwaarde = { voorwaarde: string; geldtVoor: string; bron: string; teBevestigen?: boolean };
export const categorieen: { titel: string; voorwaarden: Voorwaarde[] }[] = [
  {
    titel: 'Bestuurlijk',
    voorwaarden: [
      { voorwaarde: 'Een bestuurlijk besluit of akkoord van de gemeente om mee te doen', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Roadmap', teBevestigen: true },
      { voorwaarde: 'Akkoord met de spelregels: de stuurgroep beslist over roadmap, budget en planning', geldtVoor: 'Alle deelnemers', bron: 'Roadmap, interview José en Selmar' },
      { voorwaarde: 'Een vaste contactpersoon of product owner namens de gemeente', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: '—', teBevestigen: true },
      { voorwaarde: 'Afwijkingen die niet gelijk te trekken zijn, gaan naar de stuurgroep', geldtVoor: 'Alle deelnemers', bron: 'Roadmap' },
    ],
  },
  {
    titel: 'Financieel',
    voorwaarden: [
      { voorwaarde: 'Een bijdrage aan het gezamenlijke (generieke) deel van MijnInkomen', geldtVoor: 'Stuurgroep (voor gebruikende gemeenten nog te bevestigen)', bron: 'Roadmap', teBevestigen: true },
      { voorwaarde: 'Wensen van één gemeente worden apart betaald', geldtVoor: 'Alle deelnemers', bron: 'Roadmap' },
      { voorwaarde: 'Hoogte van de bijdrage en de verdeling', geldtVoor: 'Vult José nog aan', bron: '—', teBevestigen: true },
    ],
  },
  {
    titel: 'Capaciteit en tijd',
    voorwaarden: [
      { voorwaarde: 'Medewerkers voor analyse, inrichting en testen', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Sprintplanning (onboarding)' },
      { voorwaarde: 'Meedoen aan de community- en stuurgroepoverleggen', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Roadmap' },
      { voorwaarde: 'Verwachte tijd per maand', geldtVoor: 'Vult José nog aan', bron: 'Interview Carl van der Pol', teBevestigen: true },
    ],
  },
  {
    titel: 'Techniek (ICT)',
    voorwaarden: [
      { voorwaarde: 'Werken volgens Common Ground', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Roadmap, interview Carl' },
      { voorwaarde: 'Beschikken over of aansluiten op GZAC (zaakafhandeling) en OpenFormulieren', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Sprintplanning' },
      { voorwaarde: 'Toegang tot de nodige bronnen, zoals de BRP', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Sprintplanning' },
      { voorwaarde: 'Een aansluiting op een kernsysteem voor inkomen (zoals Socrates, Suite4 Inkomen of CiVision)', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Roadmap', teBevestigen: true },
      { voorwaarde: 'Wijzigingen bied je aan als bijdrage aan de ene gezamenlijke versie', geldtVoor: 'Alle deelnemers', bron: 'Roadmap' },
    ],
  },
  {
    titel: 'Privacy en informatiebeveiliging',
    voorwaarden: [
      { voorwaarde: 'Voldoen aan de AVG en de BIO bij het delen van gegevens', geldtVoor: 'Alle deelnemers', bron: 'Interview Gert, roadmap (BIO/ENSIA)' },
      { voorwaarde: 'Afspraken over welke informatie wel en niet gedeeld mag worden', geldtVoor: 'Alle deelnemers', bron: 'Interview Gert' },
      { voorwaarde: 'Inloggen op de besloten communityomgeving met tweestapsverificatie', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Interview Carl' },
    ],
  },
  {
    titel: 'Samenwerkingsafspraken',
    voorwaarden: [
      { voorwaarde: 'Belangrijke wijzigingen worden vooraf aangekondigd, ongeveer drie weken (afhankelijk van de impact)', geldtVoor: 'Programmateam naar de deelnemers', bron: 'Interview Carl' },
      { voorwaarde: 'Kennis, documentatie en ervaringen deel je via de communityomgeving', geldtVoor: 'Gebruikende gemeente, stuurgroep', bron: 'Sprintplanning' },
      { voorwaarde: 'Opzegtermijn en voorwaarden om te stoppen', geldtVoor: 'Vult José nog aan', bron: '—', teBevestigen: true },
    ],
  },
];

export const oplevertVraagt: { oplevert: string; vraagt: string; teBevestigen?: boolean }[] = [
  { oplevert: 'Een werkende oplossing voor inkomensregelingen die andere gemeenten al gebruiken', vraagt: 'Een bijdrage in geld en/of mensen', teBevestigen: true },
  { oplevert: 'Niet zelf het wiel uitvinden: formulieren en processen worden gedeeld', vraagt: 'Bereid zijn om je werkwijze gelijk te trekken met andere gemeenten' },
  { oplevert: 'Invloed op wat er wordt gebouwd, via de community of de stuurgroep', vraagt: 'Tijd voor overleggen en meedenken' },
  { oplevert: 'Inwoners kunnen regelingen makkelijker aanvragen', vraagt: 'Voldoen aan de technische voorwaarden' },
  { oplevert: 'Kennis en ervaring van andere gemeenten', vraagt: 'Zorgvuldig omgaan met gegevens en afspraken' },
];

export const toetreding: { titel: string; tekst: string }[] = [
  { titel: 'Oriëntatie', tekst: 'De gemeente leest de informatie op de website en neemt contact op met het programmateam.' },
  { titel: 'Kennismakingsgesprek', tekst: 'Het programmateam en de gemeente bespreken wensen, rol en verwachtingen.' },
  { titel: 'Analyse', tekst: 'De gemeente brengt haar processen, regelingen en systemen in kaart.' },
  { titel: 'Toets op de voorwaarden', tekst: 'Samen kijken we of de gemeente voldoet aan de voorwaarden voor techniek, privacy en capaciteit.' },
  { titel: 'Afspraken vastleggen', tekst: 'Rol, bijdrage, inzet van mensen en tijd worden op papier gezet.' },
  { titel: 'Bestuurlijk akkoord', tekst: 'De gemeente en de stuurgroep geven akkoord.' },
  { titel: 'Start', tekst: 'De gemeente krijgt toegang tot de communityomgeving en doet mee in de community.' },
];
