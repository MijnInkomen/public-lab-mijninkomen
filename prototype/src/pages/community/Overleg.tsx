/**
 * NIVEAU 2 › Vergaderondersteuning › één overleg (review 9 december: het platform unieker maken)
 * De overleg-cyclus op één pagina, in drie stappen: Voorbereiden → Tijdens → Na.
 * Feedback 25 november (José): bij een vergadering maak je notulen, en daar horen de besluiten
 * en actiepunten bij. Hier zie je alles van één overleg bij elkaar.
 *
 * De stap van nu hangt af van de datum: vóór het overleg Voorbereiden, op de dag zelf Tijdens,
 * daarna Na. Alle drie de stappen staan altijd op de pagina; de stap van nu staat open en
 * heeft aria-current="step".
 * Adres: /community/vergaderingen/overleg/<overleg>/<datum> (zie links.ts).
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { useRef, useState } from 'react';
import { vergaderingen, type OverlegMoment } from '../../content/community';
import { zetInMijnAgenda } from './agendaBestand';
import { AgendapuntFormulier } from './Agenda';
import { useAgendapunten } from './agendapunten';
import { CommunityPagina } from './CommunityPagina';
import { OverlegVerslag } from './Verslag';
import { OverlegVoorbereiding } from './OverlegVoorbereiding';

const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const voluit = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

type Stap = 'voor' | 'tijdens' | 'na';
const stappen: { id: Stap; naam: string }[] = [
  { id: 'voor', naam: 'Voorbereiden' },
  { id: 'tijdens', naam: 'Tijdens' },
  { id: 'na', naam: 'Na het overleg' },
];

export function OverlegPagina({ m }: { m: OverlegMoment }) {
  const vandaag = naarIso(new Date());
  const nu: Stap = m.datum > vandaag ? 'voor' : m.datum === vandaag ? 'tijdens' : 'na';
  const punten = useAgendapunten().filter((p) => p.overlegId === m.overleg.id && p.datum === m.datum);
  const [aandragen, setAandragen] = useState(false);
  const [melding, setMelding] = useState('');
  const knopRef = useRef<HTMLButtonElement>(null);
  const datumTekst = voluit(m.datum);

  return (
    <CommunityPagina
      onderdeel={vergaderingen.titel}
      titel={m.overleg.naam}
      tekst={`${datumTekst.charAt(0).toUpperCase()}${datumTekst.slice(1)}, ${m.overleg.tijd}, ${m.overleg.waar}.`}
    >
      {/* De drie stappen als een balk bovenaan: je ziet waar het overleg nu is */}
      <ol className="mijninkomen-cyclus" aria-label="Stappen van het overleg">
        {stappen.map((s, i) => {
          const index = stappen.findIndex((x) => x.id === nu);
          return (
            <li
              key={s.id}
              className={`mijninkomen-cyclus__stap${i < index ? ' mijninkomen-cyclus__stap--klaar' : i === index ? ' mijninkomen-cyclus__stap--nu' : ''}`}
              aria-current={s.id === nu ? 'step' : undefined}
            >
              <a href={`#stap-${s.id}`}>
                <span className="mijninkomen-cyclus__nummer" aria-hidden="true">
                  {i < index ? '✓' : i + 1}
                </span>
                {s.naam}
                {s.id === nu && <span className="mijninkomen-cyclus__nu">nu</span>}
              </a>
            </li>
          );
        })}
      </ol>

      {/* 1. VOORBEREIDEN: de vaste agenda en de aangedragen punten */}
      <section id="stap-voor" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-voor">
        <Heading level={2} appearance="level-3" id="o-voor">1. Voorbereiden</Heading>
        <div className="mijninkomen-c-twee">
          <div>
            <p className="mijninkomen-formulier__label">Vaste agenda</p>
            <ol className="mijninkomen-cyclus__agenda">
              {m.overleg.agenda.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mijninkomen-formulier__label">Aangedragen agendapunten</p>
            {punten.length === 0 ? (
              <p className="mijninkomen-home__sub">Nog geen punten aangedragen.</p>
            ) : (
              <ul className="mijninkomen-cyclus__agenda">
                {punten.map((p) => (
                  <li key={p.id}>
                    {p.onderwerp} <span className="mijninkomen-tabel__klein">({p.doel.toLowerCase()}, {p.minuten} minuten, door {p.door})</span>
                  </li>
                ))}
              </ul>
            )}
            {/* Aandragen kan alleen vóór het overleg */}
            {nu === 'voor' && !aandragen && (
              <Button
                ref={knopRef}
                purpose="secondary"
                onClick={() => {
                  setMelding('');
                  setAandragen(true);
                }}
              >
                Agendapunt aandragen
              </Button>
            )}
            <p role="status" className="mijninkomen-actie-melding">
              {melding}
            </p>
          </div>
        </div>
        {aandragen && (
          <AgendapuntFormulier
            overlegId={m.overleg.id}
            datum={m.datum}
            klaar={(tekst) => {
              setAandragen(false);
              setMelding(tekst ?? '');
              requestAnimationFrame(() => knopRef.current?.focus());
            }}
          />
        )}
        {/* Bij zet alles op een rij voor het overleg (alleen vóór of op de dag zelf) */}
        {nu !== 'na' && <OverlegVoorbereiding m={m} />}
      </section>

      {/* 2. TIJDENS: waar, wanneer en met wie */}
      <section id="stap-tijdens" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-tijdens">
        <Heading level={2} appearance="level-3" id="o-tijdens">2. Tijdens</Heading>
        <dl className="mijninkomen-agenda__gegevens">
          <dt>Wanneer</dt>
          <dd>{datumTekst}, {m.overleg.tijd}</dd>
          <dt>Waar</dt>
          <dd>{m.overleg.waar}. De link voor Teams staat in de uitnodiging.</dd>
          <dt>Wie</dt>
          <dd>{m.overleg.wie}</dd>
        </dl>
        {/* Zet in mijn agenda: een agendabestand (.ics) dat Outlook en andere agenda's kunnen openen */}
        <Button purpose="secondary" onClick={() => zetInMijnAgenda(m, `${window.location.origin}${window.location.pathname}`)}>
          Zet in mijn agenda
        </Button>
        <p className="mijninkomen-home__sub">Je krijgt een agendabestand dat je opent in Outlook of een andere agenda.</p>
      </section>

      {/* 3. NA HET OVERLEG: het verslag met de besluiten en actiepunten */}
      <section id="stap-na" className="mijninkomen-home__vak mijninkomen-cyclus__vak" aria-labelledby="o-na">
        <Heading level={2} appearance="level-3" id="o-na">3. Na het overleg</Heading>
        <OverlegVerslag m={m} />
      </section>

      <Link href="/community/vergaderingen">
        Terug naar de agenda <span aria-hidden="true">→</span>
      </Link>
    </CommunityPagina>
  );
}
