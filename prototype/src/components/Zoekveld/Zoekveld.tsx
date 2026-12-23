/**
 * ZOEKVELD – één zoekveld voor de hele site (niveau 1 en 2), december (feedback Isabella: alle zoekbalken gelijk).
 * Een kort zichtbaar label ("Zoeken") en een vergrootglas in het veld.
 *
 * Toegankelijkheid:
 * - Het label is zichtbaar en gekoppeld aan het veld (WCAG 1.3.1, 3.3.2). Geen placeholder als enige uitleg.
 * - Het vergrootglas is versiering (aria-hidden).
 * - role="search" maakt er een zoek-gebied van, zodat schermlezers er direct naartoe kunnen springen.
 * - type="search": met Esc maak je het veld leeg in de meeste browsers.
 */
import './Zoekveld.css';

type ZoekveldProps = {
  id: string;
  waarde: string;
  onWijzig: (waarde: string) => void;
  /** Standaard "Zoeken" */
  label?: string;
  /** Wat het zoek-gebied doorzoekt, voor schermlezers (bijv. "Besluiten") */
  gebied?: string;
};

export function Zoekveld({ id, waarde, onWijzig, label = 'Zoeken', gebied }: ZoekveldProps) {
  return (
    <div className="mijninkomen-formulier__veld mijninkomen-zoekveld" role="search" aria-label={gebied}>
      <label htmlFor={id} className="mijninkomen-formulier__label">
        {label}
      </label>
      <div className="mijninkomen-zoekveld__vak">
        <svg className="mijninkomen-zoekveld__icoon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M20 20l-4.2-4.2" />
        </svg>
        <input
          id={id}
          type="search"
          className="mijninkomen-formulier__invoer mijninkomen-zoekveld__invoer"
          value={waarde}
          onChange={(e) => onWijzig(e.target.value)}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
