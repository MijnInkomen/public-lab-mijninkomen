# Toegankelijkheidscheck (WCAG) openbare website – niveau 1

Datum: 31 december 2026
Branch: `feat/wcag-check` (gemaakt vanaf `dev`, commit `f6c7559`)

Dit rapport legt bevindingen vast. Er is niets opgelost of aangepast aan de site.

## 1. Methode

### Norm

WCAG 2.1, niveau A en AA.

### Tools

1. **axe** (`@axe-core/playwright` 4.14.1) met de tags `wcag2a`, `wcag2aa`, `wcag21a` en `wcag21aa`.
   Test: `documentatie/test/wcag/axe-check.spec.ts`
2. **Geautomatiseerde toetsenbordtest** met Playwright 1.60.0, zonder muis.
   Test: `documentatie/test/wcag/toetsenbord-check.spec.ts`
   Per pagina:
   - **Bereikbaarheid:** steeds op Tab drukken tot de focus de pagina verlaat (maximaal 150 keer). Daarna vergelijken met alle zichtbare links, knoppen en formuliervelden.
   - **Zichtbare focus:** de stijl met focus (outline, box-shadow, rand, achtergrond, onderstreping) vergelijken met de stijl zonder focus. Elementen die pas bij focus verschijnen, moeten dan zichtbaar zijn.
   - **Volgorde:** een sprong van meer dan 150 pixels omhoog telt als opvallend.
   - **Skiplink:** de eerste Tab moet een link naar de inhoud geven. Na Enter moet de volgende Tab niet meer in het menu uitkomen.
   - **Toetsenbordval:** als de focus 6 keer achter elkaar op hetzelfde element blijft, telt dat als vastzitten.
   - **Formulieren** (Toegang aanvragen, Initiatief melden): eerst leeg versturen, daarna alle velden invullen met alleen Tab, typen, pijltjestoetsen en Enter. Het verzoek naar de back-end wordt onderschept met een nep-antwoord 201. Er gaat niets naar een echte back-end.

### Omgeving

- De site is gebouwd met `pnpm run build` en lokaal gestart met `pnpm docusaurus serve --port 3100`.
- Browser: Chromium (headless) op macOS, venster 1280 × 900 pixels.
- `/community/publiek.json` (de kaarten bij Ontwikkelingen) kwam uit het echte voorbeeldbestand via een onderschept verzoek. Lokaal levert `docusaurus serve` dit bestand niet, in productie doet nginx dat wel.

Zelf draaien:

```bash
cd documentatie
pnpm run build
pnpm docusaurus serve --port 3100 --no-open
npx playwright test --config test/wcag/playwright.wcag.config.ts
```

De ruwe resultaten komen per pagina als JSON in `documentatie/tmp/wcag/`. Die map staat in `.gitignore`.

### Pagina's (15)

| Pagina | Adres | Bronbestand |
| --- | --- | --- |
| Home | `/` | `documentatie/src/pages/index.tsx` |
| Wat kan MijnInkomen | `/wat-kan-het/` | `documentatie/docs/ontwikkelingen/huidig.mdx` |
| Waar werkt MijnInkomen naar | `/waar-werkt-het-naar-toe/` | `documentatie/docs/ontwikkelingen/toekomst.mdx` |
| Project: status voor inwoners | `/ontwikkelingen/project/status-voor-inwoners/` | `documentatie/src/pages/ontwikkelingen/project/status-voor-inwoners.md` |
| Project: basisproces bijzondere bijstand | `/ontwikkelingen/project/basisproces-bijzondere-bijstand/` | `documentatie/src/pages/ontwikkelingen/project/basisproces-bijzondere-bijstand.md` |
| Project: aansluiting 's-Hertogenbosch | `/ontwikkelingen/project/aansluiting-s-hertogenbosch/` | `documentatie/src/pages/ontwikkelingen/project/aansluiting-s-hertogenbosch.md` |
| Meer weten | `/meer-weten/` | `documentatie/src/pages/meer-weten.md` |
| Webinar | `/meer-weten/webinar/` | `documentatie/src/pages/meer-weten/webinar.md` |
| Communitylid worden | `/meer-weten/communitylid/` | `documentatie/src/pages/meer-weten/communitylid.md` |
| Initiatief melden | `/initiatief-melden/` | `documentatie/src/pages/initiatief-melden.tsx` |
| Toegang aanvragen | `/toegang-aanvragen/` | `documentatie/src/pages/toegang-aanvragen.tsx` |
| Contact | `/contact/` | `documentatie/src/pages/contact.tsx` |
| Privacyverklaring | `/privacy/` | `documentatie/src/pages/privacy.md` |
| Geen toegang | `/geen-toegang/` | `documentatie/src/pages/geen-toegang.md` |
| Bijeenkomst aanmelden | `/agenda/aanmelden/` | `documentatie/src/pages/agenda/aanmelden.tsx` |

