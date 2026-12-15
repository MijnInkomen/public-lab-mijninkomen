/**
 * REGELINGLABEL (survey december, Vincent: "gebruik deze labels ook bij stand van zaken steden")
 * Dezelfde stijl als de fase-labels op de tijdlijn: een rond label met een icoon én het woord.
 * Gebruikt op niveau 2 (Status per regeling, Rollen en contactpersonen) en niveau 1 (Wat MijnInkomen al kan).
 *
 * Toegankelijkheid: het icoon is versiering (aria-hidden); de status staat er altijd in woorden (WCAG 1.4.1).
 */
import type { ReactNode } from 'react';
import './RegelingLabel.css';

export type RegelingStatus = 'In gebruik' | 'In ontwikkeling' | 'In onderzoek' | 'Niet in gebruik';

const iconen: Record<RegelingStatus, ReactNode> = {
  // In gebruik: een vinkje
  'In gebruik': <path d="M5 12.5l4.5 4.5L19 7.5" />,
  // In ontwikkeling: een moersleutel, net als "Realisatie" op de tijdlijn
  'In ontwikkeling': <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7V20h3.3l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z" />,
  // In onderzoek: een vergrootglas, net als "Analyse"
  'In onderzoek': (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  // Niet in gebruik: een leeg rondje
  'Niet in gebruik': <circle cx="12" cy="12" r="7" />,
};

const klasse = (s: RegelingStatus) => `mi-regeling mi-regeling--${s.toLowerCase().replace(/ /g, '-')}`;

export function RegelingLabel({ status, voor }: { status: RegelingStatus; voor?: string }) {
  return (
    <span className={klasse(status)}>
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {iconen[status]}
      </svg>
      {voor ? `${voor}: ${status.toLowerCase()}` : status}
    </span>
  );
}
