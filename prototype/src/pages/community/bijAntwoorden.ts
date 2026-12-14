/**
 * De antwoorden van Bij, de assistent (review 10 december, idee Isabella).
 *
 * PROTOTYPE: Bij is hier geen echte AI. Hij herkent woorden in je vraag (bijvoorbeeld
 * "deadline", "besluit", "contactpersoon" of de naam van een gemeente) en antwoordt met de
 * gegevens die in het prototype staan. Zo kun je laten zien hoe een assistent zou werken.
 * Bij de echte bouw: een AI-assistent die alleen antwoordt op basis van de informatie in de
 * omgeving, met een link naar de bron (AI Act: gebruikers moeten weten dat het AI is).
 */
import { vindBegrip } from '../../content/begrippen';
import { hulpWoorden, paginaNaam } from '../../content/hulp';
import {
  alleGemeenten,
  ingediend,
  isMijnActie,
  regelingen,
  regelingenPerGemeente,
  stakeholders,
  themas,
  volgendeOverleggen,
  type Gebruiker,
} from '../../content/community';
import { epics, tertiaalNu } from '../../content/roadmap-epics';
import type { Actie } from './acties';
import type { Besluit } from './besluiten';
import { gemeenteLink, overlegLink } from './links';

export type BijLink = { tekst: string; href: string };
export type BijAntwoord = { tekst: string; punten?: string[]; links?: BijLink[] };

/** Voorbeeldvragen onder het invoerveld */
export const bijVoorbeelden = [
  'Start de rondleiding',
  'Ik snap de roadmap niet',
  'Welke deadlines heb ik deze week?',
  'Wat is er de afgelopen maand besloten?',
  'Wanneer is het volgende overleg?',
  'Bereid mijn overleg voor',
  'Wie is de contactpersoon van Utrecht?',
];

const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return naarIso(d);
};
const datum = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
const heeft = (vraag: string, ...woorden: string[]) => woorden.some((w) => vraag.includes(w));

