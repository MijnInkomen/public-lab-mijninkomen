/**
 * ORGANISATIESCHEMA (survey december, José: "een plaatje waarin de organisatie visueel uitgebeeld staat")
 * Laat zien hoe de samenwerking is georganiseerd: stuurgroep, programmateam, werkgroepen en de community,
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

export function OrganisatieSchema({ kopNiveau = 3 }: { kopNiveau?: 3 | 4 }) {
  const Kop = `h${kopNiveau}` as 'h3' | 'h4';
  const [stuurgroep, programmateam, werkgroepen, community] = samenwerken.organisatie;
  const lijn = <div className="mi-org__lijn" aria-hidden="true" />;
  return (
    <figure className="mi-org" aria-labelledby="mi-org-uitleg">
      <div className="mi-org__blok mi-org__blok--stuur">
        <Kop className="mi-org__naam">{stuurgroep.naam}</Kop>
        <p>{stuurgroep.tekst}</p>
      </div>
      {lijn}
      <div className="mi-org__blok">
        <Kop className="mi-org__naam">{programmateam.naam}</Kop>
        <p>{programmateam.tekst}</p>
      </div>
      {lijn}
      <div className="mi-org__blok">
        <Kop className="mi-org__naam">{werkgroepen.naam}</Kop>
        <p>{werkgroepen.tekst}</p>
      </div>
      {lijn}
      <div className="mi-org__blok mi-org__blok--community">
        <Kop className="mi-org__naam">{community.naam}</Kop>
        <p>{community.tekst}</p>
        <ul className="mi-org__rollen">
          {rolVolgorde.map(({ rol, meervoud }) => {
            const namen = kaartGemeenten.filter((g) => g.rol === rol).map((g) => g.naam);
            if (namen.length === 0) return null;
            return (
              <li key={rol} className="mi-org__rol">
                <strong>{meervoud}</strong>
                <span>{namen.join(', ')}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption id="mi-org-uitleg" className="mi-org__uitleg">
        Zo is de samenwerking georganiseerd, van de stuurgroep tot de community.
      </figcaption>
    </figure>
  );
}
