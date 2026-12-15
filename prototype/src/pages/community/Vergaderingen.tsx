/**
 * NIVEAU 2 › Vergaderondersteuning
 * Drie eigen pagina's (keuze Isabella: elk subkopje uit het zijmenu een eigen pagina):
 * - Agenda's (/community/vergaderingen): agenda met dag, week en maand (zie Agenda.tsx)
 * - Besluitenlogboek (/community/vergaderingen/besluitenlogboek): doorzoekbaar
 * - Actielijst (/community/vergaderingen/actielijst). Keuze Isabella: je eigen acties kun je
 *   bijwerken (status, nieuwe streefdatum, opmerking) met de potloodknop rechts, net als bij
 *   Initiatieven. Een actie die te laat is, staat ook zo in de tabel.
 * De filters werken direct; het aantal resultaten wordt voorgelezen (aria-live).
 * Het besluitenlogboek kun je ook filteren op datum (document niveau 2).
 * Besluitenlogboek (keuze Isabella): de zoekbalk staat altijd in beeld. De andere
 * filters zitten achter een knop Filteren met een filter-icoon, zodat het rustig blijft.
 *
 * Feedback 25 november (kennisdelingssessie):
 * - "Hoe voer ik nieuwe besluiten op?": knop Besluit toevoegen in het Besluitenlogboek.
 * - "Kan je al makkelijk acties toevoegen?": knop Actie toevoegen in de Actielijst.
 * - Besluiten en acties uit het verslag van een overleg komen hier ook vanzelf in (zie Verslag.tsx).
 *   Bij een actie staat uit welk overleg hij komt.
 * - "De actielijst moet echt gericht zijn op de community": de tekst bovenaan zegt dat het de
 *   acties van de hele MijnInkomen-community zijn, en je ziet bij elke actie uit welk overleg hij komt.
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Badge } from '../../components/Badge/Badge';
import '../../components/Formulier/Formulier.css';
import {
  actieStatussen,
  alleGemeenten,
  besluitenAfspraken,
  besluitStatussen,
  isEigenaar,
  isMijnActie,
  overleggen,
  vergaderingen,
  type ActieStatus,
  type BesluitStatus,
  type Gemeente,
  type Overleg,
} from '../../content/community';
import { termijn, useActies, wijzigActie, dagenTot, voegActieToe, type Actie } from './acties';
import { useBesluiten, voegBesluitToe } from './besluiten';
import { AgendaKalender } from './Agenda';
import { CommunityPagina, Datum, TabelVak } from './CommunityPagina';
import { useGebruiker } from './gebruiker';
import { gemeenteLink } from './links';

/** Filter-icoon (alleen versiering, de knop heeft zelf tekst) */
const FilterIcoon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
  </svg>
);

/** Plusje voor de knoppen Toevoegen (alleen versiering, de knop heeft zelf tekst) */
const Plus = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const vandaag = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Eén verplicht tekstveld met foutmelding, voor de formulieren hieronder */
export function Verplicht({ id, label, fout, children }: { id: string; label: string; fout?: string; children: ReactNode }) {
  return (
    <div className="mijninkomen-formulier__veld">
      <label htmlFor={id} className="mijninkomen-formulier__label">
        {label}
        <span aria-hidden="true"> *</span>
      </label>
      {fout && (
        <p id={`${id}-fout`} className="mijninkomen-formulier__fout">
          <span aria-hidden="true">⚠ </span>
          {fout}
        </p>
      )}
      {children}
    </div>
  );
}

