/**
 * DE VERGADER-API
 *
 * GET  /api/vergaderingen               Alles voor de agenda: overleggen, agendapunten en verslagen.
 * POST /api/vergaderingen/agendapunten  Een agendapunt aandragen. Mag elk ingelogd lid.
 * POST /api/vergaderingen/overleggen    Een los overleg toevoegen. Mag alleen een beheerder (rol admin).
 *
 * Nginx laat alleen ingelogde bezoekers door en zet daarna zelf wie het is in de koppen
 * (X-Auth-User-Id, X-Auth-Naam, X-Auth-Groups). Wat een bezoeker zelf in die koppen zet, overschrijft Nginx.
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { Indiener, Opslag } from './opslag.ts';
import { controleerAgendapunt, controleerOverleg } from './validatie.ts';

// Een verzoek mag maximaal 16 kB zijn, zodat niemand de server kan overbelasten met grote berichten.
const MAX_GROOTTE = 16 * 1024;
const ALLES = '/api/vergaderingen';
const AGENDAPUNTEN = '/api/vergaderingen/agendapunten';
const OVERLEGGEN = '/api/vergaderingen/overleggen';

const stuurJson = (antwoord: ServerResponse, status: number, inhoud: object) => {
  antwoord.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  antwoord.end(JSON.stringify(inhoud));
};

const leesJson = async (verzoek: IncomingMessage): Promise<unknown> => {
  const delen: Buffer[] = [];
  let grootte = 0;
  for await (const deel of verzoek) {
    grootte += deel.length;
    if (grootte > MAX_GROOTTE) throw new Error('Te groot');
    delen.push(deel);
  }
  return JSON.parse(Buffer.concat(delen).toString('utf8'));
};

const leesKop = (verzoek: IncomingMessage, naam: string) => {
  const waarde = verzoek.headers[naam];
  return typeof waarde === 'string' ? waarde.trim() : '';
};

/** Wie het verzoek doet. Zonder Keycloak-id is iemand niet ingelogd. */
const leesGebruiker = (verzoek: IncomingMessage) => {
  const id = leesKop(verzoek, 'x-auth-user-id');
  if (!id) return undefined;
  const naam = leesKop(verzoek, 'x-auth-naam') || leesKop(verzoek, 'x-auth-email') || 'Communitylid';
  // oauth2-proxy zet de rollen als een lijst met komma's, bijvoorbeeld "admin,hoofdbeheerder".
  const rollen = leesKop(verzoek, 'x-auth-groups').split(',').map((rol) => rol.trim());
  return { indiener: { id, naam } satisfies Indiener, isBeheerder: rollen.includes('admin') };
};

export const maakServer = (opslag: Opslag) =>
  createServer(async (verzoek, antwoord) => {
    const pad = new URL(verzoek.url ?? '/', 'http://localhost').pathname.replace(/\/$/, '');

    try {
      if (![ALLES, AGENDAPUNTEN, OVERLEGGEN].includes(pad)) return stuurJson(antwoord, 404, { fout: 'Niet gevonden' });

      const gebruiker = leesGebruiker(verzoek);
      if (!gebruiker) return stuurJson(antwoord, 401, { fout: 'Niet ingelogd' });

      if (pad === ALLES) {
        if (verzoek.method !== 'GET') {
          antwoord.setHeader('Allow', 'GET');
          return stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
        }
        const alles = await opslag.haalAllesOp();
        return stuurJson(antwoord, 200, {
          ...alles,
          // Wie een punt aandroeg, laten we zien met de naam. Het Keycloak-id blijft binnen de API.
          agendapunten: alles.agendapunten.map(({ indienerId, ...punt }) => ({
            ...punt,
            vanMij: indienerId === gebruiker.indiener.id,
          })),
          isBeheerder: gebruiker.isBeheerder,
        });
      }

      if (verzoek.method !== 'POST') {
        antwoord.setHeader('Allow', 'POST');
        return stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
      }
      // Controleer de rol vóór het lezen van de invoer: een lid hoeft niets te versturen om 403 te krijgen.
      if (pad === OVERLEGGEN && !gebruiker.isBeheerder) {
        return stuurJson(antwoord, 403, { fout: 'Alleen een beheerder kan een overleg toevoegen' });
      }

      let invoer: unknown;
      try {
        invoer = await leesJson(verzoek);
      } catch {
        return stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
      }

      if (pad === AGENDAPUNTEN) {
        const { agendapunt, fouten } = controleerAgendapunt(invoer, await opslag.haalVasteOverleggenOp());
        if (!agendapunt) return stuurJson(antwoord, 422, { fouten });
        const { indienerId: _id, ...opgeslagen } = await opslag.slaAgendapuntOp(agendapunt, gebruiker.indiener);
        return stuurJson(antwoord, 201, { agendapunt: { ...opgeslagen, vanMij: true } });
      }

      const { overleg, fouten } = controleerOverleg(invoer);
      if (!overleg) return stuurJson(antwoord, 422, { fouten });
      return stuurJson(antwoord, 201, { moment: await opslag.slaOverlegOp(overleg, gebruiker.indiener) });
    } catch (fout) {
      // Log geen invoer: daar kunnen namen in staan.
      console.error('Verzoek mislukt:', fout instanceof Error ? fout.message : 'onbekend');
      return stuurJson(antwoord, 500, { fout: 'Er ging iets mis. Probeer het later opnieuw' });
    }
  });
