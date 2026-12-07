/**
 * Agendapunten die communityleden aandragen voor een overleg.
 * Feedback Vincent (24 november): "Als MijnInkomen-medewerker wil ik weten hoe ik zaken opvoer. Vooral agenda."
 * In het prototype wordt niets opgeslagen: na verversen is de lijst weer leeg.
 */
import { useSyncExternalStore } from 'react';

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

let lijst: Agendapunt[] = [];
let volgendId = 1;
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