Niet meegenomen:
- `/inloggen/`: nginx stuurt deze pagina direct door naar het inlogscherm.
- Alle pagina's achter de login: communityomgeving, beheer en account.

`/agenda/aanmelden/` is wel meegenomen: de pagina is zonder login te openen, al is hij bedoeld voor communityleden en staat hij niet in het menu.

### Beperkingen

- **Automatische tools vinden maar een deel van de toegankelijkheidsproblemen.** Ze controleren bijvoorbeeld niet of teksten begrijpelijk zijn, of alt-teksten kloppen met het plaatje, of de volgorde voor een mens logisch voelt.
- **Een handmatige test met een schermlezer (zoals NVDA of VoiceOver) is nog niet gedaan.**
- Getest in één browser (Chromium) en op één schermgrootte (1280 × 900). Mobiel formaat, inzoomen tot 400% (WCAG 1.4.10) en andere browsers zijn niet getest.
- Een deel van de pagina's bevat alleen "Deze pagina komt later." Als daar inhoud bij komt, moet de check opnieuw.

---

## 2. Bevindingen axe

| Pagina | Probleem (in gewone taal) | WCAG-criterium | Ernst | Aantal elementen | Bestand waar het waarschijnlijk vandaan komt |
| --- | --- | --- | --- | --- | --- |
| Contact (`/contact/`) | De lijst met contactgegevens (`<dl>`) bevat extra `<div>`-lagen. Daardoor staan de begrippen (`<dt>`) en uitleg (`<dd>`) niet direct in de lijst. Een schermlezer leest ze dan misschien niet als lijst voor. | 1.3.1 Info en relaties (A) | serious | 1 (`<dl>`) | `documentatie/src/components/contact/ContactGegevens.tsx` (regels 28–46) |
| Contact (`/contact/`) | Gevolg van hetzelfde probleem: de `<dt>`- en `<dd>`-elementen ("E-mail programmateam", "Reactietijd") staan niet direct in een `<dl>`. | 1.3.1 Info en relaties (A) | serious | 4 (2× `<dt>`, 2× `<dd>`) | `documentatie/src/components/contact/ContactGegevens.tsx` (regels 28–46) |

Op de andere 14 pagina's vond axe geen fouten.

### Door axe niet te beoordelen (handmatig nakijken)

Bij deze elementen kon axe het kleurcontrast niet berekenen. Dat is geen fout, maar het moet met de hand worden nagekeken:

