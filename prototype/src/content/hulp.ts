/**
 * TEKSTEN VAN DE PAGINA "HULP" (niveau 2, review 10 december, idee Isabella)
 * Geen lange handleiding om te lezen, maar hulp waar je hem nodig hebt.
 * De pagina volgt het zijmenu: dezelfde onderdelen, dezelfde namen en iconen. Per onderdeel kies je:
 * - "Ik snap … niet": Bij legt het hele onderdeel uit, alle pagina's achter elkaar, of
 * - één pagina uit dat onderdeel, bijvoorbeeld alleen de Actielijst.
 * Bij brengt je naar de pagina en legt stap voor stap uit wat je waar vindt.
 * Elke stap kan een stukje van de pagina aanwijzen (doel = waar de groene rand komt).
 *
 * Ook een TEMPLATE voor MijnInkomen: per onderdeel is er plek voor een uitlegvideo.
 * Die video's maakt MijnInkomen zelf; in het prototype staat er alleen een lege plek.
 */
import { communityMenu } from './community';

export type UitlegStap = { tekst: string; doel?: string; href?: string };

export const hulp = {
  titel: 'Hulp',
  tekst: 'Snap je iets niet? Kies het onderdeel uit het menu, en wat je uitgelegd wilt krijgen. Bij laat het je zien op de pagina zelf.',
  rondleidingTitel: 'Alles in één keer zien?',
  rondleidingTekst: 'Loop de hele rondleiding door, langs alle onderdelen.',
  rondleiding: 'Start de rondleiding',
  snap: (naam: string) => `Ik snap ${naam} niet`,
  kies: 'Wat wil je uitgelegd krijgen?',
  videoPlek: 'Plek voor een uitlegvideo',
  template:
    'Voor het programmateam: bij elk onderdeel kun je later een korte uitlegvideo zetten. Een video krijgt altijd ondertiteling en een uitgeschreven tekst (WCAG 1.2).',
};

/** Per pagina uit het menu (op adres): de stappen die Bij laat zien */
export const uitlegPerPagina: Record<string, UitlegStap[]> = {
  '/community': [
    { tekst: 'Bovenaan zie je hoeveel acties je open hebt en wanneer je volgende overleg is.', doel: '.mijninkomen-held' },
    { tekst: 'Hier staat wat er nieuw is sinds je laatste bezoek.', doel: '#c-sinds' },
    { tekst: 'Jouw planning: alles wat jij moet doen of bijwonen, op datum. Wat te laat is, staat bovenaan in rood.', doel: '#c-planning' },
    { tekst: 'Rechts lees je de laatste besluiten en het laatste nieuws.', doel: '#c-besluiten' },
  ],
  '/community/vergaderingen': [
    { tekst: 'Blader met de pijltjes naar een andere week of maand.', doel: '.mijninkomen-agenda__pijlen' },
    { tekst: 'Kies hoe je de agenda wilt zien: per dag, per week of per maand.', doel: '.mijninkomen-agenda__schakelaar' },
    { tekst: 'Klik op een overleg voor de agenda, het verslag, de besluiten en de acties.', doel: '.mijninkomen-agenda__maand' },
    { tekst: 'Wil je iets bespreken? Draag hier een agendapunt aan. Dat kan alleen voor een overleg dat nog moet komen.', doel: '.mijninkomen-agenda__aandragen' },
  ],
  '/community/vergaderingen/besluitenlogboek': [
    { tekst: 'Zoek op een woord, of klik op Filteren om te kiezen op status, gemeente of datum.', doel: '.mijninkomen-werkbalk' },
    { tekst: 'Is er een nieuw besluit genomen? Leg het vast met "Besluit toevoegen", rechts in deze balk.', doel: '.mijninkomen-werkbalk' },
  ],
  '/community/vergaderingen/actielijst': [
    { tekst: 'Kies een status. Met het vinkje zie je alleen de acties van jou of je gemeente.', doel: '.mijninkomen-werkbalk' },
    { tekst: 'Een nieuwe actie zet je op de lijst met "Actie toevoegen". Je eigen acties werk je bij met het potlood.', doel: '.mijninkomen-werkbalk' },
  ],
  '/community/steden': [
    { tekst: 'Per gemeente de rol en de contactpersonen. Klik op de naam van een gemeente voor alles van die gemeente op één pagina.', doel: '.mijninkomen-tabel-vak' },
  ],
  '/community/steden/regelingen': [
    { tekst: 'Per regeling zie je hoe ver elke gemeente is. De status staat er altijd in woorden bij, niet alleen in kleur.' },
  ],
  '/community/steden/voorwaarden': [{ tekst: 'Wat meedoen aan MijnInkomen van een gemeente vraagt, en wat het oplevert.' }],
  '/community/roadmap': [
    { tekst: "Begin bovenaan: de doelen voor dit jaar en de thema's. Klik op een thema om alleen dat deel van de tijdlijn te openen.", doel: '#c-hoofdlijnen' },
    { tekst: 'Zoek een epic, filter op fase, of klap alles in één keer uit.', doel: '.mijninkomen-werkbalk' },
    { tekst: 'De tijdlijn: links de onderwerpen, in de kolommen de periodes. Klik op een epic voor de toelichting, de eigenaar en de leverancier.', doel: '#c-tijdlijn' },
  ],
  '/community/roadmap/gbi': [{ tekst: 'Hier zie je waar GBI aan werkt: de ontologie en de koppelvlakken. Via de links lees je mee en praat je mee.', doel: '.mijninkomen-gbi' }],
  '/community/roadmap/vragen': [{ tekst: 'Stel een vraag of draag een idee aan bij de roadmap. Het programmateam beantwoordt het, en in de lijst zie je de status.', doel: '.mijninkomen-tabel' }],
  '/community/roadmap/backlog': [{ tekst: 'Dezelfde epics zoals ze in Jira staan, en hoe ver ze zijn. Klik op een kaartje voor meer.', doel: '.mijninkomen-werkbalk' }],
  '/community/roadmap/koppeling': [{ tekst: 'Hier zie je wanneer de epics en features voor het laatst uit Jira en GitHub zijn bijgewerkt.' }],
  '/community/initiatieven': [
    { tekst: 'Alle ingediende ideeën. Bij "Waar staat het?" zie je de weg van idee tot inwoner. Je eigen initiatief werk je bij met het potlood.', doel: '.mijninkomen-tabel-vak' },
  ],
  '/community/initiatieven/beoordeling': [{ tekst: 'Hoe het programmateam een initiatief beoordeelt, en welke stappen een idee doorloopt.' }],
  '/community/initiatieven/melden': [{ tekst: 'Heb je een idee? Vul het in en verstuur het. Je naam en gemeente vullen we voor je in. Velden met een * zijn verplicht.' }],
  '/community/account': [{ tekst: 'Je naam, e-mailadres en telefoonnummer wijzig je zelf met Wijzigen. Zo blijft het overzicht van contactpersonen kloppen.' }],
  '/community/account/aanvragen': [{ tekst: 'Wil je je functie of gemeente veranderen? Vraag het hier aan, dan past het programmateam het aan.' }],
  '/community/account/beveiliging': [{ tekst: 'Hoe je inlogt, en hoe je account beveiligd is.' }],
  '/community/account/instellingen': [{ tekst: 'Kies hier je tekstgrootte, meer contrast, licht of donker, en hoe vaak je een samenvatting per e-mail krijgt. Het geldt meteen voor de hele website.' }],
};

