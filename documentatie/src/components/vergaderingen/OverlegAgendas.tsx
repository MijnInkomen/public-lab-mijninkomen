import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { useEffect, useRef, useState } from 'react';
import { AgendapuntFormulier } from './AgendapuntFormulier';
import { hoofdletter, maandagVan, naarDatum, naarIso, opmaak, plusDagen, vandaag, voluit } from './datums';
import { OverlegGegevens, PijlIcoon, PlusIcoon, Verslag, VerwijderKnop, useMelding } from './Onderdelen';
import {
  isLosOverleg,
  momentenTussen,
  overlegLink,
  useVergaderingen,
  verwijderAgendapunt,
  verwijderOverleg,
} from './opslag';
import { OverlegFormulier } from './OverlegFormulier';
import type { Agendapunt, Moment } from './types';
import './vergaderingen.css';

type Weergave = 'dag' | 'week' | 'maand';

const WEEKDAGEN = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];

/** Waar het agendapuntformulier open staat: onder de knoppenbalk, of in de details van een overleg. */
type Aandragen = { overlegId: string; datum?: string; vanaf: 'balk' | 'details' } | null;

/** Het laatste dagnummer van de maand. */
const laatsteVanMaand = (eerste: string) => {
  const datum = naarDatum(eerste);
  datum.setMonth(datum.getMonth() + 1);
  datum.setDate(0);
  return naarIso(datum);
};

