/**
 * Vaste opbouw van elke pagina onder "Meer weten":
 * zijmenu tegen de linkerkant (net als niveau 2, keuze Isabella: overal hetzelfde),
 * en rechts het kruimelpad, een bovenkop, de titel (h1) en een korte intro.
 * Teksten: content/meer-weten.ts
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import type { ReactNode } from 'react';
import { KnopLink } from '../../components/KnopLink/KnopLink';
import { Kruimelpad } from '../../components/Kruimelpad/Kruimelpad';
import { ZijmenuPagina } from '../../components/Zijmenu/Zijmenu';
import { useHuidigPad } from '../../navigatie';
import { meerWetenMenu } from '../../content/meer-weten';

/** Iconen voor het zijmenu, net als op niveau 2 (keuze Isabella). Alleen versiering: de naam staat altijd in de link. */
const lijn = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {inhoud}
  </svg>
);
const menuIconen: Record<string, ReactNode> = {
  // Hoe werken we samen?: drie poppetjes (samenwerking)
  '/meer-weten': lijn(<><circle cx="12" cy="7" r="3" /><circle cx="5" cy="10" r="2" /><circle cx="19" cy="10" r="2" /><path d="M7 20c0-2.8 2.2-5 5-5s5 2.2 5 5" /><path d="M2 19c0-2 1.3-3.5 3-3.5M22 19c0-2-1.3-3.5-3-3.5" /></>),
  // Webinar: een scherm met een afspeelknop
  '/meer-weten/webinar': lijn(<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="M10 8l4 2-4 2z" /></>),
  // Kennismakingsgesprek: een tekstwolkje
  '/meer-weten/kennismaking': lijn(<><path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 9h8M8 12h5" /></>),
  // Communitylid worden: poppetje met een plusje
  '/meer-weten/communitylid': lijn(<><circle cx="10" cy="8" r="4" /><path d="M3 21c0-3.9 3.1-7 7-7 1.5 0 2.9.5 4 1.3" /><path d="M19 15v6M16 18h6" /></>),
};
const menuItems = meerWetenMenu.items.map((item) => ({ ...item, icoon: menuIconen[item.href] }));

export function MeerWetenPagina({ titel, tekst, children }: { titel: ReactNode; tekst: string; children: ReactNode }) {
  const pad = useHuidigPad();
  return (
    <ZijmenuPagina titel={meerWetenMenu.titel} items={menuItems} variant="app" inklapbaar>
      <Kruimelpad pad={pad} inPagina />
      <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{meerWetenMenu.titel}</p>
      <Heading level={1}>{titel}</Heading>
      <Paragraph purpose="lead">{tekst}</Paragraph>
      {children}
      {/* Survey december: contact opnemen prominenter, met een knop */}
      <aside className="mijninkomen-contactblok" aria-labelledby="mw-contact">
        <div>
          <h2 id="mw-contact">Nog vragen?</h2>
          <p>Wil je meer weten over MijnInkomen of de samenwerking? Neem contact op met het programmateam.</p>
        </div>
        <KnopLink href="/contact">Neem contact op</KnopLink>
      </aside>
    </ZijmenuPagina>
  );
}
