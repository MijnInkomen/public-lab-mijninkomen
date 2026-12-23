/**
 * ORGANISATIESCHEMA (survey december, José: "een plaatje waarin de organisatie visueel uitgebeeld staat")
 * Laat zien hoe de samenwerking is georganiseerd: stuurgroep, programmateam, teams en de community
 * (bron: Governance MijnInkomen, concept 0.9, april 2026),
 * met welke gemeente welke rol heeft. Gebruikt op niveau 1 (Hoe werken we samen?) en niveau 2 (Rollen en contactpersonen).
 *
 * Toegankelijkheid: het schema is gewone HTML (koppen, tekst en lijsten), geen plaatje.
 * Een schermlezer leest het van boven naar beneden, in dezelfde volgorde als je het ziet.
 * De lijntjes zijn alleen versiering (aria-hidden). Inzoomen en grotere tekst werken gewoon.
 */
import { kaartGemeenten, type KaartRol } from '../../content/gemeenten';
import { samenwerken } from '../../content/meer-weten';
import './OrganisatieSchema.css';

const rolVolgorde: { rol: KaartRol; meervoud: string }[] = [
  { rol: 'Meefinancierende stad', meervoud: 'Meefinancierende steden' },
  { rol: 'Gebruikende gemeente', meervoud: 'Gebruikende gemeenten' },
  { rol: 'Kandidaat-lid', meervoud: 'Kandidaat-leden' },
  { rol: 'In aantocht', meervoud: 'In aantocht' },
];

const G = { donker: '#174c39', groen: '#216b50', licht: '#e6f0ec', zeerLicht: '#f2f7f4', lijn: '#9dbfb1', tekst: '#1f2a26', grijs: '#4a5752' };

/** Klein icoon: mensen (stuurgroep, programmateam, community) of een takenlijst (uitvoering) */
function BeeldIcoon({ x, y, soort, kleur }: { x: number; y: number; soort: 'mensen' | 'taak'; kleur: string }) {
  const p = { fill: 'none', stroke: kleur, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return soort === 'mensen' ? (
    <g transform={`translate(${x} ${y})`} {...p}>
      <circle cx="8" cy="6" r="3.2" />
      <path d="M2 18c0-3.5 2.7-6 6-6s6 2.5 6 6" />
      <circle cx="17" cy="7" r="2.6" />
      <path d="M15.5 12.3c2.8-.3 5.5 1.8 5.5 5.2" />
    </g>
  ) : (
    <g transform={`translate(${x} ${y})`} {...p}>
      <rect x="4" y="3" width="14" height="17" rx="2" />
      <path d="M8 3V1.5h6V3" />
      <path d="M7.5 10l2 2 4-4M7.5 16h7" />
    </g>
  );
}

/** Een blok in het organogram (alleen beeld; dezelfde tekst staat in de lijst eronder) */
function Blok({ x, y, b, h, titel, sub, soort }: { x: number; y: number; b: number; h: number; titel: string; sub: string[]; soort: 'stuur' | 'regie' | 'team' | 'community' }) {
  const vul = soort === 'stuur' ? G.donker : soort === 'regie' ? G.groen : soort === 'team' ? G.licht : G.zeerLicht;
  const wit = soort === 'stuur' || soort === 'regie';
  const midden = x + b / 2;
  const start = y + h / 2 - (sub.length * 17) / 2 + 2;
  return (
    <g>
      <rect x={x} y={y} width={b} height={h} rx={12} fill={vul} stroke={soort === 'community' ? G.groen : soort === 'team' ? G.lijn : vul} strokeWidth={1.5} strokeDasharray={soort === 'community' ? '6 5' : undefined} />
      {soort !== 'team' && <BeeldIcoon x={x + 14} y={y + 12} soort="mensen" kleur={wit ? '#fff' : G.groen} />}
      <text x={midden} y={start} textAnchor="middle" fontSize={18} fontWeight={700} fill={wit ? '#fff' : G.donker}>{titel}</text>
      {sub.map((r, k) => (
        <text key={r} x={midden} y={start + 20 + k * 17} textAnchor="middle" fontSize={14} fill={wit ? '#fff' : G.grijs}>{r}</text>
      ))}
    </g>
  );
}

/** Een klein label op een lijn */
function Pil({ x, y, tekst }: { x: number; y: number; tekst: string }) {
  const b = tekst.length * 7.2 + 18;
  return (
    <g>
      <rect x={x - b / 2} y={y - 11} width={b} height={22} rx={11} fill="#fff" stroke={G.lijn} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12.5} fill={G.donker}>{tekst}</text>
    </g>
  );
}

/**
 * Het organogram (december, idee Isabella): stuurgroep en community bovenaan, het programmateam in het midden,
 * de drie teams samen in het vak Uitvoering eronder (één pijl omlaag, één stippellijn omhoog).
 * Een icoon met mensen = een groep mensen; een takenlijst = uitvoering. Doorgetrokken pijlen = besluiten en opdrachten (omlaag), stippellijnen = input en advies (omhoog).
 * Alleen beeld (aria-hidden): de volledige tekst staat in de lijst "Wat doet elke laag?" eronder.
 */
