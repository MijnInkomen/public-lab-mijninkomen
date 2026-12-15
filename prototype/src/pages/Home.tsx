/**
 * HOMEPAGE (niveau 1, versie 2.1)
 *
 * Een overzicht dat nieuwsgierig maakt en doorstuurt naar meer informatie
 * (feedback opdrachtgever). Blokken van boven naar beneden:
 *   1. Wat is MijnInkomen?  – korte uitleg + knoppen naar Ontwikkelingen en Meer weten
 *   2. Waarom samen?        – drie korte punten
 *   3. Wie doen mee?        – logo's + korte tekst + link naar "Hoe werken we samen?"
 *   4. Recent bijgewerkt    – de 3 laatst bijgewerkte projecten, met status en "Lees meer"
 *   5. Wil je meer weten?   – het volgende webinar, link naar de webinarpagina
 *
 * Bewust NIET op de homepage: de rollen van de gemeenten, de regelingen, de
 * formulieren. Die staan op hun eigen pagina; zo staat niets dubbel.
 * Teksten: content/home.ts.
 */
import type { ReactNode } from 'react';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import skyline from '../assets/skyline.png';
import { Badge } from '../components/Badge/Badge';
import { Icon } from '../components/Icon/Icon';
import { KnopLink } from '../components/KnopLink/KnopLink';
import { deelnemers, doorklikken, nuStraks, recentBijgewerkt, waarom, wat, webinarVerwijzing } from '../content/home';
import { projectDetail, recentBijgewerkt as zoekRecent } from '../content/ontwikkelingen';
import { datumKort, datumVoluit, komendeWebinars } from '../content/webinars';
import './Home.css';

/** Iconen voor "Nu en straks": een vinkje (al af), een pijl vooruit (komt eraan), een vlag (het doel) */
const nuStraksIcoon = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {inhoud}
  </svg>
);
const nuStraksIconen = [
  nuStraksIcoon(<path d="M5 12.5l4.5 4.5L19 7.5" />),
  nuStraksIcoon(<><path d="M5 12h13" /><path d="M13 6l6 6-6 6" /></>),
  nuStraksIcoon(<><path d="M6 21V4" /><path d="M6 4h11l-2.5 4L17 12H6" /></>),
];

