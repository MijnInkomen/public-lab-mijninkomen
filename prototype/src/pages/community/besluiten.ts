/**
 * De besluiten in het prototype, met de besluiten die communityleden toevoegen.
 * Feedback 25 november ("hoe voer ik nieuwe besluiten op?"): je voegt een besluit toe in het
 * Besluitenlogboek, of het komt uit het verslag van een overleg (zie verslagen.ts).
 * Home en het Besluitenlogboek lezen allebei uit deze lijst.
 * In het prototype wordt niets opgeslagen: na verversen staat alles weer op de beginwaarde.
 */
import { useSyncExternalStore } from 'react';
import { besluiten as beginBesluiten } from '../../content/community';

export type Besluit = (typeof beginBesluiten)[number];

let lijst: Besluit[] = [...beginBesluiten];
const luisteraars = new Set<() => void>();

/** Voeg een besluit toe. De lijst blijft op datum gesorteerd, het nieuwste bovenaan. */
export function voegBesluitToe(besluit: Besluit) {
  lijst = [besluit, ...lijst].sort((a, b) => b.datum.localeCompare(a.datum));
  luisteraars.forEach((l) => l());
}

export function useBesluiten(): Besluit[] {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => lijst,
  );
}
