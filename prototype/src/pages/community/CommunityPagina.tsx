/**
 * Vaste opbouw van elke pagina in de communityomgeving (niveau 2):
 * verticaal zijmenu links, en rechts het vaste kopje "Communityomgeving",
 * de titel (h1) en een korte intro. Zelfde opbouw als op niveau 1, zodat
 * schermlezergebruikers zich meteen thuis voelen.
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { useEffect, type ReactNode } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { ZijmenuPagina } from '../../components/Zijmenu/Zijmenu';
import { communityMenu } from '../../content/community';
import { useHuidigPad } from '../../navigatie';
import { onthoudBezoek } from './laatstBekeken';
import { Bij } from './Bij';
import { Rondleiding } from './Rondleiding';
import { metBegrippen } from '../../components/Begrip/Begrip';

/** Iconen voor het zijmenu (keuze Isabella). Alleen versiering: de naam staat altijd in de link. */
const lijn = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {inhoud}
  </svg>
);
export const menuIconen: Record<string, ReactNode> = {
  // Home: een huisje
  '/community': lijn(<><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>),
  // Vergaderondersteuning: twee tekstwolkjes (overleg)
  '/community/vergaderingen': lijn(<><path d="M4 5h11v8H8l-4 3V5z" /><path d="M15 9h5v10l-3-2.5h-6v-3.5" /></>),
  // Stand van zaken steden: gebouwen
  '/community/steden': lijn(<><path d="M3 21h18" /><path d="M5 21V8l6-3v16" /><path d="M11 21V10l8 3v8" /><path d="M8 11v.01M8 14v.01M8 17v.01M15 15v.01M15 18v.01" /></>),
  // Roadmap & backlog: een route met twee punten
  '/community/roadmap': lijn(<><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7" /></>),
  // Initiatieven: een lampje (idee)
  '/community/initiatieven': lijn(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>),
  // Account: een poppetje
  '/community/account': lijn(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>),
  // Instellingen: schuifjes
  '/community/instellingen': lijn(<><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>),
  // Hulp: een vraagteken in een rondje
  '/community/hulp': lijn(<><circle cx="12" cy="12" r="10" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" /></>),
};
const menuItems = communityMenu.items.map((item) => ({ ...item, icoon: menuIconen[item.href] }));
import './community.css';

type CommunityPaginaProps = {
  titel: string;
  tekst: string;
  /** Het onderdeel waar deze (sub)pagina bij hoort, als klein kopje boven de titel */
  onderdeel?: string;
  /** Label "Voorbeeld" naast de titel */
  voorbeeld?: boolean;
  /** Eigen kop in plaats van de gewone titel en intro (alleen de homepage, keuze Isabella). Moet zelf een h1 bevatten. */
  held?: ReactNode;
  children: ReactNode;
};

export function CommunityPagina({ titel, tekst, onderdeel = communityMenu.titel, voorbeeld, held, children }: CommunityPaginaProps) {
  const pad = useHuidigPad();
  // Onthoud deze pagina voor "Laatst bekeken" op Home (keuze Isabella)
  useEffect(() => {
    onthoudBezoek({ href: pad, titel, onderdeel });
  }, [pad, titel, onderdeel]);

  return (
    <ZijmenuPagina titel={communityMenu.titel} items={menuItems} variant="app" inklapbaar>
      {held ?? (
        <>
          <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{onderdeel}</p>
          <Heading level={1}>
            {titel}
            {voorbeeld && (
              <>
                {' '}
                <Badge soort="voorbeeld">Voorbeeld</Badge>
              </>
            )}
          </Heading>
          {/* Moeilijke woorden in de tekst krijgen een uitleg in gewone taal (woordenlijst) */}
          <Paragraph purpose="lead">{metBegrippen(tekst)}</Paragraph>
        </>
      )}
      {children}
      {/* Bij, de assistent: rechtsonder op elke pagina van niveau 2 (review 10 december) */}
      <Bij />
      {/* Rondleiding voor wie voor het eerst inlogt (review 10 december) */}
      <Rondleiding />
    </ZijmenuPagina>
  );
}

/** Een tabel die op een smal scherm opzij kan scrollen (ook met het toetsenbord) */
export function TabelVak({ label, children }: { label: string; children: ReactNode }) {
  return (
    // tabIndex en role="region": toetsenbordgebruikers kunnen de tabel opzij scrollen (WCAG 2.1.1)
    <div className="mijninkomen-tabel-vak" role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  );
}

/** Een datum als "12 november 2026" */
export function Datum({ iso }: { iso: string }) {
  const tekst = new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  return <time dateTime={iso}>{tekst}</time>;
}
