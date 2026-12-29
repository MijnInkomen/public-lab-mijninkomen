import { Button } from '@nl-design-system-candidate/button-react/css';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { hoofdletter, plusDagen, vandaag, voluit } from './datums';
import { draagAgendapuntAan, momentenTussen, Opslagfout } from './opslag';
import type { Doel, Overleg } from './types';

const DOELEN: { doel: Doel; uitleg: string }[] = [
  { doel: 'Informeren', uitleg: 'Je wilt iets vertellen of laten zien.' },
  { doel: 'Meedenken', uitleg: 'Je wilt de mening of ideeën van de anderen.' },
  { doel: 'Besluiten', uitleg: 'Je wilt dat het overleg een besluit neemt.' },
];

interface Props {
  overleggen: Overleg[];
  overlegId: string;
  datum?: string;
  /** Wordt aangeroepen na versturen (met een melding) of na annuleren (zonder melding). */
  klaar: (melding?: string) => void;
}

export const AgendapuntFormulier = ({ overleggen, overlegId: beginOverleg, datum: beginDatum, klaar }: Props) => {
  const [overlegId, setOverlegId] = useState(beginOverleg);
  const [gekozenDatum, setDatum] = useState(beginDatum ?? '');
  const [onderwerp, setOnderwerp] = useState('');
  const [toelichting, setToelichting] = useState('');
  const [doel, setDoel] = useState<Doel>('Informeren');
  const [minuten, setMinuten] = useState('10');
  const [fout, setFout] = useState('');
  const [algemeneFout, setAlgemeneFout] = useState('');
  const [bezig, setBezig] = useState(false);
  const kopRef = useRef<HTMLHeadingElement>(null);
  const foutRef = useRef<HTMLParagraphElement>(null);
  const onderwerpRef = useRef<HTMLInputElement>(null);

  // Je kiest uit de eerstvolgende vier keer van het gekozen overleg.
  const momenten = momentenTussen(vandaag(), plusDagen(vandaag(), 120), overleggen)
    .filter((moment) => moment.overleg.id === overlegId)
    .slice(0, 4);
  const datum = momenten.some((moment) => moment.datum === gekozenDatum) ? gekozenDatum : (momenten[0]?.datum ?? '');

  useEffect(() => kopRef.current?.focus(), []);

  const verstuur = async (event: FormEvent) => {
    event.preventDefault();
    if (bezig) return;
    if (!onderwerp.trim()) {
      setFout('Vul het onderwerp in.');
      onderwerpRef.current?.focus();
      return;
    }
    const overleg = overleggen.find((o) => o.id === overlegId)!;
    setBezig(true);
    setAlgemeneFout('');
    try {
      await draagAgendapuntAan({
        overlegId,
        datum,
        onderwerp: onderwerp.trim(),
        toelichting: toelichting.trim(),
        doel,
        minuten: Number(minuten),
      });
    } catch (e) {
      // De API controleert alles opnieuw. Een fout bij het onderwerp tonen we bij dat veld, de rest bovenaan.
      const { onderwerp: onderwerpFout, ...rest } = e instanceof Opslagfout ? e.fouten : { algemeen: 'Er ging iets mis.' };
      setFout(onderwerpFout ?? '');
      setAlgemeneFout(Object.values(rest).join(' '));
      setBezig(false);
      if (onderwerpFout) onderwerpRef.current?.focus();
      else foutRef.current?.focus();
      return;
    }
    klaar(
      `Je agendapunt "${onderwerp.trim()}" is aangedragen voor ${overleg.naam.toLowerCase()} van ${voluit(datum)}. Het programmateam laat je weten of het op de agenda komt.`,
    );
  };

  return (
    <form className="mijninkomen-agendapunt" onSubmit={verstuur} noValidate aria-labelledby="agendapunt-kop">
      <h3 id="agendapunt-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        Agendapunt aandragen
      </h3>
      <p className="mijninkomen-formulier__uitleg">
        Het programmateam maakt de agenda. Draag je punt uiterlijk een week voor het overleg aan. Je hoort of het op de
        agenda komt. Velden met een * zijn verplicht.
      </p>
      {algemeneFout && (
        <p ref={foutRef} tabIndex={-1} role="alert" className="mijninkomen-formulier__fout">
          <span aria-hidden="true">⚠ </span>
          {algemeneFout}
        </p>
      )}
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-overleg" className="mijninkomen-formulier__label">
            Overleg
          </label>
          <select
            id="ap-overleg"
            className="mijninkomen-formulier__invoer"
            value={overlegId}
            onChange={(e) => setOverlegId(e.target.value)}
          >
            {overleggen.map((overleg) => (
              <option key={overleg.id} value={overleg.id}>
                {overleg.naam}
              </option>
            ))}
          </select>
        </div>
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-datum" className="mijninkomen-formulier__label">
            Datum
          </label>
          <select id="ap-datum" className="mijninkomen-formulier__invoer" value={datum} onChange={(e) => setDatum(e.target.value)}>
            {momenten.map((moment) => (
              <option key={moment.datum} value={moment.datum}>
                {hoofdletter(voluit(moment.datum))}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="ap-onderwerp" className="mijninkomen-formulier__label">
          Onderwerp<span aria-hidden="true"> *</span>
        </label>
        <p id="ap-onderwerp-uitleg" className="mijninkomen-formulier__omschrijving">
          Kort en duidelijk, bijvoorbeeld: Planning aansluiting Amsterdam.
        </p>
        {fout && (
          <p id="ap-onderwerp-fout" className="mijninkomen-formulier__fout">
            {fout}
          </p>
        )}
        <input
          id="ap-onderwerp"
          ref={onderwerpRef}
          type="text"
          className={`mijninkomen-formulier__invoer${fout ? ' mijninkomen-formulier__invoer--fout' : ''}`}
          value={onderwerp}
          aria-required="true"
          aria-describedby={`ap-onderwerp-uitleg${fout ? ' ap-onderwerp-fout' : ''}`}
          aria-invalid={fout ? true : undefined}
          onChange={(e) => {
            setOnderwerp(e.target.value);
            if (fout) setFout('');
          }}
        />
      </div>
      <fieldset className="mijninkomen-formulier__groep mijninkomen-formulier__veld">
        <legend className="mijninkomen-formulier__label">Wat vraag je van het overleg?</legend>
        {DOELEN.map((d) => (
          <div key={d.doel} className="mijninkomen-formulier__vakje">
            <input id={`ap-doel-${d.doel}`} type="radio" name="doel" checked={doel === d.doel} onChange={() => setDoel(d.doel)} />
            <label htmlFor={`ap-doel-${d.doel}`}>
              <strong>{d.doel}</strong> – {d.uitleg}
            </label>
          </div>
        ))}
      </fieldset>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="ap-tijd" className="mijninkomen-formulier__label">
            Hoeveel tijd heb je nodig?
          </label>
          <select id="ap-tijd" className="mijninkomen-formulier__invoer" value={minuten} onChange={(e) => setMinuten(e.target.value)}>
            {['5', '10', '15', '30'].map((m) => (
              <option key={m} value={m}>
                {m} minuten
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="ap-toelichting" className="mijninkomen-formulier__label">
          Toelichting
        </label>
        <p id="ap-toelichting-uitleg" className="mijninkomen-formulier__omschrijving">
          Wat moeten de anderen vooraf weten? Stukken kun je later mailen.
        </p>
        <textarea
          id="ap-toelichting"
          className="mijninkomen-formulier__invoer"
          rows={3}
          value={toelichting}
          aria-describedby="ap-toelichting-uitleg"
          onChange={(e) => setToelichting(e.target.value)}
        />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary" aria-disabled={bezig || undefined}>
          {bezig ? 'Bezig met aandragen…' : 'Agendapunt aandragen'}
        </Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>
          Annuleren
        </Button>
      </div>
    </form>
  );
};
