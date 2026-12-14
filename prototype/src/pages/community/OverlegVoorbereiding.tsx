/**
 * NIVEAU 2 › Overleg › "Bereid mijn overleg voor" (december, idee Isabella, eigen initiatief)
 * Met één klik zet Bij alles op een rij wat je nodig hebt voor een overleg:
 * - wat er sinds het vorige overleg van dit soort is besloten;
 * - welke acties uit dit overleg nog openstaan, en welke daarvan van jou zijn;
 * - welke agendapunten er zijn aangedragen.
 * Zo begint iedereen met dezelfde informatie aan het overleg (het probleem uit de interviews:
 * mensen praten langs elkaar heen).
 *
 * PROTOTYPE: Bij zoekt dit op met vaste regels in de gegevens van deze omgeving, niet met echte AI.
 *
 * Toegankelijkheid: de knop zegt wat er gebeurt. Na het klikken gaat de focus naar de kop van de
 * voorbereiding, zodat een schermlezer die meteen voorleest. Elk deel heeft een eigen kop en lijst.
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { useEffect, useRef, useState } from 'react';
import { isEigenaar, overlegMomenten, type OverlegMoment } from '../../content/community';
import { useActies } from './acties';
import { useAgendapunten } from './agendapunten';
import { useBesluiten } from './besluiten';
import { BijFiguur } from './Bij';
import { useGebruiker } from './gebruiker';

const kortDatum = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });

export function OverlegVoorbereiding({ m }: { m: OverlegMoment }) {
  const [open, setOpen] = useState(false);
  const kopRef = useRef<HTMLHeadingElement>(null);
  const gebruiker = useGebruiker();
  const besluiten = useBesluiten();
  const acties = useActies();
  const punten = useAgendapunten().filter((p) => p.overlegId === m.overleg.id && p.datum === m.datum);

  useEffect(() => {
    if (open) kopRef.current?.focus();
  }, [open]);

  // Het vorige overleg van dezelfde soort (tot een halfjaar terug)
  const halfjaar = new Date(`${m.datum}T12:00:00`);
  halfjaar.setMonth(halfjaar.getMonth() - 6);
  const vorige = overlegMomenten(halfjaar.toISOString().slice(0, 10), m.datum)
    .filter((x) => x.overleg.id === m.overleg.id && x.datum < m.datum)
    .pop();
  const sinds = vorige?.datum ?? halfjaar.toISOString().slice(0, 10);

  const nieuweBesluiten = besluiten.filter((b) => b.datum >= sinds && b.datum <= m.datum);
  const openActies = acties.filter((a) => a.overleg === m.overleg.naam && a.status !== 'Afgerond');
  const mijnActies = openActies.filter((a) => isEigenaar(gebruiker, a));

  if (!open) {
    return (
      <div className="mijninkomen-voorbereiding__start">
        <BijFiguur grootte={40} />
        <p>Wil je weten wat er speelt voor dit overleg? Bij zet het voor je op een rij.</p>
        <Button purpose="secondary" onClick={() => setOpen(true)}>
          Bereid mijn overleg voor
        </Button>
      </div>
    );
  }

  return (
    <section className="mijninkomen-voorbereiding" aria-labelledby="vb-kop">
      <div className="mijninkomen-voorbereiding__kop">
        <BijFiguur grootte={32} />
        <h3 id="vb-kop" ref={kopRef} tabIndex={-1}>
          Je voorbereiding voor {kortDatum(m.datum)}
        </h3>
      </div>
      <p className="mijninkomen-voorbereiding__voorbeeld">Prototype: Bij zoekt dit op in de gegevens van deze omgeving.</p>

      <div className="mijninkomen-voorbereiding__raster">
        <div>
          <h4>Besloten sinds {vorige ? `het vorige overleg (${kortDatum(vorige.datum)})` : kortDatum(sinds)}</h4>
          {nieuweBesluiten.length === 0 ? (
            <p>Geen nieuwe besluiten.</p>
          ) : (
            <ul>
              {nieuweBesluiten.map((b) => (
                <li key={b.besluit}>
                  {b.besluit} <span className="mijninkomen-tabel__klein">({b.overleg}, {kortDatum(b.datum)})</span>
                </li>
              ))}
            </ul>
          )}
          <a href="/community/vergaderingen/besluitenlogboek">Naar het Besluitenlogboek</a>
        </div>

        <div>
          <h4>Open acties uit dit overleg</h4>
          {openActies.length === 0 ? (
            <p>Alle acties zijn afgerond.</p>
          ) : (
            <ul>
              {openActies.map((a) => (
                <li key={a.actie}>
                  {a.actie}{' '}
                  <span className="mijninkomen-tabel__klein">
                    ({a.eigenaar}
                    {isEigenaar(gebruiker, a) ? ', jij' : ''}, voor {kortDatum(a.streefdatum)})
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mijninkomen-voorbereiding__jij">
            {mijnActies.length === 0 ? 'Je hebt zelf geen open acties uit dit overleg.' : `Jij hebt hier ${mijnActies.length} open ${mijnActies.length === 1 ? 'actie' : 'acties'}.`}
          </p>
          <a href="/community/vergaderingen/actielijst">Naar de Actielijst</a>
        </div>

        <div>
          <h4>Aangedragen agendapunten</h4>
          {punten.length === 0 ? (
            <p>Nog geen punten aangedragen.</p>
          ) : (
            <ul>
              {punten.map((p) => (
                <li key={p.id}>
                  {p.onderwerp} <span className="mijninkomen-tabel__klein">(door {p.door})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Button purpose="subtle" onClick={() => setOpen(false)}>
        Voorbereiding sluiten
      </Button>
    </section>
  );
}
