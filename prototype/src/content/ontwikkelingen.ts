/**
 * TEKSTEN VAN HET ONDERDEEL "ONTWIKKELINGEN" (versie 2.1)
 * --------------------------------------------------------
 * Twee pagina's met een zijmenu. Elke pagina heeft een eigen functie, zodat
 * er geen informatie dubbel staat:
 *   - Wat MijnInkomen al kan  → wat AF is en gebruikt wordt
 *   - Waar we nu aan werken   → wat NU loopt, met een status
 * Bewuste keuzes van Isabella: alleen feiten, dus geen pagina met plannen
 * zonder datum ("Wat eraan komt") en geen aparte pagina met nieuwsberichten.
 * De homepage toont "Recent bijgewerkt", automatisch uit de datum bij elk project.
 *
 * Bij de echte bouw komt deze informatie waarschijnlijk uit GitHub of het CMS
 * (zie componenten.md). De volledige roadmap hoort bij niveau 2.
 *
 * De regelingen, gemeenten en statussen zijn gelijk aan "Status per regeling" in de
 * communityomgeving (niveau 2), op basis van de roadmap van Vincent van Beek.
 * Keuze Isabella: niveau 1 en 2 tonen dezelfde, meest actuele informatie.
 * De teksten en datums zijn nog VOORBEELDEN.
 */

export const ontwikkelingenMenu = {
  titel: 'Ontwikkelingen',
  items: [
    { label: 'Wat MijnInkomen al kan', href: '/ontwikkelingen' },
    { label: 'Waar we nu aan werken', href: '/ontwikkelingen/nu' },
  ],
};

// Dezelfde woorden als in de communityomgeving (niveau 2)
export type Status = 'In gebruik' | 'In ontwikkeling' | 'In onderzoek';

/** Een project op de detailpagina. Niet elk project heeft al een volledige pagina. */
export type Project = {
  slug: string; // het stukje adres: /ontwikkelingen/project/<slug>
  naam: string;
  samenvatting: string;
  soort: 'beschikbaar' | 'bezig';
  status: Status;
  gemeenten: string;
  bijgewerkt: string; // JJJJ-MM-DD – bepaalt ook "Recent bijgewerkt" op de homepage
  detail?: {
    blokken: { titel: string; tekst?: string; lijst?: string[] }[];
  };
};

