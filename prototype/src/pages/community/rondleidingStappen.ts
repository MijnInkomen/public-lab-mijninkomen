/**
 * Rondleiding voor wie voor het eerst inlogt (review 10 december, idee Isabella)
 * Docent Martin: geen heel implementatieplan, want het is niet zeker dat MijnInkomen dit prototype
 * gaat bouwen. Wat wel helpt bij het gebruik: een rondleiding die nieuwe gebruikers langs elke
 * pagina leidt en uitlegt wat je waar vindt.
 *
 * Starten:
 * - Op de pagina Inloggen: "Voor het eerst? Inloggen met rondleiding". Je komt op Home met de vraag
 *   of je een rondleiding wilt (pop-up na Inloggen, zie pages/Inloggen.tsx).
 * - Bij, de assistent: "Start de rondleiding" (/community?rondleiding=start).
 * - Hulp: per onderdeel "Ik snap … niet" start de uitleg van alleen dat onderdeel (startUitleg).
 * De rondleiding onthoudt de stap als je naar een andere pagina gaat (zolang je de pagina niet ververst).
 */
import { useSyncExternalStore } from 'react';
import { bijUitleg, hulpOnderdelen, paginaNaam, uitlegPerPagina } from '../../content/hulp';

export type RondleidingStap = { href: string; titel: string; tekst: string; doel?: string };

export const stappen: RondleidingStap[] = [
  { href: '/community', titel: 'Welkom op Home', tekst: 'Bovenaan zie je hoeveel acties je open hebt en wanneer je volgende overleg is. Klik op een blokje om ernaartoe te gaan.', doel: '.mijninkomen-held' },
  { href: '/community', titel: 'Jouw planning', tekst: 'Alles wat jij moet doen of bijwonen, op datum. Wat te laat is, staat bovenaan in rood.', doel: '#c-planning' },
  { href: '/community', titel: 'Het menu', tekst: 'Hier vind je alle onderdelen van de communityomgeving. Met "Menu inklappen" maak je meer ruimte.', doel: '.mijninkomen-zijmenu-app__zijkant' },
  { href: '/community/vergaderingen', titel: "Agenda's", tekst: 'De vaste overleggen. Klik op een overleg voor de agenda, het verslag, de besluiten en de acties. Wil je iets bespreken? Draag een agendapunt aan.', doel: '.mijninkomen-agenda__balk' },
  { href: '/community/vergaderingen/actielijst', titel: 'Actielijst', tekst: 'Wie wat doet na de overleggen, en wanneer het klaar moet zijn. Zoeken, filteren en een actie toevoegen doe je in deze balk. Je eigen acties werk je bij met het potlood.', doel: '.mijninkomen-werkbalk' },
  { href: '/community/vergaderingen/besluitenlogboek', titel: 'Besluitenlogboek', tekst: 'Alle besluiten uit de overleggen op één plek. Zoek op een woord, of filter op gemeente of datum.', doel: '.mijninkomen-werkbalk' },
  { href: '/community/steden', titel: 'Stand van zaken steden', tekst: 'Welke gemeenten meedoen, in welke rol, en bij wie je terechtkunt. Klik op de naam van een gemeente voor alles van die gemeente.', doel: '.mijninkomen-tabel-vak' },
  { href: '/community/roadmap', titel: 'Roadmap', tekst: "Wat MijnInkomen gaat bouwen, en wanneer. Eerst de doelen en thema's op hoofdlijnen, daaronder alle epics. Klik op een thema om het in de tijdlijn te openen.", doel: '#c-hoofdlijnen' },
  { href: '/community/initiatieven', titel: 'Initiatieven', tekst: 'Nieuwe ideeën uit het land, en hoe ver ze zijn: van idee tot inwoner. Heb je zelf een idee? Kies in het menu "Initiatief melden".', doel: '.mijninkomen-tabel-vak' },
  { href: '/community/account', titel: 'Account', tekst: 'Je eigen gegevens zie en wijzig je hier. Zo blijft het overzicht van contactpersonen kloppen.' },
  { href: '/community/hulp', titel: 'Hulp', tekst: 'Wil je iets nog eens nalezen? Bij Hulp, onderaan in het menu, staat per onderdeel wat je ermee kunt en hoe het werkt. Hier start je de rondleiding ook opnieuw.' },
  { href: '/community', titel: 'Bij, je assistent', tekst: 'Zoek je iets? Stel Bij een vraag, rechtsonder op elke pagina. Via Bij kun je deze rondleiding ook altijd opnieuw starten.', doel: '.mijninkomen-bij__knop' },
];

