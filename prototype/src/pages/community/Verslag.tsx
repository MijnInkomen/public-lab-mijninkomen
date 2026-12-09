/**
 * NIVEAU 2 › Vergaderondersteuning › Agenda's › verslag bij een overleg
 * Feedback 25 november (kennisdelingssessie):
 * - José: bij een vergadering maak je notulen, en daar horen de besluiten en actiepunten bij.
 * - Kan een vergadering in Teams worden opgenomen, met het verslag erin, en de acties en
 *   besluiten automatisch verwerkt?
 *
 * Keuze Isabella: in het prototype laat ik alleen zien wát er bij een overleg komt te staan:
 * de samenvatting uit het verslag, de besluiten en de actiepunten, met een link naar het
 * Besluitenlogboek en de Actielijst. Je hoeft zelf niets in te vullen. Hoe het verslag uit Teams
 * hier komt, staat in het handboek. Bij het stuurgroepoverleg van 12 november staat een ingevuld
 * voorbeeld (zie verslagen.ts).
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import type { OverlegMoment } from '../../content/community';
import { verslagen } from './verslagen';

const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const datumTekst = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });

const Links = () => (
  <p className="mijninkomen-verslag__links">
    <a href="/community/vergaderingen/besluitenlogboek">Naar het Besluitenlogboek</a>
    <a href="/community/vergaderingen/actielijst">Naar de Actielijst</a>
  </p>
);

/** Het verslag van één overleg */
export function OverlegVerslag({ m }: { m: OverlegMoment }) {
  const verslag = verslagen.find((v) => v.overlegId === m.overleg.id && v.datum === m.datum);
  const geweest = m.datum <= naarIso(new Date());

  return (
    <div className="mijninkomen-verslag">
      <Heading level={3} appearance="level-5">
        Verslag
      </Heading>

      {verslag ? (
        <>
          <p className="mijninkomen-tabel__klein">
            {verslag.bron === 'Teams' ? 'Uit de opname in Teams' : 'Zelf geschreven'}, door {verslag.door}
          </p>
          <p className="mijninkomen-formulier__label">Samenvatting</p>
          <p>{verslag.samenvatting}</p>
          <p className="mijninkomen-formulier__label">Besluiten</p>
          <ul className="mijninkomen-verslag__lijst">
            {verslag.besluiten.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="mijninkomen-formulier__label">Actiepunten</p>
          <ul className="mijninkomen-verslag__lijst">
            {verslag.acties.map((a) => (
              <li key={a.actie}>
                {a.actie} <span className="mijninkomen-tabel__klein">({a.eigenaar}, klaar op {datumTekst(a.streefdatum)})</span>
              </li>
            ))}
          </ul>
          <Links />
        </>
      ) : geweest ? (
        // Voor elk overleg dat geweest is: zo komt het verslag eruit te zien
        <>
          <dl className="mijninkomen-verslag__opbouw">
            <dt>Samenvatting</dt>
            <dd>Hier komt de samenvatting uit het verslag, bijvoorbeeld uit de opname in Teams.</dd>
            <dt>Besluiten</dt>
            <dd>De besluiten uit dit overleg. Ze staan ook in het Besluitenlogboek.</dd>
            <dt>Actiepunten</dt>
            <dd>Wie wat doet en wanneer het klaar moet zijn. Ze staan ook in de Actielijst.</dd>
          </dl>
          <Links />
        </>
      ) : (
        <p className="mijninkomen-tabel__klein">Na het overleg komt hier het verslag, met de besluiten en actiepunten.</p>
      )}
    </div>
  );
}
