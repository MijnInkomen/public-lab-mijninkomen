/**
 * Begrip: een moeilijk woord met een uitleg in gewone taal (B1).
 * Het woord heeft een stippellijn. Klik je erop (of Enter/spatie), dan opent er een klein
 * uitlegvakje onder. Esc of nog een keer klikken sluit het.
 *
 * Toegankelijkheid (patroon "disclosure"): het woord is een knop met aria-expanded en aria-controls,
 * dus een schermlezer zegt "epic, knop, samengevouwen". De uitleg staat direct na de knop in de
 * leesvolgorde. Het werkt met muis en toetsenbord, en niet alleen bij hoveren (WCAG 1.4.13).
 * Dichtdoen: nog een keer klikken, Esc, ergens anders op het scherm klikken, of met Tab verder gaan.
 *
 * metBegrippen(tekst) zet automatisch een Begrip om de eerste keer dat een woord uit de woordenlijst
 * in een tekst voorkomt.
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { begrippen, type Begrip as BegripType } from '../../content/begrippen';
import './Begrip.css';

export function Begrip({ begrip, children, zonderLijst = false }: { begrip: BegripType; children: ReactNode; zonderLijst?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const uitlegRef = useRef<HTMLSpanElement>(null);
  const begripRef = useRef<HTMLSpanElement>(null);

  // Klik je ergens anders op het scherm, of ga je met Tab naar iets anders? Dan gaat de uitleg dicht
  useEffect(() => {
    if (!open) return;
    const buiten = (e: Event) => {
      if (!begripRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', buiten);
    document.addEventListener('focusin', buiten);
    return () => {
      document.removeEventListener('pointerdown', buiten);
      document.removeEventListener('focusin', buiten);
    };
  }, [open]);

  // Past het vakje niet op het scherm? Schuif het naar links, zodat je alles kunt lezen (WCAG 1.4.10)
  useLayoutEffect(() => {
    const el = uitlegRef.current;
    if (!open || !el) return;
    el.style.left = '0px';
    const r = el.getBoundingClientRect();
    const over = r.right - (window.innerWidth - 16);
    if (over > 0) el.style.left = `${-over}px`;
  }, [open]);

  return (
    <span ref={begripRef} className="mijninkomen-begrip" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button type="button" className="mijninkomen-begrip__woord" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {children}
      </button>
      <span id={id} ref={uitlegRef} className="mijninkomen-begrip__uitleg" hidden={!open}>
        <strong>{begrip.woord}:</strong> {begrip.uitleg}
        {/* De woordenlijst staat op niveau 2; op de openbare website (niveau 1) geen link ernaartoe */}
        {!zonderLijst && (
          <>
            {' '}
            <a href="/community/hulp#woordenlijst">Alle woorden</a>
          </>
        )}
      </span>
    </span>
  );
}

/** Zet in een tekst de woorden uit de woordenlijst om in een Begrip (elk woord één keer) */
export function metBegrippen(tekst: string): ReactNode {
  const vormen = begrippen
    .flatMap((b) => b.vormen.map((v) => ({ v, b })))
    .sort((a, b) => b.v.length - a.v.length);
  // Niet midden in een samengesteld woord (zoals "MijnInkomen-community"): geen letter of streepje ervoor
  const patroon = new RegExp(`(?<![\\p{L}-])(${vormen.map((x) => x.v).join('|')})(?![\\p{L}-])`, 'giu');
  const gehad = new Set<string>();
  const delen: ReactNode[] = [];
  let vanaf = 0;
  for (const m of tekst.matchAll(patroon)) {
    const gevonden = vormen.find((x) => x.v === m[0].toLowerCase());
    if (!gevonden || gehad.has(gevonden.b.woord)) continue;
    gehad.add(gevonden.b.woord);
    delen.push(tekst.slice(vanaf, m.index));
    delen.push(
      <Begrip key={m.index} begrip={gevonden.b}>
        {m[0]}
      </Begrip>,
    );
    vanaf = (m.index ?? 0) + m[0].length;
  }
  if (!delen.length) return tekst;
  delen.push(tekst.slice(vanaf));
  return delen;
}