function Organogram() {
  const lijn = { fill: 'none', stroke: G.groen, strokeWidth: 2 } as const;
  const stip = { fill: 'none', stroke: G.groen, strokeWidth: 2, strokeDasharray: '5 5' } as const;
  return (
    <svg className="mi-org__beeld" viewBox="0 0 900 484" aria-hidden="true" focusable="false">
      <defs>
        <marker id="mi-org-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill={G.groen} />
        </marker>
      </defs>
      {/* Stuurgroep → programmateam: besluiten (omlaag) */}
      <path d="M310 100 V140 H410 V186" {...lijn} markerEnd="url(#mi-org-pijl)" />
      <Pil x={360} y={140} tekst="Besluiten" />
      {/* Programmateam → stuurgroep: advies (omhoog) */}
      <path d="M360 190 V172 H220 V104" {...stip} markerEnd="url(#mi-org-pijl)" />
      {/* Community → programmateam: input */}
      <path d="M635 100 V145 H500 V186" {...stip} markerEnd="url(#mi-org-pijl)" />
      <Pil x={575} y={145} tekst="Input" />
      <Pil x={270} y={172} tekst="Advies" />
      {/* Programmateam → uitvoering: één pijl omlaag (opdrachten). Uitvoering → programmateam: één stippellijn omhoog (input). */}
      <path d="M425 272 V324" {...lijn} markerEnd="url(#mi-org-pijl)" />
      <path d="M475 328 V276" {...stip} markerEnd="url(#mi-org-pijl)" />
      <Pil x={518} y={300} tekst="Input" />
      {/* De drie teams samen in één vak: de uitvoering */}
      <rect x={40} y={328} width={820} height={140} rx={14} fill="#fafcfb" stroke={G.lijn} strokeWidth={1.5} />
      <BeeldIcoon x={58} y={340} soort="taak" kleur={G.groen} />
      <text x={86} y={357} fontSize={15} fontWeight={700} fill={G.donker}>Uitvoering</text>

      <Blok x={150} y={20} b={260} h={80} titel="Stuurgroep" sub={['Beslist en financiert']} soort="stuur" />
      <Blok x={500} y={20} b={270} h={80} titel="Community" sub={['Gemeenten, leveranciers', 'en landelijke partijen']} soort="community" />
      <Blok x={320} y={190} b={260} h={82} titel="Programmateam" sub={['Regie en samenhang']} soort="regie" />
      <Blok x={60} y={374} b={250} h={76} titel="Analyse" sub={['Wat en waarom']} soort="team" />
      <Blok x={325} y={374} b={250} h={76} titel="Ontwerp en realisatie" sub={['Hoe']} soort="team" />
      <Blok x={590} y={374} b={250} h={76} titel="Implementatie" sub={['In gebruik nemen']} soort="team" />
    </svg>
  );
}

function SleutelIcoon({ soort }: { soort: 'mensen' | 'taak' }) {
  return (
    <svg className="mi-org__sleutel-icoon" viewBox="0 0 22 22" width="20" height="20" aria-hidden="true" focusable="false">
      <BeeldIcoon x={0} y={0} soort={soort} kleur={G.groen} />
    </svg>
  );
}

export function OrganisatieSchema({ kopNiveau = 3 }: { kopNiveau?: 3 | 4 }) {
  const Kop = `h${kopNiveau}` as 'h3' | 'h4';
  const lagen = samenwerken.organisatie;
  // Uitleg per laag als genummerde lijst, dus een schermlezer hoort de volgorde ("1 van 4").
  return (
    <figure className="mi-org" aria-labelledby="mi-org-uitleg">
      {/* Het organogram: op een smal scherm kun je het opzij schuiven (een schema mag dat, WCAG 1.4.10) */}
      <div className="mi-org__beeldvak" role="img" aria-label="Organogram van MijnInkomen. De volledige uitleg staat in de lijst hieronder.">
        <Organogram />
      </div>
      <ul className="mi-org__sleutel" aria-label="Betekenis van de lijnen en iconen">
        <li><span className="mi-org__sleutel-lijn" aria-hidden="true" /> Besluiten en opdrachten (omlaag)</li>
        <li><span className="mi-org__sleutel-lijn mi-org__sleutel-lijn--stip" aria-hidden="true" /> Input en advies (omhoog)</li>
        <li><SleutelIcoon soort="mensen" /> Groep mensen</li>
        <li><SleutelIcoon soort="taak" /> Uitvoering</li>
      </ul>
      <details className="mijninkomen-uitklap mi-org__meer">
        <summary>Wat doet elke laag?</summary>
        {/* December (feedback Isabella): rustige lijst zonder kaarten. Per laag de naam, wat hij doet en één uitleg. */}
        <ol className="mi-org__uitleg-lijst">
          {lagen.map((laag) => (
            <li key={laag.naam}>
              <Kop className="mi-org__naam">
                {laag.naam} <span className="mi-org__functie">{laag.functie}</span>
              </Kop>
              <p className="mi-org__tekst">{laag.tekst}</p>
              {'teams' in laag && laag.teams && (
                <ul className="mi-org__opsom">
                  {laag.teams.map((t) => (
                    <li key={t.naam}>
                      <strong>{t.naam}:</strong> {t.tekst}
                    </li>
                  ))}
                </ul>
              )}
              {laag.naam === 'Community' && (
                <ul className="mi-org__opsom">
                  {rolVolgorde.map(({ rol, meervoud }) => {
                    const namen = kaartGemeenten.filter((g) => g.rol === rol).map((g) => g.naam);
                    if (namen.length === 0) return null;
                    return (
                      <li key={rol}>
                        <strong>{meervoud}:</strong> {namen.join(', ')}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </details>
      <figcaption id="mi-org-uitleg" className="mi-org__uitleg">
        Zo is de samenwerking georganiseerd, van de stuurgroep tot de community. {samenwerken.schemaBron}
      </figcaption>
    </figure>
  );
}
