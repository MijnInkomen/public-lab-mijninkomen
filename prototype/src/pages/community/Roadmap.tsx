/**
 * NIVEAU 2 › Roadmap & backlog
 * Twee eigen pagina's (keuze Isabella: elk subkopje uit het zijmenu een eigen pagina):
 * - Tijdlijn (/community/roadmap): uitleg van de fasen + alle epics van de roadmap.
 *   Feedback Vincent (24 november): alle epics uit de roadmap-Excel (content/roadmap-epics.ts).
 *   Keuze Isabella: de ontwikkellijnen uit de Excel als rijen (herkenning), de tertialen als
 *   kolommen, elke rij in- en uitklapbaar, en filters (zoeken, fase, prio 1, "Niet doen").
 *   Het tertiaal van nu is lichtgroen. Klik op een epic voor de toelichting, eigenaar en leverancier.
 *   Toegankelijkheid: elke epic is een knop; de fase staat er als icoon, kleur én verborgen tekst bij;
 *   elke ontwikkellijn is een kop met een in-/uitklapknop (aria-expanded).
 *   Op een telefoon scroll je de tijdlijn opzij; de namen van de ontwikkellijnen blijven staan.
 * - Backlog (/community/roadmap/backlog): alle epics uit de Jira-export (feedback Vincent 24 november),
 *   als bord met de werkstroom van Jira: Trechter → Refinement → Klaar voor planning → In behandeling.
 *   Keuze Isabella: een bord, omdat collega's dat kennen uit Jira (herkenning). Per epic de labels
 *   (tertiaal, stretch), de voortgang en de onderdelen; klik voor de toelichting. Filters: zoeken,
 *   onderdeel, tertiaal en alleen risico's. Per kolom eerst 8 epics, met een knop voor de rest.
 * - Koppeling met Jira en GitHub (/community/roadmap/koppeling)
 *
 * Feedback 25 november (kennisdelingssessie): bovenaan de Tijdlijn staan nu eerst de doelen
 * voor 2027 en de thema's op hoofdlijnen (high-level). Daaronder alle epics, zoals eerst.
 * Keuze Isabella: klik je bij "Op hoofdlijnen" op een thema, dan gaan in de tijdlijn alleen de
 * ontwikkellijnen van dat thema open. De kolommen heten naar de maanden ("sep – dec 2026"),
 * met het tertiaal klein eronder.
 * Keuze Isabella: alle knoppen en filters boven de tijdlijn staan samen in één werkbalk.
 * Alleen zoeken staat altijd in beeld; de andere filters zitten achter Filteren. Eén knop met
 * pijltjes klapt alles uit of in.
 */
import { Zoekveld } from '../../components/Zoekveld/Zoekveld';
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Badge } from '../../components/Badge/Badge';
import '../../components/Formulier/Formulier.css';
import { fasen, jaardoelen, roadmap, roadmapHoofdlijnen, synclog, themas, vragenPagina, type Fase } from '../../content/community';
import { epics, ontwikkellijnen, tertiaalKolommen, tertiaalNu, tertiaalPeriode, type Epic } from '../../content/roadmap-epics';
import { backlog, backlogStatussen, type BacklogEpic, type Voortgang } from '../../content/backlog-jira';
import { CommunityPagina, TabelVak } from './CommunityPagina';

/**
 * Klein icoon per fase (keuze Isabella: geen extra kleuren, wel een passend icoontje).
 * Het icoon is alleen versiering (aria-hidden); de naam van de fase staat er altijd bij.
 */
const faseIcoon: Record<Fase, ReactNode> = {
  // Roadmap: een vlag, het staat op de planning
  Roadmap: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  // Analyse: een vergrootglas, we zoeken het uit
  Analyse: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  // Ontwerp: een potlood, we bedenken en tekenen het
  Ontwerp: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <path d="M14 6l4 4" />
    </>
  ),
  // Realisatie: een moersleutel, het wordt gebouwd
  Realisatie: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7V20h3.3l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z" />,
  // Niet doen: een rondje met een streep erdoor
  'Niet doen': (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M6.5 17.5l11-11" />
    </>
  ),
};

/** Alleen het icoon van een fase (in de balken van de tijdlijn) */
function FaseIcoon({ fase }: { fase: Fase }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {faseIcoon[fase]}
    </svg>
  );
}

