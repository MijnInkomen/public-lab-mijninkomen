/**
 * De acties in het prototype, met wat de gebruiker heeft bijgewerkt (keuze Isabella:
 * je kunt je eigen acties bijwerken op de Actielijst). Home en Actielijst lezen allebei
 * uit deze lijst, dus een wijziging zie je meteen op beide pagina's.
 * Feedback 25 november ("kan je al makkelijk acties toevoegen?"): je voegt een actie toe op de
 * Actielijst, of hij komt uit het verslag van een overleg (zie verslagen.ts).
 * In het prototype wordt niets opgeslagen: na verversen staat alles weer op de beginwaarde.
 */
import { useSyncExternalStore } from 'react';
import { acties as beginActies, type ActieStatus } from '../../content/community';

export type Actie = (typeof beginActies)[number];

let lijst: Actie[] = beginActies.map((a) => ({ ...a }));
const luisteraars = new Set<() => void>();

/** Voeg een nieuwe actie toe. Hij komt bovenaan de lijst. */
export function voegActieToe(actie: Actie) {
  lijst = [actie, ...lijst];
  luisteraars.forEach((l) => l());
}

/** Werk één actie bij (status, nieuwe streefdatum en/of opmerking) */
export function wijzigActie(naam: string, wijziging: { status: ActieStatus; streefdatum?: string; opmerking?: string }) {
  lijst = lijst.map((a) =>
    a.actie === naam
      ? {
          ...a,
          status: wijziging.status,
          streefdatum: wijziging.streefdatum || a.streefdatum,
          opmerking: wijziging.opmerking?.trim() || a.opmerking,
        }
      : a,
  );
  luisteraars.forEach((l) => l());
}

export function useActies(): Actie[] {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => lijst,
  );
}

/** Aantal dagen van vandaag tot een datum (negatief = voorbij) */
export function dagenTot(iso: string) {
  const d = new Date();
  const vandaag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return Math.round((new Date(`${iso}T12:00:00`).getTime() - new Date(`${vandaag}T12:00:00`).getTime()) / 86400000);
}

/** "Nog 4 dagen", "Vandaag" of "14 dagen te laat" */
export function termijn(iso: string) {
  const dagen = dagenTot(iso);
  if (dagen < 0) return `${-dagen} ${dagen === -1 ? 'dag' : 'dagen'} te laat`;
  if (dagen === 0) return 'Vandaag';
  return `Nog ${dagen} ${dagen === 1 ? 'dag' : 'dagen'}`;
}
