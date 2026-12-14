/**
 * NIVEAU 2 › Hulp (review 10 december, idee Isabella)
 * Geen lange handleiding, maar hulp waar je hem nodig hebt. De pagina volgt het zijmenu:
 * dezelfde onderdelen, namen en iconen, zodat je meteen herkent wat je niet snapt.
 * Per onderdeel kies je "Ik snap … niet" (Bij legt het hele onderdeel uit) of één pagina daarvan.
 * Bovenaan kun je ook de hele rondleiding starten.
 *
 * TEMPLATE voor MijnInkomen: bij elk onderdeel staat een lege plek voor een uitlegvideo.
 * Die video's maakt MijnInkomen zelf. Een video krijgt altijd ondertiteling en een uitgeschreven tekst (WCAG 1.2).
 *
 * Toegankelijkheid: elk onderdeel heeft een kop; de knoppen zeggen wat er gebeurt ("Leg Actielijst uit").
 */
import { Button } from '@nl-design-system-candidate/button-react/css';
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { useEffect } from 'react';
import { begrippen } from '../../content/begrippen';
import { hulp, hulpOnderdelen } from '../../content/hulp';
import { BijFiguur } from './Bij';
import { CommunityPagina, menuIconen } from './CommunityPagina';
import { startRondleiding, startUitleg } from './rondleidingStappen';

export function HulpPagina() {
  // Kom je via "Alle woorden" (#woordenlijst)? Dan meteen naar de woordenlijst, met de focus erop
  useEffect(() => {
    if (window.location.hash !== '#woordenlijst') return;
    const kop = document.getElementById('h-woordenlijst');
    kop?.scrollIntoView();
    kop?.setAttribute('tabindex', '-1');
    kop?.focus({ preventScroll: true });
  }, []);

  return (
    <CommunityPagina onderdeel="Hulp" titel={hulp.titel} tekst={hulp.tekst}>
      {/* De hele rondleiding */}
      <section className="mijninkomen-home__vak mijninkomen-hulp__rondleiding" aria-labelledby="h-rondleiding">
        <BijFiguur grootte={56} />
        <div>
          <Heading level={2} appearance="level-4" id="h-rondleiding">{hulp.rondleidingTitel}</Heading>
          <p>{hulp.rondleidingTekst}</p>
        </div>
        <Button purpose="secondary" onClick={startRondleiding}>
          {hulp.rondleiding}
        </Button>
      </section>

      {/* Per onderdeel uit het menu: alles van het onderdeel, of één pagina.
          Rustig gehouden: de bij staat alleen bovenaan en rechtsonder, de keuzes zijn kleine knoppen. */}
      <ul className="mijninkomen-hulp__raster">
        {hulpOnderdelen.map((o) => (
          <li key={o.sleutel} className="mijninkomen-home__vak mijninkomen-hulp__kaart">
            <div className="mijninkomen-hulp__kop">
              <span className="mijninkomen-hulp__icoon">{menuIconen[o.href]}</span>
              <Heading level={2} appearance="level-4">{o.label}</Heading>
            </div>
            <p>{o.wat}</p>
            <p className="mijninkomen-hulp__vraag" id={`hulp-${o.href}`}>{hulp.kies}</p>
            <ul className="mijninkomen-hulp__keuzes" aria-labelledby={`hulp-${o.href}`}>
              {o.paginas.length > 1 && (
                <li>
                  <button
                    type="button"
                    className="mijninkomen-hulp__keuze mijninkomen-hulp__keuze--alles"
                    aria-label={`Leg alles van ${o.label} uit`}
                    onClick={() => startUitleg(`onderdeel:${o.href}`)}
                  >
                    Alles
                  </button>
                </li>
              )}
              {o.paginas.map((p) => (
                <li key={p.href}>
                  <button type="button" className="mijninkomen-hulp__keuze" aria-label={`Leg ${p.label} uit`} onClick={() => startUitleg(`pagina:${p.href}`)}>
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
            {/* Lege plek voor een uitlegvideo (template voor MijnInkomen) */}
            <p className="mijninkomen-hulp__video">{hulp.videoPlek}</p>
          </li>
        ))}

        {/* Bij staat niet in het menu, maar krijgt ook uitleg */}
        <li className="mijninkomen-home__vak mijninkomen-hulp__kaart">
          <div className="mijninkomen-hulp__kop">
            <span className="mijninkomen-hulp__icoon" aria-hidden="true">?</span>
            <Heading level={2} appearance="level-4">Bij, de assistent</Heading>
          </div>
          <p>Snel iets opzoeken, zoals je deadlines of een contactpersoon.</p>
          <p className="mijninkomen-hulp__vraag" id="hulp-bij">{hulp.kies}</p>
          <ul className="mijninkomen-hulp__keuzes" aria-labelledby="hulp-bij">
            <li>
              <button type="button" className="mijninkomen-hulp__keuze" aria-label="Leg Bij uit" onClick={() => startUitleg('bij')}>
                Bij
              </button>
            </li>
          </ul>
          <p className="mijninkomen-hulp__video">{hulp.videoPlek}</p>
        </li>
      </ul>

      {/* Woordenlijst: alle moeilijke woorden in gewone taal (B1) */}
      <section id="woordenlijst" className="mijninkomen-home__vak mijninkomen-hulp__woorden" aria-labelledby="h-woordenlijst">
        <Heading level={2} appearance="level-3" id="h-woordenlijst">Woordenlijst</Heading>
        <p>Woorden met een stippellijn kun je aanklikken voor uitleg. Hier staan ze allemaal.</p>
        <dl>
          {begrippen.map((b) => (
            <div key={b.woord}>
              <dt>{b.woord}</dt>
              <dd>{b.uitleg}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mijninkomen-hulp__template" role="note">
        {hulp.template}
      </p>
    </CommunityPagina>
  );
}
