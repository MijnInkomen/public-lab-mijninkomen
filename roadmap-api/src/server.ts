import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { valideerWebhookEvent,valideerWebhookSignature, verzoekGitHubData, type githubEpicType, type githubFeatureType, type githubResponseType } from './github.ts';
import { Opslag, type epicType, type featureType } from './opslag.ts';
import { ROLLEN, type Keycloak } from './keycloak.ts';
import { creëerDebouncer, vertaalGitHubEpic, vertaalGitHubFeature, verwerkGithubResponse } from './utils.ts';

const MAX_GROOTTE_BODY = 25 * 1024 * 1024;
const UPDATE_DEBOUNCE_GROOTTE = 5 * 60 * 1000;

export type publiekeEndpointType = "huidig" | "toekomstig";
export type roadmapEndpointType = "roadmap" | "innovatie";

export function maakServer(opslag: Opslag, keycloak: Keycloak) {
  const debouncedUpdate = creëerDebouncer(verwerkUpdateVerzoek, UPDATE_DEBOUNCE_GROOTTE);

  return createServer(async (verzoek, antwoord) => {
    const url = new URL(verzoek.url ?? '/', 'http://localhost');
    const pad = url.pathname.slice(12, url.pathname.at(-1) === "/" ? -1 : undefined);
    try {
      switch (pad) {
        case "/publiek/huidig":
        case "/publiek/toekomstig": {
          if (verzoek.method !== "GET") {
            antwoord.setHeader('Allow', 'GET');
            stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
            return;
          }

          const type = pad.slice(9) as publiekeEndpointType;
          const epics = await opslag.haalPubliekeEpicsOp(type);
          stuurJson(antwoord, 200, {[type]: epics});
          return;
        }
        
        case "/privaat/roadmap":
        case "/privaat/innovatie": {
          if (verzoek.method !== "GET") {
            antwoord.setHeader('Allow', 'GET');
            stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
            return;
          }

          const type = pad.slice(9) as roadmapEndpointType;
          const epics = await opslag.haalRoadmapOp(type);
          stuurJson(antwoord, 200, {[type]: epics});
          return;
        }
        
        case "/update": {
          if (verzoek.method !== "PATCH") {
            antwoord.setHeader('Allow', 'PATCH');
            stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
            return;
          }

          const email = leesHeading(verzoek, "x-auth-email");
          if (!email) {
            stuurStatus(antwoord, 401);
            return;
          }

          const rollen = await keycloak.haalRollenOp(email);
          if (!(rollen.has(ROLLEN.ADMIN) || rollen.has(ROLLEN.HOOFDBEHEERDER))) {
            stuurStatus(antwoord, 401);
            return;
          }

          verwerkUpdateVerzoek(opslag);
          stuurStatus(antwoord, 200);
          return;
        }

        case "/webhook": {
          if (verzoek.method !== "POST") {
            antwoord.setHeader('Allow', 'POST');
            stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
            return;
          }

          const body = await leesBody(verzoek);
          if (!valideerWebhookSignature(verzoek, body)) {
            stuurStatus(antwoord, 400);
            return;
          }
          
          if (!valideerWebhookEvent(verzoek, body)) {
            stuurStatus(antwoord, 200);
            return;
          }
          
          debouncedUpdate(opslag);
          stuurStatus(antwoord, 200);
          return;
        }

        default:
          stuurJson(antwoord, 404, { fout: 'Niet gevonde '});
          return;
      }
    } catch (fout) {
      stuurFout(antwoord, fout);
      return;
    }
  });
}

function stuurFout (antwoord: ServerResponse, fout: unknown): void {
  console.error('Verzoek mislukt:', fout instanceof Error ? fout.message : 'onbekend');
  stuurJson(antwoord, 500, { fout: 'Er ging iets mis. Probeer het later opnieuw' });
};

function stuurJson (antwoord: ServerResponse, status: number, inhoud: object): void {
  antwoord.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  antwoord.end(JSON.stringify(inhoud));
};

function stuurStatus(antwoord: ServerResponse, statusCode: number) {
  antwoord.writeHead(statusCode)
  antwoord.end()
}

export async function verwerkUpdateVerzoek(opslag: Opslag) {
  const result = await verzoekGitHubData();
  if (!result) {
    return false;
  }

  const verwerkteEpics = verwerkGithubResponse(result);
  await opslag.slaIssuesOp(verwerkteEpics);
  return true;
}

async function leesBody(verzoek: IncomingMessage) {
  const delen = [];
  let grootte = 0;
  for await (const deel of verzoek) {
    grootte += deel.length;
    if (grootte > MAX_GROOTTE_BODY){
      throw new Error('Te groot');
    }

    delen.push(deel);
  }

  return Buffer.concat(delen);
}

function leesHeading(verzoek: IncomingMessage, header: string) {
  let waarde = verzoek.headers[header];
  if (Array.isArray(waarde)) {
    waarde = waarde.join("");
  }

  return waarde ? waarde.trim() : null;
}