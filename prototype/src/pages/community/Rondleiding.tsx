/**
 * Rondleiding en uitleg: een kaartje dat je stap voor stap langs de pagina's leidt
 * (zie rondleidingStappen.ts). Het werkt voor de hele rondleiding én voor de uitleg van één
 * onderdeel ("Ik snap de roadmap niet" op de pagina Hulp, of via Bij).
 * Het onderdeel waar de stap over gaat, krijgt een groene rand en schuift in beeld.
 *
 * Stoppen (review 10 december): met het kruisje rechtsboven of Esc. Je krijgt eerst de vraag
 * "Weet je zeker dat je wilt stoppen?", zodat je niet per ongeluk stopt. Je kunt dan ook gewoon verder.
 *
 * Toegankelijkheid:
 * - Het kaartje is een dialoogvenster dat de pagina niet blokkeert (je kunt gewoon verder klikken).
 * - Bij elke stap gaat de focus naar de titel, zodat een schermlezer de uitleg voorleest.
 * - Het kruisje heeft een tekst voor schermlezers: "Rondleiding stoppen".
 * - "Stap 2 van 4" staat er in tekst bij. De groene rand is extra: de uitleg zegt ook in woorden waar je moet kijken.
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { useEffect, useRef } from 'react';
import { navigeer, useHuidigPad, zoekParams } from '../../navigatie';
import { BijFiguur } from './Bij';
import { doorgaan, naarStap, startRondleiding, stopRondleiding, useRondleiding, vraagRondleiding, vraagStoppen } from './rondleidingStappen';

/** Het kruisje rechtsboven */
function Sluiten({ label }: { label: string }) {
  return (
    <button type="button" className="mijninkomen-rondleiding__sluit" aria-label={label} onClick={vraagStoppen}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  );
}

export function Rondleiding() {
  const { reeks, naam, stap, stoppen } = useRondleiding();
  const pad = useHuidigPad();
  const kopRef = useRef<HTMLHeadingElement>(null);
  const isUitleg = naam !== 'Rondleiding';

  // Starten via het adres: ?eerste=ja (voor het eerst ingelogd) of ?rondleiding=start (via Bij)
  useEffect(() => {
    const zoek = zoekParams();
    if (zoek.get('eerste') === 'ja') vraagRondleiding();
    else if (zoek.get('rondleiding') === 'start') startRondleiding();
    else return;
    if (window.location.search) window.history.replaceState({}, '', window.location.pathname);
  }, [pad]);

  // Naar de pagina van de stap, het onderdeel in beeld en met een rand, en de focus op de titel
  useEffect(() => {
    if (stap === null) return;
    const s = stap >= 0 ? reeks[stap] : null;
    if (s && s.href !== pad) {
      navigeer(s.href);
      return;
    }
    const doel = s?.doel ? document.querySelector<HTMLElement>(s.doel) : null;
    const blok = doel?.closest('section') && s?.doel?.startsWith('#') ? (doel.closest('section') as HTMLElement) : doel;
    blok?.classList.add('mijninkomen-rondleiding__doel');
    blok?.scrollIntoView({ block: 'center' });
    requestAnimationFrame(() => kopRef.current?.focus({ preventScroll: true }));
    return () => blok?.classList.remove('mijninkomen-rondleiding__doel');
  }, [stap, pad, reeks]);

  // Na "Nee, ga verder" weer de focus op de titel
  useEffect(() => {
    requestAnimationFrame(() => kopRef.current?.focus({ preventScroll: true }));
  }, [stoppen]);

  if (stap === null) return null;
  const esc = (e: React.KeyboardEvent) => e.key === 'Escape' && (stoppen ? doorgaan() : vraagStoppen());

  // Weet je het zeker?
  if (stoppen) {
    return (
      <section className="mijninkomen-rondleiding" role="alertdialog" aria-labelledby="rl-kop" aria-describedby="rl-tekst" onKeyDown={esc}>
        <h2 id="rl-kop" ref={kopRef} tabIndex={-1}>
          Weet je zeker dat je wilt stoppen?
        </h2>
        <p id="rl-tekst">Je kunt {isUitleg ? 'de uitleg' : 'de rondleiding'} altijd opnieuw starten bij Hulp, onderaan in het menu, of via Bij.</p>
        <div className="mijninkomen-button-group">
          <Button purpose="secondary" onClick={doorgaan}>
            Nee, ga verder
          </Button>
          <Button purpose="primary" onClick={stopRondleiding}>
            Ja, stoppen
          </Button>
        </div>
      </section>
    );
  }

  // De vraag bij de eerste keer inloggen
  if (stap === -1) {
    return (
      <section className="mijninkomen-rondleiding" role="dialog" aria-labelledby="rl-kop" onKeyDown={(e) => e.key === 'Escape' && stopRondleiding()}>
        <div className="mijninkomen-rondleiding__bij">
          <BijFiguur grootte={48} />
        </div>
        <h2 id="rl-kop" ref={kopRef} tabIndex={-1}>
          Welkom in de communityomgeving!
        </h2>
        <p>Je bent hier voor het eerst. Wil je een korte rondleiding? Ik laat je in een paar stappen zien wat je waar vindt.</p>
        <div className="mijninkomen-button-group">
          <Button purpose="primary" onClick={startRondleiding}>
            Ja, start de rondleiding
          </Button>
          <Button purpose="subtle" onClick={stopRondleiding}>
            Nee, ik kijk zelf rond
          </Button>
        </div>
      </section>
    );
  }

  const s = reeks[stap];
  const laatste = stap === reeks.length - 1;
  return (
    <section className="mijninkomen-rondleiding" role="dialog" aria-labelledby="rl-kop" aria-describedby="rl-tekst" onKeyDown={esc}>
      <Sluiten label={isUitleg ? 'Uitleg stoppen' : 'Rondleiding stoppen'} />
      <p className="mijninkomen-rondleiding__teller">
        {isUitleg && (
          <span className="mijninkomen-rondleiding__uitleg">
            <BijFiguur grootte={22} /> Uitleg ·{' '}
          </span>
        )}
        Stap {stap + 1} van {reeks.length}
      </p>
      {/* Voortgang als balkje (de teller hierboven zegt het in woorden) */}
      <div className="mijninkomen-rondleiding__balk" aria-hidden="true">
        <span style={{ width: `${((stap + 1) / reeks.length) * 100}%` }} />
      </div>
      <h2 id="rl-kop" ref={kopRef} tabIndex={-1}>
        {s.titel}
      </h2>
      <p id="rl-tekst">{s.tekst}</p>
      <div className="mijninkomen-button-group">
        {stap > 0 && (
          <Button purpose="secondary" onClick={() => naarStap(stap - 1)}>
            Vorige
          </Button>
        )}
        <Button purpose="primary" onClick={() => (laatste ? stopRondleiding() : naarStap(stap + 1))}>
          {laatste ? 'Klaar' : 'Volgende'}
        </Button>
      </div>
    </section>
  );
}
