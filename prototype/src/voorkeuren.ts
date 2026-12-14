/**
 * INSTELLINGEN: LEESVOORKEUREN EN MELDINGEN (december, eigen initiatief Isabella)
 * Op de pagina Account › Instellingen kies je zelf:
 * - tekstgrootte (5 maten), meer contrast, en licht of donker;
 * - hoe vaak je een samenvatting per e-mail krijgt (elke week, elke maand of nooit).
 * Dit geldt voor het hele prototype (niveau 1 en 2) en wordt onthouden in deze browser.
 *
 * Hoe het werkt: de keuzes komen als data-attributen op <html>
 * (data-tekst, data-contrast, data-thema). In styles/base.css staat wat er dan verandert.
 * Zo blijven de NLDS-componenten en de tokens gewoon werken.
 */
import { useSyncExternalStore } from 'react';

export type Tekstgrootte = 'kleiner' | 'normaal' | 'groot' | 'groter' | 'grootst';
export type Thema = 'licht' | 'donker' | 'systeem';
export type Samenvatting = 'week' | 'maand' | 'nooit';
export type Voorkeuren = { tekstgrootte: Tekstgrootte; hoogContrast: boolean; thema: Thema; samenvatting: Samenvatting };

export const tekstgroottes: { waarde: Tekstgrootte; label: string; procent: number }[] = [
  { waarde: 'kleiner', label: 'Kleiner', procent: 87.5 },
  { waarde: 'normaal', label: 'Normaal', procent: 100 },
  { waarde: 'groot', label: 'Groot', procent: 112.5 },
  { waarde: 'groter', label: 'Groter', procent: 125 },
  { waarde: 'grootst', label: 'Grootst', procent: 150 },
];

const SLEUTEL = 'mijninkomen-voorkeuren';
const standaard: Voorkeuren = { tekstgrootte: 'normaal', hoogContrast: false, thema: 'licht', samenvatting: 'week' };

function lees(): Voorkeuren {
  try {
    const opgeslagen = JSON.parse(localStorage.getItem(SLEUTEL) ?? '{}') as Partial<Voorkeuren> & { grootTekst?: boolean };
    // Oude versie had alleen "grootTekst" aan/uit
    if (opgeslagen.grootTekst && !opgeslagen.tekstgrootte) opgeslagen.tekstgrootte = 'groot';
    return { ...standaard, ...opgeslagen };
  } catch {
    return standaard;
  }
}

let huidig = lees();
const luisteraars = new Set<() => void>();

/** Zet de keuzes op de pagina (bij het opstarten en na elke wijziging) */
export function pasVoorkeurenToe() {
  const html = document.documentElement;
  html.dataset.tekst = huidig.tekstgrootte;
  if (huidig.hoogContrast) html.dataset.contrast = 'hoog';
  else delete html.dataset.contrast;
  const donker = huidig.thema === 'donker' || (huidig.thema === 'systeem' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  html.dataset.thema = donker ? 'donker' : 'licht';
}

export function wijzigVoorkeur(nieuw: Partial<Voorkeuren>) {
  huidig = { ...huidig, ...nieuw };
  try {
    localStorage.setItem(SLEUTEL, JSON.stringify(huidig));
  } catch {
    /* geen opslag: geldt dan alleen tot je de pagina ververst */
  }
  pasVoorkeurenToe();
  luisteraars.forEach((l) => l());
}

export function useVoorkeuren(): Voorkeuren {
  return useSyncExternalStore(
    (l) => {
      luisteraars.add(l);
      return () => luisteraars.delete(l);
    },
    () => huidig,
  );
}
