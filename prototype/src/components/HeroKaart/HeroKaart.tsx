/**
 * Kaart in de banner van de homepage (niveau 1, december, keuze Isabella).
 * In plaats van de foto met het logo: een kaart van Nederland met de gemeenten die samenwerken,
 * verbonden door lijnen. Zo zie je in één blik waar het om gaat: gemeenten bouwen het samen.
 *
 * Toegankelijkheid:
 * - De kaart is een afbeelding met een titel en een beschrijving (role="img").
 * - Onder de kaart staat in woorden wie er meedoet, met dezelfde vorm als op de kaart.
 *   Kleur is dus nooit de enige aanwijzing (WCAG 1.4.1).
 * - De lijnen tekenen zich één keer bij het laden; met "minder beweging" aan staan ze er meteen.
 * Dezelfde gegevens en vormen als de grote kaart bij Meer weten (content/gemeenten.ts).
 */
import { kaartGemeenten, type KaartRol } from '../../content/gemeenten';
import { provincies } from '../../content/provincies';
import { Merkje, provinciePad, x, y } from '../KaartNederland/KaartNederland';
import '../KaartNederland/KaartNederland.css';
import './HeroKaart.css';

const plek = (naam: string) => {
  const g = kaartGemeenten.find((k) => k.naam === naam);
  return g ? { x: x(g.lon), y: y(g.lat) } : undefined;
};

// Het netwerk: wie al samenbouwt is verbonden met een doorgetrokken lijn, wie zich oriënteert met een stippellijn
const lijnen: { van: string; naar: string; los?: boolean }[] = [
  { van: 'Den Haag', naar: 'Utrecht' },
  { van: 'Utrecht', naar: 'Amsterdam' },
  { van: 'Amsterdam', naar: 'Den Haag' },
  { van: 'Utrecht', naar: "'s-Hertogenbosch" },
  { van: 'Amsterdam', naar: 'Lelystad', los: true },
  { van: 'Utrecht', naar: 'Enschede', los: true },
];

// In woorden onder de kaart, met dezelfde vorm als op de kaart
const groepen: { rol: KaartRol; label: string }[] = [
  { rol: 'Meefinancierende stad', label: 'Bouwen samen' },
  { rol: 'Kandidaat-lid', label: 'Doet een pilot' },
  { rol: 'In aantocht', label: 'Oriënteren zich' },
];

export function HeroKaart() {
  const beschrijving = `Kaart van Nederland met de gemeenten die samenwerken aan MijnInkomen, verbonden door lijnen. ${groepen
    .map((gr) => `${gr.label}: ${kaartGemeenten.filter((g) => g.rol === gr.rol).map((g) => g.naam).join(', ')}`)
    .join('. ')}.`;
  return (
    <figure className="mi-heldkaart">
      <svg viewBox="-10 -10 270 310" role="img" aria-labelledby="mi-heldkaart-titel mi-heldkaart-desc">
        <title id="mi-heldkaart-titel">Gemeenten die samenwerken aan MijnInkomen</title>
        <desc id="mi-heldkaart-desc">{beschrijving}</desc>
        {Object.entries(provincies).map(([naam, delen]) =>
          delen.map((ring, k) => <path key={`${naam}-${k}`} className="mi-heldkaart__provincie" d={provinciePad(ring)} />),
        )}
        {lijnen.map((l) => {
          const a = plek(l.van);
          const b = plek(l.naar);
          if (!a || !b) return null;
          return (
            <line
              key={`${l.van}-${l.naar}`}
              className={`mi-heldkaart__lijn${l.los ? ' mi-heldkaart__lijn--los' : ''}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              pathLength={1}
            />
          );
        })}
        {kaartGemeenten.map((g) => {
          const links = g.naam === 'Den Haag';
          // Utrecht en Enschede: de naam onder het merkje, zodat hij niet over een lijn valt
          const onder = g.naam === 'Utrecht' || g.naam === 'Enschede';
          return (
            <g key={g.naam}>
              <Merkje rol={g.rol} cx={x(g.lon)} cy={y(g.lat)} r={8} />
              <text
                className="mi-heldkaart__naam"
                x={x(g.lon) + (onder ? 0 : links ? -12 : 12)}
                y={y(g.lat) + (onder ? 21 : 4)}
                textAnchor={onder ? 'middle' : links ? 'end' : 'start'}
              >
                {g.naam}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <ul className="mi-heldkaart__legenda">
          {groepen.map((gr) => (
            <li key={gr.rol}>
              <svg viewBox="-10 -10 20 20" width="16" height="16" aria-hidden="true">
                <Merkje rol={gr.rol} cx={0} cy={0} r={6} />
              </svg>
              <span>
                <strong>{gr.label}:</strong>{' '}
                {kaartGemeenten
                  .filter((g) => g.rol === gr.rol)
                  .map((g) => g.naam)
                  .join(', ')}
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