| Element | Op welke pagina's | Reden volgens axe | Waarschijnlijk bestand |
| --- | --- | --- | --- |
| Menu-items in de header (Home, Ontwikkelingen, Meer weten, Initiatief melden, Contact, en het actieve menu-item) | Alle 15 pagina's | Achtergrondkleur niet te bepalen door een pseudo-element | `documentatie/src/css/mijninkomen.css`, `documentatie/src/css/custom.css` |
| Knop "Inloggen" in de header | Alle 15 pagina's | Achtergrondkleur niet te bepalen door een pseudo-element | `documentatie/src/css/mijninkomen.css` (`.mijninkomen-inloggen`) |
| Keuzelijst "Functie" | Toegang aanvragen | Achtergrondkleur niet te bepalen door een achtergrondafbeelding (het pijltje) | `documentatie/src/components/toegang/ToegangFormulier.tsx` |
| Keuzelijst "Hoe ver is het initiatief?" | Initiatief melden | Achtergrondkleur niet te bepalen door een achtergrondafbeelding (het pijltje) | `documentatie/src/components/initiatief/InitiatiefFormulier.tsx` |
| Pijltjes "→" in links en knoppen | Home, Contact, Toegang aanvragen, Initiatief melden | Bevat alleen tekens, geen tekst | Diverse componenten. Het pijltje is meestal al verborgen voor schermlezers (`aria-hidden`). |

---

## 3. Bevindingen toetsenbordcheck

| Pagina | Alles bereikbaar? | Focus zichtbaar? | Volgorde logisch? | Skiplink werkt? | Formulier met toetsenbord? | Opmerking |
| --- | --- | --- | --- | --- | --- | --- |
| Home | Ja (24 van 24) | Ja | Ja | Ja | n.v.t. | |
| Wat kan MijnInkomen | Ja (29 van 29) | Ja | Ja | Ja | n.v.t. | 1 sprong omhoog. Verklaarbaar: de kaarten staan in twee kolommen en de volgorde gaat per rij van links naar rechts. Elke kaart heeft 2 links ("titel" en "Lees meer") naar `#`. |
| Waar werkt MijnInkomen naar | Ja (27 van 27) | Ja | Ja | Ja | n.v.t. | 2 sprongen omhoog, met dezelfde verklaring (twee kolommen). Ook hier linken de kaarten naar `#`. |
| Project: status voor inwoners | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Project: basisproces bijzondere bijstand | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Project: aansluiting 's-Hertogenbosch | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Meer weten | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Webinar | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Communitylid worden | Ja (16 van 16) | Ja | Ja | Ja | n.v.t. | |
| Initiatief melden | Ja (25 van 25) | Ja | Ja | Ja | Ja | Leeg versturen: de focus gaat naar de foutsamenvatting. Invullen en versturen lukt met alleen het toetsenbord. Daarna krijgt de bevestiging de focus. |
| Toegang aanvragen | Ja (24 van 24) | Ja | Ja | Ja | Ja | Zelfde als Initiatief melden. Het datumveld heeft 4 Tab-stops (dag, maand, jaar, kalender). Dat is normaal gedrag van Chromium en geen toetsenbordval. |
| Contact | Ja (19 van 19) | Ja | Ja | Ja | n.v.t. | |
| Privacyverklaring | Ja (17 van 17) | Ja | Ja | Ja | n.v.t. | 6 extra Tab-stops: de verborgen ankerlinks bij de kopjes ("Direct link naar …"). Die worden zichtbaar zodra ze focus krijgen (na een overgang van ca. 0,3 seconde). |
| Geen toegang | Ja (17 van 17) | Ja | Ja | Ja | n.v.t. | |
| Bijeenkomst aanmelden | Ja (16 van 16) | Ja | Ja | Ja | Niet getest | Dit formulier stuurt niets naar een server en valt buiten de twee formulieren uit de opdracht. |