/** Korte uitleg bij ontwikkellijnen waarvan de naam alleen een versienummer is (survey december, Gert) */
const lijnUitleg: Record<string, string> = {
  'MijnInkomen 0.7': 'Bijstandsaanvraag afmaken (nu 70% af)',
  'MijnInkomen 1.0': 'De volledige versie',
};

/** Klasse voor de kleur van een fase (dezelfde kleuren als de blokjes in de tijdlijn) */
const faseKlasse = (fase: Fase) => `mijninkomen-fase--${fase.toLowerCase().replace(' ', '-')}`;

function FaseLabel({ fase }: { fase: Fase }) {
  return (
    <Badge soort="status">
      <span className={`mijninkomen-fase ${faseKlasse(fase)}`}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {faseIcoon[fase]}
        </svg>
        {fase}
      </span>
    </Badge>
  );
}

const syncIcoon = { Gelukt: '✓', Waarschuwing: '!', Mislukt: '✕' } as const;

/** Effort in gewone woorden */
const effortUitleg: Record<string, string> = { S: 'klein', M: 'middel', L: 'groot', XL: 'heel groot', NTB: 'nog te bepalen' };

/** Zoeken in alle tekst van een epic */
const tekstVan = (e: Epic) => [e.epic, e.lijn, e.eigenaar, e.leverancier, e.usecase, e.toelichting].join(' ').toLowerCase();

/** Iconen voor de doelen en thema's op hoofdlijnen (alleen versiering, de tekst staat ernaast) */
const hoofdIconen: Record<string, ReactNode> = {
  vlag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  stapel: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />,
  mensen: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a6 6 0 0 0-4-5.6" />,
  oog: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
  blokken: <path d="M4 14h7v7H4zM13 14h7v7h-7zM8.5 3h7v7h-7z" />,
  raket: <path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10zM9 16l-2 5 3-2M15 16l2 5-3-2M12 9v.01" />,
  plus: <path d="M4 6h10M4 12h10M4 18h7M18 15v6M15 18h6" />,
  persoon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />,
  pijl: <path d="M4 17l6-6 4 4 6-7M15 8h5v5" />,
};
const HoofdIcoon = ({ naam }: { naam: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {hoofdIconen[naam]}
  </svg>
);

/** Kolomnaam in maanden: "sep – dec 2026", "2027" of "Nog niet gepland" */
const kolomNaam = (t: string) =>
  ({ 'T1 2026': 'jan – apr 2026', 'T2 2026': 'mei – aug 2026', 'T3 2026': 'sep 2026 – feb 2027' } as Record<string, string>)[t] ?? t;

/** Filter-icoon (alleen versiering, de knop heeft zelf tekst) */
const FilterIcoon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
  </svg>
);

/** Pijltjes voor Alles uitklappen (omlaag) en Alles inklappen (omhoog), alleen versiering */
const KlapIcoon = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={open ? 'M7 13l5-5 5 5M7 19l5-5 5 5' : 'M7 5l5 5 5-5M7 11l5 5 5-5'} />
  </svg>
);

/**
 * Tijdlijn: alle epics uit de roadmap-Excel (feedback Vincent 24 november).
 * Keuze Isabella: de ontwikkellijnen uit de Excel als rijen (herkenning voor collega's),
 * de tertialen als kolommen, en elke rij in- en uitklapbaar zodat het niet te druk wordt.
 * De kleur van een blokje is de fase; de fase staat er ook als icoon en tekst bij.
 */
