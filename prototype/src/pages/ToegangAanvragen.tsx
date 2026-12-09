/**
 * PAGINA "TOEGANG AANVRAGEN" (versie 2.1)
 *
 * Feedback opdrachtgever: je wordt pas communitylid NA een kennismakingsgesprek.
 * Daarna vraag je hier toegang aan tot de communityomgeving (niveau 2).
 * Je komt hier via de pagina Inloggen of via "Communitylid worden".
 * Teksten: content/inloggen.ts
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Badge } from '../components/Badge/Badge';
import { functieFout, functieOpties } from '../content/functies';
import { Formulier, PrivacyRegel, type Veld } from '../components/Formulier/Formulier';
import { toegang } from '../content/inloggen';

const velden: Veld[] = [
  { naam: 'naam', label: 'Naam', soort: 'tekst', autoComplete: 'name', fout: 'Vul je naam in.' },
  { naam: 'organisatie', label: 'Gemeente of organisatie', soort: 'tekst', autoComplete: 'organization', fout: 'Vul je gemeente of organisatie in.' },
  {
    naam: 'functie',
    label: 'Functie',
    soort: 'keuzelijst',
    kies: 'Kies je functie',
    // Keuzelijst (keuze Isabella). Staat je functie er niet bij? Kies "Niet van toepassing".
    opties: functieOpties,
    fout: functieFout,
  },
  { naam: 'email', label: 'E-mailadres van je werk', soort: 'email', autoComplete: 'email', omschrijving: 'Bijvoorbeeld: naam@gemeente.nl', fout: 'Vul het e-mailadres van je werk in.' },
  // Kalender in plaats van zelf typen (E-13)
  { naam: 'gesprek', label: 'Wanneer had je het kennismakingsgesprek?', soort: 'datum', omschrijving: 'Kies de datum in de kalender.', fout: 'Kies de datum van je kennismakingsgesprek.' },
];

export function ToegangAanvragen() {
  return (
    <section className="mijninkomen-section" aria-labelledby="toegang-titel">
      <div className="mijninkomen-container">
        <div className="mijninkomen-smalle-inhoud">
          <p className="mijninkomen-bovenkop mijninkomen-bovenkop--groen">{toegang.bovenkop}</p>
          <Heading level={1} id="toegang-titel">{toegang.titel}</Heading>
          <Paragraph purpose="lead">{toegang.tekst}</Paragraph>

          <div className="mijninkomen-let-op" role="note">
            <span className="mijninkomen-let-op__icoon" aria-hidden="true">
              i
            </span>
            <p>
              {toegang.letOp} <Link href="/meer-weten/communitylid">{toegang.letOpLink}</Link>
            </p>
          </div>

          <section className="mijninkomen-kaart mijninkomen-formulierkaart mijninkomen-blok-ruimte" aria-labelledby="toegang-formulier">
            <Heading level={2} appearance="level-3" id="toegang-formulier">
              {toegang.formulierTitel}
            </Heading>
            <PrivacyRegel />
            <Formulier velden={velden} knop={toegang.knop} bevestiging={toegang.bevestiging} />
          </section>

          <Heading level={2}>
            {toegang.daarnaTitel} <Badge />
          </Heading>
          {toegang.daarna.map((t) => (
            <Paragraph key={t}>{t}</Paragraph>
          ))}
        </div>
      </div>
    </section>
  );
}