/** Formulier: een nieuw besluit vastleggen (feedback 25 november: "Hoe voer ik nieuwe besluiten op?") */
function BesluitToevoegen({ klaar }: { klaar: (melding?: string) => void }) {
  const [besluit, setBesluit] = useState('');
  const [overleg, setOverleg] = useState<Overleg>(overleggen[0].naam);
  const [datum, setDatum] = useState(vandaag());
  const [voorAlle, setVoorAlle] = useState(true);
  const [gemeenten, setGemeenten] = useState<Gemeente[]>([]);
  const [status, setStatus] = useState<BesluitStatus>('Besloten');
  const [fouten, setFouten] = useState<{ besluit?: string; gemeenten?: string }>({});
  const kopRef = useRef<HTMLHeadingElement>(null);
  const besluitRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    kopRef.current?.focus();
  }, []);

  function opslaan(e: FormEvent) {
    e.preventDefault();
    const nieuw: typeof fouten = {};
    if (!besluit.trim()) nieuw.besluit = 'Schrijf op wat er is besloten.';
    if (!voorAlle && gemeenten.length === 0) nieuw.gemeenten = 'Kies voor welke gemeenten het besluit geldt.';
    setFouten(nieuw);
    if (nieuw.besluit) return besluitRef.current?.focus();
    if (nieuw.gemeenten) return document.getElementById('nb-gemeente-0')?.focus();
    voegBesluitToe({ datum, besluit: besluit.trim(), overleg, gemeenten: voorAlle ? 'Alle' : gemeenten, status });
    klaar('Het besluit staat nu in het Besluitenlogboek.');
  }

  return (
    <form className="mijninkomen-init-paneel mijninkomen-toevoegen" onSubmit={opslaan} noValidate aria-labelledby="nb-kop">
      <h2 id="nb-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Besluit toevoegen
      </h2>
      <p className="mijninkomen-formulier__uitleg">
        Meestal legt het programmateam de besluiten vast na het overleg, uit het verslag. Velden met een * zijn verplicht.
      </p>
      <Verplicht id="nb-besluit" label="Wat is er besloten?" fout={fouten.besluit}>
        <textarea
          id="nb-besluit"
          ref={besluitRef}
          rows={3}
          className={`mijninkomen-formulier__invoer${fouten.besluit ? ' mijninkomen-formulier__invoer--fout' : ''}`}
          value={besluit}
          aria-required="true"
          aria-invalid={fouten.besluit ? true : undefined}
          aria-describedby={fouten.besluit ? 'nb-besluit-fout' : undefined}
          onChange={(e) => setBesluit(e.target.value)}
        />
      </Verplicht>
      <div className="mijninkomen-agendapunt__twee">
        <Verplicht id="nb-overleg" label="In welk overleg?">
          <select id="nb-overleg" className="mijninkomen-formulier__invoer" value={overleg} aria-required="true" onChange={(e) => setOverleg(e.target.value as Overleg)}>
            {overleggen.map((o) => (
              <option key={o.id}>{o.naam}</option>
            ))}
          </select>
        </Verplicht>
        <Verplicht id="nb-datum" label="Datum van het overleg">
          <input id="nb-datum" type="date" max={vandaag()} className="mijninkomen-formulier__invoer" value={datum} aria-required="true" onChange={(e) => setDatum(e.target.value || datum)} />
        </Verplicht>
      </div>
      <fieldset className="mijninkomen-formulier__groep mijninkomen-formulier__veld">
        <legend className="mijninkomen-formulier__label">Voor wie geldt het besluit?</legend>
        <div className="mijninkomen-formulier__vakje">
          <input id="nb-alle" type="radio" name="nb-voor" checked={voorAlle} onChange={() => setVoorAlle(true)} />
          <label htmlFor="nb-alle">Alle gemeenten</label>
        </div>
        <div className="mijninkomen-formulier__vakje">
          <input id="nb-sommige" type="radio" name="nb-voor" checked={!voorAlle} onChange={() => setVoorAlle(false)} />
          <label htmlFor="nb-sommige">Bepaalde gemeenten</label>
        </div>
      </fieldset>
      {!voorAlle && (
        <fieldset className="mijninkomen-formulier__groep mijninkomen-formulier__veld" aria-describedby={fouten.gemeenten ? 'nb-gemeente-fout' : undefined}>
          <legend className="mijninkomen-formulier__label">
            Welke gemeenten?<span aria-hidden="true"> *</span>
          </legend>
          {fouten.gemeenten && (
            <p id="nb-gemeente-fout" className="mijninkomen-formulier__fout">
              <span aria-hidden="true">⚠ </span>
              {fouten.gemeenten}
            </p>
          )}
          {alleGemeenten.map((g, i) => (
            <div key={g} className="mijninkomen-formulier__vakje">
              <input
                id={`nb-gemeente-${i}`}
                type="checkbox"
                checked={gemeenten.includes(g)}
                onChange={(e) => setGemeenten(e.target.checked ? [...gemeenten, g] : gemeenten.filter((x) => x !== g))}
              />
              <label htmlFor={`nb-gemeente-${i}`}>{g}</label>
            </div>
          ))}
        </fieldset>
      )}
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="nb-status" className="mijninkomen-formulier__label">Status</label>
        <select id="nb-status" className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value as BesluitStatus)}>
          {besluitStatussen.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Besluit opslaan</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

/** Formulier: een nieuwe actie toevoegen (feedback 25 november: "Kan je al makkelijk acties toevoegen?") */
function ActieToevoegen({ klaar }: { klaar: (melding?: string) => void }) {
  const gebruiker = useGebruiker();
  const [actie, setActie] = useState('');
  const [eigenaar, setEigenaar] = useState(gebruiker.naam);
  const [soort, setSoort] = useState<'Landelijk' | 'Lokaal'>('Landelijk');
  const [gemeente, setGemeente] = useState<Gemeente>(gebruiker.gemeente === 'Programmateam' ? alleGemeenten[0] : gebruiker.gemeente);
  const [streefdatum, setStreefdatum] = useState('');
  const [overleg, setOverleg] = useState('');
  const [besluit, setBesluit] = useState('');
  const besluiten = useBesluiten();
  const [fouten, setFouten] = useState<{ actie?: string; eigenaar?: string; streefdatum?: string }>({});
  const kopRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    kopRef.current?.focus();
  }, []);

  function opslaan(e: FormEvent) {
    e.preventDefault();
    const nieuw: typeof fouten = {};
    if (!actie.trim()) nieuw.actie = 'Schrijf op wat er moet gebeuren.';
    if (!eigenaar.trim()) nieuw.eigenaar = 'Vul in wie de actie doet.';
    if (!streefdatum) nieuw.streefdatum = 'Kies wanneer de actie klaar moet zijn.';
    setFouten(nieuw);
    const eerste = (['actie', 'eigenaar', 'streefdatum'] as const).find((k) => nieuw[k]);
    if (eerste) return document.getElementById(`na-${eerste}`)?.focus();
    voegActieToe({
      actie: actie.trim(),
      eigenaar: eigenaar.trim(),
      eigenaarId: eigenaar.trim() === gebruiker.naam ? gebruiker.id : undefined,
      overleg: (overleg || undefined) as Overleg | undefined,
      besluit: besluit || undefined,
      gemeente: soort === 'Landelijk' ? 'Alle' : gemeente,
      soort,
      streefdatum,
      status: 'Open',
    });
    klaar('De actie staat nu bovenaan de Actielijst.');
  }

  const veld = (k: keyof typeof fouten) => ({
    'aria-required': true,
    'aria-invalid': fouten[k] ? true : undefined,
    'aria-describedby': fouten[k] ? `na-${k}-fout` : undefined,
    className: `mijninkomen-formulier__invoer${fouten[k] ? ' mijninkomen-formulier__invoer--fout' : ''}`,
  });

  return (
    <form className="mijninkomen-init-paneel mijninkomen-toevoegen" onSubmit={opslaan} noValidate aria-labelledby="na-kop">
      <h2 id="na-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Actie toevoegen
      </h2>
      <p className="mijninkomen-formulier__uitleg">Velden met een * zijn verplicht.</p>
      <Verplicht id="na-actie" label="Wat moet er gebeuren?" fout={fouten.actie}>
        <input id="na-actie" type="text" value={actie} onChange={(e) => setActie(e.target.value)} {...veld('actie')} />
      </Verplicht>
      <div className="mijninkomen-agendapunt__twee">
        <Verplicht id="na-eigenaar" label="Wie doet het?" fout={fouten.eigenaar}>
          <input id="na-eigenaar" type="text" value={eigenaar} onChange={(e) => setEigenaar(e.target.value)} {...veld('eigenaar')} />
        </Verplicht>
        <Verplicht id="na-streefdatum" label="Klaar op" fout={fouten.streefdatum}>
          <input id="na-streefdatum" type="date" min={vandaag()} value={streefdatum} onChange={(e) => setStreefdatum(e.target.value)} {...veld('streefdatum')} />
        </Verplicht>
      </div>
      <fieldset className="mijninkomen-formulier__groep mijninkomen-formulier__veld">
        <legend className="mijninkomen-formulier__label">Voor wie is de actie?</legend>
        <div className="mijninkomen-formulier__vakje">
          <input id="na-landelijk" type="radio" name="na-soort" checked={soort === 'Landelijk'} onChange={() => setSoort('Landelijk')} />
          <label htmlFor="na-landelijk">Landelijk: voor de hele MijnInkomen-community</label>
        </div>
        <div className="mijninkomen-formulier__vakje">
          <input id="na-lokaal" type="radio" name="na-soort" checked={soort === 'Lokaal'} onChange={() => setSoort('Lokaal')} />
          <label htmlFor="na-lokaal">Lokaal: voor één gemeente</label>
        </div>
      </fieldset>
      <div className="mijninkomen-agendapunt__twee">
        {soort === 'Lokaal' && (
          <div className="mijninkomen-formulier__veld">
            <label htmlFor="na-gemeente" className="mijninkomen-formulier__label">Welke gemeente?</label>
            <select id="na-gemeente" className="mijninkomen-formulier__invoer" value={gemeente} onChange={(e) => setGemeente(e.target.value as Gemeente)}>
              {alleGemeenten.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
        )}
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="na-overleg" className="mijninkomen-formulier__label">Uit welk overleg?</label>
          <select id="na-overleg" className="mijninkomen-formulier__invoer" value={overleg} onChange={(e) => setOverleg(e.target.value)}>
            <option value="">Niet uit een overleg</option>
            {overleggen.map((o) => (
              <option key={o.id}>{o.naam}</option>
            ))}
          </select>
        </div>
      </div>
      {/* Survey december: een actie koppelen aan een besluit */}
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="na-besluit" className="mijninkomen-formulier__label">Hoort bij besluit</label>
        <select id="na-besluit" className="mijninkomen-formulier__invoer" value={besluit} onChange={(e) => setBesluit(e.target.value)}>
          <option value="">Bij geen besluit</option>
          {besluiten.map((b) => (
            <option key={b.besluit} value={b.besluit}>
              {b.besluit}
            </option>
          ))}
        </select>
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Actie opslaan</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

/**
 * Een rij met links het aantal resultaten en rechts de knop Toevoegen (keuze Isabella: rustig,
 * onder de zoekbalk en de filters). Het formulier opent onder de rij; daarna een melding.
 */
export function Toevoegen({ knop, aantal, formulier, beginOpen = false }: { knop: string; aantal: ReactNode; formulier: (klaar: (melding?: string) => void) => ReactNode; beginOpen?: boolean }) {
  const [open, setOpen] = useState(beginOpen);
  const [melding, setMelding] = useState('');
  const knopRef = useRef<HTMLButtonElement>(null);

  function klaar(nieuweMelding?: string) {
    setOpen(false);
    setMelding(nieuweMelding ?? '');
    requestAnimationFrame(() => knopRef.current?.focus());
  }

  return (
    <>
      <div className="mijninkomen-toevoegen__rij mijninkomen-werkbalk__onder">
        {aantal}
        <Button
          ref={knopRef}
          purpose="secondary"
          iconStart={<Plus />}
          aria-expanded={open}
          onClick={() => {
            setMelding('');
            setOpen(!open);
          }}
        >
          {knop}
        </Button>
      </div>
      {open && formulier(klaar)}
      <p role="status" className="mijninkomen-actie-melding">
        {melding}
      </p>
    </>
  );
}

function BesluitenLogboek() {
  const mijn = useGebruiker().gemeente;
  const besluiten = useBesluiten();
  const acties = useActies();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [zoek, setZoek] = useState('');
  const [status, setStatus] = useState('');
  // Survey december: ook filteren op overleg
  const [overlegF, setOverlegF] = useState('');
  const [gemeente, setGemeente] = useState('');
  const [vanaf, setVanaf] = useState('');
  const [tot, setTot] = useState('');

  const resultaat = besluiten.filter(
    (b) =>
      (!zoek || b.besluit.toLowerCase().includes(zoek.toLowerCase())) &&
      (!status || b.status === status) &&
      (!overlegF || b.overleg === overlegF) &&
      (!gemeente || b.gemeenten === 'Alle' || b.gemeenten.includes(gemeente as never)) &&
      // Datums als 'JJJJ-MM-DD' kun je gewoon als tekst vergelijken
      (!vanaf || b.datum >= vanaf) &&
      (!tot || b.datum <= tot),
  );

  // Hoeveel filters aan staan (de zoekbalk telt niet mee), dit staat op de knop
  const aantalFilters = [status, overlegF, gemeente, vanaf, tot].filter(Boolean).length;

  function wisFilters() {
    setStatus('');
    setOverlegF('');
    setGemeente('');
    setVanaf('');
    setTot('');
  }

  return (
    <>
      {/* Werkbalk (review 9 december): zoeken, filters en toevoegen in één vak, zoals op de Tijdlijn en de Backlog */}
      <div className="mijninkomen-werkbalk">
      <div className="mijninkomen-werkbalk__boven">
        <div className="mijninkomen-formulier__veld mijninkomen-werkbalk__zoek">
          <label htmlFor="b-zoek" className="mijninkomen-formulier__label">Zoeken</label>
          <input id="b-zoek" type="search" className="mijninkomen-formulier__invoer" value={zoek} onChange={(e) => setZoek(e.target.value)} />
        </div>
        {/* Knop met tekst én icoon: alleen een icoon is niet voor iedereen duidelijk */}
        <Button
          purpose="secondary"
          iconStart={<FilterIcoon />}
          aria-expanded={filtersOpen}
          aria-controls="b-filters"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          Filteren{aantalFilters > 0 && ` (${aantalFilters})`}
          {aantalFilters > 0 && <span className="mijninkomen-visually-hidden"> filters aan</span>}
        </Button>
      </div>
      <div id="b-filters" className="mijninkomen-werkbalk__filters" hidden={!filtersOpen}>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="b-status" className="mijninkomen-formulier__label">Status</label>
          <select id="b-status" className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Alle statussen</option>
            {besluitStatussen.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="b-overleg" className="mijninkomen-formulier__label">Overleg</label>
          <select id="b-overleg" className="mijninkomen-formulier__invoer" value={overlegF} onChange={(e) => setOverlegF(e.target.value)}>
            <option value="">Alle overleggen</option>
            {overleggen.map((o) => (
              <option key={o.id}>{o.naam}</option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="b-gemeente" className="mijninkomen-formulier__label">Gemeente</label>
          <select id="b-gemeente" className="mijninkomen-formulier__invoer" value={gemeente} onChange={(e) => setGemeente(e.target.value)}>
            <option value="">Alle gemeenten</option>
            {alleGemeenten.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="b-vanaf" className="mijninkomen-formulier__label">Vanaf datum</label>
          <input id="b-vanaf" type="date" className="mijninkomen-formulier__invoer" value={vanaf} max={tot || undefined} onChange={(e) => setVanaf(e.target.value)} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="b-tot" className="mijninkomen-formulier__label">Tot en met datum</label>
          <input id="b-tot" type="date" className="mijninkomen-formulier__invoer" value={tot} min={vanaf || undefined} onChange={(e) => setTot(e.target.value)} />
        </div>
        {aantalFilters > 0 && (
          <Button purpose="subtle" onClick={wisFilters}>
            Filters wissen
          </Button>
        )}
      </div>
      {/* aria-live: schermlezers horen hoeveel besluiten er zijn na het filteren */}
      <Toevoegen
        knop="Besluit toevoegen"
        aantal={
          <p className="mijninkomen-filters__aantal" aria-live="polite">
            {resultaat.length === 1 ? '1 besluit' : `${resultaat.length} besluiten`}
          </p>
        }
        formulier={(klaar) => <BesluitToevoegen klaar={klaar} />}
      />
      </div>
      <TabelVak label="Besluitenlogboek">
        <table className="mijninkomen-tabel">
          <thead>
            <tr>
              <th scope="col">Datum</th>
              <th scope="col">Besluit</th>
              <th scope="col">Overleg</th>
              <th scope="col">Gemeenten</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {resultaat.map((b) => (
              <tr key={b.besluit}>
                <td><Datum iso={b.datum} /></td>
                <td>
                  {b.besluit}
                  {/* Acties die bij dit besluit horen (survey december) */}
                  {acties.some((a) => a.besluit === b.besluit) && (
                    <>
                      <br />
                      <span className="mijninkomen-tabel__klein">
                        Acties: {acties.filter((a) => a.besluit === b.besluit).map((a) => a.actie).join('; ')}{' '}
                        <a href="/community/vergaderingen/actielijst">Naar de Actielijst</a>
                      </span>
                    </>
                  )}
                </td>
                <td className="mijninkomen-tabel__klein">{b.overleg}</td>
                <td>
                  {b.gemeenten === 'Alle' ? 'Alle gemeenten' : b.gemeenten.join(', ')}
                  {/* Gaat het besluit over jouw gemeente? Dan staat dat erbij (Mijn gemeente) */}
                  {b.gemeenten !== 'Alle' && b.gemeenten.includes(mijn as never) && <> <span className="mijninkomen-eigen">jouw gemeente</span></>}
                </td>
                <td><Badge soort="status">{b.status}</Badge></td>
              </tr>
            ))}
            {resultaat.length === 0 && (
              <tr>
                <td colSpan={5}>Geen besluiten gevonden. Probeer een ander woord of filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </TabelVak>
    </>
  );
}

/** Klein potlood-icoon, hetzelfde als bij Account en Initiatieven (alleen versiering) */
const Potlood = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
    <path d="M14 6l4 4" />
  </svg>
);

/** Formulier onder een actie: status, nieuwe streefdatum en een opmerking */
function ActieBijwerken({ actie, id, klaar }: { actie: Actie; id: string; klaar: (melding?: string) => void }) {
  const [status, setStatus] = useState<ActieStatus>(actie.status);
  const [datum, setDatum] = useState('');
  const [opmerking, setOpmerking] = useState('');
  const kopRef = useRef<HTMLHeadingElement>(null);
  const teLaat = dagenTot(actie.streefdatum) < 0 && actie.status !== 'Afgerond';

  // Bij openen: focus naar de kop van het formulier
  useEffect(() => {
    kopRef.current?.focus();
  }, []);

  function opslaan(e: FormEvent) {
    e.preventDefault();
    wijzigActie(actie.actie, { status, streefdatum: datum, opmerking });
    klaar('Je actie is bijgewerkt.');
  }

  return (
    <form className="mijninkomen-init-paneel" onSubmit={opslaan} aria-labelledby={`${id}-kop`}>
      <h3 id={`${id}-kop`} ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        "{actie.actie}" bijwerken
      </h3>
      {teLaat && (
        <p className="mijninkomen-actie-form__let-op">
          Deze actie is {termijn(actie.streefdatum)}. Is hij klaar? Zet de status op Afgerond. Lukt het niet? Kies een nieuwe streefdatum.
        </p>
      )}
      <div className="mijninkomen-formulier__veld">
        <label htmlFor={`${id}-status`} className="mijninkomen-formulier__label">Status</label>
        <select id={`${id}-status`} className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value as ActieStatus)}>
          {actieStatussen.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor={`${id}-datum`} className="mijninkomen-formulier__label">Nieuwe streefdatum</label>
        <p id={`${id}-datum-uitleg`} className="mijninkomen-formulier__omschrijving">
          Alleen invullen als de actie later klaar is dan gepland.
        </p>
        <input
          id={`${id}-datum`}
          type="date"
          className="mijninkomen-formulier__invoer"
          value={datum}
          aria-describedby={`${id}-datum-uitleg`}
          onChange={(e) => setDatum(e.target.value)}
        />
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor={`${id}-opmerking`} className="mijninkomen-formulier__label">Opmerking</label>
        <p id={`${id}-opmerking-uitleg`} className="mijninkomen-formulier__omschrijving">
          Bijvoorbeeld wat je al hebt gedaan, of waarom het langer duurt.
        </p>
        <textarea
          id={`${id}-opmerking`}
          className="mijninkomen-formulier__invoer"
          rows={3}
          value={opmerking}
          aria-describedby={`${id}-opmerking-uitleg`}
          onChange={(e) => setOpmerking(e.target.value)}
        />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Opslaan</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

function Actielijst() {
  const gebruiker = useGebruiker();
  const acties = useActies();
  const [status, setStatus] = useState('');
  const [alleenMijn, setAlleenMijn] = useState(false);
  const [zoek, setZoek] = useState('');
  // Survey december: filteren op landelijk of lokaal
  const [soort, setSoort] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [melding, setMelding] = useState('');
  const knoppen = useRef<Record<string, HTMLButtonElement | null>>({});

  const resultaat = acties.filter(
    (a) =>
      (!zoek || `${a.actie} ${a.eigenaar}`.toLowerCase().includes(zoek.toLowerCase())) &&
      (!status || a.status === status) &&
      (!soort || a.soort === soort) &&
      (!alleenMijn || isMijnActie(gebruiker, a)),
  );

  function sluit(nieuweMelding?: string) {
    const naam = open;
    setOpen(null);
    setMelding(nieuweMelding ?? '');
    // Focus terug naar de knop Bijwerken
    requestAnimationFrame(() => naam && knoppen.current[naam]?.focus());
  }

  return (
    <>
      {/* Werkbalk zoals bij het Besluitenlogboek: zoeken, status en "alleen mijn acties" op één lijn */}
      <div className="mijninkomen-werkbalk">
      <div className="mijninkomen-werkbalk__boven">
        <div className="mijninkomen-formulier__veld mijninkomen-werkbalk__zoek">
          <label htmlFor="a-zoek" className="mijninkomen-formulier__label">Zoeken</label>
          <input id="a-zoek" type="search" className="mijninkomen-formulier__invoer" value={zoek} onChange={(e) => setZoek(e.target.value)} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="a-status" className="mijninkomen-formulier__label">Status</label>
          <select id="a-status" className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Alle statussen</option>
            {actieStatussen.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="a-soort" className="mijninkomen-formulier__label">Landelijk of lokaal</label>
          <select id="a-soort" className="mijninkomen-formulier__invoer" value={soort} onChange={(e) => setSoort(e.target.value)}>
            <option value="">Alle acties</option>
            <option>Landelijk</option>
            <option>Lokaal</option>
          </select>
        </div>
        <div className="mijninkomen-filters__vinkje">
          <input id="a-mijn" type="checkbox" checked={alleenMijn} onChange={(e) => setAlleenMijn(e.target.checked)} />
          <label htmlFor="a-mijn">
            {gebruiker.gemeente === 'Programmateam'
              ? 'Alleen acties van mij en landelijke acties'
              : `Alleen acties van mij of gemeente ${gebruiker.gemeente}`}
          </label>
        </div>
      </div>
      <Toevoegen
        knop="Actie toevoegen"
        aantal={
          <p className="mijninkomen-filters__aantal" aria-live="polite">
            {resultaat.length === 1 ? '1 actie' : `${resultaat.length} acties`}
          </p>
        }
        formulier={(klaar) => <ActieToevoegen klaar={klaar} />}
      />
      </div>
      {/* Bevestiging na opslaan, wordt voorgelezen */}
      <p role="status" className="mijninkomen-actie-melding">
        {melding}
      </p>
      <TabelVak label="Actielijst">
        <table className="mijninkomen-tabel mijninkomen-tabel--initiatieven">
          <thead>
            <tr>
              <th scope="col">Actie</th>
              <th scope="col">Eigenaar</th>
              <th scope="col">Landelijk of lokaal</th>
              <th scope="col">Streefdatum</th>
              <th scope="col">Status</th>
              <th scope="col"><span className="mijninkomen-visually-hidden">Bijwerken</span></th>
            </tr>
          </thead>
          <tbody>
            {resultaat.map((a) => {
              const vanMij = isEigenaar(gebruiker, a);
              const teLaat = dagenTot(a.streefdatum) < 0 && a.status !== 'Afgerond';
              const paneelId = `actie-${acties.indexOf(a)}`;
              return (
                <Fragment key={a.actie}>
                  <tr>
                    <td>
                      {a.actie}
                      {a.overleg && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">Uit overleg: {a.overleg}</span>
                        </>
                      )}
                      {a.besluit && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">Bij besluit: {a.besluit}</span>
                        </>
                      )}
                      {a.opmerking && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">Opmerking: {a.opmerking}</span>
                        </>
                      )}
                    </td>
                    <td>
                      {a.eigenaar}
                      {vanMij && <span className="mijninkomen-tabel__klein"> (jij)</span>}
                      <br />
                      <span className="mijninkomen-tabel__klein">{a.gemeente === 'Alle' ? 'Alle gemeenten' : <a href={gemeenteLink(a.gemeente)}>Gemeente {a.gemeente}</a>}</span>
                    </td>
                    <td>{a.soort}</td>
                    <td>
                      <Datum iso={a.streefdatum} />
                      {teLaat && (
                        <>
                          <br />
                          <span className="mijninkomen-te-laat">{termijn(a.streefdatum)}</span>
                        </>
                      )}
                    </td>
                    <td><Badge soort="status">{a.status}</Badge></td>
                    <td className="mijninkomen-init-bijwerken">
                      {vanMij && (
                        <Button
                          ref={(el: HTMLButtonElement | null) => {
                            knoppen.current[a.actie] = el;
                          }}
                          purpose="subtle"
                          iconStart={<Potlood />}
                          aria-expanded={open === a.actie}
                          // aria-controls alleen als het paneel er is (anders wijst het naar niets)
                          aria-controls={open === a.actie ? paneelId : undefined}
                          onClick={() => {
                            setMelding('');
                            setOpen(open === a.actie ? null : a.actie);
                          }}
                        >
                          Bijwerken<span className="mijninkomen-visually-hidden">: {a.actie}</span>
                        </Button>
                      )}
                    </td>
                  </tr>
                  {open === a.actie && (
                    <tr className="mijninkomen-init-open">
                      <td colSpan={6} id={paneelId}>
                        <ActieBijwerken actie={a} id={paneelId} klaar={sluit} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {resultaat.length === 0 && (
              <tr>
                <td colSpan={6}>Geen acties gevonden.</td>
              </tr>
            )}
          </tbody>
        </table>
      </TabelVak>
    </>
  );
}

/** Agenda's: een agenda met dag-, week- en maandweergave (keuze Isabella) */
export function VergaderingenAgendas() {
  return (
    <CommunityPagina onderdeel={vergaderingen.titel} titel={vergaderingen.agendaTitel} tekst={vergaderingen.agendaTekst}>
      <p className="mijninkomen-home__sub">{vergaderingen.agendaGebruikers}</p>
      <AgendaKalender />
    </CommunityPagina>
  );
}

/** Besluitenlogboek: alle besluiten, met zoeken en filteren */
export function VergaderingenBesluiten() {
  return (
    <CommunityPagina onderdeel={vergaderingen.titel} titel={vergaderingen.besluitenTitel} tekst={vergaderingen.besluitenTekst}>
      {/* Survey december (Hans en Paul): afspraken over wat erin komt en wie het bijhoudt. Voorbeeldtekst. */}
      <details className="mijninkomen-uitklap mijninkomen-uitleg-klap">
        <summary>
          {besluitenAfspraken.vraag} <Badge />
        </summary>
        <div className="mijninkomen-uitleg-klap__inhoud">
          <ul className="mijninkomen-lijst">
            {besluitenAfspraken.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mijninkomen-tabel__klein">{besluitenAfspraken.noot}</p>
        </div>
      </details>
      <BesluitenLogboek />
    </CommunityPagina>
  );
}

/** Actielijst: landelijke en lokale acties */
export function VergaderingenActies() {
  return (
    <CommunityPagina onderdeel={vergaderingen.titel} titel={vergaderingen.actiesTitel} tekst={vergaderingen.actiesTekst}>
      <Actielijst />
    </CommunityPagina>
  );
}
