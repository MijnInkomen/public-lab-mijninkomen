/**
 * NIVEAU 2 › Initiatieven
 * Een aparte backlog voor nieuwe ideeën, los van de vaste roadmap.
 * Drie eigen pagina's (keuze Isabella: elk subkopje uit het zijmenu een eigen pagina):
 * - Ingediende initiatieven (/community/initiatieven)
 * - Zo beoordelen we (/community/initiatieven/beoordeling): stappen en criteria
 * - Initiatief melden (/community/initiatieven/melden): dezelfde naam als op niveau 1
 * Bijwerken (feedback Vincent: de indiener werkt zijn initiatief zelf bij) doe je direct in het
 * overzicht. Keuze Isabella:
 * - knop met potlood, helemaal rechts, net als bij Account;
 * - alleen bij initiatieven die je zelf hebt ingediend (de aparte pagina Initiatief bijwerken is weg);
 * - bij een afgewezen initiatief lees je met de knop "Lees waarom" (ook helemaal rechts) het hele bericht.
 * Beide openen onder de rij van het initiatief; de focus gaat erheen en na Sluiten terug naar de knop.
 */
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { Formulier, type Veld } from '../../components/Formulier/Formulier';
import { beoordelingStappen, criteria, ingediend, initiatiefVoorbeeld, initiatieven, initiatievenBacklog } from '../../content/community';
import { KnopLink } from '../../components/KnopLink/KnopLink';
import { CommunityPagina, Datum, TabelVak } from './CommunityPagina';
import { useGebruiker } from './gebruiker';
import { IdeePad } from './IdeePad';
import { gemeenteLink, gemeenteUitSlug, gemeenteSlug } from './links';

/** "Gemeente Utrecht" → "Utrecht" (alleen als het een deelnemende gemeente is) */
const gemeenteUitNaam = (door: string) => gemeenteUitSlug(gemeenteSlug(door.replace(/^Gemeente /, '')));

const velden: Veld[] = [
  { naam: 'initiatief', label: 'Naam van het initiatief', soort: 'tekst', fout: 'Vul de naam van het initiatief in.' },
  {
    naam: 'soort',
    label: 'Wat voor initiatief is het?',
    soort: 'keuzelijst',
    opties: [
      { waarde: 'functie', label: 'Een nieuwe functie in MijnInkomen' },
      { waarde: 'regeling', label: 'Een nieuwe regeling' },
      { waarde: 'software', label: 'Een bestaande software-oplossing' },
      { waarde: 'anders', label: 'Iets anders' },
    ],
    fout: 'Kies wat voor initiatief het is.',
  },
  { naam: 'omschrijving', label: 'Wat is het initiatief?', omschrijving: 'Beschrijf in een paar zinnen wat het is en wat het oplevert.', soort: 'tekstvak', fout: 'Beschrijf wat het initiatief is.' },
  { naam: 'link', label: 'Link naar meer informatie', omschrijving: 'Bijvoorbeeld een GitHub-repository of projectpagina.', soort: 'tekst', verplicht: false },
];

// Bijwerken door de indiener (feedback Vincent), direct in het overzicht. Voorbeeldvragen.
const bijwerkVelden: Veld[] = [
  {
    naam: 'stand',
    label: 'Hoe ver is het initiatief nu?',
    soort: 'keuzelijst',
    kies: 'Maak een keuze',
    opties: [
      { waarde: 'idee', label: 'Het is nog een idee' },
      { waarde: 'bezig', label: 'We zijn ermee bezig' },
      { waarde: 'werkt', label: 'Het werkt al' },
      { waarde: 'gestopt', label: 'We zijn ermee gestopt' },
    ],
    fout: 'Kies hoe ver het initiatief nu is.',
  },
  { naam: 'veranderd', label: 'Wat is er veranderd sinds de vorige keer?', soort: 'tekstvak', fout: 'Vertel wat er is veranderd.' },
  { naam: 'contact', label: 'Is er een nieuwe contactpersoon? Vul dan het e-mailadres in.', soort: 'email', verplicht: false },
];

/** Klein potlood-icoon, hetzelfde als bij Account (alleen versiering, de knop heeft zelf tekst) */
const Potlood = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
    <path d="M14 6l4 4" />
  </svg>
);

