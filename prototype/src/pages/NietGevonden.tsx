/**
 * PAGINA "DEZE PAGINA BESTAAT NIET" (404)
 *
 * WCAG- en NLDS-check december: een adres dat niet bestaat, toonde eerst stil de homepage.
 * Dan weet je niet dat er iets mis ging (Nielsen 9: help gebruikers fouten herkennen en herstellen).
 * Nu zegt de pagina wat er aan de hand is en waar je verder kunt.
 */
import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';

export function NietGevonden({ community }: { community: boolean }) {
  return (
    <section className="mijninkomen-section" aria-labelledby="niet-gevonden-titel">
      <div className="mijninkomen-container">
        <Heading level={1} id="niet-gevonden-titel">
          Deze pagina bestaat niet
        </Heading>
        <Paragraph purpose="lead">
          Misschien is het adres verkeerd getypt, of is de pagina verplaatst.
        </Paragraph>
        <ul className="mijninkomen-lijst">
          {community ? (
            <>
              <li>
                <Link href="/community">Naar de startpagina van de communityomgeving</Link>
              </li>
              <li>
                <Link href="/community/hulp">Naar Hulp: hoe werkt dit platform?</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/">Naar de homepage</Link>
              </li>
              <li>
                <Link href="/contact">Neem contact op</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </section>
  );
}
