// De backend van de innovatie-backlog.
// Stap voor stap: de browser vraagt GET /api/innovatie -> nginx controleert of je bent ingelogd
// -> deze server leest innovatie-backlog.json van de schijf -> en stuurt de inhoud terug als JSON.

import { readFile } from 'node:fs/promises';
import { createServer, type ServerResponse } from 'node:http';

export const PAD = '/api/innovatie'; // Het adres waarop de frontend de backlog opvraagt.

// Maakt de server. Het pad naar het JSON-bestand geef je mee, zodat de test een eigen bestand kan gebruiken.
export const maakServer = (bestand: string) =>
  createServer(async (verzoek, antwoord) => {
    const url = new URL(verzoek.url ?? '/', 'http://localhost');

    // 1. Is het het goede adres? Zo niet: 404.
    if (url.pathname !== PAD) {
      stuurJson(antwoord, 404, { fout: 'Niet gevonden' });
      return;
    }

    // 2. Alleen ophalen (GET) mag. Iets anders, zoals opslaan, kan hier niet: 405.
    if (verzoek.method !== 'GET') {
      antwoord.setHeader('Allow', 'GET');
      stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
      return;
    }

    // 3. Lees het bestand en stuur het terug.
    try {
      const tekst = await readFile(bestand, 'utf8'); // Leest het bestand als tekst.
      const backlog = JSON.parse(tekst); // Controleert meteen of het geldige JSON is.
      stuurJson(antwoord, 200, backlog);
    } catch (fout) {
      // Bestand weg of kapotte JSON: de server zelf blijft draaien, de bezoeker krijgt een nette fout.
      console.error('Backlog lezen mislukt:', fout instanceof Error ? fout.message : 'onbekend');
      stuurJson(antwoord, 500, { fout: 'De innovatie-backlog kon niet worden geladen' });
    }
  });

// Hulpfunctie: zet een statuscode en stuurt een object terug als JSON.
const stuurJson = (antwoord: ServerResponse, status: number, inhoud: object) => {
  antwoord.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store', // Besloten gegevens: de browser mag dit niet bewaren.
  });
  antwoord.end(JSON.stringify(inhoud));
};
