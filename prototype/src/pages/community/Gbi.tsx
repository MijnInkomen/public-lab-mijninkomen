/**
 * NIVEAU 2 › Roadmap & backlog › GBI-standaarden (feedback Hans Eggels, december)
 * Waar GBI aan werkt (de ontologie en de koppelvlakken), en waar je dat kunt volgen.
 * Links naar buiten openen gewoon in hetzelfde tabblad, met een duidelijke linktekst (WCAG 2.4.4).
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { gbiPagina, roadmap } from '../../content/community';
import { CommunityPagina } from './CommunityPagina';

export function RoadmapGbi() {
  return (
    <CommunityPagina onderdeel={roadmap.titel} titel={gbiPagina.titel} tekst={gbiPagina.tekst}>
      <section className="mijninkomen-c-sectie" aria-labelledby="gbi-ontologie">
        <Heading level={2} id="gbi-ontologie" appearance="level-3">{gbiPagina.ontologieTitel}</Heading>
        <Paragraph>{gbiPagina.ontologieTekst}</Paragraph>
        <ul className="mijninkomen-lijst">
          {gbiPagina.ontologie.map((o) => (
            <li key={o.href}>
              <a href={o.href}>{o.label}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mijninkomen-c-sectie" aria-labelledby="gbi-volgen">
        <Heading level={2} id="gbi-volgen" appearance="level-3">{gbiPagina.volgenTitel}</Heading>
        <Paragraph>{gbiPagina.volgenTekst}</Paragraph>
        <ul className="mijninkomen-gbi">
          {gbiPagina.volgen.map((v) => (
            <li key={v.titel} className="mijninkomen-gbi__item">
              <strong>{v.titel}</strong>
              <span>{v.uitleg}</span>
              {v.href ? (
                <a href={v.href}>
                  Volg {v.titel.toLowerCase()} op GitHub
                </a>
              ) : (
                <span className="mijninkomen-tabel__klein">{gbiPagina.linkVolgt}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="mijninkomen-c-sectie" aria-labelledby="gbi-mi">
        <Heading level={2} id="gbi-mi" appearance="level-3">{gbiPagina.mijnInkomenTitel}</Heading>
        <Paragraph>{gbiPagina.mijnInkomenTekst}</Paragraph>
      </section>
      <p className="mijninkomen-tabel__klein">{gbiPagina.bron}</p>
    </CommunityPagina>
  );
}
