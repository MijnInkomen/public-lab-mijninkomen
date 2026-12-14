/**
 * Agendapunten die communityleden aandragen voor een overleg.
 * Feedback Vincent (24 november): "Als MijnInkomen-medewerker wil ik weten hoe ik zaken opvoer. Vooral agenda."
 * In het prototype wordt niets opgeslagen: na verversen is de lijst weer leeg.
 */
import { useSyncExternalStore } from 'react';
import { volgendeOverleggen } from '../../content/community';

export type Doel = 'Informeren' | 'Meedenken' | 'Besluiten';
export type Agendapunt = {
  id: number;
  overlegId: string;
  datum: string;
  onderwerp: string;
  toelichting: string;
  doel: Doel;
  minuten: number;
  door: string;
};

// Eén voorbeeldpunt voor het eerstvolgende PO-overleg, zodat "Bereid mijn overleg voor" iets laat zien
const volgendePo = volgendeOverleggen(12).find((m) => m.overleg.id === 'po-overleg');
let lijst: Agendapunt[] = volgendePo
  ? [
      {
        id: 1,
        overlegId: 'po-overleg',
        datum: volgendePo.datum,
        onderwerp: 'Planning van de eerste release in 2027',
        toelichting: 'Welke epics gaan mee in de eerste release, en wat schuift door?',
        doel: 'Meedenken',
        minuten: 15,
        door: 'Mark Visser',
      },
    ]
  : [];
let volgendId = 2;
const luisteraars = new Set<() => void>();

export function voegAgendapuntToe(punt: Omit<Agendapunt, 'id'>) {
  lijst = [...lijst, { ...punt, id: volgendId++ }];
  luisteraars.forEach((l) => l());
}

export function useAgendapunten(): Agendapunt[] {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => lijst,
  );
}
