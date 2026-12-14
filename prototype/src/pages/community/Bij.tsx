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
 *
 * Grootte (review 10 december, idee Isabella): het paneel was klein. Je kunt het nu zelf groter maken,
 * net als een gewoon venster: sleep het hoekje linksboven. Slepen is niet voor iedereen makkelijk
 * (WCAG 2.5.7), daarom kan het ook met het icoon "groter maken" rechtsboven en met de pijltjestoetsen op het hoekje.
 * Uitrekken kan aan de linkerrand, de bovenrand en het hoekje linksboven (het paneel staat rechtsonder vast).
 * Sluiten is een kruisje; een schermlezer zegt "Bij sluiten".
 * De grootte wordt onthouden in deze browser.
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from 'react';
import { useActies } from './acties';
import { useBesluiten } from './besluiten';
import { bijAntwoord, bijVoorbeelden, type BijAntwoord } from './bijAntwoorden';
import { useGebruiker } from './gebruiker';
import { startRondleiding, startUitleg } from './rondleidingStappen';

type Bericht = { van: 'jij' | 'bij'; tekst: string; antwoord?: BijAntwoord };

/** De grootte van het paneel: standaard, of zelf gekozen (onthouden in deze browser) */
type Maat = { b: number; h: number };
const STANDAARD: Maat = { b: 400, h: 560 };
const GROOT = (): Maat => ({ b: Math.min(720, window.innerWidth - 48), h: window.innerHeight - 140 });
const binnen = (m: Maat): Maat => ({
  b: Math.round(Math.max(320, Math.min(m.b, window.innerWidth - 48, 1000))),
  h: Math.round(Math.max(380, Math.min(m.h, window.innerHeight - 130))),
});
function leesMaat(): Maat {
  try {
    const m = JSON.parse(localStorage.getItem('mijninkomen-bij-maat') ?? 'null') as Maat | null;
    if (m && typeof m.b === 'number' && typeof m.h === 'number') return binnen(m);
  } catch {
    /* geen opslag: dan de standaardgrootte */
  }
  return STANDAARD;
}
function bewaarMaat(m: Maat) {
  try {
    localStorage.setItem('mijninkomen-bij-maat', JSON.stringify(m));
  } catch {
    /* geen opslag: niet erg */
  }
}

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
  const [maat, setMaatState] = useState<Maat>(leesMaat);
  const sleep = useRef<{ x: number; y: number; m: Maat; richting: 'b' | 'h' | 'beide' } | null>(null);
  const isGroot = maat.b > STANDAARD.b + 40 || maat.h > STANDAARD.h + 40;

  function setMaat(m: Maat) {
    const nieuw = binnen(m);
    setMaatState(nieuw);
    bewaarMaat(nieuw);
  }

  // Slepen aan het hoekje linksboven: naar links en omhoog = groter (het paneel staat rechtsonder vast)
  function begin(e: PointerEvent<HTMLElement>, richting: 'b' | 'h' | 'beide') {
    sleep.current = { x: e.clientX, y: e.clientY, m: maat, richting };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function beweeg(e: PointerEvent<HTMLElement>) {
    const s = sleep.current;
    if (!s) return;
    setMaat({
      b: s.richting === 'h' ? s.m.b : s.m.b + (s.x - e.clientX),
      h: s.richting === 'b' ? s.m.h : s.m.h + (s.y - e.clientY),
    });
  }
  function einde() {
    sleep.current = null;
  }
  // Met het toetsenbord: pijltjes links/omhoog = groter, rechts/omlaag = kleiner
  function toets(e: KeyboardEvent<HTMLButtonElement>) {
    const stap = 40;
    const d: Record<string, Partial<Maat>> = {
      ArrowLeft: { b: maat.b + stap },
      ArrowRight: { b: maat.b - stap },
      ArrowUp: { h: maat.h + stap },
      ArrowDown: { h: maat.h - stap },
    };
    if (!d[e.key]) return;
    e.preventDefault();
    setMaat({ ...maat, ...d[e.key] });
  }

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
          style={{ width: maat.b, height: maat.h }}
          role="dialog"
          aria-labelledby="bij-kop"
          onKeyDown={(e) => {
            if (e.key === 'Escape') sluit();
          }}
        >
          {/* Uitrekken zoals een venster: linkerrand, bovenrand, of het hoekje linksboven (ook met pijltjestoetsen) */}
          <span className="mijninkomen-bij__rand mijninkomen-bij__rand--links" aria-hidden="true" onPointerDown={(e) => begin(e, 'b')} onPointerMove={beweeg} onPointerUp={einde} onPointerCancel={einde} />
          <span className="mijninkomen-bij__rand mijninkomen-bij__rand--boven" aria-hidden="true" onPointerDown={(e) => begin(e, 'h')} onPointerMove={beweeg} onPointerUp={einde} onPointerCancel={einde} />
          <button
            type="button"
            className="mijninkomen-bij__rand mijninkomen-bij__rand--hoek"
            aria-label="Grootte van Bij aanpassen. Gebruik de pijltjestoetsen."
            onPointerDown={(e) => begin(e, 'beide')}
            onPointerMove={beweeg}
            onPointerUp={einde}
            onPointerCancel={einde}
            onKeyDown={toets}
          />
          <div className="mijninkomen-bij__kop">
            <BijFiguur grootte={36} />
            <div>
              <h2 id="bij-kop">Bij</h2>
              <p>Assistent van MijnInkomen</p>
            </div>
            {/* Icoonknoppen: een schermlezer hoort wat ze doen ("Bij groter maken", "Bij sluiten") */}
            <div className="mijninkomen-bij__knoppen">
              <button
                type="button"
                className="mijninkomen-bij__icoonknop"
                aria-label={isGroot ? 'Bij kleiner maken' : 'Bij groter maken'}
                title={isGroot ? 'Kleiner maken' : 'Groter maken'}
                onClick={() => setMaat(isGroot ? STANDAARD : GROOT())}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {isGroot ? (
                    <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
                  ) : (
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  )}
                </svg>
              </button>
              <button type="button" className="mijninkomen-bij__icoonknop" aria-label="Bij sluiten" title="Sluiten" onClick={sluit}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          {/* Eerlijk zijn: dit is een voorbeeld, geen werkende AI (kort gehouden) */}
          <p className="mijninkomen-bij__uitleg">Prototype: Bij is nog geen werkende AI en antwoordt met vaste regels.</p>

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
                      {b.antwoord!.links.map((l) =>
                        // De rondleiding is geen pagina maar een actie: een knop die hem start
                        // "actie:uitleg:roadmap" start de uitleg van één onderdeel
                        l.href.startsWith('actie:') ? (
                          <button
                            key={l.href}
                            type="button"
                            className="mijninkomen-bij__actie"
                            onClick={() => {
                              setOpen(false);
                              if (l.href === 'actie:rondleiding') startRondleiding();
                              else startUitleg(l.href.replace('actie:uitleg:', ''));
                            }}
                          >
                            {l.tekst}
                          </button>
                        ) : (
                          <a key={l.href} href={l.href}>
                            {l.tekst}
                          </a>
                        ),
                      )}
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
        aria-controls={open ? 'bij-paneel' : undefined}
        onClick={() => (open ? sluit() : setOpen(true))}
      >
        <BijFiguur grootte={44} />
        <span className="mijninkomen-visually-hidden">{open ? 'Bij sluiten' : 'Vraag het Bij, de assistent'}</span>
      </button>
    </div>
  );
}