Toelichting:
- **Skiplink:** op elke pagina geeft de eerste Tab de link "Ga naar hoofdinhoud" (van Docusaurus). Na Enter komt de volgende Tab buiten het menu uit.
- **Zichtbare focus:** de focusrand is de standaardrand van de browser (blauw, 1 pixel, `rgb(0, 95, 204)`). Er is geen eigen focusstijl gevonden. De rand is wel zichtbaar, en daarmee voldoet de site aan 2.4.7.
- **Toetsenbordval:** op geen enkele pagina gevonden.
- **Keuzelijsten:** in deze testomgeving (Chromium op macOS) kiest pijltje omlaag geen optie, het opent de lijst. Een keuze maken lukte wel door de eerste letters te typen. Dit is gedrag van de browser en het besturingssysteem bij een gewone `<select>`, niet van de site. Op Windows is het niet getest.
- **Screenshots:** de test maakt alleen een screenshot bij een toetsenbordprobleem in `documentatie/test/wcag/screenshots/`. Er zijn geen problemen gevonden, dus de map is leeg.

---

## 4. Samenvatting

| Ernst | axe | Toetsenbord | Totaal |
| --- | --- | --- | --- |
| critical | 0 | 0 | 0 |
| serious | 2 regels (5 elementen) | 0 | 2 |
| moderate | 0 | 0 | 0 |
| minor | 0 | 0 | 0 |

- **Gevonden fouten:** 2 axe-regels, allebei op de **contactpagina** en allebei met dezelfde oorzaak: de opbouw van de lijst met contactgegevens.
- **Fouten in header of footer:** geen. Er staat dus geen fout op elke pagina.
- **Wat op elke pagina terugkomt:** de **menu-items en de knop Inloggen in de header**. axe kon daar het kleurcontrast niet berekenen. Dat moet met de hand worden nagekeken.
- **Toetsenbord:** alle 15 pagina's zijn helemaal met het toetsenbord te bedienen. De focus is zichtbaar, de skiplink werkt en er is geen toetsenbordval. Beide formulieren zijn met alleen het toetsenbord in te vullen en te versturen. Bij leeg versturen gaat de focus naar de foutsamenvatting.
- **Nog te doen:** een handmatige test met een schermlezer, en de handmatige contrastcontrole.

---

## 5. Voorstel verbeterpunten (issues)

1. **Contactgegevens: lijst correct opbouwen** – In `ContactGegevens.tsx` staan `<dt>` en `<dd>` in een extra `<div>` binnen de `<dl>`. Haal de extra laag weg, zodat elke `<div>` in de `<dl>` direct een `<dt>` en `<dd>` bevat. *(WCAG 1.3.1 Info en relaties, A)*
2. **Kleurcontrast header handmatig controleren** – Meet met de hand het contrast van de menu-items (ook het actieve item) en de knop "Inloggen". axe kon het niet berekenen door een pseudo-element. *(WCAG 1.4.3 Contrast (minimum), AA)*
3. **Kleurcontrast keuzelijsten handmatig controleren** – Controleer het contrast van de keuzelijsten "Functie" (Toegang aanvragen) en "Hoe ver is het initiatief?" (Initiatief melden). axe kon het niet berekenen door de achtergrondafbeelding. *(WCAG 1.4.3 Contrast (minimum), AA)*
4. **Handmatige test met een schermlezer** – Test de 15 openbare pagina's en beide formulieren met NVDA of VoiceOver, vooral de foutmeldingen en de bevestiging na versturen. *(WCAG 4.1.2 Naam, rol, waarde, A; 4.1.3 Statusberichten, AA)*
5. **Toegankelijkheidscheck uitbreiden naar mobiel en inzoomen** – Draai de check ook op mobiel formaat en met 400% zoom. Dat is nu niet getest. *(WCAG 1.4.10 Reflow, AA)*
6. **Kaarten bij Ontwikkelingen linken nergens naartoe** – Elke kaart heeft twee links naar `#` (`PubliekeFeatures.tsx`). Een toetsenbordgebruiker komt dus op links die niets doen. De test vond hier geen WCAG-fout, maar het is verwarrend. Laat de link naar de projectpagina gaan of haal hem weg. *(Geen WCAG-fout gevonden; gerelateerd aan 2.4.4 Linkdoel)*
