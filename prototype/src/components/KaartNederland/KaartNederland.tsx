/**
 * Kaart van Nederland met de deelnemende gemeenten (niveau 1, december, eigen initiatief Isabella).
 * Links een eenvoudige kaart, rechts dezelfde gegevens in een tabel.
 *
 * Toegankelijkheid:
 * - De kaart is een afbeelding met een korte beschrijving (role="img", <title> en <desc>).
 *   Alle gegevens staan óók in de tabel ernaast; die is voor schermlezers de echte bron.
 * - Elke rol heeft een eigen kleur én een eigen vorm (rondje, vierkant, ruit, open rondje),
 *   zodat je de rollen ook zonder kleur uit elkaar houdt (WCAG 1.4.1). De legenda zegt het in woorden.
 * - De naam van elke gemeente staat als tekst op de kaart.
 * - De kaart schaalt mee en wordt niet afgesneden bij inzoomen (WCAG 1.4.10).
 */
import { kaartGemeenten, type KaartRol } from '../../content/gemeenten';
import './KaartNederland.css';

// Omrekenen van lengte- en breedtegraad naar een plek op de kaart (eenvoudige projectie)
const SCHAAL = 100;
const x = (lon: number) => (lon - 3.3) * SCHAAL * 0.616;
const y = (lat: number) => (53.6 - lat) * SCHAAL;
const pad = (punten: [number, number][]) => `M${punten.map(([lo, la]) => `${x(lo).toFixed(1)},${y(la).toFixed(1)}`).join(' L')} Z`;

// Vereenvoudigde omtrek van Nederland (lengte, breedte), met de Waddeneilanden
const omtrek: [number, number][] = [
  [3.37, 51.37], [3.6, 51.45], [3.7, 51.6], [3.85, 51.72], [4.05, 51.86], [4.12, 51.99], [4.3, 52.13], [4.45, 52.3],
  [4.56, 52.46], [4.62, 52.7], [4.72, 52.95], [5.05, 52.93], [5.35, 53.08], [5.55, 53.25], [5.9, 53.38], [6.3, 53.41],
  [6.8, 53.45], [6.93, 53.33], [7.21, 53.24], [7.21, 53.0], [7.05, 52.65], [6.72, 52.62], [6.7, 52.48], [7.05, 52.4],
  [7.07, 52.24], [6.85, 52.12], [6.72, 51.98], [6.4, 51.86], [6.12, 51.88], [5.95, 51.78], [6.1, 51.65], [6.22, 51.5],
  [6.08, 51.2], [6.0, 51.05], [6.08, 50.9], [6.02, 50.76], [5.7, 50.76], [5.8, 51.0], [5.85, 51.15], [5.55, 51.25],
  [5.1, 51.43], [4.8, 51.48], [4.55, 51.43], [4.4, 51.37], [4.25, 51.37], [3.85, 51.21], [3.53, 51.29],
];
const eilanden: [number, number, number][] = [
  [4.8, 53.08, 9], [5.05, 53.27, 7], [5.38, 53.39, 10], [5.78, 53.45, 9], [6.2, 53.49, 6],
];

/** Per rol: een kleur en een vorm */
const stijl: Record<KaartRol, { klasse: string; vorm: 'rond' | 'vierkant' | 'ruit' | 'open' }> = {
  'Meefinancierende stad': { klasse: 'mi-kaart--groen', vorm: 'rond' },
  'Stapt in': { klasse: 'mi-kaart--blauw', vorm: 'vierkant' },
  Communitylid: { klasse: 'mi-kaart--geel', vorm: 'ruit' },
  'In aantocht': { klasse: 'mi-kaart--grijs', vorm: 'open' },
};
const rollen = Object.keys(stijl) as KaartRol[];

/** Het merkje voor een rol, op plek (cx, cy) */
function Merkje({ rol, cx, cy, r = 7 }: { rol: KaartRol; cx: number; cy: number; r?: number }) {
  const { klasse, vorm } = stijl[rol];
  if (vorm === 'vierkant') return <rect className={klasse} x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={2} />;
  if (vorm === 'ruit') return <rect className={klasse} x={cx - r * 0.8} y={cy - r * 0.8} width={r * 1.6} height={r * 1.6} transform={`rotate(45 ${cx} ${cy})`} />;
  return <circle className={`${klasse}${vorm === 'open' ? ' mi-kaart--open' : ''}`} cx={cx} cy={cy} r={r} />;
}

export function KaartNederland({ titel }: { titel: string }) {
  const beschrijving = `Kaart van Nederland met ${kaartGemeenten.length} gemeenten: ${kaartGemeenten
    .map((g) => `${g.naam} (${g.rol.toLowerCase()})`)
    .join(', ')}. Dezelfde gegevens staan in de tabel.`;
  return (
    <div className="mi-kaart">
      <figure className="mi-kaart__figuur">
        <svg viewBox="-10 -10 270 310" role="img" aria-labelledby="mi-kaart-titel mi-kaart-desc">
          <title id="mi-kaart-titel">{titel}</title>
          <desc id="mi-kaart-desc">{beschrijving}</desc>
          <path className="mi-kaart__land" d={pad(omtrek)} />
          {eilanden.map(([lo, la, b]) => (
            <ellipse key={lo} className="mi-kaart__land" cx={x(lo)} cy={y(la)} rx={b} ry={3} />
          ))}
          {kaartGemeenten.map((g) => {
            const links = g.naam === 'Den Haag' || g.naam === 'Enschede';
            return (
              <g key={g.naam}>
                <Merkje rol={g.rol} cx={x(g.lon)} cy={y(g.lat)} />
                <text
                  className="mi-kaart__naam"
                  x={x(g.lon) + (links ? -11 : 11)}
                  y={y(g.lat) + 4}
                  textAnchor={links ? 'end' : 'start'}
                >
                  {g.naam}
                </text>
              </g>
            );
          })}
        </svg>
        {/* Legenda: vorm, kleur en de rol in woorden */}
        <figcaption>
          <ul className="mi-kaart__legenda">
            {rollen.map((r) => (
              <li key={r}>
                <svg viewBox="-9 -9 18 18" width="18" height="18" aria-hidden="true">
                  <Merkje rol={r} cx={0} cy={0} r={6} />
                </svg>
                {r}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>

      {/* Dezelfde gegevens in een tabel: de bron voor schermlezers en voor wie liever leest */}
      <div className="mi-kaart__tabel" role="region" aria-label={`${titel}, als tabel`} tabIndex={0}>
        <table>
          <caption>Deelnemende gemeenten en hun rol</caption>
          <thead>
            <tr>
              <th scope="col">Gemeente</th>
              <th scope="col">Rol</th>
              <th scope="col">Wat doet de gemeente</th>
            </tr>
          </thead>
          <tbody>
            {kaartGemeenten.map((g) => (
              <tr key={g.naam}>
                <th scope="row">{g.naam}</th>
                <td>
                  <span className="mi-kaart__rol">
                    <svg viewBox="-9 -9 18 18" width="16" height="16" aria-hidden="true">
                      <Merkje rol={g.rol} cx={0} cy={0} r={6} />
                    </svg>
                    {g.rol}
                  </span>
                </td>
                <td>{g.wat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
