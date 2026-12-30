import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { AccountBestaatAl, EmailInGebruik, type Account, type Keycloak } from './keycloak.ts';
import type { Mail } from './mail.ts';
import type { InitiatiefOpslag } from './initiatieven-opslag.ts';
import { controleerIndiening, controleerMelding } from './initiatieven.ts';
import type { Opslag, Resultaat } from './opslag.ts';
import { controleerAanvraag, controleerAccountWijziging, controleerReden, controleerWijziging, FUNCTIES } from './validatie.ts';
import type { WebinarOpslag } from './webinar-opslag.ts';
import { controleerWebinarAanmelding } from './webinar.ts';

// Een verzoek mag maximaal 16 kB zijn, zodat niemand de server kan overbelasten met grote berichten.
const MAX_GROOTTE = 16 * 1024;
const LIJST = '/api/beheer/aanvragen';
// Reguliere expressie: haalt het id (een UUID) en de actie (toelaten of weigeren) uit het pad.
const BEHANDELEN = /^\/api\/beheer\/aanvragen\/([0-9a-f-]{36})\/(toelaten|weigeren)$/;
const LEDEN = '/api/beheer/leden';
const LID = /^\/api\/beheer\/leden\/([0-9a-f-]{36})$/;
const ACCOUNT = '/api/account';
const KEYCLOAK_ID = /^[0-9a-f-]{36}$/;
/** Niveau 1: iedereen kan een initiatief melden. */
const INITIATIEF_MELDEN = '/api/initiatieven';
/** Niveau 2: een ingelogd lid dient een initiatief in. */
const INITIATIEF_INDIENEN = '/api/initiatieven/community';
const INITIATIEVEN_BEHEER = '/api/beheer/initiatieven';
/** Niveau 1: iedereen kan zich aanmelden voor een webinar. */
const WEBINAR_AANMELDEN = '/api/webinar-aanmelden';
const WEBINAR_BEHEER = '/api/beheer/webinar-aanmeldingen';

// Vertaalt een resultaat uit de database naar een HTTP-statuscode en een melding.
const MELDINGEN: Record<Exclude<Resultaat, 'gelukt'>, [number, string]> = {
  'niet-gevonden': [404, 'Deze aanvraag bestaat niet'],
  'al-behandeld': [409, 'Deze aanvraag is al behandeld'],
};

const stuurJson = (antwoord: ServerResponse, status: number, inhoud: object) => {
  antwoord.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  antwoord.end(JSON.stringify(inhoud));
};

const leesJson = async (verzoek: IncomingMessage): Promise<unknown> => {
  const delen: Buffer[] = [];
  let grootte = 0;

  // Lees het verzoek in stukjes en stop zodra het te groot wordt.
  for await (const deel of verzoek) {
    grootte += deel.length;
    if (grootte > MAX_GROOTTE) throw new Error('Te groot');
    delen.push(deel);
  }

  return JSON.parse(Buffer.concat(delen).toString('utf8'));
};

/** Nginx zet deze koppen zelf na de login-controle en overschrijft wat een bezoeker meestuurt. */
const leesKop = (verzoek: IncomingMessage, naam: string) => {
  const waarde = verzoek.headers[naam];
  return typeof waarde === 'string' ? waarde.trim() : '';
};


/** Leest de JSON van een POST. Bij een andere methode of kapotte JSON staat het antwoord al klaar en komt er undefined terug. */
const leesPost = async (verzoek: IncomingMessage, antwoord: ServerResponse): Promise<{ invoer: unknown } | undefined> => {
  if (verzoek.method !== 'POST') {
    antwoord.setHeader('Allow', 'POST');
    stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
    return undefined;
  }
  try {
    return { invoer: await leesJson(verzoek) };
  } catch {
    stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
    return undefined;
  }
};

const stuurFout = (antwoord: ServerResponse, fout: unknown) => {
  // Log geen aanvraag: daar staan persoonsgegevens in.
  console.error('Verzoek mislukt:', fout instanceof Error ? fout.message : 'onbekend');
  stuurJson(antwoord, 500, { fout: 'Er ging iets mis. Probeer het later opnieuw' });
};

