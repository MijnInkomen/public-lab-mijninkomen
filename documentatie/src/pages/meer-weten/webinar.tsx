import Head from '@docusaurus/Head';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import { Heading, PreHeading } from '@utrecht/component-library-react';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { Badge } from '../../components/home/Badge';
import { datumVoluit, volgendWebinar, webinar } from '../../components/home/content';
import { pagina } from '../../components/webinar/content';
import { WebinarFormulier } from '../../components/webinar/WebinarFormulier';
import '../../components/home/home.css';
import '../../components/toegang/toegang.css';

/** Niveau 1: iedereen kan zich aanmelden voor een webinar, ook zonder account. Gaat naar /api/webinar-aanmelden. */
export default function WebinarPagina() {
  // De build maakt de pagina vooraf klaar: pas in de browser is de datum van vandaag bekend.
  const datum = useIsBrowser() ? volgendWebinar() : undefined;

  return (
    <>
      <Head>
        <title>Webinar – MijnInkomen</title>
        <meta name="description" content={webinar.tekst} />
      </Head>
      <Layout>
        <main className="mijninkomen-home">
          <div className="container mijninkomen-sectie">
            <div className="mijninkomen-smal">
              <PreHeading>{pagina.bovenkop}</PreHeading>
              <Heading level={1}>{pagina.titel}</Heading>
              <Paragraph appearance="lead">{webinar.tekst}</Paragraph>
              {datum && (
                <Paragraph>
                  {webinar.volgende}{' '}
                  <strong>
                    <time dateTime={datum}>{datumVoluit(datum)}</time>
                  </strong>
                  .
                </Paragraph>
              )}

              {/* De teksten van het formulier zijn nog niet afgestemd met de opdrachtgever. */}
              <Heading level={2}>
                {pagina.formulierTitel} <Badge />
              </Heading>
              <WebinarFormulier />
            </div>
          </div>
        </main>
      </Layout>
    </>
  );
}