/** Eén zin per onderdeel uit het menu */
const watPerOnderdeel: Record<string, string> = {
  '/community': 'Wat er voor jou speelt, in één oogopslag.',
  '/community/vergaderingen': "De agenda's, besluiten en acties van de overleggen.",
  '/community/steden': 'Welke gemeenten meedoen, en hoe ver ze zijn.',
  '/community/roadmap': 'Wat MijnInkomen gaat bouwen, en wanneer.',
  '/community/initiatieven': 'Nieuwe ideeën, en hoe ver ze zijn.',
  '/community/account': 'Je eigen gegevens bekijken en wijzigen.',
};

export type HulpPagina = { label: string; href: string };
export type HulpOnderdeel = { sleutel: string; label: string; href: string; wat: string; paginas: HulpPagina[] };

/** De onderdelen van het zijmenu (zonder Hulp zelf), met hun pagina's */
export const hulpOnderdelen: HulpOnderdeel[] = communityMenu.items
  .filter((i) => i.href !== '/community/hulp')
  .map((i) => ({
    sleutel: i.href,
    label: i.label,
    href: i.href,
    wat: watPerOnderdeel[i.href] ?? '',
    paginas: 'sub' in i && i.sub ? i.sub : [{ label: i.label, href: i.href }],
  }));

/** Bij zelf staat niet in het menu, maar krijgt ook uitleg */
export const bijUitleg: UitlegStap[] = [
  { tekst: 'Klik rechtsonder op de bij. Stel een vraag, of kies een voorbeeldvraag. Bij antwoordt met een link naar de juiste pagina.', doel: '.mijninkomen-bij__knop' },
];

/** Woorden waarmee Bij herkent welke pagina je bedoelt ("Ik snap de roadmap niet") */
export const hulpWoorden: [string, string][] = [
  ['ideeën', '/community/roadmap/vragen'],
  ['gbi', '/community/roadmap/gbi'],
  ['ontologie', '/community/roadmap/gbi'],
  ['backlog', '/community/roadmap/backlog'],
  ['jira', '/community/roadmap/koppeling'],
  ['github', '/community/roadmap/koppeling'],
  ['koppeling', '/community/roadmap/koppeling'],
  ['tijdlijn', '/community/roadmap'],
  ['roadmap', '/community/roadmap'],
  ['agenda', '/community/vergaderingen'],
  ['besluit', '/community/vergaderingen/besluitenlogboek'],
  ['actie', '/community/vergaderingen/actielijst'],
  ['regeling', '/community/steden/regelingen'],
  ['voorwaarde', '/community/steden/voorwaarden'],
  ['contactperso', '/community/steden'],
  ['rollen', '/community/steden'],
  ['steden', '/community/steden'],
  ['gemeente', '/community/steden'],
  ['beoordel', '/community/initiatieven/beoordeling'],
  ['melden', '/community/initiatieven/melden'],
  ['initiatie', '/community/initiatieven'],
  ['beveilig', '/community/account/beveiliging'],
  ['wijziging', '/community/account/aanvragen'],
  ['instelling', '/community/account/instellingen'],
  ['tekstgrootte', '/community/account/instellingen'],
  ['donker', '/community/account/instellingen'],
  ['account', '/community/account'],
  ['gegevens', '/community/account'],
  ['home', '/community'],
  ['planning', '/community'],
];

/** De naam van een pagina, zoals in het menu */
export const paginaNaam = (href: string) => {
  for (const o of hulpOnderdelen) {
    const p = o.paginas.find((x) => x.href === href);
    if (p) return p.label;
  }
  return href;
};
