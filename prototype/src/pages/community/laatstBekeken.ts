/**
 * Laatst bekeken pagina's in de communityomgeving (keuze Isabella: op Home staan je laatst
 * bekeken pagina's in plaats van pagina's die bij je functie horen).
 * Wordt onthouden in je browser (als dat kan). Home zelf telt niet mee.
 */
import { useSyncExternalStore } from 'react';

export type Bezocht = { href: string; titel: string; onderdeel: string };

const OPSLAG = 'mijninkomen-laatst-bekeken';
const MAX = 3;
const luisteraars = new Set<() => void>();

let lijst: Bezocht[] = (() => {
  try {
    const tekst = window.localStorage.getItem(OPSLAG);
    return tekst ? (JSON.parse(tekst) as Bezocht[]) : [];
  } catch {
    return [];
  }
})();

export function onthoudBezoek(b: Bezocht) {
  if (b.href === '/community' || lijst[0]?.href === b.href) return;
  lijst = [b, ...lijst.filter((x) => x.href !== b.href)].slice(0, MAX);
  try {
    window.localStorage.setItem(OPSLAG, JSON.stringify(lijst));
  } catch {
    // Opslaan lukt niet (bijv. privévenster): dan geldt het alleen nu
  }
  luisteraars.forEach((l) => l());
}

export function useLaatstBekeken(): Bezocht[] {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => lijst,
  );
}
