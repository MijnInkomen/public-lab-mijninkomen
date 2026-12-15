/**
 * NIVEAU 2 › Stand van zaken steden › één gemeente (review 9 december: het platform unieker maken)
 * Alles over één gemeente op één plek: de rol, de contactpersonen, de regelingen, de acties,
 * de besluiten en de initiatieven. Eerst stond dat verspreid over vier pagina's.
 * Je komt hier via de naam van een gemeente (Rollen en contactpersonen, Status per regeling, Actielijst).
 * Adres: /community/steden/gemeente/<naam> (zie links.ts).
 */
import { emailVan } from '../../content/contactgegevens';
import { RegelingLabel } from '../../components/RegelingLabel/RegelingLabel';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../../components/Badge/Badge';
import {
  deelnameUitleg,
  deelnemers,
  ingediend,
  regelingUitleg,
  regelingen,
  regelingenPerGemeente,
  stakeholders,
  steden,
  type Gemeente,
} from '../../content/community';
import { useActies, dagenTot, termijn } from './acties';
import { useBesluiten } from './besluiten';
import { CommunityPagina, Datum } from './CommunityPagina';
import { IdeePad } from './IdeePad';

export function GemeentePagina({ gemeente }: { gemeente: Gemeente }) {
  const acties = useActies().filter((a) => a.gemeente === gemeente && a.status !== 'Afgerond');
  const besluiten = useBesluiten().filter((b) => b.gemeenten !== 'Alle' && b.gemeenten.includes(gemeente));
  const deelname = deelnemers.find((d) => d.gemeente === gemeente);
  const mensen = stakeholders.filter((p) => p.gemeente === gemeente);
  const initiatieven = ingediend.filter((i) => i.door === `Gemeente ${gemeente}`);
  const statussen = regelingenPerGemeente[gemeente];

  return (
    <CommunityPagina onderdeel={steden.titel} titel={`Gemeente ${gemeente}`} tekst={deelname?.wat ?? ''}>
      <div className="mijninkomen-home__raster">
        <div className="mijninkomen-home__hoofd">
          {/* Regelingen: hoe ver is elke regeling in deze gemeente? */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-regelingen">
            <Heading level={2} appearance="level-3" id="g-regelingen">Regelingen</Heading>
            <ul className="mijninkomen-gemeente__regelingen">
              {regelingen.map((r, i) => (
                <li key={r}>
                  <span>
                    <strong>{r}</strong>
                    <span className="mijninkomen-tabel__klein">{regelingUitleg[r]}</span>
                  </span>
                  <RegelingLabel status={statussen[i]} />
                </li>
              ))}
            </ul>
          </section>

          {/* Open acties voor deze gemeente */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-acties">
            <Heading level={2} appearance="level-3" id="g-acties">Open acties</Heading>
            {acties.length === 0 ? (
              <p className="mijninkomen-home__sub">Er staan geen acties open voor deze gemeente.</p>
            ) : (
              <ul className="mijninkomen-c-lijst">
                {acties.map((a) => (
                  <li key={a.actie} className={`mijninkomen-c-actie${dagenTot(a.streefdatum) < 0 ? ' mijninkomen-c-actie--laat' : ''}`}>
                    <strong>{a.actie}</strong>
                    <span className="mijninkomen-c-lijst__meta">
                      {a.eigenaar} · uiterlijk <Datum iso={a.streefdatum} /> · <Badge soort="status">{a.status}</Badge>
                    </span>
                    {dagenTot(a.streefdatum) < 0 && <span className="mijninkomen-c-actie__termijn">{termijn(a.streefdatum)}</span>}
                  </li>
                ))}
              </ul>
            )}
            <Link href="/community/vergaderingen/actielijst">
              Alle acties <span aria-hidden="true">→</span>
            </Link>
          </section>

          {/* Initiatieven van deze gemeente, met de weg van idee tot inwoner */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-initiatieven">
            <Heading level={2} appearance="level-3" id="g-initiatieven">Initiatieven</Heading>
            {initiatieven.length === 0 ? (
              <p className="mijninkomen-home__sub">Deze gemeente heeft nog geen initiatief gemeld.</p>
            ) : (
              <ul className="mijninkomen-gemeente__initiatieven">
                {initiatieven.map((i) => (
                  <li key={i.naam}>
                    <strong>{i.naam}</strong>
                    <IdeePad status={i.status} fase={i.fase} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="mijninkomen-home__zij">
          {/* Rol in de samenwerking */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-rol">
            <Heading level={2} appearance="level-3" id="g-rol">Rol</Heading>
            {deelname && (
              <>
                <Badge soort="status">{deelname.rol}</Badge>
                <Paragraph>{deelnameUitleg[deelname.rol]}</Paragraph>
              </>
            )}
          </section>

          {/* Contactpersonen */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-mensen">
            <Heading level={2} appearance="level-3" id="g-mensen">Contactpersonen</Heading>
            {mensen.length === 0 ? (
              <p className="mijninkomen-home__sub">Nog niet bekend.</p>
            ) : (
              <ul className="mijninkomen-gemeente__mensen">
                {mensen.map((m) => (
                  <li key={m.naam}>
                    <strong>{m.naam}</strong>
                    <span className="mijninkomen-tabel__klein">{m.rol}</span>
                    {emailVan[m.naam] && <a className="mijninkomen-tabel__klein" href={`mailto:${emailVan[m.naam]}`}>{emailVan[m.naam]}</a>}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Besluiten die over deze gemeente gaan */}
          <section className="mijninkomen-home__vak" aria-labelledby="g-besluiten">
            <Heading level={2} appearance="level-3" id="g-besluiten">Besluiten over {gemeente}</Heading>
            {besluiten.length === 0 ? (
              <p className="mijninkomen-home__sub">Nog geen besluiten die alleen over deze gemeente gaan.</p>
            ) : (
              <ol className="mijninkomen-besluit-tijdlijn">
                {besluiten.map((b) => (
                  <li key={b.besluit}>
                    <span className="mijninkomen-c-lijst__meta">
                      <Datum iso={b.datum} /> · {b.overleg}
                    </span>
                    <strong>{b.besluit}</strong>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </CommunityPagina>
  );
}
