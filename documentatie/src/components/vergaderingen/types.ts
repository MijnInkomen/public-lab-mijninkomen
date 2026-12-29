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

export interface NieuwAgendapunt {
  overlegId: string;
  datum: string;
  onderwerp: string;
  toelichting: string;
  doel: Doel;
  minuten: number;
}

export interface Agendapunt extends NieuwAgendapunt {
  id: string;
  door: string;
  /** Heb jij dit punt aangedragen? */
  vanMij: boolean;
}

export interface NieuwOverleg {
  naam: string;
  datum: string;
  tijd: string;
  waar: string;
  wie: string;
  waarover: string;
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

/** Wat GET /api/vergaderingen teruggeeft. */
export interface Vergaderingen {
  overleggen: Overleg[];
  /** Losse overleggen, zoals een refinement, die een beheerder heeft toegevoegd. */
  losseMomenten: Moment[];
  agendapunten: Agendapunt[];
  verslagen: Verslag[];
  /** Mag deze bezoeker overleggen toevoegen en alles verwijderen? */
  isBeheerder: boolean;
}

/** Per veld een melding van de API, bijvoorbeeld { onderwerp: 'Vul het onderwerp in.' }. */
export type Fouten = Record<string, string>;