export function bijAntwoord(vraagRuw: string, g: Gebruiker, acties: Actie[], besluiten: Besluit[]): BijAntwoord {
  const vraag = vraagRuw.toLowerCase();

  // "Ik snap de roadmap niet": Bij brengt je naar die pagina en legt hem uit (review 10 december)
  if (heeft(vraag, 'snap', 'begrijp', 'uitleg over', 'hoe werkt')) {
    const gevonden = hulpWoorden.find(([woord]) => vraag.includes(woord));
    if (gevonden) {
      const naam = paginaNaam(gevonden[1]);
      return {
        tekst: `Geen probleem! Ik breng je naar ${naam} en laat stap voor stap zien hoe het werkt.`,
        links: [{ tekst: `Leg ${naam} uit`, href: `actie:uitleg:pagina:${gevonden[1]}` }],
      };
    }
  }
  const vandaag = naarIso(new Date());
  const gemeente = alleGemeenten.find((x) => vraag.includes(x.toLowerCase().replace(/^'/, '')) || vraag.includes(x.toLowerCase()));

  // Contactpersonen van een gemeente
  if (gemeente && heeft(vraag, 'contact', 'wie', 'bellen', 'mailen', 'benaderen')) {
    const mensen = stakeholders.filter((p) => p.gemeente === gemeente);
    return {
      tekst: mensen.length ? `De contactpersonen van ${gemeente}:` : `Voor ${gemeente} is nog geen contactpersoon bekend.`,
      punten: mensen.map((m) => `${m.naam}, ${m.rol}`),
      links: [{ tekst: `Alles over ${gemeente}`, href: gemeenteLink(gemeente) }],
    };
  }

  // Regelingen van een gemeente
  if (gemeente && heeft(vraag, 'regeling', 'alo', 'bbz', 'stadspas', 'bijstand', 'gebruik')) {
    return {
      tekst: `Zo staan de regelingen in ${gemeente}:`,
      punten: regelingen.map((r, i) => `${r}: ${regelingenPerGemeente[gemeente][i].toLowerCase()}`),
      links: [{ tekst: `Alles over ${gemeente}`, href: gemeenteLink(gemeente) }],
    };
  }

  // Alles over een gemeente
  if (gemeente) {
    return {
      tekst: `Op de pagina van ${gemeente} staat alles bij elkaar: de rol, de contactpersonen, de regelingen, de acties en de initiatieven.`,
      links: [{ tekst: `Naar ${gemeente}`, href: gemeenteLink(gemeente) }],
    };
  }

  // Deadlines en acties
  if (heeft(vraag, 'deadline', 'actie', 'te doen', 'moet ik', 'todo', 'to-do', 'taken')) {
    const mijn = acties.filter((a) => a.status !== 'Afgerond' && isMijnActie(g, a));
    const laat = mijn.filter((a) => a.streefdatum < vandaag);
    const week = mijn.filter((a) => a.streefdatum >= vandaag && a.streefdatum <= plus(7));
    if (laat.length + week.length === 0) {
      return { tekst: 'Je hebt deze week geen deadlines, en er is niets te laat.', links: [{ tekst: 'Naar de Actielijst', href: '/community/vergaderingen/actielijst' }] };
    }
    return {
      tekst: `Je hebt ${week.length === 1 ? '1 deadline' : `${week.length} deadlines`} deze week${laat.length ? `, en ${laat.length === 1 ? '1 actie is' : `${laat.length} acties zijn`} te laat` : ''}:`,
      punten: [
        ...laat.map((a) => `Te laat: ${a.actie} (was ${datum(a.streefdatum)})`),
        ...week.map((a) => `${a.actie} (uiterlijk ${datum(a.streefdatum)})`),
      ],
      links: [{ tekst: 'Naar de Actielijst', href: '/community/vergaderingen/actielijst' }],
    };
  }

  // Besluiten en samenvatting
  if (heeft(vraag, 'besluit', 'besloten', 'samenvatting', 'besproken', 'afgelopen', 'notulen', 'verslag')) {
    const sinds = plus(-30);
    const recent = besluiten.filter((b) => b.datum >= sinds);
    const lijst = recent.length ? recent : besluiten.slice(0, 3);
    return {
      tekst: recent.length
        ? `De afgelopen maand ${recent.length === 1 ? 'is er 1 besluit' : `zijn er ${recent.length} besluiten`} genomen:`
        : 'De afgelopen maand is er niets besloten. Dit zijn de laatste besluiten:',
      punten: lijst.map((b) => `${datum(b.datum)}, ${b.overleg}: ${b.besluit}`),
      links: [{ tekst: 'Naar het Besluitenlogboek', href: '/community/vergaderingen/besluitenlogboek' }],
    };
  }

  // "Bereid mijn overleg voor": naar het volgende overleg, waar Bij alles op een rij zet
  if (heeft(vraag, 'voorbereid', 'bereid')) {
    const volgende = volgendeOverleggen(12).find((m) => g.overleggen.includes(m.overleg.id));
    if (!volgende) return { tekst: 'Je hebt de komende tijd geen overleg.', links: [{ tekst: 'Naar de agenda', href: '/community/vergaderingen' }] };
    return {
      tekst: `Je volgende overleg is het ${volgende.overleg.naam} op ${datum(volgende.datum)}. Op de pagina van dat overleg klik je op "Bereid mijn overleg voor". Dan zie je wat er sinds de vorige keer is besloten, welke acties nog openstaan en welke agendapunten er zijn.`,
      links: [{ tekst: 'Naar dit overleg', href: overlegLink(volgende.overleg.id, volgende.datum) }],
    };
  }

  // Overleggen
  if (heeft(vraag, 'overleg', 'vergader', 'meeting', 'agenda', 'wanneer')) {
    const volgende = volgendeOverleggen(12).filter((m) => g.overleggen.includes(m.overleg.id)).slice(0, 2);
    if (!volgende.length) return { tekst: 'Je hebt de komende tijd geen overleg.', links: [{ tekst: 'Naar de agenda', href: '/community/vergaderingen' }] };
    return {
      tekst: `Je volgende overleg is het ${volgende[0].overleg.naam} op ${datum(volgende[0].datum)}, ${volgende[0].overleg.tijd}.`,
      punten: volgende.slice(1).map((m) => `Daarna: ${m.overleg.naam} op ${datum(m.datum)}`),
      links: [
        { tekst: 'Alles van dit overleg', href: overlegLink(volgende[0].overleg.id, volgende[0].datum) },
        { tekst: 'Naar de agenda', href: '/community/vergaderingen' },
      ],
    };
  }

  // Initiatieven
  if (heeft(vraag, 'initiatief', 'initiatieven', 'idee')) {
    const mijn = ingediend.filter((i) => i.indiener === g.naam);
    return {
      tekst: `Er ${ingediend.length === 1 ? 'is 1 initiatief' : `zijn ${ingediend.length} initiatieven`} gemeld${mijn.length ? `, waarvan ${mijn.length} van jou` : ''}.`,
      punten: mijn.map((i) => `${i.naam}: ${i.fase ?? i.status}`.toLowerCase().replace(/^./, (c) => c.toUpperCase())),
      links: [
        { tekst: 'Naar de initiatieven', href: '/community/initiatieven' },
        { tekst: 'Een initiatief melden', href: '/community/initiatieven/melden' },
      ],
    };
  }

  // Roadmap
  // "Wat is een epic?": uitleg uit de woordenlijst
  if (heeft(vraag, 'wat is een', 'wat is het', 'wat zijn', 'wat betekent', 'betekenis')) {
    const b = vindBegrip(vraag);
    if (b) {
      return {
        tekst: `${b.woord}: ${b.uitleg}`,
        links: [{ tekst: 'Naar de woordenlijst', href: '/community/hulp#woordenlijst' }],
      };
    }
  }

  if (heeft(vraag, 'roadmap', 'epic', 'planning', 'gebouwd', 'bouwen', 'thema')) {
    const nu = epics.filter((e) => e.tertiaal === tertiaalNu && e.status !== 'Niet doen');
    return {
      tekst: `Deze periode wordt er aan ${nu.length} epics gewerkt, verdeeld over vijf thema's:`,
      punten: themas.map((t) => t.thema),
      links: [{ tekst: 'Naar de Tijdlijn', href: '/community/roadmap' }],
    };
  }

  // Rondleiding (review 10 december)
  if (heeft(vraag, 'rondleiding', 'uitleg', 'hoe werkt', 'rondkijken', 'tour')) {
    return {
      tekst: 'Ik leid je graag rond! In een paar stappen laat ik zien wat je waar vindt in de samenwerkomgeving.',
      links: [{ tekst: 'Start de rondleiding', href: 'actie:rondleiding' }],
    };
  }

  // Groet of hulp
  if (heeft(vraag, 'hallo', 'hoi', 'hey', 'help', 'wat kun', 'wie ben')) {
    return {
      tekst: `Hoi ${g.voornaam}! Ik ben Bij, de assistent van MijnInkomen. Net als de gemeenten werk ik graag samen. Ik zoek dingen voor je op in deze omgeving: je deadlines, besluiten, overleggen, contactpersonen, regelingen, initiatieven en de roadmap.`,
    };
  }

  return {
    tekst: 'Dat weet ik (nog) niet. Ik kan je helpen met je deadlines, besluiten, overleggen, contactpersonen en regelingen per gemeente, initiatieven en de roadmap.',
  };
}
