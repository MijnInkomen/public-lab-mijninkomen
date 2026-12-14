/**
 * NIVEAU 2 › Account (staat los onderaan in het zijmenu)
 * Keuze Isabella:
 * - De naam van de gebruiker staat niet in de kop van de site, maar hier.
 * - Je naam, e-mailadres en telefoonnummer wijzig je zelf, elk apart en direct op de plek zelf
 *   (met een potlood-knop), zodat je niet beide tegelijk hoeft te wijzigen.
 * - Voor al het andere (functie, gemeente, de app voor de inlogcode) doe je een
 *   aanvraag bij beheer. Beheer beslist of de wijziging mag.
 * Drie eigen pagina's: Mijn gegevens, Wijziging aanvragen, Inloggen en beveiliging.
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Formulier, type Veld } from '../../components/Formulier/Formulier';
import { account } from '../../content/community';
import { CommunityPagina } from './CommunityPagina';
import { useGebruiker, wijzigGebruiker } from './gebruiker';
import { tekstgroottes, useVoorkeuren, wijzigVoorkeur } from '../../voorkeuren';

/** Klein potlood-icoon (alleen versiering, de knop heeft zelf tekst) */
const Potlood = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
    <path d="M14 6l4 4" />
  </svg>
);

/**
 * Eén gegeven dat je zelf kunt wijzigen, direct op de plek zelf (keuze Isabella):
 * klik op het potlood, pas aan, en sla op. Naam en e-mailadres wijzig je los van elkaar.
 * - Bij openen gaat de focus naar het invoerveld.
 * - Na opslaan of annuleren gaat de focus terug naar de knop Wijzigen.
 * - Een fout staat bij het veld en wordt voorgelezen (aria-invalid + aria-describedby).
 */
function WijzigbaarGegeven({
  id,
  label,
  waarde,
  soort,
  omschrijving,
  autoComplete,
  opslaan,
}: {
  id: string;
  label: string;
  waarde: string;
  soort: 'text' | 'email' | 'tel';
  omschrijving?: string;
  autoComplete: string;
  opslaan: (nieuw: string) => void;
}) {
  const [bewerken, setBewerken] = useState(false);
  const [invoer, setInvoer] = useState(waarde);
  const [fout, setFout] = useState('');
  const [melding, setMelding] = useState('');
  const invoerRef = useRef<HTMLInputElement>(null);
  const knopRef = useRef<HTMLButtonElement>(null);
  const terugNaarKnop = useRef(false);

  useEffect(() => {
    if (bewerken) invoerRef.current?.focus();
    else if (terugNaarKnop.current) knopRef.current?.focus();
  }, [bewerken]);

  const sluiten = () => {
    terugNaarKnop.current = true;
    setBewerken(false);
    setFout('');
  };

  const bewaar = (e: FormEvent) => {
    e.preventDefault();
    const nieuw = invoer.trim();
    if (!nieuw) return setFout(`Vul je ${label.toLowerCase()} in.`);
    if (soort === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nieuw))
      return setFout('Vul een geldig e-mailadres in, bijvoorbeeld naam@gemeente.nl.');
    // Telefoonnummer: cijfers, spaties, streepjes en een + mogen; minstens 10 cijfers
    if (soort === 'tel' && (!/^[+\d][\d\s-]*$/.test(nieuw) || nieuw.replace(/\D/g, '').length < 10))
      return setFout('Vul een geldig telefoonnummer in, bijvoorbeeld 06 12 34 56 78.');
    opslaan(nieuw);
    setMelding(`${label} opgeslagen. Dit is een prototype: er is niets echt opgeslagen.`);
    sluiten();
  };

  const beschrijving = [omschrijving ? `${id}-uitleg` : '', fout ? `${id}-fout` : ''].filter(Boolean).join(' ') || undefined;

  return (
    <div className="mijninkomen-account__rij">
      {/* Tijdens het wijzigen is het kopje het label van het invoerveld */}
      <dt>{bewerken ? <label htmlFor={id}>{label}</label> : label}</dt>
      <dd>
        {bewerken ? (
          <form className="mijninkomen-account__bewerken" onSubmit={bewaar} noValidate>
            {omschrijving && (
              <p id={`${id}-uitleg`} className="mijninkomen-formulier__omschrijving">
                {omschrijving}
              </p>
            )}
            {fout && (
              <p id={`${id}-fout`} className="mijninkomen-formulier__fout">
                <span aria-hidden="true">⚠ </span>
                {fout}
              </p>
            )}
            <input
              ref={invoerRef}
              id={id}
              type={soort}
              autoComplete={autoComplete}
              className={`mijninkomen-formulier__invoer${fout ? ' mijninkomen-formulier__invoer--fout' : ''}`}
              value={invoer}
              onChange={(e) => setInvoer(e.target.value)}
              aria-invalid={fout ? true : undefined}
              aria-describedby={beschrijving}
            />
            <div className="mijninkomen-account__knoppen">
              <Button type="submit" purpose="primary">
                Opslaan
              </Button>
              <Button
                type="button"
                purpose="subtle"
                onClick={() => {
                  setInvoer(waarde);
                  sluiten();
                }}
              >
                Annuleren
              </Button>
            </div>
          </form>
        ) : (
          <div className="mijninkomen-account__waarde">
            <span>{waarde}</span>
            <Button
              ref={knopRef}
              type="button"
              purpose="subtle"
              iconStart={<Potlood />}
              onClick={() => {
                setInvoer(waarde);
                setMelding('');
                setBewerken(true);
              }}
            >
              Wijzigen<span className="mijninkomen-visually-hidden"> {label.toLowerCase()}</span>
            </Button>
          </div>
        )}
        {/* Bevestiging na opslaan, wordt voorgelezen */}
        <p role="status" className="mijninkomen-account__melding">
          {melding}
        </p>
      </dd>
    </div>
  );
}

