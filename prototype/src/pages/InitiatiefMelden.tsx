/**
 * PAGINA "INITIATIEF MELDEN" (versie 2.1)
 *
 * Keuze Isabella: een eigen pagina in het hoofdmenu, want het is een ACTIE die
 * los staat van de informatie onder "Meer weten".
 * Feedback opdrachtgever: initiatief melden is iets anders dan een
 * kennismakingsgesprek, en is ook voor wie nog geen communitylid is.
 * Het blok "Initiatief melden of kennismaken?" is weggehaald (keuze Isabella:
 * de titel en de inleiding zeggen al waar de pagina voor is).
 * December (feedback Isabella: te vol, geen passend plaatje): korter en rustiger.
 * - Een plaatje van een lamp (een idee) in plaats van drie poppetjes
 * - "Wat kun je melden?" als drie korte blokjes met een icoon, in plaats van lappen tekst
 * - "Voor wie" en "Waar zoeken we naar" zitten nu in één zin
 * - Eerst zie je in drie stappen wat er gebeurt, daarna het formulier
 * December (feedback Isabella): twee pagina's met een zijmenu, net als Ontwikkelingen en Meer weten.
 * "Al gemelde initiatieven" staat bovenaan in het menu (eerst kijken), met een zoekveld.
 * Teksten: content/initiatief.ts
 */

