/**
 * ZijmenuPagina – pagina met een verticaal menu aan de linkerkant
 *
 * Voor de onderdelen met meer informatie (Ontwikkelingen en Meer weten).
 * Feedback van de opdrachtgever: een verticaal menu is overzichtelijker bij
 * veel informatie, en moet op alle pagina's van een onderdeel hetzelfde zijn.
 *
 * - Het menu is een <nav> met een eigen naam, zodat schermlezers het vinden.
 * - De huidige pagina krijgt aria-current="page" (via de NLDS Link, prop current).
 * - Op een detailpagina (bijv. /ontwikkelingen/project/stadspas) wordt het
 *   bovenliggende menu-item gemarkeerd met aria-current="true".
 * - Op een smal scherm staat het menu boven de inhoud.
 * - De naam van het onderdeel staat niet in het menu zelf, maar als vast kopje
 *   boven de titel van de pagina (keuze Isabella: overal dezelfde opbouw).
 *   Schermlezers horen de naam via aria-label op de <nav>.
 *
 * - Een menu-item kan subitems hebben: eigen pagina's binnen dat onderdeel, zoals
 *   in het menu van de NL Design System-website (keuze Isabella). Ze staan alleen
 *   open bij het onderdeel waar je bent, zodat het menu kort en rustig blijft.
 *   Het onderdeel krijgt dan aria-current="true", de subpagina aria-current="page".
 *
 * - Inklapbaar (niveau 1 en 2, keuze Isabella): elk onderdeel heeft een icoon. Met de knop
 *   bovenaan klap je het menu in; dan zie je alleen de iconen. Ga je met de muis of het
 *   toetsenbord op een icoon staan, dan zie je in een klein labeltje hoe het heet.
 *   Toegankelijk: de naam blijft altijd de tekst van de link (schermlezers horen hem gewoon),
 *   het labeltje verdwijnt met Escape en blijft staan als je er met de muis op gaat (WCAG 1.4.13).
 *   Je keuze wordt onthouden in je browser. Op een telefoon is het menu altijd uitgeklapt.
 *
 * NLDS heeft (nog) geen officiële component voor een zijmenu; dit gebruikt de
 * officiële NLDS Link.
 */
import { Link } from '@nl-design-system-candidate/link-react/css';
import { useEffect, useState, type ReactNode } from 'react';
import { useHuidigPad } from '../../navigatie';
import './Zijmenu.css';

export type ZijmenuSubitem = { label: string; href: string };
/** apart: dit item staat los van de rest, met een lijn erboven (bijv. Account) */
export type ZijmenuItem = { label: string; href: string; sub?: ZijmenuSubitem[]; apart?: boolean; icoon?: ReactNode };

// ── Ingeklapt of niet: onthouden tussen pagina's en (als dat kan) in de browser ──
const OPSLAG = 'mijninkomen-zijmenu-ingeklapt';
let ingeklaptNu = (() => {
  try {
    return window.localStorage.getItem(OPSLAG) === 'ja';
  } catch {
    return false;
  }
})();

/** Pijltjes voor de knop In- en uitklappen (alleen versiering) */
const Inklappen = ({ dicht }: { dicht: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M9 4v16" />
    <path d={dicht ? 'M13 10l2 2-2 2' : 'M16 10l-2 2 2 2'} />
  </svg>
);

type ZijmenuPaginaProps = {
  titel: string;
  items: ZijmenuItem[];
  /** Bij een detailpagina: welk menu-item hoort erbij? */
  actiefItem?: string;
  /**
   * 'pagina' (standaard, niveau 1): menu en inhoud samen in het midden van de pagina.
   * 'app' (niveau 2): menu helemaal tegen de linkerkant van het scherm, zoals in
   * een werkprogramma; de inhoud krijgt de rest van de breedte (keuze Isabella).
   */
  variant?: 'pagina' | 'app';
  /** Mag het menu in- en uitgeklapt worden? (alleen bij variant 'app') */
  inklapbaar?: boolean;
  children: ReactNode;
};

export function ZijmenuPagina({ titel, items, actiefItem, variant = 'pagina', inklapbaar = false, children }: ZijmenuPaginaProps) {
  const pad = useHuidigPad();
  const [ingeklapt, setIngeklapt] = useState(inklapbaar && ingeklaptNu);
  // Escape verbergt het labeltje (WCAG 1.4.13); het komt terug bij het volgende icoon
  const [labelWeg, setLabelWeg] = useState(false);

  useEffect(() => {
    if (!ingeklapt) return;
    const opToets = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLabelWeg(true);
    };
    document.addEventListener('keydown', opToets);
    return () => document.removeEventListener('keydown', opToets);
  }, [ingeklapt]);

  function wissel() {
    const nieuw = !ingeklapt;
    ingeklaptNu = nieuw;
    setIngeklapt(nieuw);
    try {
      window.localStorage.setItem(OPSLAG, nieuw ? 'ja' : 'nee');
    } catch {
      // Opslaan lukt niet (bijv. privévenster): dan geldt het alleen nu
    }
  }

  const menu = (
    <nav
      className={`mijninkomen-zijmenu${ingeklapt ? ' mijninkomen-zijmenu--ingeklapt' : ''}${labelWeg ? ' mijninkomen-zijmenu--label-weg' : ''}`}
      aria-label={titel}
      onMouseOver={() => setLabelWeg(false)}
      onFocus={() => setLabelWeg(false)}
    >
        {inklapbaar && (
          <button type="button" className="mijninkomen-zijmenu__inklappen" onClick={wissel}>
            <Inklappen dicht={ingeklapt} />
            <span className="mijninkomen-zijmenu__label">{ingeklapt ? 'Menu uitklappen' : 'Menu inklappen'}</span>
          </button>
        )}
        <ul>
          {items.map((item) => {
            // Zit je op een subpagina van dit item? Dan is het item 'true' en de subpagina 'page'
            const opSubpagina = item.sub?.some((sub) => sub.href === pad) ?? false;
            const huidig = opSubpagina
              ? 'true'
              : item.href === pad
                ? 'page'
                : item.href === actiefItem
                  ? 'true'
                  : undefined;
            return (
              <li key={item.href} className={item.apart ? 'mijninkomen-zijmenu__apart' : undefined}>
                <Link href={item.href} current={huidig}>
                  {item.icoon && <span className="mijninkomen-zijmenu__icoon">{item.icoon}</span>}
                  <span className="mijninkomen-zijmenu__label">{item.label}</span>
                </Link>
                {/* Subpagina's: alleen open bij het onderdeel waar je bent (niet als het menu is ingeklapt) */}
                {huidig && !ingeklapt && item.sub && item.sub.length > 0 && (
                  <ul className="mijninkomen-zijmenu__sub">
                    {item.sub.map((sub) => (
                      <li key={sub.href}>
                        <Link href={sub.href} current={sub.href === pad ? 'page' : undefined}>
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
    </nav>
  );

  if (variant === 'app') {
    return (
      <div className={`mijninkomen-zijmenu-app${ingeklapt ? ' mijninkomen-zijmenu-app--ingeklapt' : ''}`}>
        {/* De lichtgroene balk loopt over de hele hoogte; het menu zelf blijft in beeld */}
        <div className="mijninkomen-zijmenu-app__zijkant">{menu}</div>
        <div className="mijninkomen-zijmenu-app__inhoud">{children}</div>
      </div>
    );
  }

  return (
    <div className="mijninkomen-container mijninkomen-zijmenu-pagina">
      {menu}
      <div className="mijninkomen-zijmenu-pagina__inhoud">{children}</div>
    </div>
  );
}
