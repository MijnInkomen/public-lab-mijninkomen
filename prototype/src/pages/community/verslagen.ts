/**
 * Verslagen van de overleggen (voorbeelddata).
 * Feedback 25 november (José): bij een vergadering maak je notulen, en daar horen de besluiten en
 * actiepunten bij. Het verslag staat bij het overleg in de agenda (zie Verslag.tsx).
 * De besluiten en acties uit dit voorbeeld staan ook in het Besluitenlogboek en de Actielijst
 * (content/community.ts).
 */
export type Verslag = {
  overlegId: string;
  datum: string;
  bron: 'Teams' | 'Zelf geschreven';
  door: string;
  samenvatting: string;
  besluiten: string[];
  acties: { actie: string; eigenaar: string; streefdatum: string }[];
};

export const verslagen: Verslag[] = [
  {
    overlegId: 'stuurgroep',
    datum: '2026-11-12',
    bron: 'Teams',
    door: 'Programmateam',
    samenvatting:
      'De stuurgroep besprak de voortgang van de roadmap en de nieuwe initiatieven. De planning voor 2027 en de manier van beoordelen van initiatieven zijn vastgelegd.',
    besluiten: ['De jaarplanning voor 2027 wordt in januari vastgesteld.', 'Nieuwe initiatieven worden voortaan elk kwartaal beoordeeld.'],
    acties: [
      { actie: 'Concept-jaarplanning 2027 delen met de stuurgroep', eigenaar: 'Programmateam', streefdatum: '2026-12-18' },
      { actie: 'Initiatieven van het afgelopen kwartaal klaarzetten voor beoordeling', eigenaar: 'Programmateam', streefdatum: '2027-01-08' },
    ],
  },
];
