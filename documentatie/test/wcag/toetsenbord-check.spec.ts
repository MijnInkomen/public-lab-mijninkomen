import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { bewaar, open, PAGINAS, SCREENSHOTS, slug } from './paginas';

/**
 * Toetsenbordcheck zonder muis (WCAG 2.1.1, 2.1.2, 2.4.1, 2.4.3, 2.4.7).
 * Per pagina: alles bereikbaar met Tab, zichtbare focus, logische volgorde, skiplink en geen toetsenbordval.
 * De formulieren (Toegang aanvragen, Initiatief melden) worden ingevuld met alleen het toetsenbord.
 */

const MAX_TABS = 150;
/** Zoveel pixels omhoog springen telt als opvallende sprong in de Tab-volgorde. */
const SPRONG_OMHOOG = 150;
/** Wachttijd na elke Tab, zodat een overgang (transition) van de focusstijl klaar is. */
const WACHT_NA_TAB = 300;
/** Een datumveld heeft in Chromium 4 Tab-stops (dag, maand, jaar, kalender). Pas daarna telt het als vastzitten. */
const MAX_ZELFDE_FOCUS = 6;

mkdirSync(SCREENSHOTS, { recursive: true });
const screenshot = (naam: string) => join(SCREENSHOTS, `${naam}.png`);

type Stijl = { outline: string; boxShadow: string; border: string; background: string; textDecoration: string };
type Element = { id: string; beschrijving: string; y: number; x: number; stijl: Stijl };

/**
 * Geeft elk zichtbaar bedienbaar element een nummer (data-wcag-id) en onthoudt de stijl zonder focus.
 * Zo kunnen we straks vergelijken: wat kreeg focus, en zag het er anders uit?
 */
const markeerBedienbaar = (page: Page) =>
  page.evaluate(() => {
    const SELECTOR =
      'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
    const lijst: { id: string; beschrijving: string }[] = [];
    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el, index) => {
      const zichtbaar = el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
      const rect = el.getBoundingClientRect();
      const uitgeschakeld = (el as HTMLButtonElement).disabled;
      if (!zichtbaar || rect.width === 0 || rect.height === 0 || uitgeschakeld) return;
      el.dataset.wcagId = String(index);
      const tekst = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('name') || el.id || '').trim();
      lijst.push({
        id: String(index),
        beschrijving: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''} "${tekst.slice(0, 60)}"${el.getAttribute('href') ? ` → ${el.getAttribute('href')}` : ''}`,
      });
    });
    return lijst;
  });

/** Stijl van een element die laat zien of het focus heeft. */
const leesStijl = (page: Page, id: string) =>
  page.evaluate((wcagId) => {
    const el = document.querySelector<HTMLElement>(`[data-wcag-id="${wcagId}"]`);
    if (!el) return null;
    const s = getComputedStyle(el);
    const outline = s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0 ? 'none' : `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`;
    return {
      outline,
      boxShadow: s.boxShadow,
      border: `${s.borderTopColor} ${s.borderTopWidth} ${s.borderBottomColor} ${s.borderBottomWidth}`,
      background: s.backgroundColor,
      textDecoration: s.textDecorationLine,
    } satisfies Stijl;
  }, id);

/** Wat heeft nu de focus? */
const huidigeFocus = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body || el === document.documentElement) return null;
    const rect = el.getBoundingClientRect();
    const tekst = (el.innerText || el.getAttribute('aria-label') || el.id || '').trim();
    return {
      id: el.dataset.wcagId ?? null,
      zichtbaar: el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && rect.width > 0 && rect.height > 0,
      beschrijving: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''} "${tekst.slice(0, 60)}"${el.getAttribute('href') ? ` → ${el.getAttribute('href')}` : ''}`,
      y: Math.round(rect.top + window.scrollY),
      x: Math.round(rect.left + window.scrollX),
    };
  });

const zelfdeStijl = (a: Stijl, b: Stijl) =>
  a.outline === b.outline &&
  a.boxShadow === b.boxShadow &&
  a.border === b.border &&
  a.background === b.background &&
  a.textDecoration === b.textDecoration;

