/** ONTWIKKELINGEN › Wat MijnInkomen al kan – wat AF is en gebruikt wordt */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../../components/Badge/Badge';
import { RegelingLabel } from '../../components/RegelingLabel/RegelingLabel';
import { regelingen, regelingenPerGemeente, regelingUitleg, type Gemeente } from '../../content/community';
import { alKan, projecten, regelingenOverzicht } from '../../content/ontwikkelingen';
import { OntwikkelingenPagina } from './OntwikkelingenPagina';
import { ProjectKaarten } from './ProjectKaarten';

// Alleen de gemeenten die al iets met een regeling doen
const gemeenten = (Object.keys(regelingenPerGemeente) as Gemeente[]).filter((g) =>
  regelingenPerGemeente[g].some((s) => s !== 'Niet in gebruik'),
);

export function AlKan() {
  return (
    <OntwikkelingenPagina
      titel={
        <>
          {alKan.titel} <Badge />
        </>
      }
      tekst={alKan.tekst}
    >
      <ProjectKaarten projecten={projecten.filter((p) => p.soort === 'beschikbaar')} />

      {/* Survey december (should have): het overzicht van regelingen per gemeente, ook op de website */}
      <section className="mijninkomen-blok-ruimte" aria-labelledby="ak-regelingen">
        <Heading level={2} id="ak-regelingen">
          {regelingenOverzicht.titel}
        </Heading>
        <Paragraph>{regelingenOverzicht.tekst}</Paragraph>
        <div className="mijninkomen-n1-tabel" role="region" aria-label={regelingenOverzicht.titel} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Gemeente</th>
                {regelingen.map((r) => (
                  <th scope="col" key={r}>
                    {r}
                    <br />
                    <span className="mijninkomen-n1-tabel__klein">{regelingUitleg[r]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gemeenten.map((g) => (
                <tr key={g}>
                  <th scope="row">{g}</th>
                  {regelingenPerGemeente[g].map((s, i) => (
                    <td key={regelingen[i]}>
                      <RegelingLabel status={s} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </OntwikkelingenPagina>
  );
}
