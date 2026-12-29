import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { useEffect, useRef, useState } from 'react';
import { AgendapuntFormulier } from './AgendapuntFormulier';
import { hoofdletter, vandaag, voluit } from './datums';
import { Verslag, VerwijderKnop } from './Onderdelen';
import { useVergaderingen, verwijderAgendapunt } from './opslag';
import type { Moment } from './types';
import './vergaderingen.css';

const STAPPEN = [
  { id: 'voor', naam: 'Voorbereiden' },
  { id: 'tijdens', naam: 'Tijdens' },
  { id: 'na', naam: 'Na het overleg' },
] as const;

/** Downloadt een agendabestand (.ics) dat je opent in Outlook of een andere agenda. */
const zetInAgenda = ({ datum, overleg }: Moment) => {
  const [begin, eind] = (overleg.tijd.match(/\d{1,2}[.:]\d{2}/g) ?? ['09.00', '10.00']).map((tijd) =>
    tijd.replace(/[.:]/, '').padStart(4, '0'),
  );
  const dag = datum.replace(/-/g, '');
  const inhoud = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MijnInkomen//Community//NL',
    'BEGIN:VEVENT',
    `UID:${overleg.id}-${dag}@mijninkomen`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;TZID=Europe/Amsterdam:${dag}T${begin}00`,
    `DTEND;TZID=Europe/Amsterdam:${dag}T${eind ?? begin}00`,
    `SUMMARY:${overleg.naam} (MijnInkomen)`,
    `LOCATION:${overleg.waar}`,
    `DESCRIPTION:Agenda en stukken: ${window.location.href}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([inhoud], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${overleg.id}-${datum}.ics`;
  link.click();
  URL.revokeObjectURL(url);
};

/** Alles van één keer overleg: voorbereiden, tijdens en na. Het adres bevat ?id=…&datum=…. */
export const OverlegPagina = () => {
  const gegevens = useVergaderingen();
  const [zoek, setZoek] = useState<{ id: string; datum: string }>();
  const [formulierOpen, setFormulierOpen] = useState(false);
  const [melding, setMelding] = useState('');
  const knop = useRef<HTMLButtonElement>(null);
  const meldingRef = useRef<HTMLParagraphElement>(null);

  // Het adres lezen we pas in de browser, want de pagina wordt vooraf als HTML gebouwd.
  useEffect(() => {
    const parameters = new URLSearchParams(window.location.search);
    setZoek({ id: parameters.get('id') ?? '', datum: parameters.get('datum') ?? '' });
  }, []);

  if (!gegevens || !zoek) return <Paragraph>Het overleg wordt geladen…</Paragraph>;

  const overleg = gegevens.overleggen.find((o) => o.id === zoek.id);
  if (!overleg || !/^\d{4}-\d{2}-\d{2}$/.test(zoek.datum)) {
    return (
      <>
        <Heading level={1}>Overleg niet gevonden</Heading>
        <Paragraph>
          Dit overleg bestaat niet. <a href="/vergaderingen/">Terug naar de agenda</a>
        </Paragraph>
      </>
    );
  }

  const moment: Moment = { overleg, datum: zoek.datum };
  const nu = vandaag();
  const stap = moment.datum > nu ? 'voor' : moment.datum === nu ? 'tijdens' : 'na';
  const huidigeStap = STAPPEN.findIndex((s) => s.id === stap);
  const wanneer = voluit(moment.datum);
  const aangedragen = gegevens.agendapunten.filter(
    (punt) => punt.overlegId === overleg.id && punt.datum === moment.datum,
  );

  return (
    <div className="mijninkomen-overleg">
      <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">Vergaderondersteuning</p>
      <Heading level={1}>{overleg.naam}</Heading>
      <Paragraph appearance="lead">
        {hoofdletter(wanneer)}, {overleg.tijd}, {overleg.waar}.
      </Paragraph>

      <ol className="mijninkomen-cyclus" aria-label="Stappen van het overleg">
        {STAPPEN.map((s, index) => (
          <li
            key={s.id}
            className={`mijninkomen-cyclus__stap${index < huidigeStap ? ' mijninkomen-cyclus__stap--klaar' : index === huidigeStap ? ' mijninkomen-cyclus__stap--nu' : ''}`}
            aria-current={s.id === stap ? 'step' : undefined}
          >
            <a href={`#stap-${s.id}`}>
              <span className="mijninkomen-cyclus__nummer" aria-hidden="true">
                {index < huidigeStap ? '✓' : index + 1}
              </span>
              {s.naam}
              {s.id === stap && <span className="mijninkomen-cyclus__nu">nu</span>}
            </a>
          </li>
        ))}
      </ol>

      <section id="stap-voor" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-voor">
        <Heading level={2} appearance="level-3" id="o-voor">
          1. Voorbereiden
        </Heading>
        <div className="mijninkomen-c-twee">
          <div>
            <p className="mijninkomen-formulier__label">Vaste agenda</p>
            <ol className="mijninkomen-cyclus__agenda">
              {overleg.agenda.map((punt) => (
                <li key={punt}>{punt}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mijninkomen-formulier__label">Aangedragen agendapunten</p>
            {aangedragen.length === 0 ? (
              <p className="mijninkomen-home__sub">Nog geen punten aangedragen.</p>
            ) : (
              <ul className="mijninkomen-cyclus__agenda">
                {aangedragen.map((punt) => (
                  <li key={punt.id}>
                    {punt.onderwerp}{' '}
                    <span className="mijninkomen-tabel__klein">
                      ({punt.doel.toLowerCase()}, {punt.minuten} minuten, door {punt.door})
                    </span>
                    {/* Een beheerder verwijdert elk punt, een lid alleen zijn eigen. De API controleert dat ook. */}
                    {(gegevens.isBeheerder || punt.vanMij) && (
                      <VerwijderKnop
                        wat={`het agendapunt "${punt.onderwerp}"`}
                        verwijder={() => verwijderAgendapunt(punt.id)}
                        klaar={(nieuweMelding) => {
                          setMelding(nieuweMelding);
                          // De knop is weg; zet de focus op de melding.
                          requestAnimationFrame(() => meldingRef.current?.focus());
                        }}
                      />
                    )}
                  </li>
                ))}
              </ul>
            )}
            {stap === 'voor' && !formulierOpen && (
              <Button
                ref={knop}
                purpose="secondary"
                onClick={() => {
                  setMelding('');
                  setFormulierOpen(true);
                }}
              >
                Agendapunt aandragen
              </Button>
            )}
            <p ref={meldingRef} tabIndex={-1} role="status" className="mijninkomen-actie-melding">
              {melding}
            </p>
          </div>
        </div>
        {formulierOpen && (
          <AgendapuntFormulier
            overleggen={gegevens.overleggen}
            overlegId={overleg.id}
            datum={moment.datum}
            klaar={(nieuweMelding) => {
              setFormulierOpen(false);
              setMelding(nieuweMelding ?? '');
              requestAnimationFrame(() => knop.current?.focus());
            }}
          />
        )}
      </section>

      <section id="stap-tijdens" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-tijdens">
        <Heading level={2} appearance="level-3" id="o-tijdens">
          2. Tijdens
        </Heading>
        <dl className="mijninkomen-agenda__gegevens">
          <dt>Wanneer</dt>
          <dd>
            {wanneer}, {overleg.tijd}
          </dd>
          <dt>Waar</dt>
          <dd>{overleg.waar}. De link voor Teams staat in de uitnodiging.</dd>
          <dt>Wie</dt>
          <dd>{overleg.wie}</dd>
        </dl>
        <Button purpose="secondary" onClick={() => zetInAgenda(moment)}>
          Zet in mijn agenda
        </Button>
        <p className="mijninkomen-home__sub">Je krijgt een agendabestand dat je opent in Outlook of een andere agenda.</p>
      </section>

      <section id="stap-na" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-na">
        <Heading level={2} appearance="level-3" id="o-na">
          3. Na het overleg
        </Heading>
        <Verslag moment={moment} verslagen={gegevens.verslagen} />
      </section>

      <a href="/vergaderingen/">
        Terug naar de agenda <span aria-hidden="true">→</span>
      </a>
    </div>
  );
};