for (const { naam, pad } of PAGINAS) {
  test(`toetsenbord: ${naam} (${pad})`, async ({ page }) => {
    await open(page, pad);
    const naamBestand = slug(pad);
    const bedienbaar = await markeerBedienbaar(page);

    // Stijl van elk element zonder focus, om straks mee te vergelijken.
    const zonderFocus = new Map<string, Stijl>();
    for (const { id } of bedienbaar) {
      const stijl = await leesStijl(page, id);
      if (stijl) zonderFocus.set(id, stijl);
    }

    // a + c + f: Tab door de hele pagina en noteer wat focus krijgt.
    const volgorde: Element[] = [];
    const geenZichtbareFocus: string[] = [];
    const sprongen: string[] = [];
    let vast: string | null = null;
    let eersteId: string | null = null;
    let herhaald = 0;
    let vorige: string | null = null;

    for (let tab = 0; tab < MAX_TABS; tab++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(WACHT_NA_TAB);
      const focus = await huidigeFocus(page);
      if (!focus) break; // De focus is de pagina uit (naar de browser): einde van de ronde.

      const sleutel = focus.id ?? focus.beschrijving;
      if (tab > 0 && sleutel === eersteId) break; // Weer bovenaan: einde van de ronde.
      if (tab === 0) eersteId = sleutel;

      // f: steeds dezelfde focus = de focus zit vast.
      herhaald = sleutel === vorige ? herhaald + 1 : 0;
      if (herhaald >= MAX_ZELFDE_FOCUS) {
        vast = focus.beschrijving;
        await page.screenshot({ path: screenshot(`${naamBestand}-toetsenbordval`) });
        break;
      }
      vorige = sleutel;
      // Een tweede Tab-stop binnen hetzelfde element (zoals een datumveld) niet opnieuw meten.
      if (herhaald > 0) continue;

      // b: zichtbare focus = de stijl is anders dan zonder focus.
      const stijl = focus.id ? await leesStijl(page, focus.id) : null;
      const basis = focus.id ? zonderFocus.get(focus.id) : undefined;
      // Elementen die pas bij focus verschijnen (bijv. ankerlinks bij kopjes) hebben geen basisstijl:
      // die moeten met focus in elk geval zichtbaar zijn.
      const onzichtbaar = !focus.id && !focus.zichtbaar;
      if (onzichtbaar || (stijl && basis && zelfdeStijl(stijl, basis))) {
        geenZichtbareFocus.push(focus.beschrijving);
        await page.screenshot({ path: screenshot(`${naamBestand}-geen-focus-${geenZichtbareFocus.length}`) });
      }

      // c: een grote sprong omhoog in de Tab-volgorde.
      const laatste = volgorde.at(-1);
      if (laatste && laatste.y - focus.y > SPRONG_OMHOOG) {
        sprongen.push(`${laatste.beschrijving} (y=${laatste.y}) → ${focus.beschrijving} (y=${focus.y})`);
      }

      volgorde.push({ id: sleutel, beschrijving: focus.beschrijving, y: focus.y, x: focus.x, stijl: stijl ?? basis ?? ({} as Stijl) });
    }

    // a: welke zichtbare bedienbare elementen kregen nooit focus?
    const bereikt = new Set(volgorde.map(({ id }) => id));
    const nietBereikt = bedienbaar.filter(({ id }) => !bereikt.has(id)).map(({ beschrijving }) => beschrijving);
    if (nietBereikt.length > 0) await page.screenshot({ path: screenshot(`${naamBestand}-niet-bereikbaar`), fullPage: true });

    // d: skiplink. De eerste Tab moet naar een link naar de inhoud gaan, en Enter moet daar naartoe springen.
    await open(page, pad);
    await page.keyboard.press('Tab');
    const skip = await page.evaluate(() => {
      const el = document.activeElement as HTMLAnchorElement | null;
      return el?.tagName === 'A' ? { tekst: el.innerText.trim(), href: el.getAttribute('href') ?? '' } : null;
    });
    const isSkiplink = Boolean(skip && skip.href.startsWith('#') && /inhoud|content/i.test(skip.tekst));
    let skiplinkWerkt = false;
    if (isSkiplink) {
      await page.keyboard.press('Enter');
      // Werkt als de focus nu in of op het doel staat, of als de volgende Tab in de hoofdinhoud uitkomt.
      const doel = skip!.href.slice(1);
      await page.keyboard.press('Tab');
      skiplinkWerkt = await page.evaluate((doelId) => {
        const doelEl = document.getElementById(doelId);
        const main = document.querySelector('main');
        const actief = document.activeElement;
        const voorbijHeader = !document.querySelector('nav.navbar')?.contains(actief);
        return Boolean(actief && ((doelEl && doelEl.contains(actief)) || (main && main.contains(actief)) || voorbijHeader));
      }, doel);
    }
    if (!isSkiplink || !skiplinkWerkt) await page.screenshot({ path: screenshot(`${naamBestand}-skiplink`) });

    const resultaat = {
      naam,
      pad,
      aantalBedienbaar: bedienbaar.length,
      aantalTabs: volgorde.length,
      volgorde: volgorde.map(({ beschrijving, y }) => `${y}: ${beschrijving}`),
      nietBereikt,
      geenZichtbareFocus,
      sprongen,
      vast,
      skiplink: { eersteTab: skip, isSkiplink, werkt: skiplinkWerkt },
    };
    bewaar(`toetsenbord-${naamBestand}`, resultaat);

    expect.soft(nietBereikt, 'elementen die niet met Tab te bereiken zijn').toEqual([]);
    expect.soft(geenZichtbareFocus, 'elementen zonder zichtbare focus').toEqual([]);
    expect.soft(vast, 'toetsenbordval').toBeNull();
    expect.soft(isSkiplink && skiplinkWerkt, 'skiplink als eerste Tab die werkt').toBe(true);
  });
}

