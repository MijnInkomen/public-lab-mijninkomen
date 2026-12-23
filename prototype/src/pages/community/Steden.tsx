/**
 * NIVEAU 2 › Stand van zaken steden
 * Drie eigen pagina's (keuze Isabella: elk subkopje uit het zijmenu een eigen pagina):
 * 1. Rollen en contactpersonen (/community/steden): de deelnemende gemeenten met hun rol,
 *    hun contactpersonen (feedback Vincent 24 november: alle stakeholders uit zijn analyse; keuze Isabella:
 *    alleen de relevante rollen, elke persoon een eigen vakje, geen apart "Wie is wie" omdat het dubbel was)
 *    en de leveranciers. Geen e-mailadressen van echte mensen.
 * 2. Status per regeling (/community/steden/regelingen), met vier statussen
 *    (feedback Vincent: niet in gebruik, in onderzoek, in ontwikkeling, in gebruik).
 * 3. Voorwaarden voor deelname (/community/steden/voorwaarden): het document van Fares Kamel
 *    (feedback Vincent 24 november: belangrijk voor collega's van MijnInkomen).
 * Feedback 25 november ("Hoe werk ik het overzicht van rollen en contactpersonen bij?"):
 * keuze Isabella: niemand wijzigt de gegevens van een ander. Je eigen gegevens wijzig je zelf bij
 * Account. Een nieuwe contactpersoon vraagt zelf toegang aan. De rol van een gemeente verandert
 * alleen na een besluit van de stuurgroep. Dat staat boven de tabel, met een link naar Account.
 * De tabellen hebben echte koppen (th met scope), zodat schermlezers bij elke
 * cel voorlezen bij welke gemeente en regeling hij hoort.
 */
import { emailVan } from '../../content/contactgegevens';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../../components/Badge/Badge';
import { KnopLink } from '../../components/KnopLink/KnopLink';
import {
  alleGemeenten,
  deelnameUitleg,
  deelnemers,
  leveranciers,
  stakeholders,
  regelingStatussen,
  regelingUitleg,
  regelingen,
  regelingenPerGemeente,
  steden,
} from '../../content/community';
import { bron, toetreding } from '../../content/voorwaarden';
import { OrganisatieSchema } from '../../components/OrganisatieSchema/OrganisatieSchema';
import { RegelingLabel } from '../../components/RegelingLabel/RegelingLabel';
import { CommunityPagina, Datum, TabelVak } from './CommunityPagina';
import { useGebruiker } from './gebruiker';
import { eigenEerst, gemeenteLink } from './links';

/** Label voor iets wat in het brondocument nog niet zeker is */
const TeBevestigen = () => <span className="mijninkomen-te-bevestigen">Nog te bevestigen</span>;

// Survey december (Vincent, must have): dezelfde labels als bij de tijdlijn, zie components/RegelingLabel