/** Mijn gegevens: overzicht; naam, e-mailadres en telefoonnummer wijzig je direct op de plek zelf */
export function AccountGegevens() {
  // Prototype: wijzigingen blijven bewaard zolang je de pagina open hebt
  const gebruiker = useGebruiker();
  const bijwerken = (veld: 'naam' | 'email' | 'telefoon') => (nieuw: string) => wijzigGebruiker({ [veld]: nieuw });

  return (
    <CommunityPagina onderdeel={account.titel} titel={account.gegevensTitel} tekst={account.gegevensTekst} voorbeeld>
      <dl className="mijninkomen-gegevens mijninkomen-account">
        <WijzigbaarGegeven key={`naam-${gebruiker.id}`} id="account-naam" label="Naam" waarde={gebruiker.naam} soort="text" autoComplete="name" opslaan={bijwerken('naam')} />
        <WijzigbaarGegeven
          key={`email-${gebruiker.id}`}
          id="account-email"
          label="E-mailadres"
          waarde={gebruiker.email}
          soort="email"
          autoComplete="email"
          omschrijving="Het e-mailadres van je werk. Hiermee log je ook in."
          opslaan={bijwerken('email')}
        />
        <WijzigbaarGegeven
          key={`telefoon-${gebruiker.id}`}
          id="account-telefoon"
          label="Telefoonnummer"
          waarde={gebruiker.telefoon}
          soort="tel"
          autoComplete="tel"
          omschrijving="Zo kunnen andere communityleden je bellen."
          opslaan={bijwerken('telefoon')}
        />
        <div className="mijninkomen-account__rij">
          <dt>Functie</dt>
          <dd>{gebruiker.rol}</dd>
        </div>
        <div className="mijninkomen-account__rij">
          <dt>Gemeente</dt>
          <dd>{gebruiker.gemeente}</dd>
        </div>
        <div className="mijninkomen-account__rij">
          <dt>Communitylid sinds</dt>
          <dd>{gebruiker.lidSinds}</dd>
        </div>
      </dl>
      <Paragraph>
        Klopt je functie of gemeente niet? <Link href="/community/account/aanvragen">Vraag een wijziging aan</Link>.
      </Paragraph>
    </CommunityPagina>
  );
}