/** e: formulieren invullen met alleen Tab, typen, pijltjestoetsen en Enter. */
const FORMULIEREN = [
  {
    naam: 'Toegang aanvragen',
    pad: '/toegang-aanvragen/',
    api: '**/api/toegang-aanvragen',
    knop: 'Toegang aanvragen',
    bevestiging: 'Bedankt! We hebben je aanvraag ontvangen.',
    velden: [
      { id: 'toegang-naam', soort: 'tekst', waarde: 'Sam de Vries' },
      { id: 'toegang-organisatie', soort: 'tekst', waarde: 'Gemeente Utrecht' },
      { id: 'toegang-functie', soort: 'keuze', waarde: 'Sch' },
      { id: 'toegang-email', soort: 'tekst', waarde: 'sam@gemeente.nl' },
      // 01-01-2026: goed in elke volgorde van dag en maand.
      { id: 'toegang-gesprek', soort: 'datum', waarde: '01012026' },
    ],
  },
  {
    naam: 'Initiatief melden',
    pad: '/initiatief-melden/',
    api: '**/api/initiatieven',
    knop: 'Initiatief versturen',
    bevestiging: 'Bedankt! We hebben je initiatief ontvangen.',
    velden: [
      { id: 'melden-naam', soort: 'tekst', waarde: 'Sam de Vries' },
      { id: 'melden-organisatie', soort: 'tekst', waarde: 'Gemeente Utrecht' },
      { id: 'melden-email', soort: 'tekst', waarde: 'sam@gemeente.nl' },
      { id: 'melden-titel', soort: 'tekst', waarde: 'Testinitiatief' },
      { id: 'melden-fase', soort: 'keuze', waarde: 'Het' },
      { id: 'melden-omschrijving', soort: 'tekst', waarde: 'Een test met alleen het toetsenbord.' },
      { id: 'melden-link', soort: 'tekst', waarde: 'https://www.example.org' },
    ],
  },
] as const;

/** Druk op Tab tot het element met dit id de focus heeft. */
const tabNaar = async (page: Page, id: string) => {
  for (let tab = 0; tab < MAX_TABS; tab++) {
    if (await page.evaluate((doel) => document.activeElement?.id === doel, id)) return true;
    await page.keyboard.press('Tab');
  }
  return false;
};

/** Druk op Tab tot de verstuurknop de focus heeft. */
const tabNaarKnop = async (page: Page, tekst: string) => {
  for (let tab = 0; tab < MAX_TABS; tab++) {
    const gevonden = await page.evaluate(
      (knop) => document.activeElement?.tagName === 'BUTTON' && (document.activeElement as HTMLElement).innerText.includes(knop),
      tekst,
    );
    if (gevonden) return true;
    await page.keyboard.press('Tab');
  }
  return false;
};