/** Rollen en contactpersonen: gemeenten, wie is wie, leveranciers */
export function StedenRollen() {
  const mijn = useGebruiker().gemeente;
  return (
    <CommunityPagina onderdeel={steden.titel} titel={steden.rollenTitel} tekst={steden.rollenTekst}>
      {/* Deelnemende gemeenten met hun rol */}
      <section className="mijninkomen-c-sectie" aria-labelledby="s-gemeenten">
        <Heading level={2} id="s-gemeenten" appearance="level-3">{steden.gemeentenTitel}</Heading>
        <Paragraph>
          {steden.bijwerkenTekst} <a href="/community/account">Naar Account</a>
        </Paragraph>
        <TabelVak label={steden.gemeentenTitel}>
          <table className="mijninkomen-tabel">
            <thead>
              <tr>
                <th scope="col">Gemeente</th>
                <th scope="col">Rol</th>
                <th scope="col">Regelingen</th>
                <th scope="col">Contactpersonen</th>
              </tr>
            </thead>
            <tbody>
              {eigenEerst(deelnemers, (d) => d.gemeente, mijn).map((d) => {
                const mensen = stakeholders.filter((p) => p.gemeente === d.gemeente);
                const eigen = d.gemeente === mijn;
                return (
                  <tr key={d.gemeente} className={eigen ? 'mijninkomen-tabel__rij--eigen' : undefined}>
                    <th scope="row">
                      <a href={gemeenteLink(d.gemeente)}>{d.gemeente}</a>
                      {eigen && <> <span className="mijninkomen-eigen">jouw gemeente</span></>}
                    </th>
                    <td>
                      <Badge soort="status">{d.rol}</Badge>
                      {d.teBevestigen && (
                        <>
                          <br />
                          <TeBevestigen />
                        </>
                      )}
                      <br />
                      <span className="mijninkomen-tabel__klein">{deelnameUitleg[d.rol]}</span>
                    </td>
                    {/* Survey december: de regelingen als gekleurde labels in plaats van tekst.
                        De status staat er in woorden bij, de kleur is extra (WCAG 1.4.1). */}
                    <td>
                      <ul className="mijninkomen-regelingen-labels" aria-label={`Regelingen in ${d.gemeente}`}>
                        {regelingen.map((r, i) => {
                          const st = regelingenPerGemeente[d.gemeente][i];
                          return st === 'Niet in gebruik' ? null : (
                            <li key={r}>
                              <RegelingLabel status={st} voor={r} />
                            </li>
                          );
                        })}
                      </ul>
                      {regelingenPerGemeente[d.gemeente].every((st) => st === 'Niet in gebruik') && (
                        <span className="mijninkomen-tabel__klein">Nog geen regelingen</span>
                      )}
                    </td>
                    {/* Elke contactpersoon een eigen vakje (keuze Isabella) */}
                    <td>
                      {mensen.length === 0 && <span className="mijninkomen-tabel__klein">Nog niet bekend</span>}
                      {mensen.map((m) => (
                        <span key={m.naam} className="mijninkomen-tabel__persoon">
                          <strong>{m.naam}</strong>
                          <span className="mijninkomen-tabel__klein">{m.rol}</span>
                          {/* Survey december (P8): e-mailadres, met toestemming */}
                          {emailVan[m.naam] && <a className="mijninkomen-tabel__klein" href={`mailto:${emailVan[m.naam]}`}>{emailVan[m.naam]}</a>}
                        </span>
                      ))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TabelVak>
        {/* Mensen die niet bij één gemeente horen (programma en experts) */}
        <Heading level={3} appearance="level-4">{steden.ookBetrokken}</Heading>
        <ul className="mijninkomen-gemeente__mensen">
          {stakeholders
            .filter((m) => m.groep !== 'gemeente')
            .map((m) => (
              <li key={m.naam}>
                <strong>{m.naam}</strong>
                <span className="mijninkomen-tabel__klein">
                  {m.rol}, {m.organisatie}
                </span>
                {emailVan[m.naam] && <a className="mijninkomen-tabel__klein" href={`mailto:${emailVan[m.naam]}`}>{emailVan[m.naam]}</a>}
              </li>
            ))}
        </ul>
        <p className="mijninkomen-tabel__klein">{steden.privacy}</p>
      </section>

      {/* Survey december (José): de governance als plaatje */}
      <section className="mijninkomen-c-sectie" aria-labelledby="s-organisatie">
        <Heading level={2} id="s-organisatie" appearance="level-3">{steden.organisatieTitel}</Heading>
        <OrganisatieSchema />
      </section>

      {/* Leveranciers */}
      <section className="mijninkomen-c-sectie" aria-labelledby="s-leveranciers">
        <Heading level={2} id="s-leveranciers" appearance="level-3">{steden.leveranciersTitel}</Heading>
        <Paragraph>{steden.leveranciersTekst}</Paragraph>
        <ul className="mijninkomen-leveranciers">
          {leveranciers.map((l) => (
            <li key={l.naam}>
              <strong>{l.naam}</strong>
              <span className="mijninkomen-tabel__klein">{l.wat}</span>
            </li>
          ))}
        </ul>
      </section>
    </CommunityPagina>
  );
}

/** Voorwaarden voor deelname (document Fares Kamel, concept) */
export function StedenVoorwaarden() {
  return (
    <CommunityPagina onderdeel={steden.titel} titel={steden.voorwaardenTitel} tekst={steden.voorwaardenTekst}>
      <p className="mijninkomen-bron">
        <strong>Concept.</strong> {bron.status}
        <br />
        <span className="mijninkomen-tabel__klein">
          Bron: {bron.titel}, {bron.door}, <Datum iso={bron.datum} />.
        </span>
      </p>

      <section className="mijninkomen-c-sectie" aria-labelledby="v-toetreding">
        <Heading level={2} id="v-toetreding" appearance="level-3">Zo stap je in</Heading>
        <Paragraph>
          Voorlopig zet een gemeente deze zeven stappen om mee te doen.
        </Paragraph>
        <ol className="mijninkomen-stappen mijninkomen-stappen--lijst">
          {toetreding.map((t) => (
            <li key={t.titel} className="mijninkomen-stappen__stap">
              <Heading level={3} appearance="level-5">{t.titel}</Heading>
              <Paragraph>{t.tekst}</Paragraph>
            </li>
          ))}
        </ol>
      </section>
      {/* Survey december (José en Selmar): nog niet uitgekristalliseerd en soms te dwingend.
          December (Isabella): de eerste opzet was te veel om op de pagina te lezen (uitgangspunten, rollen,
          zes onderwerpen met voorwaarden). Nu staat hij in een pdf om te downloaden. Gemaakt uit content/voorwaarden.ts. */}
      <section className="mijninkomen-c-sectie mijninkomen-download" aria-labelledby="v-opzet">
        <div>
          <Heading level={2} id="v-opzet" appearance="level-4">Eerste opzet: uitgangspunten, rollen en voorwaarden</Heading>
          <Paragraph>
            Hoe meedoen werkt, welke rollen er zijn en welke voorwaarden er mogelijk gelden. Dit is een eerste opzet om
            het gesprek te starten; José en Selmar werken het nog uit.
          </Paragraph>
        </div>
        <KnopLink href="/voorwaarden-deelname-eerste-opzet.pdf" purpose="secondary" download>
          Download de eerste opzet (pdf, 3 pagina's)
        </KnopLink>
      </section>
    </CommunityPagina>
  );
}

/**
 * Status van elke regeling per gemeente.
 * Keuze Isabella: elke status heeft een eigen kleur (groen, blauw, geel, grijs),
 * zodat je het overzicht in één oogopslag ziet. De status staat er ook altijd als tekst.
 */
export function StedenRegelingen() {
  const mijn = useGebruiker().gemeente;
  return (
    <CommunityPagina onderdeel={steden.titel} titel={steden.regelingenTitel} tekst={steden.regelingenTekst}>
      <dl className="mijninkomen-c-fasen mijninkomen-c-fasen--regelingen">
        {regelingStatussen.map((r) => (
          <div key={r.status}>
            <dt><RegelingLabel status={r.status} /></dt>
            <dd>{r.uitleg}</dd>
          </div>
        ))}
      </dl>
      <TabelVak label={steden.regelingenTitel}>
        <table className="mijninkomen-tabel mijninkomen-tabel--matrix">
          <thead>
            <tr>
              <th scope="col">Gemeente</th>
              {regelingen.map((r) => (
                <th scope="col" key={r}>
                  {r}
                  <br />
                  <span className="mijninkomen-tabel__klein">{regelingUitleg[r]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {eigenEerst(alleGemeenten, (g) => g, mijn).map((g) => (
              <tr key={g} className={g === mijn ? 'mijninkomen-tabel__rij--eigen' : undefined}>
                <th scope="row">
                  <a href={gemeenteLink(g)}>{g}</a>
                  {g === mijn && <> <span className="mijninkomen-eigen">jouw gemeente</span></>}
                </th>
                {regelingenPerGemeente[g].map((s, i) => (
                  <td key={regelingen[i]}>
                    <RegelingLabel status={s} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </TabelVak>
    </CommunityPagina>
  );
}
