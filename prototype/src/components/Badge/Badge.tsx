/**
 * Badge – klein label naast een kop of in een lijst
 *
 * Twee soorten:
 *   - "voorbeeld" → markeert inhoud die nog niet echt is (voorbeeldtekst)
 *   - "status"    → de status van een onderwerp, bijv. "In ontwikkeling"
 *
 * NLDS heeft hiervoor (nog) geen Candidate-component; vergelijkbaar met de
 * community-component "Status Badge". De betekenis staat altijd in de tekst
 * zelf, niet alleen in de kleur (WCAG 1.4.1).
 */
import type { ReactNode } from 'react';
import './Badge.css';

type BadgeProps = {
  soort?: 'voorbeeld' | 'status';
  children?: ReactNode;
};

/**
 * Statussen krijgen een kleur die past bij de betekenis (review 9 december: in één oogopslag zien
 * hoe het ervoor staat). De status staat er altijd in tekst bij, de kleur is extra (WCAG 1.4.1).
 */
const statusKleur: Record<string, 'groen' | 'blauw' | 'geel' | 'rood' | 'grijs'> = {
  Besloten: 'groen', Beantwoord: 'groen', Opgepakt: 'groen', 'Opgenomen in de roadmap': 'groen', Uitgevoerd: 'groen', Afgerond: 'groen', 'In gebruik': 'groen', 'Naar de roadmap': 'groen',
  'In uitvoering': 'blauw', 'In behandeling': 'blauw', 'In beoordeling': 'blauw', 'In ontwikkeling': 'blauw',
  Open: 'geel', Ingediend: 'geel', 'In onderzoek': 'geel', Uitgesteld: 'geel',
  Afgewezen: 'rood',
  'Niet in gebruik': 'grijs',
};

export function Badge({ soort = 'voorbeeld', children }: BadgeProps) {
  const kleur = soort === 'status' && typeof children === 'string' ? statusKleur[children] : undefined;
  return (
    <span className={`mijninkomen-badge mijninkomen-badge--${soort}${kleur ? ` mijninkomen-badge--${kleur}` : ''}`}>
      {children ?? 'Voorbeeld'}
    </span>
  );
}
