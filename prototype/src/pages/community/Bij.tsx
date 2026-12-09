/**
 * Bij, de assistent van MijnInkomen (review 10 december, idee Isabella)
 * Rechtsonder op elke pagina van niveau 2 een rond knopje met een bij. Klik je erop, dan opent een
 * paneel waarin je een vraag stelt, bijvoorbeeld "Welke deadlines heb ik deze week?".
 * Waarom een bij (keuze Isabella): een bijenvolk werkt samen aan één doel, net als de gemeenten in
 * MijnInkomen, en iedereen kent "zo bezig als een bij". Een dier in plaats van een poppetje: dat staat
 * voor iedereen. Ook een bever is geprobeerd (samen bouwen), maar de bij is vrolijker en herkenbaarder.
 *
 * PROTOTYPE: Bij is geen echte AI (zie bijAntwoorden.ts). In het paneel staat dat het een voorbeeld is.
 *
 * Toegankelijkheid:
 * - Het knopje heeft een tekst voor schermlezers en aria-expanded.
 * - Het paneel is een dialoogvenster dat de rest van de pagina niet blokkeert. Bij openen gaat de
 *   focus naar het invoerveld; Esc of Sluiten zet de focus terug op het knopje.
 * - Nieuwe antwoorden worden voorgelezen (role="log", aria-live).
 * - Zichtbaar label bij het invoerveld, geen placeholder (NLDS, WCAG 3.3.2).
 * - Wie liever geen beweging ziet, ziet de bij niet bewegen (prefers-reduced-motion).
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useActies } from './acties';
import { useBesluiten } from './besluiten';
import { bijAntwoord, bijVoorbeelden, type BijAntwoord } from './bijAntwoorden';
import { useGebruiker } from './gebruiker';

type Bericht = { van: 'jij' | 'bij'; tekst: string; antwoord?: BijAntwoord };

// Het gesprek blijft bewaard als je naar een andere pagina gaat (zolang je de pagina niet ververst)
let gesprek: Bericht[] = [];

/** Bij zelf: een vrolijke, ronde bij (afbeelding van Isabella, alleen versiering, daarom alt="") */
export function BijFiguur({ grootte = 40 }: { grootte?: number }) {
  return <img src="/bij.png" alt="" width={grootte} height={grootte} className="mijninkomen-bij__figuur" />;
}

export function Bij() {
  const gebruiker = useGebruiker();
  const acties = useActies();
  const besluiten = useBesluiten();
  const [open, setOpen] = useState(false);
  const [berichten, setBerichten] = useState<Bericht[]>(gesprek);
  const [vraag, setVraag] = useState('');
  const knopRef = useRef<HTMLButtonElement>(null);
  const veldRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gesprek = berichten;
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [berichten]);

  useEffect(() => {
    if (open) veldRef.current?.focus();
  }, [open]);

  function sluit() {
    setOpen(false);
    requestAnimationFrame(() => knopRef.current?.focus());
  }

  function stel(tekst: string) {
    const v = tekst.trim();
    if (!v) return;
    setBerichten((b) => [...b, { van: 'jij', tekst: v }, { van: 'bij', tekst: '', antwoord: bijAntwoord(v, gebruiker, acties, besluiten) }]);
    setVraag('');
  }

  function verstuur(e: FormEvent) {
    e.preventDefault();
    stel(vraag);
  }

  return (
    <div className="mijninkomen-bij">
      {open && (
        <section
          id="bij-paneel"
          className="mijninkomen-bij__paneel"
          role="dialog"
          aria-labelledby="bij-kop"
          onKeyDown={(e) => {
            if (e.key === 'Escape') sluit();
          }}
        >
          <div className="mijninkomen-bij__kop">
            <BijFiguur grootte={36} />
            <div>
              <h2 id="bij-kop">Bij</h2>
              <p>Assistent van MijnInkomen</p>
            </div>
            <Button purpose="subtle" onClick={sluit}>
              Sluiten
            </Button>
          </div>
          {/* Eerlijk zijn: dit is een (voorbeeld van een) AI-assistent */}
          <p className="mijninkomen-bij__uitleg">
            Bij is een AI-assistent. Hij zoekt alleen in de informatie van deze omgeving. Controleer belangrijke zaken altijd zelf.{' '}
            <strong>Voorbeeld:</strong> in het prototype antwoordt Bij met vaste regels.
          </p>

          <div className="mijninkomen-bij__log" role="log" aria-live="polite" aria-label="Gesprek met Bij" ref={logRef}>
            {berichten.length === 0 && (
              <p className="mijninkomen-bij__welkom">
                Hoi {gebruiker.voornaam}! Waar kan ik je mee helpen?
              </p>
            )}
            {berichten.map((b, i) =>
              b.van === 'jij' ? (
                <p key={i} className="mijninkomen-bij__vraag">
                  <span className="mijninkomen-visually-hidden">Jij: </span>
                  {b.tekst}
                </p>
              ) : (
                <div key={i} className="mijninkomen-bij__antwoord">
                  <span className="mijninkomen-visually-hidden">Bij: </span>
                  <p>{b.antwoord!.tekst}</p>
                  {b.antwoord!.punten && b.antwoord!.punten.length > 0 && (
                    <ul>
                      {b.antwoord!.punten.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {b.antwoord!.links && (
                    <p className="mijninkomen-bij__links">
                      {b.antwoord!.links.map((l) => (
                        <a key={l.href} href={l.href}>
                          {l.tekst}
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              ),
            )}
          </div>

          {/* Voorbeeldvragen: klik om te stellen */}
          <div className="mijninkomen-bij__voorbeelden" role="group" aria-label="Voorbeeldvragen">
            {bijVoorbeelden.map((v) => (
              <button key={v} type="button" onClick={() => stel(v)}>
                {v}
              </button>
            ))}
          </div>

          <form className="mijninkomen-bij__invoer" onSubmit={verstuur}>
            {/* Zichtbaar label en geen placeholder (NLDS-richtlijn voor formulieren, WCAG 3.3.2) */}
            <label htmlFor="bij-vraag" className="mijninkomen-bij__label">
              Stel Bij een vraag
            </label>
            <input
              id="bij-vraag"
              ref={veldRef}
              type="text"
              autoComplete="off"
              value={vraag}
              onChange={(e) => setVraag(e.target.value)}
            />
            <Button type="submit" purpose="primary">
              Vraag
            </Button>
          </form>
        </section>
      )}

      <button
        ref={knopRef}
        type="button"
        className="mijninkomen-bij__knop"
        aria-expanded={open}
        aria-controls="bij-paneel"
        onClick={() => (open ? sluit() : setOpen(true))}
      >
        <BijFiguur grootte={44} />
        <span className="mijninkomen-visually-hidden">{open ? 'Bij sluiten' : 'Vraag het Bij, de assistent'}</span>
      </button>
    </div>
  );
}
