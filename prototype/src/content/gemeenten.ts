/**
 * DEELNEMENDE GEMEENTEN
 * ---------------------
 * Eén lijst voor de hele site: de homepage toont de logo's, de pagina
 * "Hoe werken we samen?" toont de logo's met de rol.
 * Komt er een gemeente bij? Zet het logo in assets/gemeenten/ en voeg hier één regel toe.
 *
 * Logo's van de gemeenten: voor een openbare site is toestemming nodig.
 * Bij de echte bouw komt deze lijst waarschijnlijk uit het CMS.
 */
import logoAmsterdam from '../assets/gemeenten/logo-amsterdam.png';
import logoDenHaag from '../assets/gemeenten/logo-den-haag.png';
import logoSHertogenbosch from '../assets/gemeenten/logo-s-hertogenbosch.png';
import logoUtrecht from '../assets/gemeenten/logo-utrecht.png';

/**
 * De rollen zijn dezelfde als in de communityomgeving (niveau 2, content/community.ts),
 * volgens het document "Aanvaardvoorwaarden deelname MijnInkomen" (Fares Kamel).
 * Keuze Isabella: niveau 1 en 2 tonen dezelfde, meest actuele informatie.
 */
export type Rol = 'Meefinancierende stad' | 'Stapt in' | 'Communitylid';

export const gemeenten: { naam: string; logo: string; rol: Rol }[] = [
  { naam: 'Gemeente Den Haag', logo: logoDenHaag, rol: 'Meefinancierende stad' },
  { naam: 'Gemeente Utrecht', logo: logoUtrecht, rol: 'Meefinancierende stad' },
  { naam: 'Gemeente Amsterdam', logo: logoAmsterdam, rol: 'Stapt in' },
  { naam: "Gemeente 's-Hertogenbosch", logo: logoSHertogenbosch, rol: 'Communitylid' },
];

/**
 * KAART VAN NEDERLAND (niveau 1, december, eigen initiatief Isabella)
 * Waar de deelnemende gemeenten liggen, met hun rol. Dezelfde gemeenten en rollen als in de
 * communityomgeving (content/community.ts, "deelnemers"). lon/lat = ligging op de kaart.
 * Komt er een gemeente bij? Voeg hier één regel toe; de kaart en de tabel passen zich aan.
 */
export type KaartRol = Rol | 'In aantocht';
export const kaartGemeenten: { naam: string; rol: KaartRol; wat: string; lon: number; lat: number }[] = [
  { naam: 'Den Haag', rol: 'Meefinancierende stad', wat: 'Gebruikt MijnInkomen voor ALO, Bbz, bijzondere bijstand en de Stadspas.', lon: 4.3, lat: 52.08 },
  { naam: 'Utrecht', rol: 'Meefinancierende stad', wat: 'Gebruikt MijnInkomen voor ALO. Andere regelingen worden onderzocht.', lon: 5.12, lat: 52.09 },
  { naam: 'Amsterdam', rol: 'Stapt in', wat: 'Stapt in op het huidige ontwikkelteam.', lon: 4.9, lat: 52.37 },
  { naam: "'s-Hertogenbosch", rol: 'Communitylid', wat: 'Doet een pilot met MijnInkomen voor ALO.', lon: 5.3, lat: 51.69 },
  { naam: 'Enschede', rol: 'In aantocht', wat: 'Oriënteert zich op deelname.', lon: 6.89, lat: 52.22 },
  { naam: 'Lelystad', rol: 'In aantocht', wat: 'Oriënteert zich op deelname.', lon: 5.47, lat: 52.52 },
];