/**
 * Account › Instellingen (december, eigen initiatief Isabella)
 * Alle persoonlijke instellingen op één plek:
 * - Tekstgrootte in 5 maten, met een voorbeeld; meer contrast; licht, donker of zoals op je computer.
 * - Samenvatting per e-mail: elke week, elke maand of nooit, met een voorbeeld van de mail.
 * Alles geldt meteen voor de hele website (zie voorkeuren.ts) en wordt onthouden op deze computer.
 *
 * Toegankelijk: elke groep is een fieldset met een legend (de vraag), met gewone keuzerondjes en
 * vinkjes met een label. Een schermlezer leest "Tekstgrootte, groep, Normaal, keuzerondje, 2 van 5".
 */
export function AccountInstellingen() {
  const v = useVoorkeuren();
  const gebruiker = useGebruiker();
  const keuze = <T extends string>(naam: string, waarde: T, label: string, huidig: T, zet: (w: T) => void, extra?: string) => (
    <div className="mijninkomen-instelling__keuze" key={waarde}>
      <input id={`${naam}-${waarde}`} type="radio" name={naam} checked={huidig === waarde} onChange={() => zet(waarde)} />
      <label htmlFor={`${naam}-${waarde}`}>
        {label}
        {extra && <span className="mijninkomen-instelling__extra"> {extra}</span>}
      </label>
    </div>
  );
  return (
    <CommunityPagina onderdeel={account.titel} titel="Instellingen" tekst="Maak de website zoals jij hem prettig vindt. Je keuzes gelden meteen en worden onthouden op deze computer.">
      <div className="mijninkomen-instellingen">
        <fieldset className="mijninkomen-home__vak">
          <legend>Tekstgrootte</legend>
          <div className="mijninkomen-instelling__maten">
            {tekstgroottes.map((t) => (
              <div className="mijninkomen-instelling__maat" key={t.waarde}>
                <input id={`tg-${t.waarde}`} type="radio" name="tekstgrootte" checked={v.tekstgrootte === t.waarde} onChange={() => wijzigVoorkeur({ tekstgrootte: t.waarde })} />
                <label htmlFor={`tg-${t.waarde}`}>
                  <span aria-hidden="true" style={{ fontSize: `${t.procent / 100}rem` }}>
                    Aa
                  </span>
                  {t.label}
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset className="mijninkomen-home__vak">
          <legend>Weergave</legend>
          {keuze('thema', 'licht', 'Licht', v.thema, (w) => wijzigVoorkeur({ thema: w }))}
          {keuze('thema', 'donker', 'Donker', v.thema, (w) => wijzigVoorkeur({ thema: w }), '(voorbeeld)')}
          {keuze('thema', 'systeem', 'Zoals op mijn computer', v.thema, (w) => wijzigVoorkeur({ thema: w }))}
          <div className="mijninkomen-filters__vinkje mijninkomen-instelling__los">
            <input id="vk-contrast" type="checkbox" checked={v.hoogContrast} onChange={(e) => wijzigVoorkeur({ hoogContrast: e.target.checked })} />
            <label htmlFor="vk-contrast">Meer contrast (donkerdere tekst en randen)</label>
          </div>
        </fieldset>

        <fieldset className="mijninkomen-home__vak">
          <legend>Samenvatting per e-mail</legend>
          <p className="mijninkomen-voorkeuren__uitleg">Een korte mail met je open acties, je volgende overleg en wat er nieuw is.</p>
          {keuze('mail', 'week', 'Elke week', v.samenvatting, (w) => wijzigVoorkeur({ samenvatting: w }), '(op maandag)')}
          {keuze('mail', 'maand', 'Elke maand', v.samenvatting, (w) => wijzigVoorkeur({ samenvatting: w }), '(de eerste maandag)')}
          {keuze('mail', 'nooit', 'Nooit', v.samenvatting, (w) => wijzigVoorkeur({ samenvatting: w }))}
          <details className="mijninkomen-voorkeuren__mail">
            <summary>Bekijk een voorbeeld van de mail</summary>
            <div className="mijninkomen-mailvoorbeeld">
              <p className="mijninkomen-mailvoorbeeld__kop">
                <strong>Onderwerp:</strong> {v.samenvatting === 'maand' ? 'Jouw maand' : 'Jouw week'} in MijnInkomen
              </p>
              <p>Hoi {gebruiker.voornaam},</p>
              <p>Dit speelt er {v.samenvatting === 'maand' ? 'deze maand' : 'deze week'} voor jou:</p>
              <ul>
                <li>Je hebt 3 open acties, waarvan 1 binnenkort klaar moet zijn.</li>
                <li>Je volgende overleg: het Product Owner-overleg.</li>
                <li>Er is 1 nieuw besluit genomen, en er is 1 nieuw initiatief gemeld.</li>
              </ul>
              <p>Bekijk alles in de samenwerkomgeving.</p>
              <p className="mijninkomen-mailvoorbeeld__voet">Je krijgt deze mail omdat je hem hebt aangezet bij Instellingen. Uitzetten kan daar ook.</p>
            </div>
          </details>
          <p className="mijninkomen-voorkeuren__uitleg">Prototype: er wordt nog geen echte mail verstuurd.</p>
        </fieldset>
      </div>
    </CommunityPagina>
  );
}

/** Wijziging aanvragen bij beheer */
export function AccountAanvragen() {
  const gebruiker = useGebruiker();
  const velden: Veld[] = [
    {
      naam: 'wat',
      label: 'Wat wil je laten wijzigen?',
      soort: 'keuzelijst',
      kies: 'Maak een keuze',
      opties: [
        { waarde: 'functie', label: `Functie (nu: ${gebruiker.rol})` },
        { waarde: 'gemeente', label: `Gemeente (nu: ${gebruiker.gemeente})` },
        { waarde: 'app', label: 'De app voor de inlogcode (nieuwe telefoon)' },
        { waarde: 'anders', label: 'Iets anders' },
      ],
      fout: 'Kies wat je wilt laten wijzigen.',
    },
    { naam: 'nieuw', label: 'Wat moet het worden?', soort: 'tekst', fout: 'Vul in wat het moet worden.' },
    {
      naam: 'reden',
      label: 'Waarom wil je dit wijzigen?',
      omschrijving: 'Bijvoorbeeld: ik heb een nieuwe functie, of ik werk bij een andere gemeente.',
      soort: 'tekstvak',
      fout: 'Vertel waarom je dit wilt wijzigen.',
    },
  ];

  return (
    <CommunityPagina onderdeel={account.titel} titel={account.aanvragenTitel} tekst={account.aanvragenTekst} voorbeeld>
      <section className="mijninkomen-kaart mijninkomen-formulierkaart" aria-label={account.aanvragenTitel}>
        <Formulier velden={velden} knop={account.aanvragenKnop} bevestiging={account.aanvragenBevestiging} />
      </section>
    </CommunityPagina>
  );
}

/** Inloggen en beveiliging */
export function AccountBeveiliging() {
  return (
    <CommunityPagina onderdeel={account.titel} titel={account.beveiligingTitel} tekst={account.beveiligingTekst}>
      <div className="mijninkomen-beveiliging">
        <section className="mijninkomen-home__vak" aria-labelledby="bv-stappen">
          <h2 id="bv-stappen">{account.beveiligingStappenTitel}</h2>
          <ol>
            {account.beveiligingStappen.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
        <section className="mijninkomen-home__vak" aria-labelledby="bv-waarom">
          <h2 id="bv-waarom">{account.beveiligingWaaromTitel}</h2>
          <p>{account.beveiligingWaarom}</p>
        </section>
      </div>

      <section className="mijninkomen-beveiliging__watals" aria-labelledby="bv-watals">
        <h2 id="bv-watals">{account.beveiligingWatAlsTitel}</h2>
        <ul>
          {account.beveiligingWatAls.map((w) => (
            <li key={w.titel} className="mijninkomen-home__vak">
              <h3>… {w.titel.charAt(0).toLowerCase() + w.titel.slice(1)}</h3>
              <p>{w.tekst}</p>
            </li>
          ))}
        </ul>
        <Link href="/community/account/aanvragen">
          {account.beveiligingAanvragen} <span aria-hidden="true">→</span>
        </Link>
        <p className="mijninkomen-voorkeuren__uitleg">{account.beveiligingPrototype}</p>
      </section>
    </CommunityPagina>
  );
}