export const OverlegAgendas = () => {
  const gegevens = useVergaderingen();
  const [weergave, setWeergave] = useState<Weergave>('maand');
  const [dag, setDag] = useState(vandaag);
  const [filter, setFilter] = useState('');
  const [gekozen, setGekozen] = useState<Moment | null>(null);
  const [aandragen, setAandragen] = useState<Aandragen>(null);
  const [overlegToevoegen, setOverlegToevoegen] = useState(false);
  const [melding, setMelding] = useState('');
  const aandragenKnop = useRef<HTMLButtonElement>(null);
  const detailsKnop = useRef<HTMLButtonElement>(null);
  const toevoegenKnop = useRef<HTMLButtonElement>(null);
  const detailsMelding = useMelding();
  const mijnMelding = useMelding();

  useEffect(() => {
    if (gekozen) document.getElementById('agenda-details')?.focus();
  }, [gekozen]);

  if (!gegevens) return <Paragraph>De agenda&apos;s worden geladen…</Paragraph>;

  const { overleggen, losseMomenten, agendapunten, verslagen, isBeheerder } = gegevens;
  const nu = vandaag();
  const mijnPunten = agendapunten.filter((punt) => punt.vanMij);

  // De periode die je ziet. In de maand vullen we aan tot hele weken, van maandag tot en met zondag.
  const eersteVanMaand = `${dag.slice(0, 8)}01`;
  let van = dag;
  let tot = dag;
  if (weergave === 'week') {
    van = maandagVan(dag);
    tot = plusDagen(van, 6);
  } else if (weergave === 'maand') {
    van = maandagVan(eersteVanMaand);
    tot = plusDagen(maandagVan(laatsteVanMaand(eersteVanMaand)), 6);
  }

  const momenten = momentenTussen(van, tot, overleggen, losseMomenten).filter(
    (moment) => !filter || moment.overleg.id === filter,
  );
  const momentenOp = (datum: string) => momenten.filter((moment) => moment.datum === datum);

  const periode = hoofdletter(
    weergave === 'maand'
      ? opmaak(dag, { month: 'long', year: 'numeric' })
      : weergave === 'week'
        ? van.slice(0, 7) === tot.slice(0, 7)
          ? `${Number(van.slice(8))} – ${opmaak(tot, { day: 'numeric', month: 'long', year: 'numeric' })}`
          : `${opmaak(van, { day: 'numeric', month: 'long' })} – ${opmaak(tot, { day: 'numeric', month: 'long', year: 'numeric' })}`
        : voluit(dag),
  );

  const blader = (richting: number) => {
    setGekozen(null);
    if (weergave === 'dag') setDag(plusDagen(dag, richting));
    else if (weergave === 'week') setDag(plusDagen(dag, 7 * richting));
    else {
      const datum = naarDatum(eersteVanMaand);
      datum.setMonth(datum.getMonth() + richting);
      setDag(naarIso(datum));
    }
  };

  const sluitAandragen = (nieuweMelding?: string) => {
    const vanaf = aandragen?.vanaf;
    setAandragen(null);
    setMelding(nieuweMelding ?? '');
    requestAnimationFrame(() => (vanaf === 'details' ? detailsKnop : aandragenKnop).current?.focus());
  };

  const Item = ({ moment }: { moment: Moment }) => (
    <button
      type="button"
      className={`mijninkomen-agenda__item mijninkomen-agenda__item--${moment.overleg.id}`}
      title={`${moment.overleg.tijd}, ${moment.overleg.naam}`}
      aria-pressed={gekozen?.overleg.id === moment.overleg.id && gekozen.datum === moment.datum}
      onClick={() => {
        setGekozen(moment);
        setAandragen((huidig) => (huidig?.vanaf === 'details' ? null : huidig));
      }}
    >
      <span className="mijninkomen-agenda__tijd">{moment.overleg.tijd.slice(0, 5)}</span>{' '}
      <span className="mijninkomen-agenda__naam">{moment.overleg.kort}</span>
      <span className="mijninkomen-visually-hidden">, {voluit(moment.datum)}</span>
    </button>
  );

  const weken: string[][] = [];
  if (weergave === 'maand') {
    for (let maandag = van; maandag <= tot; maandag = plusDagen(maandag, 7)) {
      weken.push(Array.from({ length: 7 }, (_, i) => plusDagen(maandag, i)));
    }
  }

  const eenheid = weergave === 'dag' ? 'dag' : weergave === 'week' ? 'week' : 'maand';
  const aangedragenVoor = (moment: Moment) =>
    agendapunten.filter((punt) => punt.overlegId === moment.overleg.id && punt.datum === moment.datum);

  /** Een beheerder verwijdert elk punt, een lid alleen zijn eigen. De API controleert dat ook. */
  // Gewone functies, geen componenten: zo blijft de knop (en of hij bezig is) bestaan bij een nieuwe render.
  const verwijderPuntKnop = (punt: Agendapunt, klaar: (melding: string) => void) =>
    isBeheerder || punt.vanMij ? (
      <VerwijderKnop
        wat={`het agendapunt "${punt.onderwerp}"`}
        verwijder={() => verwijderAgendapunt(punt.id)}
        klaar={klaar}
      />
    ) : null;

  /** Alleen een beheerder verwijdert een los overleg. Vaste overleggen kunnen niet weg. */
  const verwijderOverlegKnop = (moment: Moment) =>
    isBeheerder && isLosOverleg(moment.overleg.id) ? (
      <VerwijderKnop
        wat={`het overleg "${moment.overleg.naam}" op ${voluit(moment.datum)}`}
        verwijder={() => verwijderOverleg(moment.overleg.id)}
        klaar={(nieuweMelding) => {
          setGekozen(null);
          setMelding(nieuweMelding);
          requestAnimationFrame(() => toevoegenKnop.current?.focus());
        }}
      />
    ) : null;

  return (
    <div className="mijninkomen-agenda">
      <p className="mijninkomen-home__sub">
        Werk je met MijnInkomen in je gemeente? Releasenotes, uitleg en hulp bij het invoeren staan op een aparte website
        voor gebruikers. De link volgt.
      </p>

      <div className="mijninkomen-agenda__balk">
        <div className="mijninkomen-agenda__links">
          <Button
            purpose="secondary"
            onClick={() => {
              setDag(vandaag());
              setGekozen(null);
            }}
          >
            Vandaag
          </Button>
          <div className="mijninkomen-agenda__pijlen" role="group" aria-label="Bladeren">
            <Button purpose="subtle" onClick={() => blader(-1)}>
              <PijlIcoon richting="links" />
              <span className="mijninkomen-visually-hidden">Vorige {eenheid}</span>
            </Button>
            <Heading level={2} appearance="level-3" className="mijninkomen-agenda__periode" aria-live="polite">
              {periode}
            </Heading>
            <Button purpose="subtle" onClick={() => blader(1)}>
              <PijlIcoon richting="rechts" />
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
              {overleggen.map((overleg) => (
                <option key={overleg.id} value={overleg.id}>
                  {overleg.naam}
                </option>
              ))}
            </select>
          </div>
          <div className="mijninkomen-agenda__schakelaar" role="group" aria-label="Weergave">
            {(['dag', 'week', 'maand'] as const).map((soort) => (
              <Button
                key={soort}
                purpose="secondary"
                toggle
                pressed={weergave === soort}
                onClick={() => {
                  setWeergave(soort);
                  setGekozen(null);
                }}
              >
                {hoofdletter(soort)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <ul className="mijninkomen-agenda__legenda" aria-label="Kleuren van de overleggen">
        {overleggen.map((overleg) => (
          <li key={overleg.id}>
            <span className={`mijninkomen-agenda__stip mijninkomen-agenda__stip--${overleg.id}`} aria-hidden="true" />
            {overleg.kort}
          </li>
        ))}
      </ul>
      <p className="mijninkomen-visually-hidden" aria-live="polite">
        {momenten.length === 1 ? '1 overleg' : `${momenten.length} overleggen`} in deze periode
      </p>

      {weergave === 'maand' && (
        <div className="mijninkomen-tabel-vak" role="region" aria-label={`Agenda ${periode}`} tabIndex={0}>
          <table className="mijninkomen-agenda__maand">
            <thead>
              <tr>
                {WEEKDAGEN.map((weekdag) => (
                  <th key={weekdag} scope="col">
                    <abbr title={weekdag}>{weekdag.slice(0, 2)}</abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weken.map((week) => (
                <tr key={week[0]}>
                  {week.map((datum) => (
                    <td
                      key={datum}
                      className={[
                        datum.slice(0, 7) !== dag.slice(0, 7) ? 'mijninkomen-agenda__dag--anders' : '',
                        datum === nu ? 'mijninkomen-agenda__dag--vandaag' : '',
                      ].join(' ')}
                    >
                      <button
                        type="button"
                        className="mijninkomen-agenda__dagnummer"
                        onClick={() => {
                          setDag(datum);
                          setWeergave('dag');
                          setGekozen(null);
                        }}
                      >
                        {Number(datum.slice(8))}
                        <span className="mijninkomen-visually-hidden">
                          {' '}
                          {opmaak(datum, { month: 'long' })}, bekijk deze dag{datum === nu ? ' (vandaag)' : ''}
                        </span>
                      </button>
                      {momentenOp(datum).map((moment) => (
                        <Item key={moment.overleg.id} moment={moment} />
                      ))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {weergave === 'week' && (
        <ol className="mijninkomen-agenda__week">
          {Array.from({ length: 7 }, (_, i) => plusDagen(van, i)).map((datum) => (
            <li key={datum} className={datum === nu ? 'mijninkomen-agenda__dag--vandaag' : undefined}>
              <h3 className="mijninkomen-agenda__weekkop">
                <span className="mijninkomen-agenda__weekdag">{opmaak(datum, { weekday: 'short' })}</span>
                <span className="mijninkomen-agenda__weeknummer">{Number(datum.slice(8))}</span>
                <span className="mijninkomen-visually-hidden">
                  {' '}
                  {opmaak(datum, { month: 'long' })}
                  {datum === nu ? ' (vandaag)' : ''}
                </span>
              </h3>
              <div className="mijninkomen-agenda__weekinhoud">
                {momentenOp(datum).length > 0 ? (
                  momentenOp(datum).map((moment) => <Item key={moment.overleg.id} moment={moment} />)
                ) : (
                  <p className="mijninkomen-visually-hidden">Geen overleg</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {weergave === 'dag' &&
        (momentenOp(dag).length > 0 ? (
          <ul className="mijninkomen-agenda__dag">
            {momentenOp(dag).map((moment) => (
              <li key={moment.overleg.id} className={`mijninkomen-agenda__kaart--${moment.overleg.id}`}>
                <Heading level={3}>{moment.overleg.naam}</Heading>
                <OverlegGegevens moment={moment} />
                <Verslag moment={moment} verslagen={verslagen} />
                {!isLosOverleg(moment.overleg.id) && (
                  <a href={overlegLink(moment.overleg.id, moment.datum)}>Alles van dit overleg</a>
                )}
                {verwijderOverlegKnop(moment)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mijninkomen-agenda__leeg">Op deze dag is er geen overleg.</p>
        ))}

      <div className="mijninkomen-agenda__aandragen">
        <p>Wil je iets bespreken in een overleg?</p>
        <Button
          ref={aandragenKnop}
          purpose="subtle"
          iconStart={<PlusIcoon />}
          aria-expanded={aandragen?.vanaf === 'balk'}
          aria-controls="agendapunt-paneel"
          onClick={() => {
            setMelding('');
            setAandragen(
              aandragen?.vanaf === 'balk' ? null : { overlegId: filter || overleggen[0].id, vanaf: 'balk' },
            );
          }}
        >
          Agendapunt aandragen
        </Button>
        {/* Alleen een beheerder voegt overleggen toe. De API controleert dat ook. */}
        {isBeheerder && (
          <Button
            ref={toevoegenKnop}
            purpose="subtle"
            iconStart={<PlusIcoon />}
            aria-expanded={overlegToevoegen}
            aria-controls="overleg-paneel"
            onClick={() => {
              setMelding('');
              setOverlegToevoegen(!overlegToevoegen);
            }}
          >
            Overleg toevoegen
          </Button>
        )}
      </div>
      <p role="status" className="mijninkomen-actie-melding">
        {melding}
      </p>
      <div id="overleg-paneel">
        {overlegToevoegen && (
          <OverlegFormulier
            klaar={(nieuweMelding) => {
              setOverlegToevoegen(false);
              setMelding(nieuweMelding ?? '');
              requestAnimationFrame(() => toevoegenKnop.current?.focus());
            }}
          />
        )}
      </div>
      <div id="agendapunt-paneel">
        {aandragen?.vanaf === 'balk' && (
          <AgendapuntFormulier overleggen={overleggen} overlegId={aandragen.overlegId} klaar={sluitAandragen} />
        )}
      </div>

      {mijnPunten.length > 0 && (
        <section className="mijninkomen-agenda__mijn" aria-labelledby="agenda-mijn">
          <h2 id="agenda-mijn" className="mijninkomen-actie-form__kop">
            Jouw agendapunten
          </h2>
          <ul>
            {mijnPunten.map((punt) => {
              const overleg = overleggen.find((o) => o.id === punt.overlegId)!;
              return (
                <li key={punt.id}>
                  <span className={`mijninkomen-agenda__stip mijninkomen-agenda__stip--${overleg.id}`} aria-hidden="true" />
                  <span>
                    <strong>{punt.onderwerp}</strong>
                    <span className="mijninkomen-tabel__klein">
                      {overleg.naam}, {voluit(punt.datum)} · {punt.doel} · {punt.minuten} minuten · Aangedragen, het
                      programmateam beoordeelt het
                    </span>
                  </span>
                  {verwijderPuntKnop(punt, mijnMelding.toon)}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {/* Buiten de sectie: is je laatste punt weg, dan blijft de melding staan. */}
      {mijnMelding.vak}

      {gekozen && weergave !== 'dag' && (
        <section
          className={`mijninkomen-agenda__details mijninkomen-agenda__kaart--${gekozen.overleg.id}`}
          aria-labelledby="agenda-details"
        >
          <Heading level={2} appearance="level-3" id="agenda-details" tabIndex={-1}>
            {gekozen.overleg.naam}
          </Heading>
          <OverlegGegevens moment={gekozen} />
          {aangedragenVoor(gekozen).length > 0 && (
            <>
              <p className="mijninkomen-formulier__label">Aangedragen agendapunten</p>
              <ul className="mijninkomen-agenda__punten">
                {aangedragenVoor(gekozen).map((punt) => (
                  <li key={punt.id}>
                    {punt.onderwerp}{' '}
                    <span className="mijninkomen-tabel__klein">
                      ({punt.doel.toLowerCase()}, {punt.minuten} minuten, door {punt.door})
                    </span>
                    {verwijderPuntKnop(punt, detailsMelding.toon)}
                  </li>
                ))}
              </ul>
            </>
          )}
          {detailsMelding.vak}
          {!isLosOverleg(gekozen.overleg.id) && (
            <p>
              <a href={overlegLink(gekozen.overleg.id, gekozen.datum)}>
                Alles van dit overleg: voorbereiden, tijdens en na
              </a>
            </p>
          )}
          <Verslag moment={gekozen} verslagen={verslagen} />
          {aandragen?.vanaf === 'details' ? (
            <AgendapuntFormulier
              overleggen={overleggen}
              overlegId={gekozen.overleg.id}
              datum={gekozen.datum}
              klaar={sluitAandragen}
            />
          ) : (
            <div className="mijninkomen-button-group">
              {gekozen.datum > nu && !isLosOverleg(gekozen.overleg.id) && (
                <Button
                  ref={detailsKnop}
                  purpose="secondary"
                  iconStart={<PlusIcoon />}
                  onClick={() => {
                    setMelding('');
                    setAandragen({ overlegId: gekozen.overleg.id, datum: gekozen.datum, vanaf: 'details' });
                  }}
                >
                  Agendapunt aandragen<span className="mijninkomen-visually-hidden"> voor dit overleg</span>
                </Button>
              )}
              <Button purpose="subtle" onClick={() => setGekozen(null)}>
                Sluiten
              </Button>
              {verwijderOverlegKnop(gekozen)}
            </div>
          )}
        </section>
      )}

      <section className="mijninkomen-c-sectie" aria-labelledby="agenda-vast">
        <Heading level={2} id="agenda-vast">
          Vaste overleggen
        </Heading>
        <ul className="mijninkomen-c-agendas">
          {overleggen.map((overleg) => (
            <li key={overleg.id} className={`mijninkomen-agenda__kaart--${overleg.id}`}>
              <Heading level={3} appearance="level-4">
                {overleg.naam}
              </Heading>
              <dl>
                <dt>Hoe vaak</dt>
                <dd>{overleg.hoeVaak}</dd>
                <dt>Tijd en plaats</dt>
                <dd>
                  {overleg.tijd}, {overleg.waar}
                </dd>
                <dt>Wie</dt>
                <dd>{overleg.wie}</dd>
              </dl>
              <details>
                <summary>Vaste agenda</summary>
                <ol>
                  {overleg.agenda.map((punt) => (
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
};
