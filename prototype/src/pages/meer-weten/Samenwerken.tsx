/**
 * MEER WETEN › Hoe werken we samen?
 * December (feedback Isabella): de pagina was één lange lap tekst. Nu drie korte pagina's in het zijmenu:
 * - Wie doen mee?      de kaart met de gemeenten en hun rol (met dezelfde gegevens in een tabel)
 * - Zo is het georganiseerd   het schema en de afspraken
 * - Waar MijnInkomen op bouwt  GBI, Common Ground, kernsystemen en het integraal klantbeeld
 * Alleen openbare informatie; de uitgebreide afspraken staan achter de inlog (niveau 2).
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../../components/Badge/Badge';
import { KaartNederland } from '../../components/KaartNederland/KaartNederland';
import { OrganisatieSchema } from '../../components/OrganisatieSchema/OrganisatieSchema';
import { samenwerken } from '../../content/meer-weten';
import { MeerWetenPagina } from './MeerWetenPagina';

/** Wie doen mee? De kaart met de rollen */
export function Samenwerken() {
  return (
    <MeerWetenPagina titel={samenwerken.titel} tekst={samenwerken.tekst}>
      <section className="mijninkomen-blok-ruimte" aria-labelledby="sw-gemeenten">
        <Heading level={2} id="sw-gemeenten">
          {samenwerken.gemeentenTitel}
        </Heading>
        <KaartNederland titel={samenwerken.kaartTitel} />
      </section>

      <section className="mijninkomen-blok-ruimte" aria-labelledby="sw-rollen">
        <Heading level={2} id="sw-rollen">
          {samenwerken.rollenTitel}
        </Heading>
        <dl className="mijninkomen-gegevens">
          {samenwerken.rollenUitleg.map((r) => (
            <div key={r.rol}>
              <dt>{r.rol}</dt>
              <dd>{r.uitleg}</dd>
            </div>
          ))}
        </dl>
        <Paragraph>{samenwerken.rollenCommunity}</Paragraph>
      </section>
    </MeerWetenPagina>
  );
}

/** Zo is het georganiseerd: het schema en de afspraken */
export function SamenwerkenOrganisatie() {
  return (
    <MeerWetenPagina titel={samenwerken.organisatieTitel} tekst={samenwerken.organisatieTekst}>
      <section className="mijninkomen-blok-ruimte" aria-labelledby="sw-schema">
        <Heading level={2} id="sw-schema">
          {samenwerken.schemaTitel} <Badge />
        </Heading>
        <OrganisatieSchema />
      </section>

      {/* Samen en zelf (survey december, uit het Jaarplan 2027) */}
      <section className="mijninkomen-blok-ruimte" aria-labelledby="sw-samen-zelf">
        <Heading level={2} id="sw-samen-zelf">
          {samenwerken.samenZelf.titel}
        </Heading>
        <div className="mijninkomen-samen-zelf">
          <div>
            <Heading level={3}>{samenwerken.samenZelf.samenTitel}</Heading>
            <ul className="mijninkomen-lijst">
              {samenwerken.samenZelf.samen.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <Heading level={3}>{samenwerken.samenZelf.zelfTitel}</Heading>
            <ul className="mijninkomen-lijst">
              {samenwerken.samenZelf.zelf.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mijninkomen-kaart__extra">{samenwerken.samenZelf.bron}</p>
      </section>

      <section aria-labelledby="sw-afspraken">
        <Heading level={2} id="sw-afspraken">
          {samenwerken.afsprakenTitel} <Badge />
        </Heading>
        <ul className="mijninkomen-lijst">
          {samenwerken.afspraken.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p className="mijninkomen-kaart__extra">{samenwerken.afsprakenBesloten}</p>
      </section>
    </MeerWetenPagina>
  );
}

/** Waar MijnInkomen op bouwt (survey december: Selmar, Hans, Gert, Carl) */
export function SamenwerkenBouwt() {
  return (
    <MeerWetenPagina titel={samenwerken.bouwtTitel} tekst={samenwerken.bouwtTekst}>
      {/* Wat is GBI? (feedback Hans Eggels, december) */}
      <section className="mijninkomen-blok-ruimte" aria-labelledby="sw-gbi">
        <Heading level={2} id="sw-gbi">
          {samenwerken.gbi.titel}
        </Heading>
        {samenwerken.gbi.tekst.map((t) => (
          <Paragraph key={t}>{t}</Paragraph>
        ))}
        <ul className="mijninkomen-lijst">
          {samenwerken.gbi.ontwerpen.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <Paragraph>{samenwerken.gbi.onder}</Paragraph>
        <Paragraph>
          <a href={samenwerken.gbi.link.href}>{samenwerken.gbi.link.label}</a>
        </Paragraph>
      </section>

      <Heading level={2}>{samenwerken.bouwtVerderTitel}</Heading>
      <ul className="mijninkomen-kaarten">
        {samenwerken.bouwt.map((b) => (
          <li key={b.titel} className="mijninkomen-kaart">
            <Heading level={3}>{b.titel}</Heading>
            <Paragraph>{b.tekst}</Paragraph>
          </li>
        ))}
      </ul>
      <Paragraph>
        <a href={samenwerken.bouwtLink.href}>{samenwerken.bouwtLink.label}</a>
      </Paragraph>
    </MeerWetenPagina>
  );
}
