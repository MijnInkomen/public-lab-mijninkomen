/**
 * VRAGEN EN IDEEËN BIJ DE ROADMAP (survey december, Selmar)
 * - Een communitylid stelt een vraag of draagt een idee aan, met een soort (algemeen, epic, feature)
 * - Het programmateam beantwoordt en sluit elke vraag met een status, zodat er altijd terugkoppeling is
 *   en een archief dat je kunt nalezen.
 * In het prototype wordt niets opgeslagen: na verversen staan alleen de voorbeelden er weer.
 */
import { useSyncExternalStore } from 'react';

export const soorten = ['Vraag (algemeen)', 'Vraag over een epic', 'Vraag over een feature', 'Idee bij een epic'] as const;
export type Soort = (typeof soorten)[number];
export const statussen = ['Open', 'In behandeling', 'Beantwoord', 'Afgewezen', 'Opgenomen in de roadmap'] as const;
export type VraagStatus = (typeof statussen)[number];

export type Vraag = {
  id: number;
  soort: Soort;
  over?: string; // de epic of feature waar het over gaat
  vraag: string;
  toelichting?: string;
  door: string;
  gemeente: string;
  datum: string;
  status: VraagStatus;
  antwoord?: string;
};

let lijst: Vraag[] = [
  {
    id: 3,
    soort: 'Vraag over een feature',
    over: 'Bugs en kleine wijzigingen',
    vraag: 'Waar zien we welke bugs al gemeld zijn?',
    door: 'Daan Smit',
    gemeente: 'Den Haag',
    datum: '2026-12-08',
    status: 'Open',
  },
  {
    id: 2,
    soort: 'Idee bij een epic',
    over: "API roadmap 2026 vaststellen o.b.v. API strategie en usecases raadpleeg-API's.",
    vraag: 'Eén lijst met alle API’s die gemeenten al gebruiken',
    toelichting: 'Dan zie je snel welke API’s je kunt hergebruiken.',
    door: 'Sanne de Vries',
    gemeente: 'Utrecht',
    datum: '2026-11-24',
    status: 'Opgenomen in de roadmap',
    antwoord: 'Goed idee. We nemen het mee bij het vaststellen van de API-roadmap.',
  },
  {
    id: 1,
    soort: 'Vraag (algemeen)',
    vraag: 'Komt er een testomgeving voor gemeenten die willen aansluiten?',
    door: 'Noor Bakker',
    gemeente: 'Amsterdam',
    datum: '2026-11-10',
    status: 'Beantwoord',
    antwoord: 'Ja. Een nieuwe gemeente krijgt eerst toegang tot de testomgeving, voordat ze live gaat.',
  },
];
let volgendId = 4;
const luisteraars = new Set<() => void>();
const meld = () => luisteraars.forEach((f) => f());

export function voegVraagToe(v: Omit<Vraag, 'id' | 'datum' | 'status'>) {
  const d = new Date();
  const datum = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  lijst = [{ ...v, id: volgendId++, datum, status: 'Open' }, ...lijst];
  meld();
}

export function beantwoordVraag(id: number, status: VraagStatus, antwoord: string) {
  lijst = lijst.map((v) => (v.id === id ? { ...v, status, antwoord: antwoord || v.antwoord } : v));
  meld();
}

export function useVragen() {
  return useSyncExternalStore(
    (f) => {
      luisteraars.add(f);
      return () => luisteraars.delete(f);
    },
    () => lijst,
  );
}