/** Kleine iconen bij de drie soorten (alleen versiering: de tekst staat ernaast) */
const icoon = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {inhoud}
  </svg>
);
const soortIconen = [
  icoon(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>),
  icoon(<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 9l-2 2 2 2M16 9l2 2-2 2M13 8l-2 6" /></>),
];
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../components/Badge/Badge';
import { Formulier, PrivacyRegel, type Veld } from '../components/Formulier/Formulier';
import { Kruimelpad } from '../components/Kruimelpad/Kruimelpad';
import { ZijmenuPagina } from '../components/Zijmenu/Zijmenu';
import { Zoekveld } from '../components/Zoekveld/Zoekveld';
import { useHuidigPad } from '../navigatie';
import { alGemeld, initiatiefDaarna, initiatiefFormulier, initiatiefIntro, initiatiefMenu, watMelden } from '../content/initiatief';
import { useState, type ReactNode } from 'react';

const velden: Veld[] = [
  { naam: 'naam', label: 'Naam', soort: 'tekst', autoComplete: 'name', fout: 'Vul je naam in.' },
  { naam: 'organisatie', label: 'Gemeente of organisatie', soort: 'tekst', autoComplete: 'organization', fout: 'Vul je gemeente of organisatie in.' },
  { naam: 'email', label: 'E-mailadres', soort: 'email', autoComplete: 'email', omschrijving: 'Bijvoorbeeld: naam@gemeente.nl', fout: 'Vul je e-mailadres in.' },
  { naam: 'initiatief', label: 'Naam van het initiatief', soort: 'tekst', fout: 'Vul de naam van het initiatief in.' },
  {
    naam: 'fase',
    label: 'Hoe ver is het initiatief?',
    soort: 'keuzelijst',
    opties: [
      { waarde: 'idee', label: 'Het is nog een idee' },
      { waarde: 'bezig', label: 'We zijn ermee bezig' },
      { waarde: 'klaar', label: 'Het werkt al' },
    ],
    fout: 'Kies hoe ver het initiatief is.',
  },
  {
    naam: 'omschrijving',
    label: 'Wat is het initiatief?',
    omschrijving: 'Beschrijf in een paar zinnen wat het is en voor wie het is.',
    soort: 'tekstvak',
    fout: 'Beschrijf wat het initiatief is.',
  },
  { naam: 'link', label: 'Website of meer informatie', soort: 'tekst', verplicht: false, omschrijving: 'Bijvoorbeeld een link naar een projectpagina.' },
];

/** Iconen voor het zijmenu (versiering: de naam staat altijd in de link) */
const menuIconen: Record<string, ReactNode> = {
  '/initiatief-melden/gemeld': icoon(<><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></>),
  '/initiatief-melden': icoon(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>),
};
const menuItems = initiatiefMenu.items.map((item) => ({ ...item, icoon: menuIconen[item.href] }));

/** Vaste opbouw: zijmenu links, rechts het kruimelpad, de titel en de inleiding */
function InitiatiefPagina({ titel, tekst, children }: { titel: ReactNode; tekst: string; children: ReactNode }) {
  const pad = useHuidigPad();
  return (
    <ZijmenuPagina titel={initiatiefMenu.titel} items={menuItems} variant="app" inklapbaar>
      <Kruimelpad pad={pad} inPagina />
      <Heading level={1}>{titel}</Heading>
      <Paragraph purpose="lead">{tekst}</Paragraph>
      {children}
    </ZijmenuPagina>
  );
}

export function InitiatiefMelden() {
  return (
    <InitiatiefPagina titel={initiatiefIntro.titel} tekst={initiatiefIntro.tekst}>
      <ul className="mijninkomen-init-soorten mijninkomen-init-soorten--kort" aria-label={watMelden.titel}>
        {watMelden.soorten.map((s, i) => (
          <li key={s.titel} className="mijninkomen-init-soort">
            <span className="mijninkomen-init-soort__icoon">{soortIconen[i]}</span>
            <span>
              <strong>{s.titel}:</strong> {s.tekst.charAt(0).toLowerCase() + s.tekst.slice(1)}
            </span>
          </li>
        ))}
      </ul>

      {/* Eerst kijken of het idee er al is (survey december): duidelijk, vóór het formulier */}
      <p className="mijninkomen-init-verwijzing">
        <strong>{watMelden.naarGemeld}</strong> <Link href="/initiatief-melden/gemeld">{watMelden.naarGemeldLink}</Link>
      </p>

      <div className="mijninkomen-smalle-inhoud">
        {/* ZO GAAT HET VERDER: eerst weten wat er gebeurt, dan pas het formulier */}
        <section className="mijninkomen-blok-ruimte" aria-labelledby="init-daarna">
          <Heading level={2} id="init-daarna">
            {initiatiefDaarna.titel} <Badge />
          </Heading>
          <ol className="mijninkomen-init-stappen">
            {initiatiefDaarna.stappen.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>

        {/* FORMULIER */}
        <section className="mijninkomen-kaart mijninkomen-formulierkaart" aria-labelledby="init-formulier">
          <Heading level={2} id="init-formulier">{initiatiefFormulier.titel}</Heading>
          <PrivacyRegel />
          <Formulier velden={velden} knop={initiatiefFormulier.knop} bevestiging={initiatiefFormulier.bevestiging} />
        </section>

        <Paragraph>
          {watMelden.vraag} <Link href="/contact">{watMelden.vraagLink}</Link>
        </Paragraph>
      </div>
    </InitiatiefPagina>
  );
}

/** Zoekt in alle tekst van een initiatief, zonder op hoofdletters of accenten te letten */
const gewoon = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Al gemelde initiatieven (survey december, must have): een eigen pagina met een zoekveld. Voorbeelddata. */
export function InitiatievenGemeld() {
  const [zoek, setZoek] = useState('');
  const woorden = gewoon(zoek).split(/\s+/).filter(Boolean);
  const gevonden = alGemeld.lijst.filter((i) => {
    const tekst = gewoon([i.naam, i.omschrijving, i.organisatie, i.contact, i.fase, i.status].join(' '));
    return woorden.every((w) => tekst.includes(w));
  });
  const aantal = gevonden.length === 1 ? '1 initiatief' : `${gevonden.length} initiatieven`;

  return (
    <InitiatiefPagina
      titel={
        <>
          {alGemeld.titel} <Badge />
        </>
      }
      tekst={alGemeld.tekst}
    >
      <p className="mijninkomen-voorbeeldbanner-n1">{alGemeld.voorbeeld}</p>

      {/* Zoeken in plaats van scrollen (feedback Isabella): hetzelfde zoekveld als op niveau 2. Zoekt in naam, omschrijving, organisatie, contact, fase en status. */}
      <div className="mijninkomen-init-zoek">
        <Zoekveld id="init-zoek" waarde={zoek} onWijzig={setZoek} gebied="Gemelde initiatieven" />
      </div>
      <p className="mijninkomen-init-zoek__aantal" aria-live="polite">
        {aantal}
      </p>

      {gevonden.length === 0 ? (
        <p className="mijninkomen-init-verwijzing">
          {alGemeld.geenResultaat} <Link href="/initiatief-melden">{alGemeld.naarMeldenLink}</Link>
        </p>
      ) : (
        <ul className="mijninkomen-al-gemeld">
          {gevonden.map((i) => (
            <li key={i.naam} className="mijninkomen-al-gemeld__item">
              <Heading level={2} appearance="level-5">{i.naam}</Heading>
              <p>{i.omschrijving}</p>
              <dl>
                <div><dt>Van</dt><dd>{i.organisatie} ({i.contact})</dd></div>
                <div><dt>Hoe ver</dt><dd>{i.fase}</dd></div>
                <div><dt>Status</dt><dd><Badge soort="status">{i.status}</Badge></dd></div>
                <div><dt>Gemeld op</dt><dd>{new Date(i.gemeld).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
                {i.link && <div><dt>Meer informatie</dt><dd>{i.link}</dd></div>}
              </dl>
            </li>
          ))}
        </ul>
      )}

      <p className="mijninkomen-init-verwijzing">
        <strong>{alGemeld.naarMelden}</strong> <Link href="/initiatief-melden">{alGemeld.naarMeldenLink}</Link>
      </p>
    </InitiatiefPagina>
  );
}
