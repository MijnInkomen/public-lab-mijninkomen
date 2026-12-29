import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { datumMetJaar, vandaag, voluit } from './datums';
import { isLosOverleg } from './opslag';
import type { Moment, Verslag as VerslagType } from './types';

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
