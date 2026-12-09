/**
 * PageFooter – eigen component (NL Design System heeft nog geen officiële
 * Page Footer; dit volgt het patroon "Page Footer" van de community)
 *
 * Onderaan elke pagina, licht zoals in het ontwerp.
 */
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Logo } from '../Logo/Logo';
import './PageFooter.css';

/** metZijmenu: de voet sluit direct aan op het zijmenu, net als op niveau 2 */
export function PageFooter({ metZijmenu = false }: { metZijmenu?: boolean }) {
  return (
    <footer className={`mijninkomen-page-footer${metZijmenu ? ' mijninkomen-page-footer--app' : ''}`}>
      <div className="mijninkomen-container mijninkomen-container--breed mijninkomen-page-footer__inner">
        <div>
          <div className="mijninkomen-page-footer__logo">
            <Logo />
          </div>
          <p>Gemeenten werken samen om inwoners met een laag inkomen beter te helpen.</p>
        </div>

        <div>
          <h2 className="mijninkomen-page-footer__kop">Contact</h2>
          <p>Vragen over MijnInkomen?</p>
          <p>
            <Link href="/contact">Neem contact op</Link>
          </p>
          <p>
            <Link href="https://www.linkedin.com/">
              Volg ons op LinkedIn (externe website)
            </Link>
          </p>
        </div>

        <nav aria-label="Footermenu">
          <h2 className="mijninkomen-page-footer__kop">Menu</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/ontwikkelingen">Ontwikkelingen</Link></li>
            <li><Link href="/meer-weten">Meer weten</Link></li>
            <li><Link href="/initiatief-melden">Initiatief melden</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacyverklaring</Link></li>
          </ul>
        </nav>
      </div>
      <div className="mijninkomen-container mijninkomen-container--breed">
        <p className="mijninkomen-page-footer__prototype">
          Dit is een prototype. De teksten zijn voorbeeldteksten.
        </p>
      </div>
    </footer>
  );
}
