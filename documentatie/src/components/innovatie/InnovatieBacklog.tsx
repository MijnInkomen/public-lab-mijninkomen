// Boven de return gebeurt het denkwerk, onder de return staat wat je ziet.

import {
  Alert,
  FormField,
  FormLabel,
  Heading,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableContainer,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from '@utrecht/component-library-react';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { useEffect, useState } from 'react';
import { Badge } from '../home/Badge';
import { Link } from '../Link';
import { OORDEEL_TEKST, type Initiatief, type InnovatieBacklog as Backlog } from './types';
import './innovatie.css';

// Adres van onze eigen backend (innovatie-api/src/server.ts). Die leest community/innovatie-backlog.json en stuurt het terug.
const ADRES = '/api/innovatie';

// Oud: het bestand rechtstreeks ophalen, zonder backend.
// const ADRES = '/community/innovatie-backlog.json';

// Dynamische adres connectie aan github API
// const ADRES = "/api/roadmap/privaat/innovatie";

const ALLE = 'alle'; // De waarde van de keuzelijst die "niet filteren" betekent.

// De inhoud staat bewust niet in de build: alles in de build is openbaar. Nginx geeft dit bestand alleen na inloggen vrij.
// Bestand haalt de backlog op achter de inlog
const haalBacklogOp = async (): Promise<Backlog> => {
  const antwoord = await fetch(ADRES); // Roept de backend aan; die stuurt de backlog terug.
  if (!antwoord.ok) throw new Error('Niet ingelogd'); // Geen "ok" terug = je mag er niet bij, dus een fout.
  return antwoord.json(); // Zet de tekst van de server om in data waar React mee kan werken.
};

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); // let op de tijdzone verschil en zorgt dat de tijd gelijk is