export function Home() {
  const volgendWebinar = komendeWebinars()[0];
  const recent = zoekRecent(recentBijgewerkt.aantal);

  return (
    <>
      {/* 1. WAT IS MIJNINKOMEN */}
      {/* December, keuze Isabella: geen foto met logo meer. Links de tekst, rechts de tekening met gebouwen.
          De tekst staat op een effen lichtgroen vlak, dus het contrast blijft goed. */}
      <section className="mijninkomen-hero mijninkomen-hero--skyline" aria-labelledby="hero-titel">
        <div className="mijninkomen-container mijninkomen-hero__inner">
          <div className="mijninkomen-hero__tekst">
            <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{wat.bovenkop}</p>
            <Heading level={1} id="hero-titel">{wat.titel}</Heading>
            <Paragraph purpose="lead">{wat.tekst}</Paragraph>
            <div className="mijninkomen-button-group">
              <KnopLink href="/ontwikkelingen">{doorklikken.ontwikkelingen}</KnopLink>
              <KnopLink href="/meer-weten" purpose="secondary">
                {doorklikken.meerWeten}
              </KnopLink>
            </div>
          </div>
          {/* December, keuze Isabella: rechts een tekening met gebouwen uit verschillende steden, verbonden door een brug
              met een fietser. Versiering, daarom een lege alt; de kleuren komen uit het streepje onder het menu. */}
          <img className="mijninkomen-hero__skyline" src={skyline} alt="" width={2000} height={424} />
        </div>
      </section>

      {/* 2. WAAROM SAMEN */}
      <section className="mijninkomen-section" aria-labelledby="waarom-titel">
        <div className="mijninkomen-container">
          <p className="mijninkomen-bovenkop">{waarom.bovenkop}</p>
          <Heading level={2} id="waarom-titel">{waarom.titel}</Heading>
          <ul className="mijninkomen-voordelen">
            {waarom.punten.map((p) => (
              <li key={p.titel}>
                <Icon naam={p.icoon} />
                <Heading level={3}>{p.titel}</Heading>
                <Paragraph>{p.tekst}</Paragraph>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. WIE DOEN MEE */}
      <section className="mijninkomen-container mijninkomen-section--smal" aria-labelledby="deelnemers-titel">
        <div className="mijninkomen-blok">
          <p className="mijninkomen-bovenkop">{deelnemers.bovenkop}</p>
          <Heading level={2} id="deelnemers-titel">{deelnemers.titel}</Heading>
          <ul className="mijninkomen-deelnemers">
            {deelnemers.gemeenten.map((g) => (
              <li key={g.naam} className="mijninkomen-deelnemer">
                <div className="mijninkomen-deelnemer__logo">
                  <img src={g.logo} alt={g.naam} />
                </div>
              </li>
            ))}
          </ul>
          <Paragraph>{deelnemers.tekst}</Paragraph>
          <Link href="/meer-weten">
            {deelnemers.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* NU EN STRAKS (december): wat eerst in de hero stond, rustig onder elkaar */}
      {/* December: niet meer direct onder de hero (oogde druk), maar als eigen rustig blok verderop */}
      <section className="mijninkomen-section mijninkomen-nu-straks-sectie" aria-labelledby="nu-straks-titel">
        <div className="mijninkomen-container">
        <p className="mijninkomen-bovenkop">{nuStraks.bovenkop}</p>
        <Heading level={2} id="nu-straks-titel">{nuStraks.titel}</Heading>
        {/* Een tijdlijntje: nu, straks, het doel. Een genummerde lijst, dus een schermlezer hoort de volgorde.
            De iconen en het lijntje zijn alleen versiering. */}
        <ol className="mijninkomen-nu-straks">
          {nuStraks.punten.map((p, i) => (
            <li key={p.titel} className={i === nuStraks.punten.length - 1 ? 'mijninkomen-nu-straks__doel' : undefined}>
              <span className="mijninkomen-nu-straks__icoon">{nuStraksIconen[i]}</span>
              <strong className="mijninkomen-nu-straks__titel">{p.titel}</strong>
              <span>{p.tekst}</span>
            </li>
          ))}
        </ol>
        <p className="mijninkomen-nu-straks__bouwt">
          {wat.bouwtOp} <a href="/meer-weten/bouwt-op">{wat.bouwtOpLink}</a>
        </p>
        </div>
      </section>

      {/* 4. RECENT BIJGEWERKT – de laatst bijgewerkte projecten */}
      <section className="mijninkomen-section" aria-labelledby="recent-titel">
        <div className="mijninkomen-container">
          <p className="mijninkomen-bovenkop">{recentBijgewerkt.bovenkop}</p>
          <Heading level={2} id="recent-titel">
            {recentBijgewerkt.titel} <Badge />
          </Heading>
          <ul className="mijninkomen-recent">
            {recent.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.bijgewerkt}>{datumKort(p.bijgewerkt)}</time>
                <span className="mijninkomen-recent__naam">
                  <Link href={`/ontwikkelingen/project/${p.slug}`}>{p.naam}</Link>
                </span>
                <span>
                  <span className="mijninkomen-visually-hidden">{projectDetail.status}: </span>
                  <Badge soort="status">{p.status}</Badge>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/ontwikkelingen">
            {recentBijgewerkt.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 5. WIL JE MEER WETEN – rustige verwijzing naar het webinar */}
      <section className="mijninkomen-container mijninkomen-section--smal" aria-labelledby="meer-titel">
        <div className="mijninkomen-verwijzing">
          <Heading level={2} id="meer-titel">{webinarVerwijzing.titel}</Heading>
          <Paragraph>
            {webinarVerwijzing.tekst}
            {volgendWebinar && (
              <>
                {' '}
                {webinarVerwijzing.volgende}{' '}
                <strong>
                  <time dateTime={volgendWebinar}>{datumVoluit(volgendWebinar)}</time>
                </strong>
                .
              </>
            )}
          </Paragraph>
          <Link href="/meer-weten/webinar">
            {webinarVerwijzing.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
