import { Button } from '@nl-design-system-candidate/button-react/css';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { vandaag, voluit } from './datums';
import { Opslagfout, voegOverlegToe } from './opslag';

type Fouten = Partial<Record<'naam' | 'datum' | 'algemeen', string>>;

/** Een los overleg toevoegen aan de agenda, bijvoorbeeld een refinement. */
export const OverlegFormulier = ({ klaar }: { klaar: (melding?: string) => void }) => {
  const [naam, setNaam] = useState('');
  const [datum, setDatum] = useState('');
  const [tijd, setTijd] = useState('14.00 – 15.00 uur');
  const [waar, setWaar] = useState('Online (Teams)');
  const [wie, setWie] = useState('De MijnInkomen-community');
  const [waarover, setWaarover] = useState('');
  const [fouten, setFouten] = useState<Fouten>({});
  const [bezig, setBezig] = useState(false);
  const kopRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => kopRef.current?.focus(), []);

  const toonFouten = (nieuweFouten: Fouten) => {
    setFouten(nieuweFouten);
    const eersteFout = (['naam', 'datum'] as const).find((veld) => nieuweFouten[veld]);
    if (eersteFout) document.getElementById(`no-${eersteFout}`)?.focus();
    else if (nieuweFouten.algemeen) document.getElementById('no-algemeen-fout')?.focus();
  };

  const verstuur = async (event: FormEvent) => {
    event.preventDefault();
    if (bezig) return;
    const nieuweFouten: Fouten = {};
    if (!naam.trim()) nieuweFouten.naam = 'Geef het overleg een naam.';
    if (!datum) nieuweFouten.datum = 'Kies een datum.';
    if (Object.keys(nieuweFouten).length > 0) return toonFouten(nieuweFouten);

    setBezig(true);
    setFouten({});
    try {
      await voegOverlegToe({ naam: naam.trim(), datum, tijd, waar, wie, waarover: waarover.trim() });
    } catch (e) {
      // Fouten bij naam of datum tonen we bij het veld, de rest (tijd, waar, wie, geen rechten) bovenaan.
      const { naam: naamFout, datum: datumFout, ...rest } = e instanceof Opslagfout ? e.fouten : { algemeen: 'Er ging iets mis.' };
      setBezig(false);
      return toonFouten({ naam: naamFout, datum: datumFout, algemeen: Object.values(rest).join(' ') || undefined });
    }
    klaar(`"${naam.trim()}" staat nu in de agenda op ${voluit(datum)}.`);
  };

  const verplicht = (veld: 'naam' | 'datum') => ({
    'aria-required': true,
    'aria-invalid': fouten[veld] ? true : undefined,
    'aria-describedby': fouten[veld] ? `no-${veld}-fout` : undefined,
    className: `mijninkomen-formulier__invoer${fouten[veld] ? ' mijninkomen-formulier__invoer--fout' : ''}`,
  });

  const Fout = ({ veld }: { veld: keyof Fouten }) =>
    fouten[veld] ? (
      <p id={`no-${veld}-fout`} className="mijninkomen-formulier__fout" tabIndex={veld === 'algemeen' ? -1 : undefined}>
        <span aria-hidden="true">⚠ </span>
        {fouten[veld]}
      </p>
    ) : null;

  return (
    <form className="mijninkomen-init-paneel mijninkomen-toevoegen" onSubmit={verstuur} noValidate aria-labelledby="no-kop">
      <h2 id="no-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Overleg toevoegen
      </h2>
      <p className="mijninkomen-formulier__uitleg">
        Bijvoorbeeld een refinement met de community. Velden met een * zijn verplicht.
      </p>
      <Fout veld="algemeen" />
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-naam" className="mijninkomen-formulier__label">
            Naam van het overleg<span aria-hidden="true"> *</span>
          </label>
          <Fout veld="naam" />
          <input id="no-naam" type="text" value={naam} onChange={(e) => setNaam(e.target.value)} {...verplicht('naam')} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-datum" className="mijninkomen-formulier__label">
            Datum<span aria-hidden="true"> *</span>
          </label>
          <Fout veld="datum" />
          <input
            id="no-datum"
            type="date"
            min={vandaag()}
            value={datum}
            onChange={(e) => setDatum(e.target.value)}
            {...verplicht('datum')}
          />
        </div>
      </div>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-tijd" className="mijninkomen-formulier__label">
            Tijd
          </label>
          <input id="no-tijd" type="text" className="mijninkomen-formulier__invoer" value={tijd} onChange={(e) => setTijd(e.target.value)} />
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="no-waar" className="mijninkomen-formulier__label">
            Waar
          </label>
          <input id="no-waar" type="text" className="mijninkomen-formulier__invoer" value={waar} onChange={(e) => setWaar(e.target.value)} />
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="no-wie" className="mijninkomen-formulier__label">
          Voor wie
        </label>
        <input id="no-wie" type="text" className="mijninkomen-formulier__invoer" value={wie} onChange={(e) => setWie(e.target.value)} />
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="no-waarover" className="mijninkomen-formulier__label">
          Waarover gaat het? (niet verplicht)
        </label>
        <textarea
          id="no-waarover"
          rows={3}
          className="mijninkomen-formulier__invoer"
          value={waarover}
          onChange={(e) => setWaarover(e.target.value)}
        />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary" aria-disabled={bezig || undefined}>
          {bezig ? 'Bezig met opslaan…' : 'Overleg opslaan'}
        </Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>
          Annuleren
        </Button>
      </div>
    </form>
  );
};
