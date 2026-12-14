/**
 * Adressen van de pagina's per gemeente en per overleg (review 9 december: het platform unieker maken).
 * - Gemeente: /community/steden/gemeente/<naam>, bijv. /community/steden/gemeente/s-hertogenbosch
 * - Overleg:  /community/vergaderingen/overleg/<overleg>/<datum>, bijv. /community/vergaderingen/overleg/stuurgroep/2026-11-12
 */
import { alleGemeenten, type Gemeente } from '../../content/community';

/** "'s-Hertogenbosch" → "s-hertogenbosch", "Den Haag" → "den-haag" */
export const gemeenteSlug = (g: string) => g.toLowerCase().replace(/^'/, '').replace(/ /g, '-');
export const gemeenteLink = (g: string) => `/community/steden/gemeente/${gemeenteSlug(g)}`;
export const gemeenteUitSlug = (slug: string): Gemeente | undefined => alleGemeenten.find((g) => gemeenteSlug(g) === slug);

export const overlegLink = (overlegId: string, datum: string) => `/community/vergaderingen/overleg/${overlegId}/${datum}`;

/**
 * Mijn gemeente eerst (december, eigen initiatief): lijsten met gemeenten tonen de gemeente van de
 * ingelogde gebruiker bovenaan. Wie landelijk werkt (bijvoorbeeld het programmateam), ziet de gewone volgorde.
 */
export function eigenEerst<T>(lijst: T[], gemeenteVan: (x: T) => string, mijnGemeente: string): T[] {
  return [...lijst].sort((a, b) => Number(gemeenteVan(b) === mijnGemeente) - Number(gemeenteVan(a) === mijnGemeente));
}

