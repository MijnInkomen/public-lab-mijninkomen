/**
 * NIVEAU 2 › Roadmap & backlog › Vragen en ideeën (survey december, Selmar)
 * Een communitylid stelt een vraag of draagt een idee aan, ook bij een epic op de tijdlijn.
 * Het programmateam beantwoordt elke vraag en sluit hem met een status:
 * Open → In behandeling → Beantwoord, Afgewezen of Opgenomen in de roadmap.
 * Zo is er altijd terugkoppeling, en een archief dat je kunt nalezen.
 * Nieuwe vragen en ideeën zijn een vast agendapunt in de community-vergadering.
 *
 * Toegankelijkheid: het formulier heeft labels, verplichte velden met * en foutmeldingen bij het veld;
 * na opslaan staat er een melding in een role="status". De status staat altijd in woorden.
 */
import { zoekParams } from '../../navigatie';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Badge } from '../../components/Badge/Badge';
import { epics } from '../../content/roadmap-epics';
import { vragenPagina } from '../../content/community';
import { CommunityPagina, Datum, TabelVak } from './CommunityPagina';
import { useGebruiker } from './gebruiker';
import { Toevoegen, Verplicht } from './Vergaderingen';
import { beantwoordVraag, soorten, statussen, useVragen, voegVraagToe, type Soort, type VraagStatus } from './vragenLijst';

