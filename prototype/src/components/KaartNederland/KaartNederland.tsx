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
import { provincies } from '../../content/provincies';
import { Begrip } from '../Begrip/Begrip';
import './KaartNederland.css';

// Omrekenen van lengte- en breedtegraad naar een plek op de kaart (eenvoudige projectie)
const SCHAAL = 100;
export const x = (lon: number) => (lon - 3.3) * SCHAAL * 0.616;
export const y = (lat: number) => (53.6 - lat) * SCHAAL;

// De provincies (december): echte grenzen, vereenvoudigd (bron: cartomap, CBS/PDOK)
export const provinciePad = (ring: string) =>
  `M${ring
    .split(' ')
    .map((p) => {
      const [lo, la] = p.split(',').map(Number);
      return `${x(lo / 100).toFixed(1)},${y(la / 100).toFixed(1)}`;
    })
    .join(' L')} Z`;

/** Per rol: een kleur en een vorm */
const stijl: Record<KaartRol, { klasse: string; vorm: 'rond' | 'vierkant' | 'ruit' | 'open' }> = {
  'Meefinancierende stad': { klasse: 'mi-kaart--groen', vorm: 'rond' },
  'Gebruikende gemeente': { klasse: 'mi-kaart--blauw', vorm: 'vierkant' },
  'Kandidaat-lid': { klasse: 'mi-kaart--geel', vorm: 'ruit' },
  'In aantocht': { klasse: 'mi-kaart--grijs', vorm: 'open' },
};
// In de legenda alleen de rollen die op de kaart staan
const rollen = (Object.keys(stijl) as KaartRol[]).filter((r) => kaartGemeenten.some((g) => g.rol === r));

/** Het merkje voor een rol, op plek (cx, cy) */
export function Merkje({ rol, cx, cy, r = 7 }: { rol: KaartRol; cx: number; cy: number; r?: number }) {
  const { klasse, vorm } = stijl[rol];
  if (vorm === 'vierkant') return <rect className={klasse} x={cx - r} y={cy - r} width={r * 2} height={r * 2} rx={2} />;
  if (vorm === 'ruit') return <rect className={klasse} x={cx - r * 0.8} y={cy - r * 0.8} width={r * 1.6} height={r * 1.6} transform={`rotate(45 ${cx} ${cy})`} />;
  return <circle className={`${klasse}${vorm === 'open' ? ' mi-kaart--open' : ''}`} cx={cx} cy={cy} r={r} />;
}

/** Uitleg per rol: klik op een rol in de legenda of de tabel (december, feedback Isabella: ruimte-efficiënt) */
type RolUitleg = Partial<Record<KaartRol, string>>;
function Rol({ rol, uitleg }: { rol: KaartRol; uitleg?: RolUitleg }) {
  const tekst = uitleg?.[rol];
  if (!tekst) return <>{rol}</>;
  return (
    <Begrip begrip={{ woord: rol, vormen: [], uitleg: tekst }} zonderLijst>
      {rol}
    </Begrip>
  );
}

export function KaartNederland({ titel, uitleg, onderLegenda }: { titel: string; uitleg?: RolUitleg; onderLegenda?: string }) {
  const beschrijving = `Kaart van Nederland met ${kaartGemeenten.length} gemeenten: ${kaartGemeenten
    .map((g) => `${g.naam} (${g.rol.toLowerCase()})`)
    .join(', ')}. De kaart toont de twaalf provincies. Dezelfde gegevens staan in de tabel.`;
  return (
    <div className="mi-kaart">
      <figure className="mi-kaart__figuur">
        <svg viewBox="-10 -10 270 310" role="img" aria-labelledby="mi-kaart-titel mi-kaart-desc">
          <title id="mi-kaart-titel">{titel}</title>
          <desc id="mi-kaart-desc">{beschrijving}</desc>
          {Object.entries(provincies).map(([naam, delen]) =>
            delen.map((ring, k) => <path key={`${naam}-${k}`} className="mi-kaart__provincie" d={provinciePad(ring)} />),
          )}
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
                <Rol rol={r} uitleg={uitleg} />
              </li>
            ))}
          </ul>
          {onderLegenda && <p className="mi-kaart__onder">{onderLegenda}</p>}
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
                    <Rol rol={g.rol} uitleg={uitleg} />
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
