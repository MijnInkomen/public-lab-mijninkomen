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