function VraagFormulier({ beginEpic, klaar }: { beginEpic: string; klaar: (melding?: string) => void }) {
  const gebruiker = useGebruiker();
  const [soort, setSoort] = useState<Soort>(beginEpic ? 'Idee bij een epic' : 'Vraag (algemeen)');
  const [over, setOver] = useState(beginEpic);
  const [vraag, setVraag] = useState('');
  const [toelichting, setToelichting] = useState('');
  const [fout, setFout] = useState('');
  const kopRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => kopRef.current?.focus(), []);
  const metEpic = soort !== 'Vraag (algemeen)';

  function opslaan(e: FormEvent) {
    e.preventDefault();
    if (!vraag.trim()) {
      setFout('Schrijf je vraag of idee op.');
      return document.getElementById('vr-vraag')?.focus();
    }
    voegVraagToe({
      soort,
      over: metEpic && over ? over : undefined,
      vraag: vraag.trim(),
      toelichting: toelichting.trim() || undefined,
      door: gebruiker.naam,
      gemeente: gebruiker.gemeente,
    });
    klaar('Je vraag of idee staat nu bovenaan de lijst, met de status Open.');
  }

  return (
    <form className="mijninkomen-init-paneel mijninkomen-toevoegen" onSubmit={opslaan} noValidate aria-labelledby="vr-kop">
      <h2 id="vr-kop" ref={kopRef} tabIndex={-1} className="mijninkomen-actie-form__kop">
        {vragenPagina.formulierTitel}
      </h2>
      <p className="mijninkomen-formulier__uitleg">Velden met een * zijn verplicht.</p>
      <div className="mijninkomen-agendapunt__twee">
        <div className="mijninkomen-formulier__veld">
          <label htmlFor="vr-soort" className="mijninkomen-formulier__label">Wat wil je doen?</label>
          <select id="vr-soort" className="mijninkomen-formulier__invoer" value={soort} onChange={(e) => setSoort(e.target.value as Soort)}>
            {soorten.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {metEpic && (
          <div className="mijninkomen-formulier__veld">
            <label htmlFor="vr-over" className="mijninkomen-formulier__label">Over welke epic?</label>
            <select id="vr-over" className="mijninkomen-formulier__invoer" value={over} onChange={(e) => setOver(e.target.value)}>
              <option value="">Weet ik niet</option>
              {epics.map((ep) => (
                <option key={ep.id} value={ep.epic}>
                  {ep.epic}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <Verplicht id="vr-vraag" label="Je vraag of idee" fout={fout}>
        <input
          id="vr-vraag"
          type="text"
          value={vraag}
          onChange={(e) => setVraag(e.target.value)}
          aria-required
          aria-invalid={fout ? true : undefined}
          aria-describedby={fout ? 'vr-vraag-fout' : undefined}
          className={`mijninkomen-formulier__invoer${fout ? ' mijninkomen-formulier__invoer--fout' : ''}`}
        />
      </Verplicht>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor="vr-toelichting" className="mijninkomen-formulier__label">Toelichting (niet verplicht)</label>
        <textarea id="vr-toelichting" rows={3} className="mijninkomen-formulier__invoer" value={toelichting} onChange={(e) => setToelichting(e.target.value)} />
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">{vragenPagina.versturen}</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

/** Beantwoorden: alleen voor het programmateam. In het prototype kan iedereen het uitproberen. */
function Beantwoorden({ id, klaar }: { id: number; klaar: (melding?: string) => void }) {
  const [status, setStatus] = useState<VraagStatus>('Beantwoord');
  const [antwoord, setAntwoord] = useState('');
  const [fout, setFout] = useState('');
  const veldRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => veldRef.current?.focus(), []);
  return (
    <form
      className="mijninkomen-vragen__antwoord"
      onSubmit={(e) => {
        e.preventDefault();
        if (!antwoord.trim() && status !== 'In behandeling') {
          setFout('Schrijf een antwoord, zodat de vraagsteller weet wat er met de vraag gebeurt.');
          return veldRef.current?.focus();
        }
        beantwoordVraag(id, status, antwoord.trim());
        klaar(`De vraag staat nu op ${status}.`);
      }}
    >
      <div className="mijninkomen-formulier__veld">
        <label htmlFor={`vr-a-${id}`} className="mijninkomen-formulier__label">Antwoord</label>
        {fout && (
          <p id={`vr-a-${id}-fout`} className="mijninkomen-formulier__fout">
            <span aria-hidden="true">⚠ </span>
            {fout}
          </p>
        )}
        <textarea
          ref={veldRef}
          id={`vr-a-${id}`}
          rows={3}
          aria-invalid={fout ? true : undefined}
          aria-describedby={fout ? `vr-a-${id}-fout` : undefined}
          className={`mijninkomen-formulier__invoer${fout ? ' mijninkomen-formulier__invoer--fout' : ''}`}
          value={antwoord}
          onChange={(e) => setAntwoord(e.target.value)}
        />
      </div>
      <div className="mijninkomen-formulier__veld">
        <label htmlFor={`vr-s-${id}`} className="mijninkomen-formulier__label">Nieuwe status</label>
        <select id={`vr-s-${id}`} className="mijninkomen-formulier__invoer" value={status} onChange={(e) => setStatus(e.target.value as VraagStatus)}>
          {statussen.filter((s) => s !== 'Open').map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="mijninkomen-button-group">
        <Button type="submit" purpose="primary">Opslaan</Button>
        <Button type="button" purpose="subtle" onClick={() => klaar()}>Annuleren</Button>
      </div>
    </form>
  );
}

export function RoadmapVragen() {
  const vragen = useVragen();
  const beginEpic = zoekParams().get('epic') ?? '';
  const [antwoordOp, setAntwoordOp] = useState<number | null>(null);
  const [melding, setMelding] = useState<{ id: number; tekst: string } | null>(null);

  return (
    <CommunityPagina onderdeel="Roadmap & backlog" titel={vragenPagina.titel} tekst={vragenPagina.tekst}>
      {/* December (Isabella): het verschil tussen een vraag of idee bij de roadmap en een initiatief */}
      <p className="mijninkomen-verschil">
        {vragenPagina.verschil} <Link href="/community/initiatieven/melden">{vragenPagina.verschilLink}</Link>
      </p>
      <section className="mijninkomen-c-sectie" aria-labelledby="vr-hoe">
        <h2 id="vr-hoe" className="mijninkomen-visually-hidden">Zo werkt het</h2>
        <ol className="mijninkomen-vragen__stroom" aria-label="De stappen van een vraag of idee">
          {vragenPagina.stroom.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <Paragraph className="mijninkomen-home__sub">{vragenPagina.agendapunt}</Paragraph>
      </section>

      <Toevoegen
        knop={vragenPagina.formulierTitel}
        beginOpen={Boolean(beginEpic)}
        aantal={<p className="mijninkomen-filters__aantal">{vragen.length} vragen en ideeën</p>}
        formulier={(klaar) => <VraagFormulier beginEpic={beginEpic} klaar={klaar} />}
      />
      <TabelVak label={vragenPagina.titel}>
        <table className="mijninkomen-tabel">
          <thead>
            <tr>
              <th scope="col">Vraag of idee</th>
              <th scope="col">Van</th>
              <th scope="col">Status</th>
              <th scope="col">Antwoord van het programmateam</th>
            </tr>
          </thead>
          <tbody>
            {vragen.map((v) => (
              <tr key={v.id}>
                <th scope="row">
                  <span className="mijninkomen-tabel__klein">
                    {v.soort}
                    {v.over && `: ${v.over}`}
                  </span>
                  <br />
                  {v.vraag}
                  {v.toelichting && (
                    <>
                      <br />
                      <span className="mijninkomen-tabel__klein">{v.toelichting}</span>
                    </>
                  )}
                </th>
                <td>
                  {v.door}
                  <br />
                  <span className="mijninkomen-tabel__klein">
                    {v.gemeente}, <Datum iso={v.datum} />
                  </span>
                </td>
                <td>
                  <Badge soort="status">{v.status}</Badge>
                </td>
                <td>
                  {v.antwoord ?? <span className="mijninkomen-tabel__klein">Nog geen antwoord</span>}
                  {melding?.id === v.id && (
                    <p role="status" className="mijninkomen-tabel__klein">
                      {melding.tekst}
                    </p>
                  )}
                  {antwoordOp === v.id ? (
                    <Beantwoorden
                      id={v.id}
                      klaar={(m) => {
                        setAntwoordOp(null);
                        setMelding(m ? { id: v.id, tekst: m } : null);
                      }}
                    />
                  ) : (
                    (v.status === 'Open' || v.status === 'In behandeling') && (
                      <div>
                        <Button purpose="subtle" onClick={() => setAntwoordOp(v.id)}>
                          Beantwoorden<span className="mijninkomen-visually-hidden">: {v.vraag}</span>
                        </Button>
                      </div>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TabelVak>
      <p className="mijninkomen-tabel__klein">{vragenPagina.wieAntwoordt}</p>
    </CommunityPagina>
  );
}
