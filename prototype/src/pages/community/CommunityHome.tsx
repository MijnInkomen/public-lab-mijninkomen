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
 * - Verder waar je was: je laatst bekeken pagina's als tegels met een icoon (niet meer per functie).
 * - Overleggen met een datumblokje, acties met "nog X dagen" of "te laat".
 * - Laatste besluiten als een tijdlijn.
 * Alle iconen zijn versiering (aria-hidden); de tekst zegt altijd wat er staat.
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import type { ReactNode } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { highlights, home, isMijnActie, volgendeOverleggen } from '../../content/community';
import { useBesluiten } from './besluiten';
import { dagenTot as dagenTotActie, useActies } from './acties';
import { useLaatstBekeken } from './laatstBekeken';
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
/** Welk icoon hoort bij een snelkoppeling */
function iconVoor(href: string) {
  if (href.includes('actielijst')) return iconen.acties;
  if (href.includes('besluitenlogboek')) return iconen.besluiten;
  if (href.includes('vergaderingen')) return iconen.agenda;
  if (href.includes('koppeling')) return iconen.koppeling;
  if (href.includes('backlog')) return iconen.backlog;
  if (href.includes('account')) return iconen.account;
  if (href.includes('roadmap')) return iconen.roadmap;
  if (href.includes('regelingen')) return iconen.regelingen;
  if (href.includes('steden')) return iconen.steden;
  return iconen.initiatieven;
}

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
  // De eerstvolgende 2 overleggen waar ik bij ben, uitgerekend uit het vaste ritme
  const volgende = volgendeOverleggen(12)
    .filter((m) => gebruiker.overleggen.includes(m.overleg.id))
    .slice(0, 2);
  const actiesTekst =
    gebruiker.gemeente === 'Programmateam'
      ? 'Openstaande acties voor jou en alle landelijke acties.'
      : `Openstaande acties voor jou of voor de gemeente ${gebruiker.gemeente}.`;
  const dagenTotOverleg = volgende[0] ? dagenTot(volgende[0].datum) : null;
  const vandaag = vandaagIso();
  // Laatst bekeken pagina's; nog niets bekeken? Dan de handige pagina's voor je rol
  const laatst = useLaatstBekeken();
  const tegels: { href: string; label: string; onderdeel?: string }[] =
    laatst.length > 0 ? laatst.map((b) => ({ href: b.href, label: b.titel, onderdeel: b.onderdeel })) : gebruiker.snelNaar;

  // ── Welkomstbalk ──
  const held = (
    <div className="mijninkomen-held">
      <div className="mijninkomen-held__tekst">
        <p className="mijninkomen-held__datum">{deel(vandaag, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <Heading level={1}>
          {home.welkom}, {gebruiker.voornaam}
        </Heading>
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
      {/* VERDER WAAR JE WAS: je laatst bekeken pagina's als tegels met een icoon (keuze Isabella).
          Nog niets bekeken? Dan de handige pagina's voor je rol. */}
      <section className="mijninkomen-c-sectie" aria-labelledby="c-snel">
        <Heading level={2} id="c-snel">{home.snelTitel}</Heading>
        {laatst.length === 0 && <Paragraph>{home.snelTekstStart}</Paragraph>}
        <ul className="mijninkomen-tegels">
          {tegels.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="mijninkomen-tegel">
                <span className="mijninkomen-tegel__icoon">{iconVoor(s.href)}</span>
                <span className="mijninkomen-tegel__label">
                  {s.label}
                  {s.onderdeel && <span className="mijninkomen-tegel__onderdeel">{s.onderdeel}</span>}
                </span>
                <span className="mijninkomen-tegel__pijl" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* NIEUWS: het nieuwste bericht met een groene lijn en het label Nieuw */}
      <section className="mijninkomen-c-sectie" aria-labelledby="c-highlights">
        <Heading level={2} id="c-highlights">{home.highlightsTitel}</Heading>
        <ul className="mijninkomen-nieuws">
          {highlights.map((h, i) => (
            <li key={h.titel} className={i === 0 ? 'mijninkomen-nieuws__eerste' : undefined}>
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

      <div className="mijninkomen-c-twee mijninkomen-c-sectie">
        {/* EERSTVOLGENDE OVERLEGGEN: met een datumblokje */}
        <section aria-labelledby="c-overleg">
          <Heading level={2} id="c-overleg">{home.overlegTitel}</Heading>
          <ul className="mijninkomen-c-lijst">
            {volgende.map(({ datum, overleg: o }) => (
              <li key={o.id + datum} className="mijninkomen-c-overleg">
                <span className="mijninkomen-datumblok" aria-hidden="true">
                  <span className="mijninkomen-datumblok__dag">{Number(datum.slice(8))}</span>
                  <span className="mijninkomen-datumblok__maand">{deel(datum, { month: 'short' }).replace('.', '')}</span>
                </span>
                <span>
                  <strong>{o.naam}</strong>
                  <span className="mijninkomen-c-lijst__meta">
                    <Datum iso={datum} /> ({wanneer(dagenTot(datum))}), {o.tijd}
                    <br />
                    {o.waar}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/community/vergaderingen">
            {home.overlegLink} <span aria-hidden="true">→</span>
          </Link>
        </section>

        {/* MIJN ACTIES: met "nog X dagen" of "te laat" */}
        <section aria-labelledby="c-acties">
          <Heading level={2} id="c-acties">{home.actiesTitel}</Heading>
          <Paragraph>{actiesTekst}</Paragraph>
          {mijnActies.length === 0 && <Paragraph>Je hebt geen openstaande acties.</Paragraph>}
          <ul className="mijninkomen-c-lijst">
            {mijnActies.map((a) => {
              const dagen = dagenTot(a.streefdatum);
              return (
                <li
                  key={a.actie}
                  className={`mijninkomen-c-actie${dagen < 0 ? ' mijninkomen-c-actie--laat' : dagen <= 7 ? ' mijninkomen-c-actie--bijna' : ''}`}
                >
                  <strong>{a.actie}</strong>
                  <span className="mijninkomen-c-lijst__meta">
                    Uiterlijk <Datum iso={a.streefdatum} /> ·{' '}
                    <span className="mijninkomen-visually-hidden">Status: </span>
                    <Badge soort="status">{a.status}</Badge>
                  </span>
                  <span className="mijninkomen-c-actie__termijn">
                    {dagen < 0 ? `${-dagen} dagen te laat` : dagen === 0 ? 'Vandaag' : `Nog ${dagen} ${dagen === 1 ? 'dag' : 'dagen'}`}
                  </span>
                </li>
              );
            })}
          </ul>
          <Link href="/community/vergaderingen/actielijst">
            {home.actiesLink} <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>

      {/* LAATSTE BESLUITEN: als een tijdlijn */}
      <section className="mijninkomen-c-sectie" aria-labelledby="c-besluiten">
        <Heading level={2} id="c-besluiten">{home.besluitenTitel}</Heading>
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
    </CommunityPagina>
  );
}
