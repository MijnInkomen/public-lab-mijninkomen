/**
 * NIVEAU 2 › Home
 * Doel: binnen 30 seconden zien wat er speelt, wanneer het volgende overleg is
 * en welke acties en besluiten voor jou belangrijk zijn.
 * Bewust niet hier: uitleg over wat MijnInkomen is (dat staat op niveau 1).
 *
 * Keuze Isabella: de homepage mag levendiger, maar alleen in het groen van MijnInkomen.
 * - Nieuws: het nieuwste bericht subtiel uitgelicht (groene lijn en label Nieuw).
 * - Welkomstbalk in groen met de datum van vandaag, en daaronder twee blokjes
 *   (open acties, volgend overleg) die elk naar hun pagina linken. Bewust compact,
 *   zodat de balk niet te veel aandacht trekt (keuze Isabella: "In de bouw" en de intro
 *   zijn weg, en de blokjes zijn plat en breed).
 * - Jouw planning (review 9 december, keuze Isabella: geen aparte pagina, maar op Home, zodat het
 *   minder druk is): één lijst op datum met wat jij moet doen of bijwonen. Eerst wat te laat is,
 *   dan deze week, dan later. Overleggen, acties en je aangedragen agendapunten door elkaar,
 *   elk met een eigen icoon. "Mijn acties", "Eerstvolgende overleggen" en "Verder waar je was" zijn weg.
 * - Sinds je laatste bezoek: wat er nieuw is.
 * - Laatste besluiten als een tijdlijn.
 * Alle iconen zijn versiering (aria-hidden); de tekst zegt altijd wat er staat.
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import type { ReactNode } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { KnopLink } from '../../components/KnopLink/KnopLink';
import { alleGemeenten, highlights, home, homeAlKan, homeMeedoen, ingediend, isMijnActie, roadmapWijzigingen, volgendeOverleggen } from '../../content/community';
import { projecten } from '../../content/ontwikkelingen';
import { useState } from 'react';
import { dertigDagenTerug, vorigBezoek } from './laatsteBezoek';
import { gemeenteLink, overlegLink } from './links';
import { useBesluiten } from './besluiten';
import { dagenTot as dagenTotActie, useActies } from './acties';
import { useAgendapunten } from './agendapunten';
import { CommunityPagina, Datum } from './CommunityPagina';
import { useGebruiker } from './gebruiker';

// ── Kleine lijn-iconen (alleen versiering) ──
const lijn = (inhoud: ReactNode) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {inhoud}
  </svg>
);
const iconen: Record<string, ReactNode> = {
  acties: lijn(<><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" /></>),
  besluiten: lijn(<><path d="M5 4h10l4 4v12H5z" /><path d="M14 4v5h5M8 13l2.5 2.5L16 10" /></>),
  agenda: lijn(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  roadmap: lijn(<path d="M5 21V4M5 4h11l-2 4 2 4H5" />),
  koppeling: lijn(<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  regelingen: lijn(<path d="M5 20V12M10 20V8M15 20V4M20 20v-6M3 20h19" />),
  steden: lijn(<><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 4.5" /></>),
  account: lijn(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>),
  backlog: lijn(<><rect x="3" y="4" width="5" height="16" rx="1" /><rect x="10" y="4" width="5" height="10" rx="1" /><rect x="17" y="4" width="4" height="13" rx="1" /></>),
  initiatieven: lijn(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>),
};
// ── Datums ──
const vandaagIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
/** Aantal dagen van vandaag tot een datum (negatief = voorbij) */
const dagenTot = (iso: string) => Math.round((new Date(`${iso}T12:00:00`).getTime() - new Date(`${vandaagIso()}T12:00:00`).getTime()) / 86400000);
const deel = (iso: string, opties: Intl.DateTimeFormatOptions) => new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', opties);

/** "vandaag", "morgen", "over 5 dagen" */
function wanneer(dagen: number) {
  if (dagen === 0) return 'vandaag';
  if (dagen === 1) return 'morgen';
  return `over ${dagen} dagen`;
}