for (const formulier of FORMULIEREN) {
  test(`formulier met toetsenbord: ${formulier.naam}`, async ({ page }) => {
    const verzoeken: string[] = [];
    // Geen echte back-end: onderschep het verzoek en geef een nep-antwoord 201.
    // Na elke open() opnieuw, want de laatst toegevoegde route gaat voor.
    const onderschep = () =>
      page.route(formulier.api, async (route) => {
        verzoeken.push(route.request().postData() ?? '');
        await route.fulfill({ status: 201, contentType: 'application/json', body: '{"status":"ingediend"}' });
      });
    await open(page, formulier.pad);
    await onderschep();

    // 1. Leeg versturen: Tab naar de knop zonder iets in te vullen en druk op Enter.
    const knopLeeg = await tabNaarKnop(page, formulier.knop);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const focusNaLeeg = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return null;
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id,
        bevatFoutsamenvatting: Boolean(el.querySelector('[role="alert"]')),
        tekst: el.innerText.trim().slice(0, 80),
      };
    });
    const focusOpSamenvatting = Boolean(focusNaLeeg?.bevatFoutsamenvatting);
    const eersteVeld = formulier.velden[0].id;
    const focusOpEersteVeld = focusNaLeeg?.id === eersteVeld;
    if (!focusOpSamenvatting && !focusOpEersteVeld) await page.screenshot({ path: screenshot(`${slug(formulier.pad)}-leeg-versturen`) });

    // 2. Invullen met alleen het toetsenbord.
    const verzoekenBijLeeg = verzoeken.length;
    await open(page, formulier.pad);
    await onderschep();
    const problemen: string[] = [];
    const pijltjes: { veld: string; kiestOptie: boolean }[] = [];
    for (const veld of formulier.velden) {
      if (!(await tabNaar(page, veld.id))) {
        problemen.push(`${veld.id} niet bereikbaar met Tab`);
        continue;
      }
      if (veld.soort === 'keuze') {
        // Eerst pijltje omlaag. Op macOS opent dat de lijst in plaats van te kiezen; dat leggen we vast.
        await page.keyboard.press('ArrowDown');
        const naPijltje = await page.inputValue(`#${veld.id}`);
        pijltjes.push({ veld: veld.id, kiestOptie: Boolean(naPijltje) });
        // Daarna de eerste letters typen: zo kies je in een keuzelijst ook met alleen het toetsenbord.
        if (!naPijltje) await page.keyboard.type(veld.waarde);
        const waarde = await page.inputValue(`#${veld.id}`);
        if (!waarde) problemen.push(`${veld.id}: geen keuze gemaakt met pijltjes of typen`);
      } else {
        await page.keyboard.type(veld.waarde);
        const waarde = await page.inputValue(`#${veld.id}`);
        if (!waarde) problemen.push(`${veld.id}: typen leverde geen waarde op`);
      }
    }
    const knopGevonden = await tabNaarKnop(page, formulier.knop);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    const bevestigd = await page.getByText(formulier.bevestiging).isVisible();
    const focusNaVersturen = await page.evaluate(() => (document.activeElement as HTMLElement | null)?.innerText.trim().slice(0, 80) ?? null);
    if (!bevestigd || problemen.length > 0) await page.screenshot({ path: screenshot(`${slug(formulier.pad)}-invullen`), fullPage: true });

    bewaar(`formulier-${slug(formulier.pad)}`, {
      naam: formulier.naam,
      pad: formulier.pad,
      leegVersturen: { knopBereikt: knopLeeg, focus: focusNaLeeg, focusOpSamenvatting, focusOpEersteVeld, verzoeken: verzoekenBijLeeg },
      invullen: { problemen, pijltjes, knopBereikt: knopGevonden, verzoeken: verzoeken.length - verzoekenBijLeeg, bevestigd, focusNaVersturen },
    });

    expect.soft(focusOpSamenvatting || focusOpEersteVeld, 'focus na leeg versturen').toBe(true);
    expect.soft(problemen, 'problemen bij invullen').toEqual([]);
    expect.soft(verzoekenBijLeeg, 'leeg versturen stuurt niets').toBe(0);
    expect.soft(verzoeken.length - verzoekenBijLeeg, 'precies één (onderschept) verzoek na invullen').toBe(1);
    expect.soft(bevestigd, 'bevestiging zichtbaar').toBe(true);
  });
}
