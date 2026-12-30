import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';

// Playwright draait vanuit de map documentatie (zie test/wcag/playwright.wcag.config.ts).
const hier = join(process.cwd(), 'test/wcag');

/**
 * Alle openbare pagina's (niveau 1): te openen zonder in te loggen.
 * Niet meegenomen: /inloggen/ (nginx stuurt die direct door naar het inlogscherm)
 * en alles achter de login (communityomgeving, beheer, account).
 */
export const PAGINAS = [
  { naam: 'Home', pad: '/', bestand: 'src/pages/index.tsx' },
  { naam: 'Wat kan MijnInkomen', pad: '/wat-kan-het/', bestand: 'docs/ontwikkelingen/huidig.mdx' },
  { naam: 'Waar werkt MijnInkomen naar', pad: '/waar-werkt-het-naar-toe/', bestand: 'docs/ontwikkelingen/toekomst.mdx' },
  { naam: 'Project: status voor inwoners', pad: '/ontwikkelingen/project/status-voor-inwoners/', bestand: 'src/pages/ontwikkelingen/project/status-voor-inwoners.md' },
  { naam: 'Project: basisproces bijzondere bijstand', pad: '/ontwikkelingen/project/basisproces-bijzondere-bijstand/', bestand: 'src/pages/ontwikkelingen/project/basisproces-bijzondere-bijstand.md' },
  { naam: "Project: aansluiting 's-Hertogenbosch", pad: '/ontwikkelingen/project/aansluiting-s-hertogenbosch/', bestand: 'src/pages/ontwikkelingen/project/aansluiting-s-hertogenbosch.md' },
  { naam: 'Meer weten', pad: '/meer-weten/', bestand: 'src/pages/meer-weten.md' },
  { naam: 'Webinar', pad: '/meer-weten/webinar/', bestand: 'src/pages/meer-weten/webinar.md' },
  { naam: 'Communitylid worden', pad: '/meer-weten/communitylid/', bestand: 'src/pages/meer-weten/communitylid.md' },
  { naam: 'Initiatief melden', pad: '/initiatief-melden/', bestand: 'src/pages/initiatief-melden.tsx' },
  { naam: 'Toegang aanvragen', pad: '/toegang-aanvragen/', bestand: 'src/pages/toegang-aanvragen.tsx' },
  { naam: 'Contact', pad: '/contact/', bestand: 'src/pages/contact.tsx' },
  { naam: 'Privacyverklaring', pad: '/privacy/', bestand: 'src/pages/privacy.md' },
  { naam: 'Geen toegang', pad: '/geen-toegang/', bestand: 'src/pages/geen-toegang.md' },
  // Zonder login te openen, maar bedoeld voor communityleden (staat niet in het menu).
  { naam: 'Bijeenkomst aanmelden', pad: '/agenda/aanmelden/', bestand: 'src/pages/agenda/aanmelden.tsx' },
] as const;

/** Bestandsvriendelijke naam, bijvoorbeeld "toegang-aanvragen". */
export const slug = (pad: string) => pad.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';

/**
 * Nep-antwoorden, zodat er niets naar een echte back-end gaat:
 * - /community/publiek.json: het echte voorbeeldbestand (in productie geeft nginx dit bestand);
 * - /api/**: altijd 201, zodat een formulier "verstuurd" lijkt.
 */
export const zetNepAntwoorden = async (page: Page) => {
  const publiek = readFileSync(join(hier, '../../../community/publiek.json'), 'utf8');
  await page.route('**/community/publiek.json', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: publiek }),
  );
  await page.route('**/api/**', (route) =>
    route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ status: 'ingediend' }) }),
  );
};

/** Opent een pagina en wacht tot alles geladen is (ook de kaarten met ontwikkelingen). */
export const open = async (page: Page, pad: string) => {
  await zetNepAntwoorden(page);
  await page.goto(pad);
  await page.waitForLoadState('networkidle');
};

/** Resultaten komen in tmp/wcag/ als JSON, zodat het rapport ze kan gebruiken. */
export const bewaar = (naam: string, data: unknown) => {
  const map = join(hier, '../../tmp/wcag');
  mkdirSync(map, { recursive: true });
  writeFileSync(join(map, `${naam}.json`), JSON.stringify(data, null, 2));
};

export const SCREENSHOTS = join(hier, 'screenshots');
