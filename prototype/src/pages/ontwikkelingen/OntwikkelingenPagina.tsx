/**
 * Vaste opbouw van elke pagina onder "Ontwikkelingen":
 * zijmenu tegen de linkerkant (net als niveau 2, keuze Isabella: overal hetzelfde),
 * en rechts het kruimelpad, een bovenkop, de titel (h1) en een korte intro.
 * Teksten: content/ontwikkelingen.ts
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import type { ReactNode } from 'react';
import { Kruimelpad } from '../../components/Kruimelpad/Kruimelpad';
import { ZijmenuPagina } from '../../components/Zijmenu/Zijmenu';
import { useHuidigPad } from '../../navigatie';
import { ontwikkelingenMenu } from '../../content/ontwikkelingen';
import './ontwikkelingen.css';

/** Iconen voor het zijmenu, net als op niveau 2 (keuze Isabella). Alleen versiering: de naam staat altijd in de link. */
const lijn = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {inhoud}
  </svg>
);
const menuIconen: Record<string, ReactNode> = {
  // Wat MijnInkomen al kan: een vinkje in een rondje
  '/ontwikkelingen': lijn(<><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></>),
  // Waar we nu aan werken: een klokje (nog bezig)
  '/ontwikkelingen/nu': lijn(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
};
const menuItems = ontwikkelingenMenu.items.map((item) => ({ ...item, icoon: menuIconen[item.href] }));

type Props = {
  titel: ReactNode;
  tekst: string;
  /** Bij een detailpagina: het menu-item waar hij onder valt */
  actiefItem?: string;
  /** Iets boven de bovenkop, bijv. een terug-link */
  boven?: ReactNode;
  children: ReactNode;
};

export function OntwikkelingenPagina({ titel, tekst, actiefItem, boven, children }: Props) {
  const pad = useHuidigPad();
  return (
    <ZijmenuPagina titel={ontwikkelingenMenu.titel} items={menuItems} variant="app" actiefItem={actiefItem} inklapbaar>
      <Kruimelpad pad={pad} inPagina />
      {boven}
      <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{ontwikkelingenMenu.titel}</p>
      <Heading level={1}>{titel}</Heading>
      <Paragraph purpose="lead">{tekst}</Paragraph>
      {children}
    </ZijmenuPagina>
  );
}