export const maakServer = (
  opslag: Opslag,
  keycloak: Keycloak,
  mail: Mail,
  initiatieven: InitiatiefOpslag,
  webinar: WebinarOpslag,
) => {
  /**
   * De rollen in de login kunnen tot een minuut oud zijn. Daarom vraagt de API de rollen
   * bij elk verzoek aan Keycloak: zo werkt een rolwijziging direct door.
   */
  // Het e-mailadres komt van Nginx (na de login), de rollen komen live uit Keycloak.
  const heeftRol = async (verzoek: IncomingMessage, rol: string) => {
    const email = leesKop(verzoek, 'x-auth-email');
    return Boolean(email) && (await keycloak.haalRollenOp(email)).includes(rol);
  };

  const verwerkLeden = async (verzoek: IncomingMessage, antwoord: ServerResponse, pad: string) => {
    // Alleen de hoofdbeheerder mag leden en rollen beheren; anders 403 Geen toegang.
    if (!(await heeftRol(verzoek, 'hoofdbeheerder'))) return stuurJson(antwoord, 403, { fout: 'Geen toegang' });

    if (pad === LEDEN && verzoek.method === 'GET') {
      const leden = await keycloak.haalLedenOp();
      // Rollen komen uit Keycloak, het soort communitylid uit onze eigen database: die voegen we samen.
      const soorten = await opslag.haalSoortenOp(leden);
      // Oude aanvragen hebben soms een zelf getypte functie: die telt als nog niet gekozen.
      const soortVan = (id: string) => {
        const soort = soorten.get(id);
        return soort && FUNCTIES.includes(soort) ? soort : null;
      };
      return stuurJson(antwoord, 200, { leden: leden.map((lid) => ({ ...lid, soort: soortVan(lid.id) })) });
    }

    const [, id] = pad.match(LID) ?? [];
    if (!id || verzoek.method !== 'POST') return stuurJson(antwoord, 404, { fout: 'Niet gevonden' });

    let invoer: unknown;
    try {
      invoer = await leesJson(verzoek);
    } catch {
      return stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
    }
    // Controleer of de nieuwe rol of het nieuwe soort geldig is; zo niet, 422 met een melding.
    const { wijziging, fout } = controleerWijziging(invoer);
    if (!wijziging) return stuurJson(antwoord, 422, { fout });

    const lid = await keycloak.haalLidOp(id);
    if (!lid) return stuurJson(antwoord, 404, { fout: 'Dit lid bestaat niet' });
    // Beveiliging: de rol van de hoofdbeheerder kan nooit veranderen (dus ook niet zichzelf degraderen).
    if (wijziging.rol && lid.rol === 'hoofdbeheerder') {
      return stuurJson(antwoord, 409, { fout: 'De rol van de hoofdbeheerder kan niet veranderen' });
    }

    if (wijziging.rol) await keycloak.zetRol(id, wijziging.rol);
    if (wijziging.soort) await opslag.zetSoort(id, wijziging.soort);
    return stuurJson(antwoord, 200, { status: 'gelukt' });
  };

  /** Mijn gegevens: een lid ziet en wijzigt alleen het eigen account. */
  const verwerkAccount = async (verzoek: IncomingMessage, antwoord: ServerResponse) => {
    // Het Keycloak-id van de ingelogde gebruiker. Nginx zet het na de login-controle; het verandert nooit.
    const id = leesKop(verzoek, 'x-auth-user-id');
    if (!id) return stuurJson(antwoord, 401, { fout: 'Niet ingelogd' });
    // Controleer dat het id echt een UUID is voordat we het in een Keycloak-URL gebruiken.
    if (!KEYCLOAK_ID.test(id)) return stuurJson(antwoord, 404, { fout: 'Dit account bestaat niet' });

    const account = await keycloak.haalAccountOp(id);
    if (!account) return stuurJson(antwoord, 404, { fout: 'Dit account bestaat niet' });

    const stuurGegevens = async ({ naam, email, lidSinds }: Account) => {
      const { functie, organisatie } = await opslag.haalProfielOp(id, email);
      return stuurJson(antwoord, 200, {
        naam,
        email,
        // Een oude, zelf getypte functie tonen we niet; dan staat er 'Nog niet bekend'.
        functie: functie && FUNCTIES.includes(functie) ? functie : null,
        organisatie,
        lidSinds,
      });
    };

    if (verzoek.method === 'GET') return stuurGegevens(account);
    if (verzoek.method !== 'POST') {
      antwoord.setHeader('Allow', 'GET, POST');
      return stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
    }

    let invoer: unknown;
    try {
      invoer = await leesJson(verzoek);
    } catch {
      return stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
    }
    // Een lid wijzigt de naam of het e-mailadres; de server controleert de invoer opnieuw.
    const { wijziging, fouten } = controleerAccountWijziging(invoer);
    if (!wijziging) return stuurJson(antwoord, 422, { fouten });

    try {
      await keycloak.wijzigAccount(id, wijziging);
    } catch (fout) {
      // Keycloak geeft 409 als het e-mailadres al bij een ander account hoort.
      if (fout instanceof EmailInGebruik) {
        return stuurJson(antwoord, 409, { fouten: { email: 'Dit e-mailadres hoort al bij een ander account.' } });
      }
      throw fout;
    }
    // Nieuw e-mailadres: verhuis de koppeling met de aanvraag, zodat functie en gemeente zichtbaar blijven.
    if ('email' in wijziging && wijziging.email !== account.email) {
      await opslag.verhuisAanvraag(account.email, wijziging.email);
    }
    return stuurGegevens({ ...account, ...wijziging });
  };

  /** Niveau 1: een openbare melding. Iedereen mag dit, ook zonder account. */
  const verwerkMelding = async (verzoek: IncomingMessage, antwoord: ServerResponse) => {
    const post = await leesPost(verzoek, antwoord);
    if (!post) return undefined;

    const { initiatief, fouten } = controleerMelding(post.invoer);
    if (!initiatief) return stuurJson(antwoord, 422, { fouten });

    await initiatieven.slaInitiatiefOp(initiatief);
    return stuurJson(antwoord, 201, { status: 'ingediend' });
  };

  /**
   * Niveau 2: een ingelogd lid dient een initiatief in.
   * Naam, e-mailadres en organisatie komen uit het account, zodat niemand namens een ander kan indienen.
   */
  const verwerkIndiening = async (verzoek: IncomingMessage, antwoord: ServerResponse) => {
    // Nginx zet het Keycloak-id na de login-controle, net als bij Mijn gegevens.
    const id = leesKop(verzoek, 'x-auth-user-id');
    if (!id) return stuurJson(antwoord, 401, { fout: 'Niet ingelogd' });
    if (!KEYCLOAK_ID.test(id)) return stuurJson(antwoord, 404, { fout: 'Dit account bestaat niet' });

    const post = await leesPost(verzoek, antwoord);
    if (!post) return undefined;

    const account = await keycloak.haalAccountOp(id);
    if (!account) return stuurJson(antwoord, 404, { fout: 'Dit account bestaat niet' });
    const { organisatie } = await opslag.haalProfielOp(id, account.email);

    const { initiatief, fouten } = controleerIndiening(post.invoer, { ...account, organisatie });
    if (!initiatief) return stuurJson(antwoord, 422, { fouten });

    await initiatieven.slaInitiatiefOp(initiatief);
    return stuurJson(antwoord, 201, { status: 'ingediend' });
  };

  /** Niveau 1: aanmelden voor een webinar. Iedereen mag dit, ook zonder account. */
  const verwerkWebinarAanmelding = async (verzoek: IncomingMessage, antwoord: ServerResponse) => {
    const post = await leesPost(verzoek, antwoord);
    if (!post) return undefined;

    const { aanmelding, fouten } = controleerWebinarAanmelding(post.invoer);
    if (!aanmelding) return stuurJson(antwoord, 422, { fouten });

    await webinar.slaAanmeldingOp(aanmelding);
    // Ook bij een dubbele aanmelding: zo verraadt het antwoord niet welke e-mailadressen bekend zijn.
    return stuurJson(antwoord, 201, { status: 'aangemeld' });
  };

  const verwerkAanvraag = async (verzoek: IncomingMessage, antwoord: ServerResponse) => {
    if (verzoek.method !== 'POST') {
      antwoord.setHeader('Allow', 'POST');
      return stuurJson(antwoord, 405, { fout: 'Methode niet toegestaan' });
    }

    let invoer: unknown;
    try {
      invoer = await leesJson(verzoek);
    } catch {
      return stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
    }

    // Controleer alle velden van het formulier; bij fouten krijgt elk veld een eigen melding (422).
    const { aanvraag, fouten } = controleerAanvraag(invoer);
    if (fouten) return stuurJson(antwoord, 422, { fouten });

    await opslag.slaAanvraagOp(aanvraag);

    // Ook bij een dubbele aanvraag: zo verraadt het antwoord niet welke e-mailadressen bekend zijn.
    return stuurJson(antwoord, 201, { status: 'in behandeling' });
  };

  const verwerkBeheer = async (verzoek: IncomingMessage, antwoord: ServerResponse, pad: string) => {
    // Leden en rollen hebben een strengere controle (hoofdbeheerder), dus die gaan naar een eigen functie.
    if (pad === LEDEN || pad.startsWith(`${LEDEN}/`)) return verwerkLeden(verzoek, antwoord, pad);
    // Alle andere beheerroutes zijn alleen voor de rol admin.
    if (!(await heeftRol(verzoek, 'admin'))) return stuurJson(antwoord, 403, { fout: 'Geen toegang' });

    if (pad === INITIATIEVEN_BEHEER && verzoek.method === 'GET') {
      return stuurJson(antwoord, 200, { initiatieven: await initiatieven.haalInitiatievenOp() });
    }

    if (pad === WEBINAR_BEHEER && verzoek.method === 'GET') {
      return stuurJson(antwoord, 200, { aanmeldingen: await webinar.haalAanmeldingenOp() });
    }

    if (pad === LIJST && verzoek.method === 'GET') {
      return stuurJson(antwoord, 200, { aanvragen: await opslag.haalAanvragenOp() });
    }

    const [, id, actie] = pad.match(BEHANDELEN) ?? [];
    if (!id || verzoek.method !== 'POST') return stuurJson(antwoord, 404, { fout: 'Niet gevonden' });

    let reden = '';
    // Weigeren kan alleen met een reden; die komt in de weigeringsmail.
    if (actie === 'weigeren') {
      let invoer: unknown;
      try {
        invoer = await leesJson(verzoek);
      } catch {
        return stuurJson(antwoord, 400, { fout: 'Ongeldig verzoek' });
      }
      const controle = controleerReden(invoer);
      if (controle.reden === undefined) return stuurJson(antwoord, 422, { fouten: { reden: controle.fout } });
      reden = controle.reden;
    }

    try {
      // Accepteren: maak het account in Keycloak. Weigeren: stuur de mail met de reden.
      // Die actie draait binnen de databasetransactie (zie behandelAanvraag in opslag.ts).
      // Lukt het account of de e-mail niet, dan blijft de aanvraag in behandeling.
      const resultaat =
        actie === 'toelaten'
          ? await opslag.behandelAanvraag(id, 'toegelaten', keycloak.maakCommunitylid)
          : await opslag.behandelAanvraag(id, 'geweigerd', (aanvraag) => mail.stuurWeigering(aanvraag, reden), reden);

      if (resultaat === 'gelukt') return stuurJson(antwoord, 200, { status: 'gelukt' });
      const [status, fout] = MELDINGEN[resultaat];
      return stuurJson(antwoord, status, { fout });
    } catch (fout) {
      if (fout instanceof AccountBestaatAl) {
        return stuurJson(antwoord, 409, { fout: 'Er bestaat al een account met dit e-mailadres' });
      }
      throw fout;
    }
  };

  return createServer(async (verzoek, antwoord) => {
    // Haal alleen het pad uit de URL (zonder ?query) om te bepalen welke route het is.
    const pad = new URL(verzoek.url ?? '/', 'http://localhost').pathname;

    try {
      // De router: stuur elk pad naar de juiste functie.
      if (pad === '/api/toegang-aanvragen') return await verwerkAanvraag(verzoek, antwoord);
      if (pad === ACCOUNT) return await verwerkAccount(verzoek, antwoord);
      if (pad === INITIATIEF_MELDEN) return await verwerkMelding(verzoek, antwoord);
      if (pad === INITIATIEF_INDIENEN) return await verwerkIndiening(verzoek, antwoord);
      if (pad === WEBINAR_AANMELDEN) return await verwerkWebinarAanmelding(verzoek, antwoord);
      if (pad.startsWith('/api/beheer/')) return await verwerkBeheer(verzoek, antwoord, pad);
      return stuurJson(antwoord, 404, { fout: 'Niet gevonden' });
    } catch (fout) {
      // Elke onverwachte fout wordt een nette 500, zonder technische details naar buiten.
      return stuurFout(antwoord, fout);
    }
  });
};
