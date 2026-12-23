/**
 * NIVEAU 2 › Vergaderondersteuning › Agenda's
 * Een echte agenda met de weergaven Dag, Week en Maand (keuze Isabella).
 * De overlegmomenten worden uitgerekend uit het vaste ritme van elk overleg
 * (zie overleggen en overlegMomenten in content/community.ts).
 *
 * Toegankelijkheid:
 * - Dag / Week / Maand zijn NLDS-knoppen met `toggle` en `pressed` (aria-pressed), zodat je
 *   hoort welke weergave aan staat.
 * - De periode (bijv. "november 2026") is een kop met aria-live: na Vorige of
 *   Volgende hoor je de nieuwe periode.
 * - De maand is een tabel met dagen als kolomkoppen. Elk overleg is een knop;
 *   de volledige datum staat erbij voor schermlezers.
 * - Klik je op een overleg, dan gaat de focus naar de details eronder.
 * - Op een telefoon kun je de maandtabel opzij scrollen; de week en de dag
 *   staan onder elkaar.
 *
 * Agendapunt aandragen (feedback Vincent 24 november: "hoe voer ik zaken op? Vooral agenda"):
 * - Knop "Agendapunt aandragen" onder de balk, en bij een gekozen overleg "…voor dit overleg".
 * - Kort formulier: overleg, datum, onderwerp, toelichting, wat je vraagt (informeren, meedenken,
 *   besluiten) en hoeveel tijd. Het programmateam bereidt de agenda voor (Governance MijnInkomen).
 * - Je punt staat daarna bij "Jouw agendapunten" en bij het overleg zelf.
 *
 * Verslag (feedback 25 november, kennisdelingssessie): bij elk overleg dat geweest is, zie je wat er
 * uit het verslag komt: de samenvatting, de besluiten en de actiepunten (zie Verslag.tsx).
 *
 * Uiterlijk (keuze Isabella): rustig en overzichtelijk, zoals je dat kent van online agenda's,
 * maar in de stijl van MijnInkomen. Eén balk bovenaan (Vandaag, pijltjes, periode, filter,
 * Dag/Week/Maand), lichte lijnen, en elk overleg een eigen kleur. De naam van het overleg
 * staat er altijd bij, dus de kleur is extra (WCAG 1.4.1).
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import '../../components/Formulier/Formulier.css';
import { isLosOverleg, overlegMomenten, overleggen, voegOverlegToe, type OverlegMoment } from '../../content/community';
import { zetInMijnAgenda } from './agendaBestand';
import { Badge } from '../../components/Badge/Badge';
import { voegAgendapuntToe, useAgendapunten, type Doel } from './agendapunten';
import { TabelVak } from './CommunityPagina';
import { OverlegVerslag } from './Verslag';
import { overlegLink } from './links';
import { useGebruiker } from './gebruiker';

type Weergave = 'dag' | 'week' | 'maand';

// ── Hulpjes voor datums (altijd om 12.00 uur, zodat zomertijd niet in de weg zit) ──
const naarDatum = (iso: string) => new Date(`${iso}T12:00:00`);
const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plusDagen = (iso: string, n: number) => {
  const d = naarDatum(iso);
  d.setDate(d.getDate() + n);
  return naarIso(d);
};
/** Maandag van de week waarin de datum valt */
const maandagVan = (iso: string) => {
  const d = naarDatum(iso);
  return plusDagen(iso, -((d.getDay() + 6) % 7));
};
const tekst = (iso: string, opties: Intl.DateTimeFormatOptions) => naarDatum(iso).toLocaleDateString('nl-NL', opties);
const voluit = (iso: string) => tekst(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const vandaagIso = () => naarIso(new Date());
/** Eerste letter als hoofdletter: "november 2026" wordt "November 2026" */
const hoofdletter = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Pijltjes voor Vorige en Volgende (alleen versiering, de knop heeft verborgen tekst) */
const Pijl = ({ richting }: { richting: 'links' | 'rechts' }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={richting === 'links' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

/** Plusje voor de knop Agendapunt aandragen (alleen versiering) */
const Plus = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const doelen: { doel: Doel; uitleg: string }[] = [
  { doel: 'Informeren', uitleg: 'Je wilt iets vertellen of laten zien.' },
  { doel: 'Meedenken', uitleg: 'Je wilt de mening of ideeën van de anderen.' },
  { doel: 'Besluiten', uitleg: 'Je wilt dat het overleg een besluit neemt.' },
];

/**
 * Formulier om een agendapunt aan te dragen (feedback Vincent 24 november).
 * Volgens de NLDS-richtlijnen: label boven het veld, uitleg onder het label, fout bij het veld.
 */
export function AgendapuntFormulier({
  overlegId,
  datum,
  klaar,
}: {
  overlegId: string;
  datum?: string;
  klaar: (melding?: string) => void;
}) {
  const gebruiker = useGebruiker();
  const [overleg, setOverleg] = useState(overlegId);
  // De eerstvolgende vier keer dat dit overleg is
  const opties = overlegMomenten(vandaagIso(), plusDagen(vandaagIso(), 120))
    .filter((m) => m.overleg.id === overleg)
    .slice(0, 4);
  const [wanneer, setWanneer] = useState(datum ?? '');
  const [onderwerp, setOnderwerp] = useState('');
  const [toelichting, setToelichting] = useState('');
  const [doel, setDoel] = useState<Doel>('Informeren');
  const [minuten, setMinuten] = useState('10');
  const [fout, setFout] = useState('');
  const kopRef = useRef<HTMLHeadingElement>(null);
  const onderwerpRef = useRef<HTMLInputElement>(null);
  const gekozenDatum = opties.some((m) => m.datum === wanneer) ? wanneer : (opties[0]?.datum ?? '');

  useEffect(() => {
    kopRef.current?.focus();
  }, []);

  function opslaan(e: FormEvent) {
    e.preventDefault();
    if (!onderwerp.trim()) {
      setFout('Vul het onderwerp in.');
      onderwerpRef.current?.focus();
      return;
    }
    const o = overleggen.find((x) => x.id === overleg)!;
    voegAgendapuntToe({
      overlegId: overleg,
      datum: gekozenDatum,
      onderwerp: onderwerp.trim(),
      toelichting: toelichting.trim(),
      doel,
      minuten: Number(minuten),
      door: gebruiker.naam,
    });
    klaar(`Je agendapunt "${onderwerp.trim()}" is aangedragen voor ${o.naam.toLowerCase()} van ${voluit(gekozenDatum)}. Het programmateam laat je weten of het op de agenda komt.`);
  }

  return (
    <form className="mijninkomen-agendapunt" onSubmit={opslaan} noValidate aria-labelledby="agendapunt-kop">
      <h3 id="agendapunt-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Agendapunt aandragen <Badge />
      </h3>
      <p className="mijninkomen-formulier__uitleg">
        Het programmateam maakt de agenda. Draag je punt uiterlijk een week voor het overleg aan. Je hoort of het op de
        agenda komt. Velden met een * zijn verplicht.
      </p>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-overleg" className="mijninkomen-formulier__label">Overleg</label>
          <select id="ap-overleg" className="mijninkomen-formulier__invoer" value={overleg} onChange={(e) => setOverleg(e.target.value)}>
            {overleggen.map((o) => (
              <option key={o.id} value={o.id}>{o.naam}</option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-datum" className="mijninkomen-formulier__label">Datum</label>
          <select id="ap-datum" className="mijninkomen-formulier__invoer" value={gekozenDatum} onChange={(e) => setWanneer(e.target.value)}>
            {opties.map((m) => (
              <option key={m.datum} value={m.datum}>{hoofdletter(voluit(m.datum))}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="ap-onderwerp" className="mijninkomen-formulier__label">
          Onderwerp<span aria-hidden="true"> *</span>
        </label>
        <p id="ap-onderwerp-uitleg" className="mijninkomen-formulier__omschrijving">Kort en duidelijk, bijvoorbeeld: Planning aansluiting Amsterdam.</p>
        {fout && (
          <p id="ap-onderwerp-fout" className="mijninkomen-formulier__fout">{fout}</p>
        )}
        <input
          id="ap-onderwerp"
          ref={onderwerpRef}
          type="text"
          className={`mijninkomen-formulier__invoer${fout ? ' mijninkomen-formulier__invoer--fout' : ''}`}
          value={onderwerp}
          aria-required="true"
          aria-describedby={`ap-onderwerp-uitleg${fout ? ' ap-onderwerp-fout' : ''}`}
          aria-invalid={fout ? true : undefined}
          onChange={(e) => {
            setOnderwerp(e.target.value);
            if (fout) setFout('');
          }}
        />
      </div>
      <fieldset className="mijninkomen-formulier__groep mijninkomen-formulier__veld">
        <legend className="mijninkomen-formulier__label">Wat vraag je van het overleg?</legend>
        {doelen.map((d) => (
          <div key={d.doel} className="mijninkomen-formulier__vakje">
            <input id={`ap-doel-${d.doel}`} type="radio" name="doel" checked={doel === d.doel} onChange={() => setDoel(d.doel)} />
            <label htmlFor={`ap-doel-${d.doel}`}>
              <strong>{d.doel}</strong> – {d.uitleg}
            </label>
          </div>
        ))}
      </fieldset>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-tijd" className="mijninkomen-formulier__label">Hoeveel tijd heb je nodig?</label>
          <select id="ap-tijd" className="mijninkomen-formulier__invoer" value={minuten} onChange={(e) => setMinuten(e.target.value)}>
            {['5', '10', '15', '30'].map((m) => (
              <option key={m} value={m}>{m} minuten</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="ap-toelichting" className="mijninkomen-formulier__label">Toelichting</label>
        <p id="ap-toelichting-uitleg" className="mijninkomen-formulier__omschrijving">Wat moeten de anderen vooraf weten? Stukken kun je later mailen.</p>
        <textarea
          id="ap-toelichting"
          className="mijninkomen-formulier__invoer"
          rows={3}
          value={toelichting}
          aria-describedby="ap-toelichting-uitleg"
          onChange={(e) => setToelichting(e.target.value)}
        />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Agendapunt aandragen</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

const weekdagen = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];

/** Zelf een overleg toevoegen (survey december, Vincent; alleen in het prototype) */
function OverlegToevoegen({ klaar }: { klaar: (melding?: string) => void }) {
  const [naam, setNaam] = useState('');
  const [datum, setDatum] = useState('');
  const [tijd, setTijd] = useState('14.00 – 15.00 uur');
  const [waar, setWaar] = useState('Online (Teams)');
  const [wie, setWie] = useState('De MijnInkomen-community');
  const [waarover, setWaarover] = useState('');
  const [fouten, setFouten] = useState<{ naam?: string; datum?: string }>({});
  const kopRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => kopRef.current?.focus(), []);

  function opslaan(e: FormEvent) {
    e.preventDefault();
    const nieuw: typeof fouten = {};
    if (!naam.trim()) nieuw.naam = 'Geef het overleg een naam.';
    if (!datum) nieuw.datum = 'Kies een datum.';
    setFouten(nieuw);
    const eerste = (['naam', 'datum'] as const).find((k) => nieuw[k]);
    if (eerste) return document.getElementById(`no-${eerste}`)?.focus();
    voegOverlegToe({ naam: naam.trim(), datum, tijd, waar, wie, waarover: waarover.trim() });
    klaar(`"${naam.trim()}" staat nu in de agenda op ${voluit(datum)}.`);
  }

  const veld = (k: keyof typeof fouten) => ({
    'aria-required': true,
    'aria-invalid': fouten[k] ? true : undefined,
    'aria-describedby': fouten[k] ? `no-${k}-fout` : undefined,
    className: `mijninkomen-formulier__invoer${fouten[k] ? ' mijninkomen-formulier__invoer--fout' : ''}`,
  });
  const Fout = ({ k }: { k: keyof typeof fouten }) =>
    fouten[k] ? (
      <p id={`no-${k}-fout`} className="mijninkomen-formulier__fout">
        <span aria-hidden="true">⚠ </span>
        {fouten[k]}
      </p>
    ) : null;

  return (
    <form className="mijninkomen-init-paneel mijninkomen-toevoegen" onSubmit={opslaan} noValidate aria-labelledby="no-kop">
      <h2 id="no-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Overleg toevoegen
      </h2>
      <p className="mijninkomen-formulier__uitleg">Bijvoorbeeld een refinement met de community. Velden met een * zijn verplicht.</p>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-naam" className="mijninkomen-formulier__label">Naam van het overleg<span aria-hidden="true"> *</span></label>
          <Fout k="naam" />
          <input id="no-naam" type="text" value={naam} onChange={(e) => setNaam(e.target.value)} {...veld('naam')} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-datum" className="mijninkomen-formulier__label">Datum<span aria-hidden="true"> *</span></label>
          <Fout k="datum" />
          <input id="no-datum" type="date" min={vandaagIso()} value={datum} onChange={(e) => setDatum(e.target.value)} {...veld('datum')} />
        </div>
      </div>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-tijd" className="mijninkomen-formulier__label">Tijd</label>
          <input id="no-tijd" type="text" className="mijninkomen-formulier__invoer" value={tijd} onChange={(e) => setTijd(e.target.value)} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-waar" className="mijninkomen-formulier__label">Waar</label>
          <input id="no-waar" type="text" className="mijninkomen-formulier__invoer" value={waar} onChange={(e) => setWaar(e.target.value)} />
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="no-wie" className="mijninkomen-formulier__label">Voor wie</label>
        <input id="no-wie" type="text" className="mijninkomen-formulier__invoer" value={wie} onChange={(e) => setWie(e.target.value)} />
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="no-waarover" className="mijninkomen-formulier__label">Waarover gaat het? (niet verplicht)</label>
        <textarea id="no-waarover" rows={3} className="mijninkomen-formulier__invoer" value={waarover} onChange={(e) => setWaarover(e.target.value)} />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Overleg opslaan</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

export function AgendaKalender() {
  const [weergave, setWeergave] = useState<Weergave>('maand');
  const [datum, setDatum] = useState(vandaagIso());
  const [filter, setFilter] = useState('');
  const [gekozen, setGekozen] = useState<OverlegMoment | null>(null);
  const vandaag = vandaagIso();
  const gebruiker = useGebruiker();
  const agendapunten = useAgendapunten();
  const mijnPunten = agendapunten.filter((p) => p.door === gebruiker.naam);
  // Agendapunt aandragen: open of dicht, en voor welk overleg (feedback Vincent)
  const [aandragen, setAandragen] = useState<{ overlegId: string; datum?: string; vanaf: 'balk' | 'details' } | null>(null);
  const [melding, setMelding] = useState('');
  const aandraagKnop = useRef<HTMLButtonElement>(null);
  // Zelf een overleg toevoegen (alleen prototype)
  const [overlegOpen, setOverlegOpen] = useState(false);
  const overlegKnop = useRef<HTMLButtonElement>(null);
  const detailKnop = useRef<HTMLButtonElement>(null);

  function aandragenKlaar(nieuweMelding?: string) {
    const vanaf = aandragen?.vanaf;
    setAandragen(null);
    setMelding(nieuweMelding ?? '');
    requestAnimationFrame(() => (vanaf === 'details' ? detailKnop.current : aandraagKnop.current)?.focus());
  }

  // Na het kiezen van een overleg: focus naar de details (toetsenbord en schermlezer)
  useEffect(() => {
    if (gekozen) document.getElementById('agenda-details')?.focus();
  }, [gekozen]);

  // ── Welke periode laten we zien? ──
  const eersteVanMaand = `${datum.slice(0, 8)}01`;
  const laatsteVanMaand = (() => {
    const d = naarDatum(eersteVanMaand);
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return naarIso(d);
  })();
  let van = datum;
  let tot = datum;
  if (weergave === 'week') {
    van = maandagVan(datum);
    tot = plusDagen(van, 6);
  } else if (weergave === 'maand') {
    van = maandagVan(eersteVanMaand);
    tot = plusDagen(maandagVan(laatsteVanMaand), 6);
  }

  const momenten = overlegMomenten(van, tot).filter((m) => !filter || m.overleg.id === filter);
  const opDag = (iso: string) => momenten.filter((m) => m.datum === iso);

  const periode = hoofdletter(
    weergave === 'maand'
      ? tekst(datum, { month: 'long', year: 'numeric' })
      : weergave === 'week'
        ? // Kort: "23 – 29 november 2026", of "30 november – 6 december 2026" als de week over twee maanden gaat
          van.slice(0, 7) === tot.slice(0, 7)
          ? `${Number(van.slice(8))} – ${tekst(tot, { day: 'numeric', month: 'long', year: 'numeric' })}`
          : `${tekst(van, { day: 'numeric', month: 'long' })} – ${tekst(tot, { day: 'numeric', month: 'long', year: 'numeric' })}`
        : voluit(datum),
  );

  // ── Vorige / Volgende ──
  const verschuif = (richting: 1 | -1) => {
    setGekozen(null);
    if (weergave === 'dag') setDatum(plusDagen(datum, richting));
    else if (weergave === 'week') setDatum(plusDagen(datum, 7 * richting));
    else {
      const d = naarDatum(eersteVanMaand);
      d.setMonth(d.getMonth() + richting);
      setDatum(naarIso(d));
    }
  };
  const eenheid = weergave === 'dag' ? 'dag' : weergave === 'week' ? 'week' : 'maand';

  // Eén overleg als knop (in de maand en de week)
  const OverlegKnop = ({ m }: { m: OverlegMoment }) => (
    <button
      type="button"
      className={`mijninkomen-agenda__item mijninkomen-agenda__item--${m.overleg.id}`}
      onClick={() => {
        setGekozen(m);
        setAandragen((a) => (a?.vanaf === 'details' ? null : a));
      }}
    >
      <span className="mijninkomen-agenda__tijd">{m.overleg.tijd.slice(0, 5)}</span>{' '}
      <span className="mijninkomen-agenda__naam">{m.overleg.kort}</span>
      <span className="mijninkomen-visually-hidden">, {voluit(m.datum)}</span>
    </button>
  );

  // De gegevens van één overleg (in de details en in de dagweergave)
  const OverlegGegevens = ({ m }: { m: OverlegMoment }) => (
    <>
      <dl className="mijninkomen-agenda__gegevens">
        <dt>Wanneer</dt>
        <dd>
          {voluit(m.datum)}, {m.overleg.tijd}
        </dd>
        <dt>Waar</dt>
        <dd>{m.overleg.waar}</dd>
        <dt>Wie</dt>
        <dd>{m.overleg.wie}</dd>
      </dl>
      <p className="mijninkomen-formulier__label">{isLosOverleg(m.overleg.id) ? 'Waarover' : 'Vaste agenda'}</p>
      <ol className="mijninkomen-agenda__punten">
        {m.overleg.agenda.map((punt) => (
          <li key={punt}>{punt}</li>
        ))}
      </ol>
    </>
  );

  // Alle dagen van de maandtabel, per week
  const weken: string[][] = [];
  if (weergave === 'maand') {
    for (let d = van; d <= tot; d = plusDagen(d, 7)) {
      weken.push(Array.from({ length: 7 }, (_, i) => plusDagen(d, i)));
    }
  }

  return (
    <div className="mijninkomen-agenda">
      {/* ── BEDIENING: één rustige balk ── */}
      <div className="mijninkomen-agenda__balk">
        <div className="mijninkomen-agenda__links">
          <Button
            purpose="secondary"
            onClick={() => {
              setDatum(vandaagIso());
              setGekozen(null);
            }}
          >
            Vandaag
          </Button>
          {/* De periode staat tussen de pijltjes (keuze Isabella), zoals in de meeste agenda's.
              Schermlezers horen de periode opnieuw na Vorige of Volgende. */}
          <div className="mijninkomen-agenda__pijlen" role="group" aria-label="Bladeren">
            <Button purpose="subtle" onClick={() => verschuif(-1)}>
              <Pijl richting="links" />
              <span className="mijninkomen-visually-hidden">Vorige {eenheid}</span>
            </Button>
            <Heading level={2} appearance="level-3" className="mijninkomen-agenda__periode" aria-live="polite">
              {periode}
            </Heading>
            <Button purpose="subtle" onClick={() => verschuif(1)}>
              <Pijl richting="rechts" />
              <span className="mijninkomen-visually-hidden">Volgende {eenheid}</span>
            </Button>
          </div>
        </div>

        <div className="mijninkomen-agenda__rechts">
          <div className="mijninkomen-agenda__filter">
            <label htmlFor="agenda-filter" className="mijninkomen-formulier__label">
              Overleg
            </label>
            <select
              id="agenda-filter"
              className="mijninkomen-formulier__invoer"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setGekozen(null);
              }}
            >
              <option value="">Alle overleggen</option>
              {overleggen.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.naam}
                </option>
              ))}
            </select>
          </div>
          {/* Dag / Week / Maand als één schakelaar */}
          <div className="mijninkomen-agenda__schakelaar" role="group" aria-label="Weergave">
            {(['dag', 'week', 'maand'] as Weergave[]).map((w) => (
              <Button
                key={w}
                purpose="secondary"
                toggle
                pressed={weergave === w}
                onClick={() => {
                  setWeergave(w);
                  setGekozen(null);
                }}
              >
                {w[0].toUpperCase() + w.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Welke kleur hoort bij welk overleg */}
      <ul className="mijninkomen-agenda__legenda" aria-label="Kleuren van de overleggen">
        {overleggen.map((o) => (
          <li key={o.id}>
            <span className={`mijninkomen-agenda__stip mijninkomen-agenda__stip--${o.id}`} aria-hidden="true" />
            {o.kort}
          </li>
        ))}
      </ul>
      {/* Aantal overleggen: alleen voor schermlezers, de agenda laat het zelf al zien */}
      <p className="mijninkomen-visually-hidden" aria-live="polite">
        {momenten.length === 1 ? '1 overleg' : `${momenten.length} overleggen`} in deze periode
      </p>

      {/* ── MAAND ── */}
      {weergave === 'maand' && (
        <TabelVak label={`Agenda ${periode}`}>
          <table className="mijninkomen-agenda__maand">
            <thead>
              <tr>
                {weekdagen.map((w) => (
                  <th scope="col" key={w}>
                    <abbr title={w}>{w.slice(0, 2)}</abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weken.map((week) => (
                <tr key={week[0]}>
                  {week.map((dag) => {
                    const andereMaand = dag.slice(0, 7) !== datum.slice(0, 7);
                    return (
                      <td
                        key={dag}
                        className={[
                          andereMaand ? 'mijninkomen-agenda__dag--anders' : '',
                          dag === vandaag ? 'mijninkomen-agenda__dag--vandaag' : '',
                        ].join(' ')}
                      >
                        {/* Klik op het dagnummer: naar die dag */}
                        <button
                          type="button"
                          className="mijninkomen-agenda__dagnummer"
                          onClick={() => {
                            setDatum(dag);
                            setWeergave('dag');
                            setGekozen(null);
                          }}
                        >
                          {Number(dag.slice(8))}
                          <span className="mijninkomen-visually-hidden">
                            {' '}
                            {tekst(dag, { month: 'long' })}, bekijk deze dag
                            {dag === vandaag ? ' (vandaag)' : ''}
                          </span>
                        </button>
                        {opDag(dag).map((m) => (
                          <OverlegKnop key={m.overleg.id} m={m} />
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </TabelVak>
      )}

      {/* ── WEEK: zeven kolommen met de dag bovenaan ── */}
      {weergave === 'week' && (
        <ol className="mijninkomen-agenda__week">
          {Array.from({ length: 7 }, (_, i) => plusDagen(van, i)).map((dag) => (
            <li key={dag} className={dag === vandaag ? 'mijninkomen-agenda__dag--vandaag' : undefined}>
              <h3 className="mijninkomen-agenda__weekkop">
                <span className="mijninkomen-agenda__weekdag">{tekst(dag, { weekday: 'short' })}</span>
                <span className="mijninkomen-agenda__weeknummer">{Number(dag.slice(8))}</span>
                <span className="mijninkomen-visually-hidden">
                  {' '}
                  {tekst(dag, { month: 'long' })}
                  {dag === vandaag ? ' (vandaag)' : ''}
                </span>
              </h3>
              <div className="mijninkomen-agenda__weekinhoud">
                {opDag(dag).length > 0 ? (
                  opDag(dag).map((m) => <OverlegKnop key={m.overleg.id} m={m} />)
                ) : (
                  <p className="mijninkomen-visually-hidden">Geen overleg</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* ── DAG: meteen alle gegevens ── */}
      {weergave === 'dag' &&
        (opDag(datum).length > 0 ? (
          <ul className="mijninkomen-agenda__dag">
            {opDag(datum).map((m) => (
              <li key={m.overleg.id} className={`mijninkomen-agenda__kaart--${m.overleg.id}`}>
                <Heading level={3}>{m.overleg.naam}</Heading>
                <OverlegGegevens m={m} />
                <OverlegVerslag m={m} />
                <div className="mijninkomen-button-group">
                  <Button purpose="secondary" onClick={() => zetInMijnAgenda(m)}>
                    Zet in mijn agenda<span className="mijninkomen-visually-hidden">: {m.overleg.naam}</span>
                  </Button>
                </div>
                {!isLosOverleg(m.overleg.id) && <a href={overlegLink(m.overleg.id, m.datum)}>Alles van dit overleg</a>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mijninkomen-agenda__leeg">Op deze dag is er geen overleg.</p>
        ))}

      {/* Agendapunt aandragen (feedback Vincent: hoe voer ik zaken op?) */}
      {/* Onder de agenda en klein (keuze Isabella): bovenaan was het te druk */}
      <div className="mijninkomen-agenda__aandragen">
        <p>Wil je iets bespreken in een overleg?</p>
        <Button
          ref={aandraagKnop}
          purpose="subtle"
          iconStart={<Plus />}
          aria-expanded={aandragen?.vanaf === 'balk'}
          aria-controls="agendapunt-paneel"
          onClick={() => {
            setMelding('');
            setAandragen(aandragen?.vanaf === 'balk' ? null : { overlegId: filter || gebruiker.overleggen[0] || overleggen[0].id, vanaf: 'balk' });
          }}
        >
          Agendapunt aandragen
        </Button>
        {/* Survey december (Vincent): zelf een overleg toevoegen, bijvoorbeeld een refinement. Alleen in het prototype. */}
        <Button
          ref={overlegKnop}
          purpose="subtle"
          iconStart={<Plus />}
          aria-expanded={overlegOpen}
          aria-controls="overleg-paneel"
          onClick={() => {
            setMelding('');
            setOverlegOpen(!overlegOpen);
          }}
        >
          Overleg toevoegen
        </Button>
      </div>
      <p role="status" className="mijninkomen-actie-melding">
        {melding}
      </p>
      <div id="overleg-paneel">
        {overlegOpen && (
          <OverlegToevoegen
            klaar={(m) => {
              setOverlegOpen(false);
              setMelding(m ?? '');
              requestAnimationFrame(() => overlegKnop.current?.focus());
            }}
          />
        )}
      </div>
      <div id="agendapunt-paneel">
        {aandragen?.vanaf === 'balk' && <AgendapuntFormulier overlegId={aandragen.overlegId} klaar={aandragenKlaar} />}
      </div>
      {mijnPunten.length > 0 && (
        <section className="mijninkomen-agenda__mijn" aria-labelledby="agenda-mijn">
          <h2 id="agenda-mijn" className="mijninkomen-actie-form__kop">Jouw agendapunten</h2>
          <ul>
            {mijnPunten.map((p) => {
              const o = overleggen.find((x) => x.id === p.overlegId)!;
              return (
                <li key={p.id}>
                  <span className={`mijninkomen-agenda__stip mijninkomen-agenda__stip--${o.id}`} aria-hidden="true" />
                  <span>
                    <strong>{p.onderwerp}</strong>
                    <span className="mijninkomen-tabel__klein">
                      {o.naam}, {voluit(p.datum)} · {p.doel} · {p.minuten} minuten · Aangedragen, het programmateam beoordeelt het
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}


      {/* ── DETAILS van het gekozen overleg (maand en week) ── */}
      {gekozen && weergave !== 'dag' && (
        <section className={`mijninkomen-agenda__details mijninkomen-agenda__kaart--${gekozen.overleg.id}`} aria-labelledby="agenda-details">
          <Heading level={2} appearance="level-3" id="agenda-details" tabIndex={-1}>
            {gekozen.overleg.naam}
          </Heading>
          <OverlegGegevens m={gekozen} />
          {/* Aangedragen agendapunten voor dit overleg op deze datum */}
          {agendapunten.some((p) => p.overlegId === gekozen.overleg.id && p.datum === gekozen.datum) && (
            <>
              <p className="mijninkomen-formulier__label">Aangedragen agendapunten</p>
              <ul className="mijninkomen-agenda__punten">
                {agendapunten
                  .filter((p) => p.overlegId === gekozen.overleg.id && p.datum === gekozen.datum)
                  .map((p) => (
                    <li key={p.id}>
                      {p.onderwerp} <span className="mijninkomen-tabel__klein">({p.doel.toLowerCase()}, {p.minuten} minuten, door {p.door})</span>
                    </li>
                  ))}
              </ul>
            </>
          )}
          {/* Naar de pagina van dit overleg: voorbereiden, tijdens en na (review 9 december) */}
          {!isLosOverleg(gekozen.overleg.id) && (
            <p>
              <a href={overlegLink(gekozen.overleg.id, gekozen.datum)}>Alles van dit overleg: voorbereiden, tijdens en na</a>
            </p>
          )}
          <OverlegVerslag m={gekozen} />
          {aandragen?.vanaf === 'details' ? (
            <AgendapuntFormulier overlegId={gekozen.overleg.id} datum={gekozen.datum} klaar={aandragenKlaar} />
          ) : (
            <div className="mijninkomen-button-group">
              {/* Alleen vóór het overleg kun je nog een punt aandragen (review 10 december) */}
              {gekozen.datum > vandaag && (
                <Button
                  ref={detailKnop}
                  purpose="secondary"
                  iconStart={<Plus />}
                  onClick={() => {
                    setMelding('');
                    setAandragen({ overlegId: gekozen.overleg.id, datum: gekozen.datum, vanaf: 'details' });
                  }}
                >
                  Agendapunt aandragen<span className="mijninkomen-visually-hidden"> voor dit overleg</span>
                </Button>
              )}
              {/* Zet in mijn agenda (survey december, Gert): een agendabestand voor Outlook of een andere agenda */}
              <Button purpose="secondary" onClick={() => zetInMijnAgenda(gekozen)}>
                Zet in mijn agenda<span className="mijninkomen-visually-hidden">: {gekozen.overleg.naam}</span>
              </Button>
              <Button purpose="subtle" onClick={() => setGekozen(null)}>
                Sluiten
              </Button>
            </div>
          )}
        </section>
      )}

      {/* ── DE VASTE OVERLEGGEN (altijd zichtbaar) ── */}
      <section className="mijninkomen-c-sectie" aria-labelledby="agenda-vast">
        <Heading level={2} id="agenda-vast">
          Vaste overleggen
        </Heading>
        <ul className="mijninkomen-c-agendas">
          {overleggen.map((o) => (
            <li key={o.id} className={`mijninkomen-agenda__kaart--${o.id}`}>
              <Heading level={3} appearance="level-4">
                {o.naam}
              </Heading>
              <dl>
                <dt>Hoe vaak</dt>
                <dd>{o.hoeVaak}</dd>
                <dt>Tijd en plaats</dt>
                <dd>
                  {o.tijd}, {o.waar}
                </dd>
                <dt>Wie</dt>
                <dd>{o.wie}</dd>
              </dl>
              <details>
                <summary>Vaste agenda</summary>
                <ol>
                  {o.agenda.map((punt) => (
                    <li key={punt}>{punt}</li>
                  ))}
                </ol>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
