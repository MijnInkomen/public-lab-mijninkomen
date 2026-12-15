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
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../components/Badge/Badge';
import { Formulier, PrivacyRegel, type Veld } from '../components/Formulier/Formulier';
import { IdeeIllustratie } from '../components/Illustration/OverIllustraties';
import { alGemeld, initiatiefDaarna, initiatiefFormulier, initiatiefIntro, watMelden } from '../content/initiatief';
import type { ReactNode } from 'react';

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

export function InitiatiefMelden() {
  return (
    <>
      <section className="mijninkomen-pagina-intro" aria-labelledby="init-titel">
        <div className="mijninkomen-container mijninkomen-pagina-intro__inner">
          <div>
            <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{initiatiefIntro.bovenkop}</p>
            <Heading level={1} id="init-titel">{initiatiefIntro.titel}</Heading>
            <Paragraph purpose="lead">{initiatiefIntro.tekst}</Paragraph>
          </div>
          <div className="mijninkomen-pagina-intro__beeld">
            <IdeeIllustratie />
          </div>
        </div>
      </section>

      <div className="mijninkomen-container mijninkomen-section">
        <div className="mijninkomen-smalle-inhoud">
          {/* WAT KUN JE MELDEN: drie korte blokjes */}
          <section className="mijninkomen-blok-ruimte" aria-labelledby="init-wat">
            <Heading level={2} id="init-wat">{watMelden.titel}</Heading>
            <ul className="mijninkomen-init-soorten">
              {watMelden.soorten.map((s, i) => (
                <li key={s.titel} className="mijninkomen-init-soort">
                  <span className="mijninkomen-init-soort__icoon">{soortIconen[i]}</span>
                  <strong>{s.titel}</strong>
                  <span>{s.tekst}</span>
                </li>
              ))}
            </ul>
            <Paragraph>{watMelden.onder}</Paragraph>
            <Paragraph>
              {watMelden.vraag} <a href="/contact">{watMelden.vraagLink}</a>
            </Paragraph>
          </section>

          {/* AL GEMELD (survey december, must have): eerst kijken of je idee er al is. Voorbeelddata. */}
          <section className="mijninkomen-blok-ruimte" aria-labelledby="init-gemeld">
            <Heading level={2} id="init-gemeld">
              {alGemeld.titel} <Badge />
            </Heading>
            <Paragraph>{alGemeld.tekst}</Paragraph>
            <p className="mijninkomen-voorbeeldbanner-n1">{alGemeld.voorbeeld}</p>
            <ul className="mijninkomen-al-gemeld">
              {alGemeld.lijst.map((i) => (
                <li key={i.naam} className="mijninkomen-al-gemeld__item">
                  <Heading level={3} appearance="level-5">{i.naam}</Heading>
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
          </section>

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
        </div>
      </div>
    </>
  );
}