/** Klein bericht-icoon voor "Lees waarom" (alleen versiering) */
const Bericht = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h16v11H9l-5 4V5z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
);

/** Wat er onder een rij open staat: het bijwerk-formulier of het bericht van de afwijzing */
type Open = { naam: string; soort: 'bijwerken' | 'afwijzing' } | null;

/** Ingediende initiatieven met hun beoordeling */
export function InitiatievenOverzicht() {
  const gebruiker = useGebruiker();
  const [open, setOpen] = useState<Open>(null);
  // Vinkje "Alleen mijn initiatieven" (keuze Isabella)
  const [alleenMijn, setAlleenMijn] = useState(false);
  const lijst = ingediend.filter((i) => !alleenMijn || i.indiener === gebruiker.naam);
  const paneelRef = useRef<HTMLDivElement>(null);
  const knoppen = useRef<Record<string, HTMLButtonElement | null>>({});

  // Als er iets opengaat, gaat de focus erheen (dan hoor je met een schermlezer meteen wat er staat)
  useEffect(() => {
    // preventScroll: anders schuift de brede tabel opzij en valt de linkerkant weg
    if (open) paneelRef.current?.focus({ preventScroll: true });
  }, [open]);

  function wissel(naam: string, soort: 'bijwerken' | 'afwijzing') {
    setOpen(open?.naam === naam && open.soort === soort ? null : { naam, soort });
  }

  function sluit() {
    const sleutel = open ? `${open.naam}-${open.soort}` : '';
    setOpen(null);
    // Focus terug naar de knop waarmee je het opende
    requestAnimationFrame(() => knoppen.current[sleutel]?.focus());
  }

  return (
    <CommunityPagina onderdeel={initiatieven.titel} titel={initiatieven.backlogTitel} tekst={initiatieven.tekst}>
      {/* December (Isabella): het verschil met Vragen en ideeën bij de roadmap */}
      <p className="mijninkomen-verschil">
        {initiatieven.verschil} <Link href="/community/roadmap/vragen">{initiatieven.verschilLink}</Link>
      </p>
      {/* Survey december (Paul): waarom staan initiatieven los van de backlog? Voorbeeldtekst. */}
      <details className="mijninkomen-uitklap mijninkomen-uitleg-klap">
        <summary>
          {initiatievenBacklog.vraag} <Badge />
        </summary>
        <div className="mijninkomen-uitleg-klap__inhoud">
          {initiatievenBacklog.tekst.map((t) => (
            <Paragraph key={t}>{t}</Paragraph>
          ))}
        </div>
      </details>
      <div className="mijninkomen-filters">
        <div className="mijninkomen-filters__vinkje">
          <input
            id="i-mijn"
            type="checkbox"
            checked={alleenMijn}
            onChange={(e) => {
              setAlleenMijn(e.target.checked);
              setOpen(null);
            }}
          />
          <label htmlFor="i-mijn">{initiatieven.alleenMijn}</label>
        </div>
      </div>
      {/* aria-live: schermlezers horen hoeveel initiatieven er nu staan.
          Rechts: meteen een nieuw initiatief melden vanaf het overzicht (survey december) */}
      <div className="mijninkomen-toevoegen__rij">
        <p className="mijninkomen-filters__aantal" aria-live="polite">
          {lijst.length === 1 ? '1 initiatief' : `${lijst.length} initiatieven`}
        </p>
        <KnopLink href="/community/initiatieven/melden" purpose="secondary">
          + Initiatief melden
        </KnopLink>
      </div>
      <TabelVak label={initiatieven.backlogTitel}>
        <table className="mijninkomen-tabel mijninkomen-tabel--initiatieven">
          <thead>
            <tr>
              <th scope="col">Initiatief</th>
              <th scope="col">Ingediend door</th>
              <th scope="col">Ingediend op</th>
              <th scope="col">Laatst bijgewerkt</th>
              <th scope="col">Waar staat het?</th>
              <th scope="col"><span className="mijninkomen-visually-hidden">Bijwerken</span></th>
            </tr>
          </thead>
          <tbody>
            {lijst.map((i) => {
              const isOpen = open?.naam === i.naam;
              // Alleen je eigen initiatief kun je bijwerken (keuze Isabella)
              const vanMij = i.indiener === gebruiker.naam;
              const paneelId = `init-${i.datum}`;
              return (
                <Fragment key={i.naam}>
                  <tr>
                    <th scope="row">
                      {/* Het uitgewerkte voorbeeld is klikbaar (survey december) */}
                      {i.voorbeeld ? <a href={`/community/initiatieven/${initiatiefVoorbeeld.slug}`}>{i.naam}</a> : i.naam}
                    </th>
                    <td>
                      {/* Een gemeente is een link naar de pagina van die gemeente */}
                      {gemeenteUitNaam(i.door) ? <a href={gemeenteLink(gemeenteUitNaam(i.door)!)}>{i.door}</a> : i.door}
                      {vanMij && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">{initiatieven.jij}</span>
                        </>
                      )}
                    </td>
                    <td><Datum iso={i.datum} /></td>
                    <td><Datum iso={i.bijgewerkt} /></td>
                    {/* Van idee tot inwoner: de weg die het initiatief aflegt (review 9 december) */}
                    <td>
                      <IdeePad status={i.status} fase={i.fase} />
                      {/* Wie het oppakt (survey december: "nog niet duidelijk wie wat oppakt") */}
                      {i.opgepaktDoor && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">Opgepakt door: {i.opgepaktDoor}</span>
                        </>
                      )}
                      {i.toelichting && (
                        <>
                          <br />
                          <span className="mijninkomen-tabel__klein">{i.toelichting}</span>
                        </>
                      )}
                    </td>
                    {/* Helemaal rechts: "Lees waarom" bij een afwijzing, of bijwerken met een potlood
                        (alleen bij je eigen initiatief, keuze Isabella) */}
                    <td className="mijninkomen-init-bijwerken">
                      {i.afwijzing && (
                        <Button
                          ref={(el: HTMLButtonElement | null) => {
                            knoppen.current[`${i.naam}-afwijzing`] = el;
                          }}
                          purpose="subtle"
                          iconStart={<Bericht />}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? paneelId : undefined}
                          onClick={() => wissel(i.naam, 'afwijzing')}
                        >
                          {initiatieven.afwijzingKnop}
                          <span className="mijninkomen-visually-hidden">: {i.naam}</span>
                        </Button>
                      )}
                      {vanMij && !i.afwijzing && (
                        <Button
                          ref={(el: HTMLButtonElement | null) => {
                            knoppen.current[`${i.naam}-bijwerken`] = el;
                          }}
                          purpose="subtle"
                          iconStart={<Potlood />}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? paneelId : undefined}
                          onClick={() => wissel(i.naam, 'bijwerken')}
                        >
                          {initiatieven.bijwerkenKnopKort}
                          <span className="mijninkomen-visually-hidden">: {i.naam}</span>
                        </Button>
                      )}
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="mijninkomen-init-open">
                      <td colSpan={6}>
                        <div id={paneelId} ref={paneelRef} tabIndex={-1} className="mijninkomen-init-paneel" aria-labelledby={`${paneelId}-kop`}>
                          {open?.soort === 'afwijzing' && i.afwijzing ? (
                            <>
                              <Heading level={2} appearance="level-4" id={`${paneelId}-kop`}>
                                Waarom is "{i.naam}" afgewezen?
                              </Heading>
                              <p className="mijninkomen-tabel__klein">
                                Bericht van {i.afwijzing.van}, <Datum iso={i.afwijzing.datum} />
                              </p>
                              {i.afwijzing.tekst.map((t) => (
                                <Paragraph key={t}>{t}</Paragraph>
                              ))}
                            </>
                          ) : (
                            <>
                              <Heading level={2} appearance="level-4" id={`${paneelId}-kop`}>
                                "{i.naam}" bijwerken <Badge />
                              </Heading>
                              <Formulier velden={bijwerkVelden} knop={initiatieven.bijwerkenKnop} bevestiging={initiatieven.bijwerkenBevestiging} />
                            </>
                          )}
                          <Button purpose="subtle" onClick={sluit}>
                            {initiatieven.sluiten}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </TabelVak>
    </CommunityPagina>
  );
}