export const InnovatieBacklog = () => { // Hier begint het component.
  const [backlog, setBacklog] = useState<Backlog>(); //Een plek om de opgehaalde data te bewaren. Begint leeg, en die leegte betekent "nog aan het laden".
  const [filter, setFilter] = useState(ALLE); // Een plek voor de gekozen status in de keuzelijst. Begint op 'alle'.

  useEffect(() => {
    haalBacklogOp().then(setBacklog, () => window.location.assign('/inloggen/'));
  }, []); // haalt alle data in 1x op wanneer het component voor het eerst op het scherm komt. Als dat lukt, wordt de data in de state gezet. Als dat niet lukt, wordt de gebruiker naar de inlogpagina gestuurd.

  if (!backlog) return <Paragraph>De innovatie-backlog wordt geladen…</Paragraph>; // als de backlog nog niet gereturned is komt de tekst tevoorschijn

  const statusNaam = (id: string) => backlog.statussen.find((status) => status.id === id)?.naam ?? id; // Zet een status-id om in de leesbare naam.
  const zichtbaar: Initiatief[] =
    filter === ALLE ? backlog.initiatieven : backlog.initiatieven.filter(({ status }) => status === filter); // Bepaalt welke initiatieven overblijven na het filteren op de gekozen status. Als er geen filter is, blijven alle initiatieven over.

  // Vanaf hier is de data binnen en wordt alles op het scherm gezet.
  return (
    <>
      {/* Alleen een waarschuwing als in de JSON voorbeelddata op true staat. */}
      {backlog.voorbeelddata && (
        <Alert type="info">
          <Paragraph>Dit zijn voorbeeldgegevens. De echte initiatieven volgen zodra het meldformulier klaar is.</Paragraph>
        </Alert>
      )}

      {/* De inleidende tekst komt uit de JSON, niet uit de code. */}
      <Paragraph>{backlog.toelichting}</Paragraph>
      <Paragraph>
        <Link href="/roadmap/">Naar de kern-backlog (roadmap)</Link>
      </Paragraph>

      {/* Blok 1: de criteria waarop de stuurgroep beoordeelt, als begrippenlijst. */}
      <section aria-labelledby="innovatie-criteria" className="mijninkomen-innovatie__blok">
        <Heading level={2} id="innovatie-criteria">
          Zo beoordeelt de stuurgroep
        </Heading>
        <Paragraph>Elk initiatief krijgt per criterium een oordeel: voldoet, voldoet deels of voldoet niet.</Paragraph>
        <dl className="mijninkomen-innovatie__criteria">
          {backlog.criteria.map(({ id, naam, uitleg }) => ( // map = voor elk criterium uit de JSON een regel maken.
            // key helpt React bijhouden welke regel welke is.
            <div key={id}>
              <dt>{naam}</dt>
              <dd>{uitleg}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Blok 2: uitleg van de statussen, in de volgorde waarin ze in de JSON staan. */}
      <section aria-labelledby="innovatie-doorstroom" className="mijninkomen-innovatie__blok">
        <Heading level={2} id="innovatie-doorstroom">
          Doorstroomstatus
        </Heading>
        <ol className="mijninkomen-innovatie__statussen">
          {backlog.statussen.map(({ id, naam, uitleg }) => (
            <li key={id}>
              <Badge soort="status">{naam}</Badge> <span>{uitleg}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Blok 3: het echte overzicht, met filter, tabel en de losse initiatieven. */}
      <section aria-labelledby="innovatie-overzicht" className="mijninkomen-innovatie__blok">
        <Heading level={2} id="innovatie-overzicht">
          Ingediende initiatieven
        </Heading>

        {/* De keuzelijst: value laat zien wat gekozen is, onChange zet de nieuwe keuze in de state. */}
        <FormField type="select">
          <FormLabel htmlFor="innovatie-filter">Toon status</FormLabel>
          <select
            id="innovatie-filter"
            className="utrecht-select utrecht-select--html-select mijninkomen-innovatie__filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)} // Nieuwe keuze in de state; React tekent daarna alles opnieuw met het nieuwe filter.
          >
            <option value={ALLE}>Alle statussen</option>
            {backlog.statussen.map(({ id, naam }) => ( // De keuzes komen uit dezelfde JSON, dus ze kunnen nooit uit de pas lopen.
              <option key={id} value={id}>
                {naam}
              </option>
            ))}
          </select>
        </FormField>

        {/* Hoeveel er na het filteren overblijven. role="status" laat een schermlezer de nieuwe telling voorlezen. */}
        <p role="status" className="mijninkomen-innovatie__aantal">
          {zichtbaar.length === 1 ? '1 initiatief' : `${zichtbaar.length} initiatieven`}
        </p>

        {/* Niks gevonden: uitleg in plaats van een lege tabel. */}
        {zichtbaar.length === 0 && <Paragraph>Er zijn geen initiatieven met deze status.</Paragraph>}

        {/* De tabel bovenaan: één regel per initiatief, als korte samenvatting. */}
        {zichtbaar.length > 0 && (
          <TableContainer>
            <Table>
              <TableCaption>Overzicht van de innovatie-backlog</TableCaption>
              <TableHeader>
                <TableRow>
                  {['Initiatief', 'Gemeente', 'Ingediend', 'Status'].map((kop) => ( // De vier kopjes staan hier in de code, niet in de JSON.
                    <TableHeaderCell key={kop} scope="col">
                      {kop}
                    </TableHeaderCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {zichtbaar.map(({ id, titel, gemeente, ingediend, status }) => ( // Alleen de gefilterde initiatieven, niet allemaal.
                  <TableRow key={id}>
                    <TableCell>
                      {/* Springt naar het uitgebreide blok met hetzelfde id, verderop op de pagina. */}
                      <a href={`#${id}`}>{titel}</a>
                    </TableCell>
                    <TableCell>{gemeente}</TableCell>
                    {/* 2026-12-08 wordt hier "8 december 2026". */}
                    <TableCell>{datum(ingediend)}</TableCell>
                    <TableCell>
                      {/* Het id uit de JSON wordt hier de leesbare naam. */}
                      <Badge soort="status">{statusNaam(status)}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Onder de tabel: per initiatief het volledige blok met omschrijving, beoordeling en besluit. */}
        {zichtbaar.map((initiatief) => (
          // Dit id is waar de link in de tabel naartoe springt.
          <article key={initiatief.id} id={initiatief.id} className="mijninkomen-innovatie__initiatief">
            <Heading level={3}>
              {initiatief.titel} <Badge soort="status">{statusNaam(initiatief.status)}</Badge>
            </Heading>
            <Paragraph>{initiatief.omschrijving}</Paragraph>
            <Paragraph className="mijninkomen-innovatie__meta">
              Ingediend door gemeente {initiatief.gemeente} op {datum(initiatief.ingediend)}
            </Paragraph>

            {/* De beoordeling: elk criterium krijgt een eigen regel, ook als er nog geen oordeel is. */}
            <TableContainer>
              <Table>
                <TableCaption>Beoordeling van {initiatief.titel}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHeaderCell scope="col">Criterium</TableHeaderCell>
                    <TableHeaderCell scope="col">Oordeel</TableHeaderCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {backlog.criteria.map(({ id, naam }) => { // Loopt langs álle criteria, zodat er nooit een regel ontbreekt.
                    const oordeel = initiatief.beoordeling[id] ?? 'nog-niet-beoordeeld'; // Staat dit criterium niet in de JSON, dan 'nog niet beoordeeld'.
                    return (
                      <TableRow key={id}>
                        <TableCell>{naam}</TableCell>
                        <TableCell>
                          {/* Het oordeel zit in de klassenaam, zodat de CSS de kleur bepaalt. */}
                          <span className={`mijninkomen-innovatie__oordeel mijninkomen-innovatie__oordeel--${oordeel}`}>
                            {/* Zet 'voldoet-niet' om in de leesbare tekst 'Voldoet niet'. */}
                            {OORDEEL_TEKST[oordeel]}
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Het besluit staat er alleen als de stuurgroep er al een genomen heeft; anders een nette zin. */}
            <div className="mijninkomen-innovatie__besluit">
              <Heading level={4}>Besluit stuurgroep</Heading>
              {initiatief.besluit ? (
                <>
                  <Paragraph>
                    <strong>{initiatief.besluit.tekst}</strong> ({datum(initiatief.besluit.datum)})
                  </Paragraph>
                  <Paragraph>{initiatief.besluit.motivatie}</Paragraph>
                </>
              ) : (
                <Paragraph>De stuurgroep heeft nog geen besluit genomen.</Paragraph> // besluit is null in de JSON.
              )}
            </div>
          </article>
        ))}
      </section>
    </>
  );
};
