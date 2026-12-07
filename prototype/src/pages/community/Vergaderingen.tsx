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
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import { Badge } from '../../components/Badge/Badge';
import '../../components/Formulier/Formulier.css';
import {
  actieStatussen,
  alleGemeenten,
  besluitStatussen,
  besluiten,
  isEigenaar,
  isMijnActie,
  vergaderingen,
  type ActieStatus,
} from '../../content/community';
import { termijn, useActies, wijzigActie, dagenTot, type Actie } from './acties';
import { AgendaKalender } from './Agenda';
import { CommunityPagina, Datum, TabelVak } from './CommunityPagina';
import { useGebruiker } from './gebruiker';

/** Filter-icoon (alleen versiering, de knop heeft zelf tekst) */
const FilterIcoon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
  </svg>
);

function BesluitenLogboek() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [zoek, setZoek] = useState('');
  const [status, setStatus] = useState('');
  const [gemeente, setGemeente] = useState('');
  const [vanaf, setVanaf] = useState('');
  const [tot, setTot] = useState('');

  const resultaat = besluiten.filter(
    (b) =>
      (!zoek || b.besluit.toLowerCase().includes(zoek.toLowerCase())) &&
      (!status || b.status === status) &&
      (!gemeente || b.gemeenten === 'Alle' || b.gemeenten.includes(gemeente as never)) &&
      // Datums als 'JJJJ-MM-DD' kun je gewoon als tekst vergelijken
      (!vanaf || b.datum >= vanaf) &&
      (!tot || b.datum <= tot),
  );

  // Hoeveel filters aan staan (de zoekbalk telt niet mee), dit staat op de knop
  const aantalFilters = [status, gemeente, vanaf, tot].filter(Boolean).length;

  function wisFilters() {
    setStatus('');
    setGemeente('');
    setVanaf('');
    setTot('');
  }

  return (
    <>
      <div className="mijninkomen-zoekbalk">
        <div className="mijninkomen-formulier__veld mijninkomen-zoekbalk__veld">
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
      <div id="b-filters" className="mijninkomen-filters mijninkomen-filters--paneel" hidden={!filtersOpen}>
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
      <p className="mijninkomen-filters__aantal" aria-live="polite">
        {resultaat.length === 1 ? '1 besluit' : `${resultaat.length} besluiten`}
      </p>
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
                <td>{b.besluit}</td>
                <td className="mijninkomen-tabel__klein">{b.overleg}</td>
                <td>{b.gemeenten === 'Alle' ? 'Alle gemeenten' : b.gemeenten.join(', ')}</td>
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
        <label htmlFor={`${id}-datum`} className="mijninkomen-formulier__label">Nieuwe streefdatum (niet verplicht)</label>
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
        <label htmlFor={`${id}-opmerking`} className="mijninkomen-formulier__label">Opmerking (niet verplicht)</label>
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
  const [open, setOpen] = useState<string | null>(null);
  const [melding, setMelding] = useState('');
  const knoppen = useRef<Record<string, HTMLButtonElement | null>>({});

  const resultaat = acties.filter(
    (a) =>
      (!status || a.status === status) &&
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
      <div className="mijninkomen-filters">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="a-status" className="mijninkomen-formulier__label">Status</label>
          <select id="a-status" className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Alle statussen</option>
            {actieStatussen.map((s) => (
              <option key={s}>{s}</option>
            ))}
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
      <p className="mijninkomen-filters__aantal" aria-live="polite">
        {resultaat.length === 1 ? '1 actie' : `${resultaat.length} acties`}
      </p>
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
                      <span className="mijninkomen-tabel__klein">{a.gemeente === 'Alle' ? 'Alle gemeenten' : `Gemeente ${a.gemeente}`}</span>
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
                          aria-controls={paneelId}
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
      <AgendaKalender />
    </CommunityPagina>
  );
}

/** Besluitenlogboek: alle besluiten, met zoeken en filteren */
export function VergaderingenBesluiten() {
  return (
    <CommunityPagina onderdeel={vergaderingen.titel} titel={vergaderingen.besluitenTitel} tekst={vergaderingen.besluitenTekst}>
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
