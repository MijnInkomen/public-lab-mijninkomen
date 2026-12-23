/**
 * MEER WETEN › Hoe werken we samen?
 * December (feedback Isabella): de pagina was één lange lap tekst. Nu drie korte pagina's in het zijmenu:
 * - Wie doen mee?      de kaart met de gemeenten en hun rol (met dezelfde gegevens in een tabel)
 * - Zo is het georganiseerd   het schema en de afspraken
 * - Waar MijnInkomen op bouwt  GBI, Common Ground, kernsystemen en het integraal klantbeeld
 * Alleen openbare informatie; de uitgebreide afspraken staan achter de inlog (niveau 2).
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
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
        {/* December (feedback Isabella): de uitleg van de rollen zit nu in de legenda en de tabel (klik op een rol),
            in plaats van een apart blok "Wat betekenen de rollen?" eronder */}
        <KaartNederland
          titel={samenwerken.kaartTitel}
          uitleg={Object.fromEntries(samenwerken.rollenUitleg.map((r) => [r.rol, r.uitleg]))}
          onderLegenda={`Klik op een rol voor de uitleg. ${samenwerken.rollenCommunity}`}
        />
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
          {samenwerken.schemaTitel}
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
        <Paragraph>{samenwerken.gbi.intro}</Paragraph>
        {/* Hoe het werkt, in drie stappen: een genummerde lijst, dus een schermlezer hoort de volgorde */}
        <ol className="mi-gbi__stappen">
          {samenwerken.gbi.stappen.map((st, i) => (
            <li key={st.titel} className={i === samenwerken.gbi.stappen.length - 1 ? 'mi-gbi__stap mi-gbi__stap--mijninkomen' : 'mi-gbi__stap'}>
              <span className="mi-gbi__nummer" aria-hidden="true">
                {i + 1}
              </span>
              <Heading level={3} appearance="level-4">
                {st.titel}
              </Heading>
              <p>{st.tekst}</p>
            </li>
          ))}
        </ol>
        <p className="mi-gbi__label">{samenwerken.gbi.ontwerpenTitel}</p>
        <ul className="mi-gbi__ontwerpen">
          {samenwerken.gbi.ontwerpen.map((o) => (
            <li key={o.naam} className={'basis' in o && o.basis ? 'mi-gbi__ontwerp mi-gbi__ontwerp--basis' : 'mi-gbi__ontwerp'}>
              {o.naam}
              {'basis' in o && o.basis && <span className="mi-gbi__basis">{samenwerken.gbi.basisLabel}</span>}
            </li>
          ))}
        </ul>
        {/* December (keuze Isabella): geen link naar de ontologie op de openbare website. Die pagina is technisch en
            voor de meeste bezoekers niet nuttig. Wie meer wil weten, vindt de links op niveau 2 (GBI-standaarden). */}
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
        <Link href={samenwerken.bouwtLink.href}>{samenwerken.bouwtLink.label}</Link>
      </Paragraph>
    </MeerWetenPagina>
  );
}