/** Hoe een initiatief wordt beoordeeld, en waarop */
export function InitiatievenBeoordeling() {
  return (
    <CommunityPagina onderdeel={initiatieven.titel} titel={initiatieven.procesTitel} tekst={initiatieven.procesTekst}>
      <ol className="mijninkomen-stappen">
        {beoordelingStappen.map((s) => (
          <li key={s.titel} className="mijninkomen-stappen__stap">
            <Heading level={2} appearance="level-3">{s.titel}</Heading>
            <Paragraph>{s.tekst}</Paragraph>
          </li>
        ))}
      </ol>

      <section className="mijninkomen-c-sectie" aria-labelledby="c-criteria">
        <Heading level={2} id="c-criteria">{initiatieven.criteriaTitel}</Heading>
        <ul className="mijninkomen-lijst">
          {criteria.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </CommunityPagina>
  );
}

/** Een nieuw initiatief melden */
export function InitiatievenMelden() {
  const gebruiker = useGebruiker();
  return (
    <CommunityPagina onderdeel={initiatieven.titel} titel={initiatieven.formulierTitel} tekst={initiatieven.formulierVoorbeeld} voorbeeld>
      <section className="mijninkomen-kaart mijninkomen-formulierkaart" aria-label={initiatieven.formulierTitel}>
        <Paragraph>
          Je meldt het initiatief als {gebruiker.naam}, {gebruiker.gemeente === 'Programmateam' ? 'programmateam' : `gemeente ${gebruiker.gemeente}`}.
        </Paragraph>
        <Formulier velden={velden} knop={initiatieven.formulierKnop} bevestiging={initiatieven.bevestiging} />
      </section>
    </CommunityPagina>
  );
}

/**
 * NIVEAU 2 › Initiatieven › één uitgewerkt voorbeeld (survey december)
 * Laat zien hoe een initiatief er helemaal uitziet: alle antwoorden uit het formulier, wie het oppakt,
 * waar het bij hoort, de weg van idee tot inwoner, en wat er tot nu toe is gebeurd.
 * Bovenaan staat duidelijk dat het voorbeelddata is.
 */
export function InitiatiefVoorbeeld() {
  const v = initiatiefVoorbeeld;
  const i = ingediend.find((x) => x.voorbeeld)!;
  return (
    <CommunityPagina onderdeel={initiatieven.titel} titel={v.naam} tekst="Een voorbeeld van een ingediend initiatief, van begin tot nu.">
      <p className="mijninkomen-voorbeeldbanner" role="note">
        {v.banner}
      </p>
      <section className="mijninkomen-home__vak mijninkomen-c-sectie" aria-labelledby="iv-waar">
        <Heading level={2} appearance="level-4" id="iv-waar">Waar staat het?</Heading>
        <IdeePad status={i.status} fase={i.fase} />
      </section>
      <section className="mijninkomen-home__vak mijninkomen-c-sectie" aria-labelledby="iv-gegevens">
        <Heading level={2} appearance="level-4" id="iv-gegevens">Het initiatief</Heading>
        <dl className="mijninkomen-gegevens">
          {v.gegevens.map((g) => (
            <div key={g.vraag}>
              <dt>{g.vraag}</dt>
              <dd>{g.antwoord}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="mijninkomen-home__vak mijninkomen-c-sectie" aria-labelledby="iv-tot-nu">
        <Heading level={2} appearance="level-4" id="iv-tot-nu">Wat er tot nu toe is gebeurd</Heading>
        <ol className="mijninkomen-besluit-tijdlijn">
          {v.geschiedenis.map((g) => (
            <li key={g.datum}>
              <span className="mijninkomen-c-lijst__meta">
                <Datum iso={g.datum} />
              </span>
              <strong>{g.wat}</strong>
            </li>
          ))}
        </ol>
        <Paragraph>
          <strong>Volgende stap:</strong> {v.volgende}
        </Paragraph>
      </section>
      <a href="/community/initiatieven">
        Terug naar Ingediende initiatieven
      </a>
    </CommunityPagina>
  );
}

