/**
 * Van idee tot inwoner (review 9 december: het platform unieker maken)
 * Laat zien welke weg een initiatief aflegt: gemeld → beoordeeld → op de roadmap →
 * in ontwikkeling → live bij inwoners. Zo zie je dat meedenken iets oplevert.
 *
 * Toegankelijkheid: een lijst met stappen; de huidige stap heeft aria-current="step"
 * en een schermlezer hoort "Stap 3 van 5". Gedaan, nu en nog niet zie je aan de vorm
 * (vinkje, gevuld bolletje, leeg bolletje), niet alleen aan de kleur (WCAG 1.4.1).
 */
import type { Beoordeling, IdeeFase } from '../../content/community';

const stappen = ['Gemeld', 'Beoordeeld', 'Op de roadmap', 'In ontwikkeling', 'Live bij inwoners'];

/** Op welke stap staat het initiatief? (0 = Gemeld … 4 = Live bij inwoners) */
function stapVan(status: Beoordeling, fase?: IdeeFase) {
  if (status === 'Ingediend') return 0;
  if (status === 'In beoordeling') return 1;
  if (fase === 'Live') return 4;
  if (fase === 'In ontwikkeling') return 3;
  return 2;
}

export function IdeePad({ status, fase }: { status: Beoordeling; fase?: IdeeFase }) {
  if (status === 'Afgewezen') {
    return <p className="mijninkomen-ideepad__af">Niet op de roadmap gezet na beoordeling</p>;
  }
  const nu = stapVan(status, fase);
  return (
    <div className="mijninkomen-ideepad__vak">
    <ol className="mijninkomen-ideepad" aria-label={`Van idee tot inwoner: stap ${nu + 1} van ${stappen.length}, ${stappen[nu]}`}>
      {stappen.map((s, i) => (
        <li
          key={s}
          className={`mijninkomen-ideepad__stap${i < nu ? ' mijninkomen-ideepad__stap--klaar' : i === nu ? ' mijninkomen-ideepad__stap--nu' : ''}`}
          aria-current={i === nu ? 'step' : undefined}
        >
          <span className="mijninkomen-ideepad__punt" aria-hidden="true">
            {i < nu ? '✓' : ''}
          </span>
          <span className="mijninkomen-ideepad__naam">{s}</span>
        </li>
      ))}
    </ol>
    {/* De stap van nu als woord onder de bolletjes (past in een smalle kolom). Een schermlezer
        hoort de stappen al in de lijst, dus dit woord is alleen voor het oog. */}
    <span className="mijninkomen-ideepad__label" aria-hidden="true">{stappen[nu]}</span>
    </div>
  );
}
