import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { useRef, useState } from 'react';
import { datumMetJaar, hoofdletter, vandaag, voluit } from './datums';
import { isLosOverleg } from './opslag';
import type { Moment, Verslag as VerslagType } from './types';

/**
 * Een knop die iets verwijdert. Eerst verschijnt op dezelfde plek de vraag of je het zeker weet,
 * met "Ja, verwijderen" en "Annuleren". "wat" staat in de vraag en in de melding,
 * bijvoorbeeld 'het agendapunt "Huisstijl"'. Na afloop krijgt klaar() de melding, ook als het mislukte.
 */
export const VerwijderKnop = ({
  wat,
  verwijder,
  klaar,
}: {
  wat: string;
  verwijder: () => Promise<void>;
  klaar: (melding: string) => void;
}) => {
  const [vragen, setVragen] = useState(false);
  const [bezig, setBezig] = useState(false);
  const knopRef = useRef<HTMLButtonElement>(null);
  const vraagRef = useRef<HTMLSpanElement>(null);

  const open = () => {
    setVragen(true);
    // De focus naar de vraag, zodat een schermlezer die voorleest.
    requestAnimationFrame(() => vraagRef.current?.focus());
  };
  const annuleer = () => {
    setVragen(false);
    requestAnimationFrame(() => knopRef.current?.focus());
  };
  const bevestig = async () => {
    if (bezig) return;
    setBezig(true);
    try {
      await verwijder();
      // Na het verwijderen verdwijnt dit onderdeel; daarom zetten we niets terug.
      klaar(`${hoofdletter(wat)} is verwijderd.`);
    } catch (fout) {
      setBezig(false);
      setVragen(false);
      klaar(fout instanceof Error ? fout.message : 'Verwijderen is niet gelukt.');
    }
  };

  if (!vragen) {
    return (
      <button ref={knopRef} type="button" className="mijninkomen-verwijder" onClick={open}>
        Verwijderen<span className="mijninkomen-visually-hidden"> {wat}</span>
      </button>
    );
  }

  return (
    <span
      className="mijninkomen-verwijder-vraag"
      role="group"
      aria-label={`${hoofdletter(wat)} verwijderen`}
      onKeyDown={(e) => {
        if (e.key === 'Escape') annuleer();
      }}
    >
      <span ref={vraagRef} tabIndex={-1} className="mijninkomen-verwijder-vraag__tekst">
        Weet je het zeker?<span className="mijninkomen-visually-hidden"> {hoofdletter(wat)} wordt verwijderd.</span>{' '}
        Dit kun je niet ongedaan maken.
      </span>
      <button type="button" className="mijninkomen-verwijder-vraag__ja" aria-disabled={bezig || undefined} onClick={bevestig}>
        {bezig ? 'Bezig met verwijderen…' : 'Ja, verwijderen'}
      </button>
      <button type="button" className="mijninkomen-verwijder-vraag__nee" onClick={annuleer} disabled={bezig}>
        Annuleren
      </button>
    </span>
  );
};

/** Een meldingsvak dat de focus krijgt, voor als de knop waarmee je iets deed is verdwenen. */
export const useMelding = () => {
  const [tekst, setTekst] = useState('');
  const ref = useRef<HTMLParagraphElement>(null);
  const toon = (nieuw: string) => {
    setTekst(nieuw);
    requestAnimationFrame(() => ref.current?.focus());
  };
  const vak = (
    <p ref={ref} tabIndex={-1} role="status" className="mijninkomen-actie-melding">
      {tekst}
    </p>
  );
  return { toon, vak };
};

export const PijlIcoon = ({ richting }: { richting: 'links' | 'rechts' }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={richting === 'links' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

export const PlusIcoon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const VoorbeeldLabel = () => <span className="mijninkomen-badge mijninkomen-badge--voorbeeld">Voorbeeld</span>;

/** Wanneer, waar, wie en de agenda van één keer overleg. */
export const OverlegGegevens = ({ moment }: { moment: Moment }) => (
  <>
    <dl className="mijninkomen-agenda__gegevens">
      <dt>Wanneer</dt>
      <dd>
        {voluit(moment.datum)}, {moment.overleg.tijd}
      </dd>
      <dt>Waar</dt>
      <dd>{moment.overleg.waar}</dd>
      <dt>Wie</dt>
      <dd>{moment.overleg.wie}</dd>
    </dl>
    <p className="mijninkomen-formulier__label">{isLosOverleg(moment.overleg.id) ? 'Waarover' : 'Vaste agenda'}</p>
    <ol className="mijninkomen-agenda__punten">
      {moment.overleg.agenda.map((punt) => (
        <li key={punt}>{punt}</li>
      ))}
    </ol>
  </>
);

const VerslagLinks = () => (
  <p className="mijninkomen-verslag__links">
    <a href="/vergaderingen/besluitenlogboek/">Naar het Besluitenlogboek</a>
    <a href="/vergaderingen/actielijst/">Naar de Actielijst</a>
  </p>
);

/** Het verslag van een overleg. Vóór het overleg staat hier alleen wat er straks komt. */
export const Verslag = ({ moment, verslagen }: { moment: Moment; verslagen: VerslagType[] }) => {
  const verslag = verslagen.find((v) => v.overlegId === moment.overleg.id && v.datum === moment.datum);
  const geweest = moment.datum <= vandaag();

  return (
    <div className="mijninkomen-verslag">
      <Heading level={3} appearance="level-5">
        Verslag
      </Heading>
      {verslag ? (
        <>
          <p className="mijninkomen-tabel__klein">
            {verslag.bron === 'Teams' ? 'Uit de opname in Teams' : 'Zelf geschreven'}, door {verslag.door}
          </p>
          <p className="mijninkomen-formulier__label">Samenvatting</p>
          <p>{verslag.samenvatting}</p>
          <p className="mijninkomen-formulier__label">Besluiten</p>
          <ul className="mijninkomen-verslag__lijst">
            {verslag.besluiten.map((besluit) => (
              <li key={besluit}>{besluit}</li>
            ))}
          </ul>
          <p className="mijninkomen-formulier__label">Actiepunten</p>
          <ul className="mijninkomen-verslag__lijst">
            {verslag.acties.map((actie) => (
              <li key={actie.actie}>
                {actie.actie}{' '}
                <span className="mijninkomen-tabel__klein">
                  ({actie.eigenaar}, klaar op {datumMetJaar(actie.streefdatum)})
                </span>
              </li>
            ))}
          </ul>
          <VerslagLinks />
        </>
      ) : geweest ? (
        <>
          <dl className="mijninkomen-verslag__opbouw">
            <dt>Samenvatting</dt>
            <dd>Hier komt de samenvatting uit het verslag, bijvoorbeeld uit de opname in Teams.</dd>
            <dt>Besluiten</dt>
            <dd>De besluiten uit dit overleg. Ze staan ook in het Besluitenlogboek.</dd>
            <dt>Actiepunten</dt>
            <dd>Wie wat doet en wanneer het klaar moet zijn. Ze staan ook in de Actielijst.</dd>
          </dl>
          <VerslagLinks />
        </>
      ) : (
        <p className="mijninkomen-tabel__klein">Na het overleg komt hier het verslag, met de besluiten en actiepunten.</p>
      )}
    </div>
  );
};
