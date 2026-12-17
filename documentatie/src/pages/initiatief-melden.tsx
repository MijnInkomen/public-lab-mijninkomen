import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import { Heading, PreHeading } from '@utrecht/component-library-react';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { InitiatiefFormulier } from '../components/initiatief/InitiatiefFormulier';
import { meldVelden, melden } from '../components/initiatief/content';
import '../components/home/home.css';
import '../components/toegang/toegang.css';

/** Niveau 1: iedereen kan een initiatief melden, ook zonder account. Gaat naar /api/initiatieven. */
export default function InitiatiefMeldenPagina() {
  return (
    <>
      <Head>
        <title>Initiatief melden – MijnInkomen</title>
        <meta name="description" content={melden.tekst} />
      </Head>
      <Layout>
        <main className="mijninkomen-home">
          <div className="container mijninkomen-sectie">
            <div className="mijninkomen-smal">
              <PreHeading>{melden.bovenkop}</PreHeading>
              <Heading level={1}>{melden.titel}</Heading>
              <Paragraph appearance="lead">{melden.tekst}</Paragraph>

              <Heading level={2}>{melden.voorWieTitel}</Heading>
              <ul>
                {melden.voorWie.map((regel) => (
                  <li key={regel}>{regel}</li>
                ))}
              </ul>

              <Heading level={2}>{melden.formulierTitel}</Heading>
              <InitiatiefFormulier
                adres="/api/initiatieven"
                velden={meldVelden}
                knop={melden.knop}
                bevestiging={melden.bevestiging}
                idVoorvoegsel="melden"
              />

              <Heading level={2}>{melden.daarnaTitel}</Heading>
              {melden.daarna.map((zin) => (
                <Paragraph key={zin}>{zin}</Paragraph>
              ))}
            </div>
          </div>
        </main>
      </Layout>
    </>
  );
}