/**
 * De stand van de rondleiding.
 * - reeks: de stappen die nu lopen: de hele rondleiding, of de uitleg van één onderdeel (via Hulp of Bij)
 * - naam: "Rondleiding" of de naam van het onderdeel, zodat je weet waar je bent
 * - stap: -1 = de vraag "Wil je een rondleiding?", 0 … = een stap, null = uit
 * - stoppen: true = de vraag "Weet je zeker dat je wilt stoppen?" staat open
 */
export type RondleidingStand = { reeks: RondleidingStap[]; naam: string; stap: number | null; stoppen: boolean };

let stand: RondleidingStand = { reeks: stappen, naam: 'Rondleiding', stap: null, stoppen: false };
const luisteraars = new Set<() => void>();
const zet = (nieuw: Partial<RondleidingStand>) => {
  stand = { ...stand, ...nieuw };
  luisteraars.forEach((l) => l());
};

export const vraagRondleiding = () => zet({ reeks: stappen, naam: 'Rondleiding', stap: -1, stoppen: false });
export const startRondleiding = () => zet({ reeks: stappen, naam: 'Rondleiding', stap: 0, stoppen: false });
/**
 * Uitleg (Hulp of Bij). Sleutel:
 * - "pagina:<adres>": één pagina, bijvoorbeeld "pagina:/community/vergaderingen/actielijst"
 * - "onderdeel:<adres>": een heel onderdeel uit het menu, alle pagina's achter elkaar
 * - "bij": uitleg over Bij zelf
 */
export const startUitleg = (sleutel: string) => {
  const naarStappen = (href: string, titel: string) =>
    (uitlegPerPagina[href] ?? []).map((st) => ({ href: st.href ?? href, titel, tekst: st.tekst, doel: st.doel }));
  let reeks: RondleidingStap[] = [];
  let naam = '';
  if (sleutel === 'bij') {
    naam = 'Bij';
    reeks = bijUitleg.map((st) => ({ href: '/community', titel: 'Bij, de assistent', tekst: st.tekst, doel: st.doel }));
  } else if (sleutel.startsWith('onderdeel:')) {
    const o = hulpOnderdelen.find((h) => h.href === sleutel.slice(10));
    if (!o) return;
    naam = o.label;
    reeks = o.paginas.flatMap((p) => naarStappen(p.href, o.paginas.length > 1 ? `${o.label} › ${p.label}` : p.label));
  } else {
    const href = sleutel.replace('pagina:', '');
    naam = paginaNaam(href);
    reeks = naarStappen(href, naam);
  }
  if (reeks.length) zet({ reeks, naam, stap: 0, stoppen: false });
};
/** Stoppen gaat in twee stappen: eerst de vraag "Weet je het zeker?", dan pas echt stoppen */
export const vraagStoppen = () => zet({ stoppen: true });
export const doorgaan = () => zet({ stoppen: false });
export const stopRondleiding = () => zet({ stap: null, stoppen: false });
export const naarStap = (s: number) => zet({ stap: Math.max(0, Math.min(stand.reeks.length - 1, s)), stoppen: false });

export function useRondleiding(): RondleidingStand {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => stand,
  );
}
