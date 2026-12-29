export type Herhaling =
  | { soort: 'nde-weekdag'; n: number; weekdag: number; maanden?: number[] }
  | { soort: 'om-de-twee-weken'; start: string };

export interface Overleg {
  id: string;
  naam: string;
  kort: string;
  wie: string;
  hoeVaak: string;
  tijd: string;
  waar: string;
  herhaling: Herhaling;
  agenda: string[];
}

/** Eén keer dat een overleg plaatsvindt. */
export interface Moment {
  datum: string;
  overleg: Overleg;
}

export type Doel = 'Informeren' | 'Meedenken' | 'Besluiten';

export interface Agendapunt {
  id: number;
  overlegId: string;
  datum: string;
  onderwerp: string;
  toelichting: string;
  doel: Doel;
  minuten: number;
  door: string;
}

export interface Verslag {
  overlegId: string;
  datum: string;
  bron: 'Teams' | 'Zelf';
  door: string;
  samenvatting: string;
  besluiten: string[];
  acties: { actie: string; eigenaar: string; streefdatum: string }[];
}

export interface Vergaderingen {
  overleggen: Overleg[];
  /** Voorbeeldpunten zonder datum horen bij de eerstvolgende keer van dat overleg. */
  agendapunten: (Omit<Agendapunt, 'id' | 'datum'> & { datum?: string })[];
  verslagen: Verslag[];
}