export const projecten: Project[] = [
  // ── Wat MijnInkomen al kan ──
  {
    slug: 'stadspas',
    naam: 'Stadspas',
    samenvatting: 'Korting op sport, cultuur en activiteiten voor inwoners met een laag inkomen.',
    soort: 'beschikbaar',
    status: 'In gebruik',
    gemeenten: 'Den Haag',
    bijgewerkt: '2026-09-15',
    detail: {
      blokken: [
        {
          titel: 'Wat is de Stadspas?',
          tekst: 'Met de Stadspas krijgen inwoners met een laag inkomen korting. Bijvoorbeeld op sport, cultuur en uitjes in hun gemeente.',
        },
        {
          titel: 'Wat kan een inwoner in MijnInkomen?',
          lijst: [
            'De Stadspas online aanvragen.',
            'Zien hoe ver de aanvraag is.',
            'Een bericht krijgen als de pas klaar is.',
          ],
        },
        {
          titel: 'Wat doet de gemeente?',
          tekst: 'Een medewerker van de gemeente bekijkt de aanvraag in MijnInkomen en handelt hem af. Elke gemeente bepaalt zelf de regels, zoals tot welk inkomen je de pas kunt krijgen.',
        },
        {
          titel: 'Wat is de volgende stap?',
          tekst: 'Utrecht onderzoekt of het de U-pas ook via MijnInkomen gaat aanbieden. Andere gemeenten die aansluiten, kunnen dat ook.',
        },
      ],
    },
  },
  { slug: 'algemene-bijstand', naam: 'Algemene bijstand (ALO)', samenvatting: 'Geld om van te leven als je te weinig inkomen hebt en geen andere uitkering kunt krijgen.', soort: 'beschikbaar', status: 'In gebruik', gemeenten: 'Den Haag, Utrecht', bijgewerkt: '2026-06-01' },
  { slug: 'bbz', naam: 'Bbz (bijstand voor zelfstandigen)', samenvatting: 'Hulp voor ondernemers die tijdelijk te weinig inkomen hebben.', soort: 'beschikbaar', status: 'In gebruik', gemeenten: 'Den Haag', bijgewerkt: '2026-04-20' },
  // Jaarplan 2027: bijzondere bijstand wordt nog gebouwd (eerste versie T3 2026, live in 2027)
  { slug: 'bijzondere-bijstand', naam: 'Bijzondere bijstand', samenvatting: 'Geld voor kosten die je echt moet maken, maar zelf niet kunt betalen. Een eerste versie van het aanvraagformulier en de afhandeling wordt gebouwd; het doel is live in 2027.', soort: 'bezig', status: 'In ontwikkeling', gemeenten: 'Den Haag', bijgewerkt: '2026-12-10' },

  // ── Waar we nu aan werken ──
  {
    slug: 'basisproces-bijzondere-bijstand',
    naam: 'Basisproces bijzondere bijstand',
    samenvatting: 'Eén vaste manier om bijzondere bijstand aan te vragen en af te handelen, voor alle gemeenten.',
    soort: 'bezig',
    status: 'In ontwikkeling',
    gemeenten: 'Den Haag, Utrecht, Amsterdam',
    bijgewerkt: '2026-10-10',
    detail: {
      blokken: [
        {
          titel: 'Waar gaat het over?',
          tekst: 'Nu werkt elke gemeente op een eigen manier met bijzondere bijstand. Samen maken we één basisproces dat alle gemeenten kunnen gebruiken.',
        },
        {
          titel: 'Wat levert het op?',
          lijst: [
            'Inwoners vragen bijzondere bijstand in elke gemeente op dezelfde manier aan.',
            'Gemeenten hoeven het proces niet allemaal zelf te bedenken.',
            'Verbeteringen komen meteen bij alle gemeenten terecht.',
          ],
        },
        {
          titel: 'Hoe ver zijn we?',
          tekst: 'Het basisproces is in ontwikkeling. Den Haag, Utrecht en Amsterdam denken mee.',
        },
      ],
    },
  },
  { slug: 'aansluiting-amsterdam', naam: 'Aansluiting van Amsterdam', samenvatting: 'Amsterdam financiert mee, zit sinds augustus 2026 in de stuurgroep en wil medio 2027 live met ALO. Samen met de andere gemeenten onderzoekt Amsterdam bijzondere bijstand.', soort: 'bezig', status: 'In ontwikkeling', gemeenten: 'Amsterdam', bijgewerkt: '2026-08-28' },
  { slug: 'aansluiting-s-hertogenbosch', naam: "Aansluiting van 's‑Hertogenbosch", samenvatting: "'s‑Hertogenbosch doet een GBI-pilot voor algemene bijstand (ALO), met een koppeling op CiVision. Die koppeling moet ook andere kleinere gemeenten helpen.", soort: 'bezig', status: 'In ontwikkeling', gemeenten: "'s-Hertogenbosch", bijgewerkt: '2026-10-01' },
  { slug: 'meer-regelingen-utrecht', naam: 'Meer regelingen in Utrecht', samenvatting: 'Utrecht onderzoekt of het ook bijzondere bijstand, Bbz en de U-pas via MijnInkomen gaat aanbieden.', soort: 'bezig', status: 'In onderzoek', gemeenten: 'Utrecht', bijgewerkt: '2026-09-20' },
  { slug: 'status-voor-inwoners', naam: 'Duidelijker status voor inwoners', samenvatting: 'Inwoners zien beter waar hun aanvraag is en wat de volgende stap is.', soort: 'bezig', status: 'In ontwikkeling', gemeenten: 'Alle gemeenten', bijgewerkt: '2026-09-30' },
];

export const alKan = {
  titel: 'Wat MijnInkomen al kan',
  // Survey december: het woord "aanvraag", en het verschil met "Waar we nu aan werken"
  // Survey december (José): het doel, en dat het altijd om oplossingen voor alle gemeenten gaat
  tekst: 'Het doel is dat MijnInkomen op den duur alle inkomensregelingen ondersteunt, altijd met oplossingen die voor alle gemeenten werken. Deze aanvraagprocessen zijn af en worden al gebruikt in MijnInkomen. Wat nog wordt gebouwd, staat bij Waar we nu aan werken.',
};

// Survey december (Paul; should have volgens Vincent): het overzicht van regelingen per gemeente ook op de website.
// Dezelfde gegevens en labels als "Status per regeling" op niveau 2.
export const regelingenOverzicht = {
  titel: 'Welke gemeente gebruikt welke regeling?',
  tekst: 'Dezelfde gegevens als in de communityomgeving.',
};

export const nuBezig = {
  titel: 'Waar we nu aan werken',
  tekst: 'Hier wordt nu aan gebouwd: nieuwe aanvraagprocessen en verbeteringen. Bij elk onderwerp zie je hoe ver het is. Wat al af is, staat bij Wat MijnInkomen al kan.',
};

/** De projecten die het laatst zijn bijgewerkt, nieuwste eerst (voor de homepage) */
export function recentBijgewerkt(aantal: number): Project[] {
  return [...projecten].sort((a, b) => b.bijgewerkt.localeCompare(a.bijgewerkt)).slice(0, aantal);
}

export const projectDetail = {
  terug: { beschikbaar: 'Terug naar Wat MijnInkomen al kan', bezig: 'Terug naar Waar we nu aan werken' },
  status: 'Status',
  gemeenten: 'Gemeenten',
  bijgewerkt: 'Laatst bijgewerkt',
  nogNiet: 'Over dit onderwerp is nog geen uitgebreide informatie. Deze pagina wordt later aangevuld.',
  leesMeer: 'Lees meer',
};

export const naarMeerWeten = {
  tekst: 'Wil je weten hoe de gemeenten samenwerken?',
  link: 'Lees meer',
};
