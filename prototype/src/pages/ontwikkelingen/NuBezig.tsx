/**
 * ONTWIKKELINGEN › Waar we nu aan werken – wat NU loopt, met een status
 * Survey december (Gert; could have, alleen prototype): nieuwe functies en nieuwe gemeenten apart,
 * zodat het overzichtelijk blijft als de lijst groeit. Drie keuzerondjes in een fieldset.
 */
import { useState } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { nuBezig, projecten } from '../../content/ontwikkelingen';
import { OntwikkelingenPagina } from './OntwikkelingenPagina';
import { ProjectKaarten } from './ProjectKaarten';

type Weergave = 'alles' | 'functies' | 'gemeenten';
const isGemeente = (slug: string) => slug.startsWith('aansluiting-') || slug.startsWith('meer-regelingen-');
const keuzes: { waarde: Weergave; label: string }[] = [
  { waarde: 'alles', label: 'Alles' },
  { waarde: 'functies', label: 'Nieuwe functies' },
  { waarde: 'gemeenten', label: 'Nieuwe gemeenten' },
];

export function NuBezig() {
  const [weergave, setWeergave] = useState<Weergave>('alles');
  const bezig = projecten.filter((p) => p.soort === 'bezig');
  const lijst =
    weergave === 'alles' ? bezig : bezig.filter((p) => (weergave === 'gemeenten' ? isGemeente(p.slug) : !isGemeente(p.slug)));
  return (
    <OntwikkelingenPagina
      titel={
        <>
          {nuBezig.titel} <Badge />
        </>
      }
      tekst={nuBezig.tekst}
    >
      <fieldset className="mijninkomen-weergave">
        <legend>Laat zien</legend>
        {keuzes.map((k) => (
          <label key={k.waarde} className="mijninkomen-weergave__keuze">
            <input type="radio" name="nb-weergave" checked={weergave === k.waarde} onChange={() => setWeergave(k.waarde)} />
            {k.label}
          </label>
        ))}
      </fieldset>
      <p className="mijninkomen-weergave__aantal" aria-live="polite">
        {lijst.length === 1 ? '1 onderwerp' : `${lijst.length} onderwerpen`}
      </p>
      <ProjectKaarten projecten={lijst} toonStatus />
    </OntwikkelingenPagina>
  );
}