export function RoadmapTijdlijn() {
  const [fase, setFase] = useState('');
  const [zoek, setZoek] = useState('');
  const [alleenPrio, setAlleenPrio] = useState(false);
  const [ookNietDoen, setOokNietDoen] = useState(false);
  // Keuze Isabella: eerst het overzicht (alle rijen ingeklapt, met het aantal epics per tertiaal).
  // Klik op een ontwikkellijn om de epics te zien.
  const [dicht, setDicht] = useState<Set<string>>(new Set(ontwikkellijnen));
  const [gekozen, setGekozen] = useState<string | null>(null);
  const detailsRef = useRef<HTMLHeadingElement>(null);
  const knoppen = useRef<Record<string, HTMLButtonElement | null>>({});

  const zichtbaar = epics.filter(
    (e) =>
      (fase ? e.status === fase : ookNietDoen || e.status !== 'Niet doen') &&
      (!alleenPrio || e.prio) &&
      (!zoek.trim() || tekstVan(e).includes(zoek.trim().toLowerCase())),
  );
  const filterAan = Boolean(fase || zoek.trim() || alleenPrio);
  const alleLijnen = ontwikkellijnen.filter((l) => !filterAan || zichtbaar.some((e) => e.lijn === l));
  const epic = epics.find((e) => e.id === gekozen);
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Hoeveel filters aan staan (de zoekbalk telt niet mee), dit staat op de knop Filteren

  // Thema gekozen bij "Op hoofdlijnen": alleen die ontwikkellijnen open (nog een keer klikken = alles weer dicht)
  const [gekozenThema, setGekozenThema] = useState<string | null>(null);
  // December (feedback Isabella): kies je een thema, dan zie je alleen de ontwikkellijnen van dat thema
  const thema = themas.find((t) => t.thema === gekozenThema);
  const lijnen = thema ? alleLijnen.filter((l) => thema.lijnen.includes(l)) : alleLijnen;
  const ietsOpen = lijnen.some((l) => !dicht.has(l));
  const aantalFilters = [fase, alleenPrio, ookNietDoen, gekozenThema].filter(Boolean).length;
  function kiesThema(thema: string, themaLijnen: string[]) {
    setGekozenThema(thema);
    // Bij een thema gaan de ontwikkellijnen van dat thema open
    setDicht(new Set(ontwikkellijnen.filter((l) => !themaLijnen.includes(l))));
  }


  function wisFilters() {
    setFase('');
    setAlleenPrio(false);
    setOokNietDoen(false);
    setGekozenThema(null);
    setDicht(new Set(ontwikkellijnen));
  }

  // Na het kiezen van een epic: focus naar de details
  useEffect(() => {
    if (gekozen) detailsRef.current?.focus();
  }, [gekozen]);

  function sluit() {
    const id = gekozen;
    setGekozen(null);
    requestAnimationFrame(() => id && knoppen.current[id]?.focus());
  }

  function wisselLijn(lijn: string) {
    const nieuw = new Set(dicht);
    if (nieuw.has(lijn)) nieuw.delete(lijn);
    else nieuw.add(lijn);
    setDicht(nieuw);
  }

  return (
    <CommunityPagina onderdeel={roadmap.titel} titel={roadmap.tijdlijnTitel} tekst={roadmap.tekst}>
      {/* December (Isabella): de bronregel is weggehaald; de bron staat in de code (content/community.ts) en in de fasering */}

      {/* Feedback 25 november: de doelen van de jaarplanning en de thema's op hoofdlijnen.
          Keuze Isabella: één rustig blok "Op hoofdlijnen" met tegels (icoon + korte naam), geen lappen tekst. */}
      <section className="mijninkomen-c-sectie" aria-labelledby="c-hoofdlijnen">
        {/* December (Isabella): compacter. Alleen de doelen voor 2027 als korte labels; het thema kies je bij Filteren. */}
        <Heading level={2} id="c-hoofdlijnen" appearance="level-3">Op hoofdlijnen</Heading>

        <div className="mijninkomen-hoofdlijnen__regel">
          <Heading level={3} appearance="level-5" className="mijninkomen-hoofdlijnen__sub">{roadmapHoofdlijnen.doelenTitel}</Heading>
          <ul className="mijninkomen-labels">
            {jaardoelen.map((d) => (
              <li key={d.doel} className="mijninkomen-label">
                <HoofdIcoon naam={d.icoon} />
                {d.doel}
              </li>
            ))}
          </ul>
        </div>

      </section>

      {/* Uitleg van de fasen: in- en uitklapbaar, zodat de pagina rustig blijft (review 9 december) */}
      <details className="mijninkomen-rm-uitleg">
        <summary>{roadmap.fasenTitel}</summary>
        <dl className="mijninkomen-c-fasen mijninkomen-c-fasen--vijf">
          {fasen.map((f) => (
            <div key={f.fase}>
              <dt><FaseLabel fase={f.fase} /></dt>
              <dd>{f.uitleg}</dd>
            </div>
          ))}
        </dl>
      </details>

      <section className="mijninkomen-c-sectie" aria-labelledby="c-tijdlijn">
        <Heading level={2} id="c-tijdlijn" className="mijninkomen-visually-hidden">Alle epics per ontwikkellijn</Heading>
        {/* Werkbalk (keuze Isabella): alle knoppen en filters samen in één rustig vak.
            Boven: zoeken en Filteren. Onder: het aantal en één knop om alles in of uit te klappen. */}
        <div className="mijninkomen-werkbalk">
          <div className="mijninkomen-werkbalk__boven">
            <div className="mijninkomen-werkbalk__zoek">
              <Zoekveld id="r-zoek" waarde={zoek} onWijzig={setZoek} gebied="Tijdlijn" />
            </div>
            <Button
              purpose="secondary"
              iconStart={<FilterIcoon />}
              aria-expanded={filtersOpen}
              aria-controls="r-filters"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              Filteren{aantalFilters > 0 && ` (${aantalFilters})`}
              {aantalFilters > 0 && <span className="mijninkomen-visually-hidden"> filters aan</span>}
            </Button>
          </div>

          <div id="r-filters" className="mijninkomen-werkbalk__filters" hidden={!filtersOpen}>
            <div className="mijninkomen-formulier__veld">
              <label htmlFor="r-fase" className="mijninkomen-formulier__label">Fase</label>
              <select
                id="r-fase"
                className="mijninkomen-formulier__invoer"
                value={fase}
                onChange={(e) => {
                  setFase(e.target.value);
                  setGekozen(null);
                }}
              >
                <option value="">Alle fasen</option>
                {fasen.map((f) => (
                  <option key={f.fase} value={f.fase}>Alleen {f.fase}</option>
                ))}
              </select>
            </div>
            {/* December (feedback Isabella): het thema kies je hier, naast de fase, in plaats van met knoppen bovenaan */}
            <div className="mijninkomen-formulier__veld">
              <label htmlFor="r-thema" className="mijninkomen-formulier__label">Thema</label>
              <select
                id="r-thema"
                className="mijninkomen-formulier__invoer"
                value={gekozenThema ?? ''}
                onChange={(e) => {
                  const t = themas.find((x) => x.thema === e.target.value);
                  if (t) kiesThema(t.thema, t.lijnen);
                  else {
                    setGekozenThema(null);
                    setDicht(new Set(ontwikkellijnen));
                  }
                }}
              >
                <option value="">Alle thema's</option>
                {themas.map((t) => (
                  <option key={t.thema} value={t.thema}>{t.thema}</option>
                ))}
              </select>
            </div>
            <div className="mijninkomen-filters__vinkje">
              <input id="r-prio" type="checkbox" checked={alleenPrio} onChange={(e) => setAlleenPrio(e.target.checked)} />
              <label htmlFor="r-prio">Alleen prio 1</label>
            </div>
            <div className="mijninkomen-filters__vinkje">
              <input id="r-nietdoen" type="checkbox" checked={ookNietDoen} onChange={(e) => setOokNietDoen(e.target.checked)} />
              <label htmlFor="r-nietdoen">Ook "Niet doen" tonen</label>
            </div>
            {aantalFilters > 0 && (
              <Button purpose="subtle" onClick={wisFilters}>
                Filters wissen
              </Button>
            )}
          </div>

          {/* Gekozen thema: in woorden wat je ziet, met direct eronder "Alles tonen" */}
          {thema && (
            <div className="mijninkomen-thema-keuze">
              <p className="mijninkomen-thema-keuze__titel">
                Je ziet alleen het thema "{thema.thema}"
              </p>
              <p className="mijninkomen-thema-keuze__tekst">{thema.uitleg}</p>
              <Button purpose="subtle" onClick={() => { setGekozenThema(null); setDicht(new Set(ontwikkellijnen)); }}>
                Alles tonen
              </Button>
            </div>
          )}

          <div className="mijninkomen-werkbalk__onder">
            <p className="mijninkomen-filters__aantal" aria-live="polite">
              {(() => {
                const n = zichtbaar.filter((e) => lijnen.includes(e.lijn)).length;
                return n === 1 ? '1 epic' : `${n} epics`;
              })()}{' '}
              in {lijnen.length}{' '}
              {lijnen.length === 1 ? 'ontwikkellijn' : 'ontwikkellijnen'}
            </p>
            {/* Eén knop (keuze Isabella): staat er iets open, dan klap je alles in; anders klap je alles uit */}
            <Button
              purpose="subtle"
              iconStart={<KlapIcoon open={ietsOpen} />}
              aria-expanded={ietsOpen}
              onClick={() => {
                setGekozenThema(null);
                setDicht(ietsOpen ? new Set(ontwikkellijnen) : new Set());
              }}
            >
              {ietsOpen ? 'Alles inklappen' : 'Alles uitklappen'}
            </Button>
          </div>
        </div>

        {/* De tijdlijn: op een smal scherm scroll je opzij */}
        <div id="rm-tijdlijn" className="mijninkomen-rm2" role="region" aria-label="Roadmap per ontwikkellijn en tertiaal" tabIndex={0}>
          <div className="mijninkomen-rm2__binnen">
            {/* Kop met de tertialen */}
            <div className="mijninkomen-rm2__rij mijninkomen-rm2__kop" aria-hidden="true">
              <div className="mijninkomen-rm2__hoek">Ontwikkellijn</div>
              {tertiaalKolommen.map((t) => (
                <div key={t} className={`mijninkomen-rm2__tertiaal${t === tertiaalNu ? ' mijninkomen-rm2__tertiaal--nu' : ''}`}>
                  {/* Eerst de maanden (voor iedereen begrijpelijk), het tertiaal klein eronder */}
                  <span>
                    {kolomNaam(t)}
                    {t === tertiaalNu && <span className="mijninkomen-rm__nu">nu</span>}
                  </span>
                  {t.startsWith('T') && <span className="mijninkomen-rm2__periode">{t}</span>}
                </div>
              ))}
            </div>

            {/* Per ontwikkellijn een rij */}
            {lijnen.map((lijn) => {
              const vanLijn = zichtbaar.filter((e) => e.lijn === lijn);
              const open = !dicht.has(lijn);
              const lijnId = `rm-${ontwikkellijnen.indexOf(lijn)}`;
              return (
                <section key={lijn} className="mijninkomen-rm2__rij mijninkomen-rm2__lijn" aria-labelledby={lijnId}>
                  <Heading level={3} appearance="level-5" className="mijninkomen-rm2__naam">
                    <button
                      type="button"
                      id={lijnId}
                      className="mijninkomen-rm2__wissel"
                      aria-expanded={open}
                      onClick={() => wisselLijn(lijn)}
                    >
                      <span className="mijninkomen-rm2__pijl" aria-hidden="true" />
                      <span>
                        {lijn}
                        {/* Survey december (Gert): korte uitleg bij de lijnen met een versienummer */}
                        {lijnUitleg[lijn] && <span className="mijninkomen-rm2__lijnuitleg">{lijnUitleg[lijn]}</span>}
                        <span className="mijninkomen-rm2__aantal">
                          {vanLijn.length} {vanLijn.length === 1 ? 'epic' : 'epics'}
                        </span>
                      </span>
                    </button>
                  </Heading>
                  {tertiaalKolommen.map((t) => {
                    const hier = vanLijn.filter((e) => e.tertiaal === t);
                    return (
                      <div key={t} className={`mijninkomen-rm2__cel${t === tertiaalNu ? ' mijninkomen-rm2__cel--nu' : ''}`}>
                        {open ? (
                          hier.length > 0 && (
                            <ul className="mijninkomen-rm2__epics" aria-label={`${lijn}, ${t}`}>
                              {hier.map((e) => (
                                <li key={e.id}>
                                  <button
                                    type="button"
                                    ref={(el) => {
                                      knoppen.current[e.id] = el;
                                    }}
                                    className={`mijninkomen-rm2__epic ${faseKlasse(e.status)}`}
                                    aria-expanded={gekozen === e.id}
                                    aria-controls="rm-details"
                                    onClick={() => setGekozen(gekozen === e.id ? null : e.id)}
                                  >
                                    <span className="mijninkomen-rm2__epic-kop">
                                      <FaseIcoon fase={e.status} />
                                      <span className="mijninkomen-visually-hidden">{e.status}: </span>
                                      {e.prio && <span className="mijninkomen-rm2__prio">Prio 1</span>}
                                    </span>
                                    <span className="mijninkomen-rm2__epic-naam">{e.epic}</span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )
                        ) : (
                          hier.length > 0 && (
                            <span className="mijninkomen-rm2__dicht">
                              {hier.length}
                              <span className="mijninkomen-visually-hidden"> {hier.length === 1 ? 'epic' : 'epics'} in {t}</span>
                            </span>
                          )
                        )}
                      </div>
                    );
                  })}
                </section>
              );
            })}
            {lijnen.length === 0 && <p className="mijninkomen-rm2__leeg">Geen epics gevonden.</p>}
          </div>
        </div>

        {/* Details van de gekozen epic */}
        <div id="rm-details">
          {epic && (
            <section className={`mijninkomen-rm__details mijninkomen-rm2__details ${faseKlasse(epic.status)}`} aria-labelledby="rm-details-kop">
              <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{epic.lijn}</p>
              <Heading level={3} id="rm-details-kop" tabIndex={-1} ref={detailsRef}>
                {epic.epic}
              </Heading>
              <dl className="mijninkomen-agenda__gegevens">
                <dt>Fase</dt>
                <dd><FaseLabel fase={epic.status} /></dd>
                <dt>Wanneer</dt>
                <dd>
                  {epic.tertiaal} ({tertiaalPeriode[epic.tertiaal]}){epic.prio && ', prio 1'}
                </dd>
                {epic.usecase && (
                  <>
                    <dt>Use case</dt>
                    <dd>{epic.usecase}</dd>
                  </>
                )}
                {epic.type && (
                  <>
                    <dt>Soort werk</dt>
                    <dd>{epic.type}</dd>
                  </>
                )}
                {epic.effort && (
                  <>
                    <dt>Omvang</dt>
                    <dd>
                      {epic.effort}
                      {effortUitleg[epic.effort.replace('?', '')] && ` (${effortUitleg[epic.effort.replace('?', '')]})`}
                    </dd>
                  </>
                )}
                {epic.leverancier && (
                  <>
                    <dt>Leverancier</dt>
                    <dd>{epic.leverancier}</dd>
                  </>
                )}
                {epic.eigenaar && (
                  <>
                    <dt>Eigenaar</dt>
                    <dd>{epic.eigenaar}</dd>
                  </>
                )}
              </dl>
              {epic.toelichting && (
                <>
                  <p className="mijninkomen-formulier__label">Toelichting</p>
                  <Paragraph>{epic.toelichting}</Paragraph>
                </>
              )}
              {/* Survey december (Selmar): op de roadmap kunnen reageren met een vraag of idee */}
              <p>
                <a href={`/community/roadmap/vragen?epic=${encodeURIComponent(epic.epic)}`}>{vragenPagina.epicLink}</a>
              </p>
              <Button purpose="secondary" onClick={sluit}>
                Sluiten
              </Button>
            </section>
          )}
        </div>
      </section>
    </CommunityPagina>
  );
}

/** Klasse en icoon voor de voortgang uit Jira (kleur is extra; de tekst staat er altijd bij) */
const voortgangKlasse = (v: Voortgang) =>
  v === 'Op schema' ? 'goed' : v === 'Groot risico' ? 'groot-risico' : 'risico';

const BORD_EERST = 8;
const alleOnderdelen = [...new Set(backlog.flatMap((e) => e.componenten ?? []))].sort();
const tekstVanBacklog = (e: BacklogEpic) => [e.code, e.naam, e.toelichting, e.ouder, ...(e.componenten ?? [])].join(' ').toLowerCase();

/** Eén epic op het bord: klik om de details in de kaart open te klappen */
function BacklogKaart({ e }: { e: BacklogEpic }) {
  const [open, setOpen] = useState(false);
  const id = `bl-${e.code}`;
  return (
    <li className={`mijninkomen-bord__kaart${e.voortgang ? ` mijninkomen-bord__kaart--${voortgangKlasse(e.voortgang)}` : ''}`}>
      <button type="button" className="mijninkomen-bord__knop" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="mijninkomen-bord__naam">{e.naam}</span>
      </button>
      <span className="mijninkomen-bord__labels">
        {/* Maanden in plaats van "T3 2026" (review 9 december: minder technisch) */}
        {e.tertialen?.map((t) => (
          <span key={t} className="mijninkomen-bord__label">{kolomNaam(t)}</span>
        ))}
        {e.stretch && <span className="mijninkomen-bord__label mijninkomen-bord__label--stretch">Stretch</span>}
        {e.voortgang && (
          <span className={`mijninkomen-bord__voortgang mijninkomen-bord__voortgang--${voortgangKlasse(e.voortgang)}`}>
            <span aria-hidden="true">{e.voortgang === 'Op schema' ? '✓' : '!'}</span> {e.voortgang}
          </span>
        )}
      </span>
      <div id={id} hidden={!open} className="mijninkomen-bord__details">
        <dl>
          <dt>Code in Jira</dt>
          <dd>{e.code}</dd>
          {e.componenten && e.componenten.length > 0 && (
            <>
              <dt>Onderdelen</dt>
              <dd>{e.componenten.join(', ')}</dd>
            </>
          )}
          {e.ouder && (
            <>
              <dt>Hoort bij</dt>
              <dd>{e.ouder}</dd>
            </>
          )}
          {e.release && (
            <>
              <dt>Release</dt>
              <dd>{e.release}</dd>
            </>
          )}
          {e.punten !== undefined && (
            <>
              <dt>Story points</dt>
              <dd>{e.punten}</dd>
            </>
          )}
        </dl>
        {e.toelichting ? <p>{e.toelichting}</p> : <p className="mijninkomen-tabel__klein">Geen toelichting in Jira.</p>}
      </div>
    </li>
  );
}

/** Backlog: alle epics uit de Jira-export als bord (feedback Vincent 24 november) */
export function RoadmapBacklog() {
  const [zoek, setZoek] = useState('');
  const [onderdeel, setOnderdeel] = useState('');
  const [tertiaal, setTertiaal] = useState('');
  const [alleenRisico, setAlleenRisico] = useState(false);
  const [alles, setAlles] = useState<Set<string>>(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false);
  const aantalFilters = [onderdeel, tertiaal, alleenRisico].filter(Boolean).length;

  const zichtbaar = backlog.filter(
    (e) =>
      (!zoek.trim() || tekstVanBacklog(e).includes(zoek.trim().toLowerCase())) &&
      (!onderdeel || e.componenten?.includes(onderdeel)) &&
      (!tertiaal || (tertiaal === 'geen' ? !e.tertialen?.length : e.tertialen?.includes(tertiaal))) &&
      (!alleenRisico || (e.voortgang && e.voortgang !== 'Op schema')),
  );

  return (
    <CommunityPagina onderdeel={roadmap.titel} titel={roadmap.backlogTitel} tekst={roadmap.backlogTekst}>
      <p className="mijninkomen-tabel__klein mijninkomen-rm2__bron">{roadmap.backlogBron}</p>
      {/* Dezelfde werkbalk als op de Tijdlijn (review 9 december): alleen zoeken in beeld, de rest achter Filteren */}
      <div className="mijninkomen-werkbalk">
        <div className="mijninkomen-werkbalk__boven">
          <div className="mijninkomen-werkbalk__zoek">
            <Zoekveld id="b-zoek-jira" waarde={zoek} onWijzig={setZoek} gebied="Backlog" />
          </div>
          <Button
            purpose="secondary"
            iconStart={<FilterIcoon />}
            aria-expanded={filtersOpen}
            aria-controls="b-filters-jira"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            Filteren{aantalFilters > 0 && ` (${aantalFilters})`}
            {aantalFilters > 0 && <span className="mijninkomen-visually-hidden"> filters aan</span>}
          </Button>
        </div>
        <div id="b-filters-jira" className="mijninkomen-werkbalk__filters" hidden={!filtersOpen}>
          <div className="mijninkomen-formulier__veld">
            <label htmlFor="b-onderdeel" className="mijninkomen-formulier__label">Onderdeel</label>
            <select id="b-onderdeel" className="mijninkomen-formulier__invoer" value={onderdeel} onChange={(e) => setOnderdeel(e.target.value)}>
              <option value="">Alle onderdelen</option>
              {alleOnderdelen.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="mijninkomen-formulier__veld">
            <label htmlFor="b-tertiaal" className="mijninkomen-formulier__label">Wanneer</label>
            <select id="b-tertiaal" className="mijninkomen-formulier__invoer" value={tertiaal} onChange={(e) => setTertiaal(e.target.value)}>
              <option value="">Alle periodes</option>
              <option value="T2 2026">{kolomNaam('T2 2026')}</option>
              <option value="T3 2026">{kolomNaam('T3 2026')}</option>
              <option value="geen">Nog niet ingepland</option>
            </select>
          </div>
          <div className="mijninkomen-filters__vinkje">
            <input id="b-risico" type="checkbox" checked={alleenRisico} onChange={(e) => setAlleenRisico(e.target.checked)} />
            <label htmlFor="b-risico">Alleen epics met een risico</label>
          </div>
          {aantalFilters > 0 && (
            <Button
              purpose="subtle"
              onClick={() => {
                setOnderdeel('');
                setTertiaal('');
                setAlleenRisico(false);
              }}
            >
              Filters wissen
            </Button>
          )}
        </div>
        <div className="mijninkomen-werkbalk__onder">
          <p className="mijninkomen-filters__aantal" aria-live="polite">
            {zichtbaar.length === 1 ? '1 epic' : `${zichtbaar.length} epics`}
          </p>
        </div>
      </div>

      {/* Het bord: van links naar rechts de werkstroom in Jira */}
      <div className="mijninkomen-bord">
        {backlogStatussen.map(({ status, uitleg }) => {
          const hier = zichtbaar.filter((e) => e.status === status);
          const toonAlles = alles.has(status);
          const getoond = toonAlles ? hier : hier.slice(0, BORD_EERST);
          const kolomId = `bord-${status.replace(/ /g, '-').toLowerCase()}`;
          return (
            <section key={status} className="mijninkomen-bord__kolom" aria-labelledby={kolomId}>
              <h2 id={kolomId} className="mijninkomen-bord__kop">
                {status} <span className="mijninkomen-bord__aantal">{hier.length}</span>
              </h2>
              <p className="mijninkomen-bord__uitleg">{uitleg}</p>
              {hier.length === 0 ? (
                <p className="mijninkomen-tabel__klein">Geen epics.</p>
              ) : (
                <ul className="mijninkomen-bord__lijst">
                  {getoond.map((e) => (
                    <BacklogKaart key={e.code} e={e} />
                  ))}
                </ul>
              )}
              {hier.length > BORD_EERST && (
                <Button
                  purpose="subtle"
                  onClick={() => {
                    const nieuw = new Set(alles);
                    if (toonAlles) nieuw.delete(status);
                    else nieuw.add(status);
                    setAlles(nieuw);
                  }}
                >
                  {toonAlles ? 'Toon minder' : `Toon alle ${hier.length}`}
                  <span className="mijninkomen-visually-hidden"> in {status}</span>
                </Button>
              )}
            </section>
          );
        })}
      </div>
    </CommunityPagina>
  );
}

/** Koppeling met Jira en GitHub: wanneer zijn de epics en features bijgewerkt? */
export function RoadmapKoppeling() {
  return (
    <CommunityPagina onderdeel={roadmap.titel} titel={roadmap.synclogTitel} tekst={roadmap.synclogTekst}>
      <TabelVak label={roadmap.synclogTitel}>
        <table className="mijninkomen-tabel">
          <thead>
            <tr>
              <th scope="col">Bron</th>
              <th scope="col">Wat is er gebeurd?</th>
              <th scope="col">Wanneer</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {synclog.map((s) => (
              <tr key={s.bron + s.wanneer}>
                <th scope="row">{s.bron}</th>
                <td>{s.wat}</td>
                <td className="mijninkomen-tabel__klein">{s.wanneer}</td>
                <td>
                  {/* Icoon + tekst: niet alleen kleur (WCAG 1.4.1) */}
                  <span className={`mijninkomen-sync mijninkomen-sync--${s.status.toLowerCase()}`}>
                    <span aria-hidden="true">{syncIcoon[s.status]} </span>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TabelVak>
    </CommunityPagina>
  );
}