export function CommunityHome() {
  // Rolgericht (document niveau 2): wat je ziet, hangt af van je rol
  const gebruiker = useGebruiker();
  // Acties uit dezelfde lijst als de Actielijst: wat je daar bijwerkt, zie je hier meteen
  const acties = useActies();
  // Besluiten uit dezelfde lijst als het Besluitenlogboek (ook de nieuw toegevoegde)
  const besluiten = useBesluiten();
  // Mijn acties: van mij, van mijn gemeente, of (programmamanager) alle landelijke; nog niet afgerond
  const mijnActies = acties.filter((a) => a.status !== 'Afgerond' && isMijnActie(gebruiker, a));
  // Voortgang (review 9 december, 'goal-gradient effect': wie ziet hoe ver hij is, maakt het eerder af)
  const alleMijn = acties.filter((a) => isMijnActie(gebruiker, a));
  const afgerond = alleMijn.length - mijnActies.length;
  // De eerstvolgende 2 overleggen waar ik bij ben, uitgerekend uit het vaste ritme
  const volgende = volgendeOverleggen(12)
    .filter((m) => gebruiker.overleggen.includes(m.overleg.id))
    .slice(0, 2);
  const dagenTotOverleg = volgende[0] ? dagenTot(volgende[0].datum) : null;
  const vandaag = vandaagIso();
  // Sinds je laatste bezoek: wat is er nieuw? (review 9 december) Eén keer bepalen bij het openen.
  const [vorig] = useState(vorigBezoek);
  const sinds = vorig ?? dertigDagenTerug();
  const nieuweBesluiten = besluiten.filter((b) => b.datum > sinds).length;
  const nieuweInitiatieven = ingediend.filter((i) => i.datum > sinds).length;
  const telaat = mijnActies.filter((a) => dagenTotActie(a.streefdatum) < 0).length;
  // ── Jouw planning: alles wat jij moet doen of bijwonen, op datum ──
  type PlanItem = { datum: string; soort: 'overleg' | 'actie' | 'agendapunt'; titel: string; href: string; extra: string; status?: string };
  const mijnPunten = useAgendapunten().filter((p) => p.door === gebruiker.naam);
  const planning: PlanItem[] = [
    ...volgendeOverleggen(12)
      .filter((m) => gebruiker.overleggen.includes(m.overleg.id))
      .slice(0, 3)
      .map((m) => ({ datum: m.datum, soort: 'overleg' as const, titel: m.overleg.naam, href: overlegLink(m.overleg.id, m.datum), extra: `${m.overleg.tijd}, ${m.overleg.waar}` })),
    ...mijnActies.map((a) => ({ datum: a.streefdatum, soort: 'actie' as const, titel: a.actie, href: '/community/vergaderingen/actielijst', extra: 'Deadline actie', status: a.status })),
    ...mijnPunten.map((p) => ({ datum: p.datum, soort: 'agendapunt' as const, titel: p.onderwerp, href: '/community/vergaderingen', extra: 'Jouw agendapunt' })),
  ].sort((x, y) => x.datum.localeCompare(y.datum));
  const groepen: { titel: string; items: PlanItem[] }[] = [
    { titel: 'Te laat', items: planning.filter((i) => dagenTot(i.datum) < 0) },
    { titel: 'Deze week', items: planning.filter((i) => dagenTot(i.datum) >= 0 && dagenTot(i.datum) < 7) },
    { titel: 'Later', items: planning.filter((i) => dagenTot(i.datum) >= 7) },
  ].filter((g) => g.items.length > 0);

  // ── Welkomstbalk ──
  const held = (
    <div className="mijninkomen-held">
      <div className="mijninkomen-held__tekst">
        <p className="mijninkomen-held__datum">{deel(vandaag, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <Heading level={1}>
          {home.welkom}, {gebruiker.voornaam}
        </Heading>
        {/* Mijn gemeente: met één klik naar alles van je eigen gemeente */}
        {alleGemeenten.includes(gebruiker.gemeente as never) && (
          <a className="mijninkomen-held__gemeente" href={gemeenteLink(gebruiker.gemeente)}>
            Alles over jouw gemeente: {gebruiker.gemeente} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      {/* Twee blokjes: kopje, antwoord en een link naar de pagina waar het over gaat */}
      <ul className="mijninkomen-held__cijfers">
        <li>
          <a href="/community/vergaderingen/actielijst" className="mijninkomen-held__cijfer">
            <span className="mijninkomen-held__regels">
              <span className="mijninkomen-held__regel">
                <span className="mijninkomen-held__kopje">{home.statActies}</span>
                <span className="mijninkomen-held__waarde">{mijnActies.length}</span>
              </span>
              <span className="mijninkomen-held__extra">
                {(() => {
                  const laat = mijnActies.filter((a) => dagenTotActie(a.streefdatum) < 0).length;
                  return laat === 0 ? 'Niets te laat' : `Waarvan ${laat} te laat`;
                })()}
              </span>
            </span>
            {/* Het hele blokje is de link; de tekst is voor schermlezers, het pijltje zie je */}
            <span className="mijninkomen-held__link">
              <span className="mijninkomen-visually-hidden">{home.statActiesLink}</span>
              <span aria-hidden="true">→</span>
            </span>
          </a>
        </li>
        {volgende[0] && dagenTotOverleg !== null && (
          <li>
            <a href="/community/vergaderingen" className="mijninkomen-held__cijfer">
              <span className="mijninkomen-held__regels">
                <span className="mijninkomen-held__regel">
                  <span className="mijninkomen-held__kopje">{home.statOverleg}</span>
                  {/* Keuze Isabella: de naam van het overleg niet tonen (rustiger); schermlezers horen hem wel */}
                  <span className="mijninkomen-visually-hidden">: {volgende[0].overleg.naam}</span>
                </span>
                <span className="mijninkomen-held__extra">
                  {dagenTotOverleg === 0 ? 'Vandaag' : dagenTotOverleg === 1 ? 'Morgen' : `Over ${dagenTotOverleg} dagen`},{' '}
                  {volgende[0].overleg.tijd.slice(0, 5)} uur
                </span>
              </span>
              <span className="mijninkomen-held__link">
                <span className="mijninkomen-visually-hidden">{home.statOverlegLink}</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        )}
      </ul>
    </div>
  );

  return (
    <CommunityPagina titel={`${home.welkom}, ${gebruiker.voornaam}`} tekst={home.tekst} held={held}>
      {/* SINDS JE LAATSTE BEZOEK: wat is er nieuw voor jou? (review 9 december) */}
      <section className="mijninkomen-home__sinds" aria-labelledby="c-sinds">
        <h2 id="c-sinds" className="mijninkomen-home__sinds-kop">
          {vorig ? `Sinds je laatste bezoek op ${deel(vorig, { day: 'numeric', month: 'long' })}` : 'De afgelopen 30 dagen'}
        </h2>
        {nieuweBesluiten + nieuweInitiatieven + telaat === 0 ? (
          <p className="mijninkomen-home__sub">Er is niets nieuws. Je bent helemaal bij.</p>
        ) : (
          <ul>
            {nieuweBesluiten > 0 && (
              <li>
                <a href="/community/vergaderingen/besluitenlogboek">
                  <strong>{nieuweBesluiten}</strong> {nieuweBesluiten === 1 ? 'nieuw besluit' : 'nieuwe besluiten'}
                </a>
              </li>
            )}
            {nieuweInitiatieven > 0 && (
              <li>
                <a href="/community/initiatieven">
                  <strong>{nieuweInitiatieven}</strong> {nieuweInitiatieven === 1 ? 'nieuw initiatief' : 'nieuwe initiatieven'}
                </a>
              </li>
            )}
            {telaat > 0 && (
              <li>
                <a href="/community/vergaderingen/actielijst">
                  <strong>{telaat}</strong> {telaat === 1 ? 'actie van jou is te laat' : 'acties van jou zijn te laat'}
                </a>
              </li>
            )}
          </ul>
        )}
      </section>

      {/* Twee kolommen (review 9 december): links wat jij moet doen, rechts wat er speelt */}
      <div className="mijninkomen-home__raster">
        <div className="mijninkomen-home__hoofd">
          {/* JOUW PLANNING: wat jij moet doen of bijwonen, op datum (review 9 december) */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-planning">
            <Heading level={2} appearance="level-3" id="c-planning">Jouw planning</Heading>
            {/* Voortgangsbalk: een echte progress, zodat een schermlezer ook hoort hoe ver je bent */}
            {alleMijn.length > 0 && (
              <div className="mijninkomen-voortgang">
                <label htmlFor="c-voortgang" className="mijninkomen-voortgang__tekst">
                  {afgerond} van de {alleMijn.length} acties afgerond
                </label>
                <progress id="c-voortgang" className="mijninkomen-voortgang__balk" max={alleMijn.length} value={afgerond}>
                  {afgerond} van {alleMijn.length}
                </progress>
              </div>
            )}
            {groepen.length === 0 && <Paragraph>Je hebt niets gepland. Goed bezig!</Paragraph>}
            {groepen.map((g) => (
              <div key={g.titel} className="mijninkomen-planning">
                <h3 className={`mijninkomen-planning__kop${g.titel === 'Te laat' ? ' mijninkomen-planning__kop--laat' : ''}`}>{g.titel}</h3>
                <ul>
                  {g.items.map((i) => {
                    const dagen = dagenTot(i.datum);
                    return (
                      <li key={i.soort + i.titel + i.datum} className={`mijninkomen-planning__item${dagen < 0 ? ' mijninkomen-planning__item--laat' : ''}`}>
                        <span className="mijninkomen-planning__icoon">{i.soort === 'actie' ? iconen.acties : iconen.agenda}</span>
                        <span className="mijninkomen-planning__tekst">
                          <a href={i.href}>{i.titel}</a>
                          <span className="mijninkomen-c-lijst__meta">
                            {i.soort === 'overleg' ? 'Overleg' : i.extra} · <Datum iso={i.datum} />
                            {i.soort === 'overleg' && `, ${i.extra}`}
                            {i.status && (
                              <>
                                {' '}
                                <Badge soort="status">{i.status}</Badge>
                              </>
                            )}
                          </span>
                        </span>
                        <span className={`mijninkomen-planning__wanneer${dagen < 0 ? ' mijninkomen-planning__wanneer--laat' : ''}`}>
                          {dagen < 0 ? `${-dagen} ${dagen === -1 ? 'dag' : 'dagen'} te laat` : wanneer(dagen)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="mijninkomen-planning__links">
              <Link href="/community/vergaderingen/actielijst">
                Alle acties <span aria-hidden="true">→</span>
              </Link>
              <Link href="/community/vergaderingen">
                Naar de agenda <span aria-hidden="true">→</span>
              </Link>
            </p>
          </section>
        </div>

        <div className="mijninkomen-home__zij">
          {/* WAT MIJNINKOMEN AL KAN (survey december, José: de opgeleverde functies) */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-alkan">
            <Heading level={2} appearance="level-3" id="c-alkan">{homeAlKan.titel}</Heading>
            <ul className="mijninkomen-home__alkan">
              {projecten
                .filter((p) => p.soort === 'beschikbaar')
                .map((p) => (
                  <li key={p.slug}>
                    <strong>{p.naam}</strong>
                    <span className="mijninkomen-c-lijst__meta">{p.gemeenten}</span>
                  </li>
                ))}
            </ul>
            <Link href="/ontwikkelingen">
              {homeAlKan.link} <span aria-hidden="true">→</span>
            </Link>
          </section>

          {/* MEEDOEN: een knop naar de voorwaarden (survey december, must have) */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-meedoen">
            <Heading level={2} appearance="level-3" id="c-meedoen">{homeMeedoen.titel}</Heading>
            <p className="mijninkomen-home__sub">{homeMeedoen.tekst}</p>
            <KnopLink href="/community/steden/voorwaarden" purpose="secondary">
              {homeMeedoen.knop}
            </KnopLink>
          </section>

          {/* NIEUWS: compact, het nieuwste bovenaan met het label Nieuw */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-highlights">
            <Heading level={2} appearance="level-3" id="c-highlights">{home.highlightsTitel}</Heading>
            <ul className="mijninkomen-home__nieuws">
              {highlights.map((h, i) => (
                <li key={h.titel}>
                  <p className="mijninkomen-nieuws__meta">
                    {i === 0 && <span className="mijninkomen-nieuws__nieuw">{home.nieuw}</span>}
                    <Datum iso={h.datum} />
                  </p>
                  <h3 className="mijninkomen-nieuws__titel">{h.titel}</h3>
                  <p>{h.tekst}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* LAATSTE BESLUITEN: als een tijdlijn */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-besluiten">
            <Heading level={2} appearance="level-3" id="c-besluiten">{home.besluitenTitel}</Heading>
            <ol className="mijninkomen-besluit-tijdlijn">
              {besluiten.slice(0, 3).map((b) => (
                <li key={b.besluit}>
                  <span className="mijninkomen-c-lijst__meta">
                    <Datum iso={b.datum} /> · {b.overleg}
                  </span>
                  <strong>{b.besluit}</strong>
                </li>
              ))}
            </ol>
            <Link href="/community/vergaderingen/besluitenlogboek">
              {home.besluitenLink} <span aria-hidden="true">→</span>
            </Link>
          </section>

          {/* VERANDERD IN DE ROADMAP (survey december) */}
          <section className="mijninkomen-home__vak" aria-labelledby="c-roadmap">
            <Heading level={2} appearance="level-3" id="c-roadmap">{home.roadmapTitel}</Heading>
            <ol className="mijninkomen-besluit-tijdlijn">
              {roadmapWijzigingen.map((w) => (
                <li key={w.epic}>
                  <span className="mijninkomen-c-lijst__meta">
                    <Datum iso={w.datum} /> · {w.wat}
                  </span>
                  <strong>{w.epic}</strong>
                </li>
              ))}
            </ol>
            <p className="mijninkomen-home__sub">{home.roadmapVoorbeeld}</p>
            <Link href="/community/roadmap">
              {home.roadmapLink} <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>
      </div>
    </CommunityPagina>
  );
}
