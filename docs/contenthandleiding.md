# Contenthandleiding openbare website MijnInkomen (niveau 1)

## 1. Voor wie is deze handleiding?

Deze handleiding is voor de beheerder bij een gemeente. Je bent geen developer en je werkt niet met een terminal. Toch wil je zelf teksten op de openbare website van MijnInkomen aanpassen. Je wilt ook nieuwe ontwikkelingen kunnen tonen. Dat doe je via de website van GitHub. Je opent een bestand, past de tekst aan en slaat de wijziging op. In deze handleiding staat per onderdeel welk bestand je nodig hebt en wat je wel en niet mag veranderen.

> **Te bevestigen:** de code staat nu op GitLab (gitlab.fdmci.hva.nl). Deze handleiding gaat ervan uit dat de code na de overdracht op GitHub staat. Op GitLab werkt het bijna hetzelfde, maar heten sommige knoppen anders.

---

## 2. Waar staat wat?

Alle paden beginnen vanaf de hoofdmap van de repository.

| Wat zie je op de site | Bestand | Hoe pas je het aan |
| --- | --- | --- |
| Homepage: blok "Wat is MijnInkomen?" | `documentatie/src/components/home/content.ts` (onderdeel `wat`) | Tekst tussen de quotes aanpassen. Zie [hoofdstuk 4](#4-een-tekst-op-de-homepage-aanpassen-contentts). |
| Homepage: blok "Waarom samen?" | `documentatie/src/components/home/content.ts` (onderdeel `waarom`) | Tekst tussen de quotes aanpassen. |
| Homepage: deelnemende gemeenten en logo's | `documentatie/src/components/home/content.ts` (onderdeel `deelnemers`). De logo's staan in `documentatie/static/img/gemeenten/`. | Naam tussen de quotes aanpassen. Voor een nieuwe gemeente heb je ook een logo nodig. |
| Homepage: blok "Recent bijgewerkt" | `documentatie/src/components/home/content.ts` (lijst `projecten`) | Naam, status en datum aanpassen. Let op: dit zijn nu voorbeeldgegevens. |
| Homepage: blok webinar en de datums | `documentatie/src/components/home/content.ts` (onderdeel `webinar` en lijst `webinarDatums`) | Tekst tussen de quotes aanpassen. Een datum toevoegen doe je samen met een developer. Zie [Een webinardatum toevoegen](#een-webinardatum-toevoegen). |
| Menu bovenaan | `documentatie/navConfig.ts` | Alleen de tekst achter `label:` aanpassen. |
| Footer (onderkant van elke pagina) | `documentatie/footerConfig.ts` | Alleen de tekst achter `label:`, `title:`, `html:` en `copyright:` aanpassen. |
| Pagina Contact | `documentatie/src/components/contact/content.ts` | Tekst tussen de quotes aanpassen. |
| Pagina Initiatief melden | `documentatie/src/components/initiatief/content.ts` | Alleen teksten zoals `label`, `omschrijving` en `fout`. Verander nooit een `waarde`. |
| Pagina Meer weten | `documentatie/src/pages/meer-weten.md` | Markdown-pagina. Zie [hoofdstuk 3](#3-een-tekst-op-een-pagina-aanpassen-md-bestanden). |
| Pagina Webinar: titel en aanmeldformulier | `documentatie/src/components/webinar/content.ts` | Alleen bepaalde teksten tussen de quotes. Zie [De pagina Webinar aanpassen](#de-pagina-webinar-aanpassen). |
| Pagina Communitylid worden | `documentatie/src/pages/meer-weten/communitylid.md` | Markdown-pagina. |
| Privacyverklaring | `documentatie/src/pages/privacy.md` | Markdown-pagina. |
| Pagina Inloggen | `documentatie/src/pages/inloggen.md` | Markdown-pagina. |
| Pagina Geen toegang | `documentatie/src/pages/geen-toegang.md` | Markdown-pagina. |
| Projectpagina's (bijv. "Basisproces bijzondere bijstand") | `documentatie/src/pages/ontwikkelingen/project/` | Eén Markdown-bestand per project. Zie [hoofdstuk 6](#6-een-nieuwe-projectpagina-toevoegen). |
| Ontwikkelingen: kop en inleiding van "Wat kan MijnInkomen" | `documentatie/docs/ontwikkelingen/huidig.mdx` | Alleen de regel met `#` en de alinea eronder aanpassen. |
| Ontwikkelingen: kop en inleiding van "Waar werkt MijnInkomen naar" | `documentatie/docs/ontwikkelingen/toekomst.mdx` | Alleen de regel met `#` en de alinea eronder aanpassen. |
| Ontwikkelingen: de kaarten met regelingen en projecten | Issues in GitHub (epics) | Via labels en de beschrijving van een epic. Zie [hoofdstuk 5](#5-een-nieuwe-ontwikkeling-toevoegen-of-de-status-veranderen). |

---

## 3. Een tekst op een pagina aanpassen (.md-bestanden)

Een `.md`-bestand is een Markdown-bestand. Markdown is gewone tekst met een paar tekens voor opmaak:

| Je typt | Je ziet |
| --- | --- |
| `# Titel` | Grote kop (de titel van de pagina) |
| `## Tussenkop` | Kleinere kop |
| `**vet**` | **vet** |
| `- punt` | Een opsommingsteken |
| `[Terug naar de homepage](/)` | Een link |

### Wat is front matter?

Bovenaan elk `.md`-bestand staat een blok tussen twee regels met `---`. Dat heet **front matter**. Dit zijn instellingen van de pagina. Een voorbeeld uit `documentatie/src/pages/privacy.md`:

```md
---
title: Privacyverklaring
description: Wat MijnInkomen doet met de gegevens die je invult in een formulier
hide_table_of_contents: true
---
```

| Regel | Wat doet het? | Mag je het aanpassen? |
| --- | --- | --- |
| `title:` | De naam in het tabblad van de browser. | Ja, alleen de tekst na de dubbele punt. |
| `description:` | Korte uitleg voor zoekmachines. Niet elke pagina heeft deze regel. | Ja, alleen de tekst na de dubbele punt. |
| `hide_table_of_contents: true` | Zorgt dat er geen inhoudsopgave naast de pagina staat. | Nee, laat staan. |
| De regels met `---` | Begin en einde van de front matter. | Nee, nooit weghalen. |

### Stappen

1. Open het bestand op GitHub, bijvoorbeeld `documentatie/src/pages/meer-weten/communitylid.md`.
2. Klik rechtsboven op het **potloodje** (Edit this file).
3. Pas de tekst **onder** de front matter aan. De regel met `#` is de titel die bezoekers op de pagina zien.
4. Wil je ook de naam in het tabblad veranderen? Pas dan de tekst achter `title:` aan.
5. Sla op zoals in [hoofdstuk 7](#7-je-wijziging-opslaan-en-controleren) staat.

### Let op bij Markdown-pagina's

- De site leest deze bestanden als MDX. Dat is Markdown waarin ook code kan staan. Gebruik daarom geen losse tekens `{`, `}` of `<` in je tekst. Dan kan de site niet meer gebouwd worden.
- In `documentatie/src/pages/privacy.md` staat een regel die begint met `{/*` en eindigt met `*/}`. Dat is een notitie voor developers. Bezoekers zien die niet. Laat de tekens staan, of haal de hele regel in één keer weg.
- Het blok dat begint met `:::info` en eindigt met `:::` is een gekleurd informatieblok. Je mag de tekst ertussen aanpassen. Laat de regels met `:::` staan.
- Op een aantal pagina's staat nog "Deze pagina komt later." Die tekst mag je vervangen door de echte inhoud.

---

## 4. Een tekst op de homepage aanpassen (content.ts)

Alle teksten van de homepage staan in één bestand: `documentatie/src/components/home/content.ts`. Dit is een codebestand. Je mag hier **alleen de tekst tussen de quotes** veranderen. Quotes zijn de aanhalingstekens `'...'` of `"..."`. Laat alles daarbuiten precies staan: de namen voor de dubbele punt, de komma's, de haakjes en de quotes zelf.

### Voorbeeld

**Voor:**

```ts
export const wat = {
  bovenkop: 'Gemeenten werken samen',
  titel: 'Wat is MijnInkomen?',
```

**Na:**

```ts
export const wat = {
  bovenkop: 'Samen voor inwoners',
  titel: 'Wat is MijnInkomen?',
```

Alleen de tekst `Gemeenten werken samen` is veranderd in `Samen voor inwoners`. De rest is hetzelfde gebleven.

### Stappen

1. Open `documentatie/src/components/home/content.ts` op GitHub.
2. Klik op het **potloodje**.
3. Zoek de tekst die je wilt veranderen. Tip: gebruik Ctrl+F (Windows) of Cmd+F (Mac).
4. Pas alleen de tekst tussen de quotes aan.
5. Sla op zoals in [hoofdstuk 7](#7-je-wijziging-opslaan-en-controleren) staat.

### Apostrof in je tekst

Staat er een apostrof in je tekst, zoals in `'s-Hertogenbosch`? Gebruik dan dubbele quotes om de tekst heen. Zo staat het ook al in het bestand:

```ts
{ naam: "Gemeente 's-Hertogenbosch", logo: '/img/gemeenten/logo-s-hertogenbosch.png' },
```

### Een webinardatum toevoegen

De datums staan in de lijst `webinarDatums`:

```ts
const webinarDatums = ['2026-07-08', '2026-09-09', '2026-10-14', '2026-11-11', '2026-12-09', '2027-01-13'];
```

De homepage en het aanmeldformulier op de pagina Webinar gebruiken allebei deze lijst.

**Let op:** dezelfde datums staan ook in een tweede bestand: `toegang-api/src/webinar.ts` (lijst `WEBINAR_DATUMS`). Dat bestand controleert de aanmeldingen. De twee lijsten moeten gelijk zijn. Het tweede bestand hoef je **niet** zelf aan te passen. Dat doet een developer, want daarna moet ook de API opnieuw gebouwd worden.

1. Vraag een developer om de nieuwe datum toe te voegen aan `WEBINAR_DATUMS` in `toegang-api/src/webinar.ts`. Wacht tot dat klaar is. Anders kunnen bezoekers de datum wel kiezen, maar krijgen ze een foutmelding als ze zich aanmelden.
2. Open `documentatie/src/components/home/content.ts` en klik op het **potloodje**.
3. Zet de nieuwe datum in de lijst `webinarDatums`, in de vorm `'JJJJ-MM-DD'`. Zet een komma tussen de datums.
4. Zet de datums op volgorde van vroeg naar laat. De homepage toont de eerste datum die vandaag of later is.
5. Sla op zoals in [hoofdstuk 7](#7-je-wijziging-opslaan-en-controleren) staat.

Oude datums hoef je niet weg te halen. De site laat die vanzelf niet meer zien.

### De pagina Webinar aanpassen

De teksten van deze pagina staan in twee bestanden:

| Wat wil je aanpassen? | Bestand | Onderdeel |
| --- | --- | --- |
| De titel bovenaan de pagina | `documentatie/src/components/webinar/content.ts` | `pagina`, de tekst achter `titel:` |
| De kop boven het formulier | `documentatie/src/components/webinar/content.ts` | `pagina`, de tekst achter `formulierTitel:` |
| De knop, het bedankje en andere teksten van het formulier | `documentatie/src/components/webinar/content.ts` | `formulier` |
| De namen van de velden en de foutmeldingen | `documentatie/src/components/webinar/content.ts` | `velden`, alleen de tekst achter `label:`, `omschrijving:` en `fout:` |
| De uitleg onder de titel | `documentatie/src/components/home/content.ts` | `webinar`, de tekst achter `tekst:`. Deze tekst staat ook op de homepage. |

- Verander in `velden` nooit de tekst achter `naam:` of `type:`, ook al staat die tussen quotes. Dan werkt het formulier niet meer.
- De naam in het tabblad van de browser staat in `documentatie/src/pages/meer-weten/webinar.tsx`. Vraag een developer om die aan te passen.

### Een deelnemende gemeente toevoegen

1. Zet het logo als PNG-bestand in `documentatie/static/img/gemeenten/`. Op GitHub: open de map, klik op **Add file** en daarna op **Upload files**.
2. Kopieer in `content.ts` een bestaande regel uit de lijst `gemeenten` en zet hem eronder.
3. Pas de naam en de bestandsnaam van het logo aan. Het pad begint met `/img/gemeenten/`.

---

## 5. Een nieuwe ontwikkeling toevoegen of de status veranderen

De pagina's "Wat kan MijnInkomen" (`/wat-kan-het/`) en "Waar werkt MijnInkomen naar" (`/waar-werkt-het-naar-toe/`) tonen kaarten. Elke kaart is een ontwikkeling.

### Let op: de site toont nu nog voorbeelddata

De kaarten komen op dit moment **niet** uit GitHub. Het onderdeel `documentatie/src/components/ontwikkelingen/PubliekeFeatures.tsx` haalt nu het voorbeeldbestand `community/publiek.json` op. De koppeling met GitHub (`/api/roadmap/publiek/...`) staat er al in, maar is nog uitgezet. Zolang dat zo is, verandert de site niet als je in GitHub iets aanpast.

> **Te bevestigen:** wanneer de koppeling met GitHub wordt aangezet, en door wie. Daarvoor moet een developer één regel in `PubliekeFeatures.tsx` aanpassen.

De rest van dit hoofdstuk beschrijft hoe het werkt **zodra de koppeling aan staat**.

### Hoe komt een epic op de site?

De roadmap-api (`roadmap-api/src/`) haalt issues op uit een GitHub-repository. Een issue komt alleen op de openbare site als:

1. het issue het label **`Epic`** heeft, en
2. het issue het label **`publiek`** heeft.

Het issue komt dan op een van de twee pagina's:

| Staat van het issue in GitHub | Waar op de site |
| --- | --- |
| **Gesloten** (Closed) | "Wat kan MijnInkomen" (`huidig`) |
| **Open** | "Waar werkt MijnInkomen naar" (`toekomstig`) |

Dit staat in `roadmap-api/src/opslag.ts` (functie `haalPubliekeEpicsOp`).

> **Te bevestigen:** in welke GitHub-repository de epics staan. De naam komt uit de instellingen `GITHUB_REPO_OWNER` en `GITHUB_REPO_NAME` in het `.env`-bestand op de server.

### De beschrijving en de gemeenten (het veld "gebruikers")

De tekst op de kaart en de regel "Gebruikt door: ..." komen uit de **beschrijving** (body) van de epic. Die beschrijving moet in een vaste vorm staan: TOML. Dat staat in `roadmap-api/src/server.ts` (functie `vertaalGitHubEpic`) en in `docs/roadmap-api/github-issues.md`.

Zet in de beschrijving van de epic precies deze twee regels:

```toml
beschrijving = "Korting op sport, cultuur en activiteiten voor inwoners met een laag inkomen."
gebruikers = ["Den Haag", "Utrecht"]
```

- `beschrijving`: de tekst op de kaart. Zet hem tussen dubbele quotes.
- `gebruikers`: de gemeenten die de ontwikkeling gebruiken. Zet elke naam tussen dubbele quotes, met een komma ertussen en vierkante haken eromheen.

Klopt de vorm niet, of mist een van de twee regels? Dan slaat de API geen beschrijving en geen gemeenten op. De kaart toont dan de tekst "Deze Epic moet nog uitgewerkt worden door het team".

### De status

De status staat alleen op de kaarten van "Waar werkt MijnInkomen naar". Hij komt uit een label op de epic. Dit zijn de mogelijke statussen (`EPIC_STATUSSEN` in `roadmap-api/src/server.ts`):

- `In Behandeling`
- `Trechter`
- `Refinement`
- `PI Ready`

Heeft een epic geen van deze labels? Dan krijgt hij in de database de status `In Behandeling` (zie `roadmap-api/src/opslag.ts`).

### Stappen: een nieuwe ontwikkeling toevoegen

1. Ga in GitHub naar de repository met de epics en klik op **Issues** → **New issue**.
2. Vul een titel in. Dit wordt de kop van de kaart.
3. Zet in de beschrijving de twee TOML-regels (`beschrijving` en `gebruikers`), zoals hierboven.
4. Voeg rechts bij **Labels** het label `Epic` toe.
5. Voeg het label `publiek` toe.
6. Voeg één statuslabel toe, bijvoorbeeld `Trechter`.
7. Klik op **Create** (of **Submit new issue**).

### Stappen: de status veranderen

1. Open de epic in GitHub.
2. Haal bij **Labels** het oude statuslabel weg.
3. Voeg het nieuwe statuslabel toe.

### Stappen: een ontwikkeling "af" melden

1. Open de epic in GitHub.
2. Klik onderaan op **Close issue**.
3. De epic verschuift dan van "Waar werkt MijnInkomen naar" naar "Wat kan MijnInkomen".

### Wanneer zie je de wijziging op de site?

De API haalt de gegevens niet bij elk bezoek opnieuw op uit GitHub. Hij doet dat:

- als de API opstart;
- ongeveer 5 minuten nadat GitHub een melding (webhook) stuurt dat een Epic of Feature is **geopend**, **gesloten** of van **status veranderd**;
- als een beheerder met admin-rechten de vernieuwing handmatig start (`PATCH /api/roadmap/update`).

Dit staat in `roadmap-api/src/server.ts` en `roadmap-api/src/github.ts`.

> **Te bevestigen:** het toevoegen of weghalen van een **label**, of het aanpassen van de **beschrijving**, staat niet in de lijst met meldingen waar de API op reageert (`ISSUE_EVENT_ACTIONS` in `roadmap-api/src/github.ts`). Zo'n wijziging komt dus misschien pas op de site na een volgende vernieuwing. Er is in de website nog geen knop voor de handmatige vernieuwing.

---

## 6. Een nieuwe projectpagina toevoegen

Projectpagina's staan in `documentatie/src/pages/ontwikkelingen/project/`. Elk bestand is één pagina. De bestandsnaam bepaalt het webadres. Het bestand `status-voor-inwoners.md` is bijvoorbeeld te zien op `/ontwikkelingen/project/status-voor-inwoners/`.

### Stappen

1. Open de map `documentatie/src/pages/ontwikkelingen/project/` op GitHub.
2. Klik op **Add file** → **Create new file**.
3. Typ een bestandsnaam. Gebruik kleine letters, geen spaties (gebruik `-`) en eindig op `.md`. Bijvoorbeeld: `aansluiting-amsterdam.md`.
4. Plak deze inhoud en pas de titels aan:

   ```md
   ---
   title: Aansluiting van Amsterdam
   hide_table_of_contents: true
   ---

   # Aansluiting van Amsterdam

   Hier komt de tekst over het project.
   ```

5. Sla op zoals in [hoofdstuk 7](#7-je-wijziging-opslaan-en-controleren) staat.

### Het project ook op de homepage tonen

Het blok "Recent bijgewerkt" op de homepage linkt naar projectpagina's. Die links komen uit de lijst `projecten` in `documentatie/src/components/home/content.ts`. Het blok toont de 3 projecten met de nieuwste datum.

1. Open `documentatie/src/components/home/content.ts` en klik op het **potloodje**.
2. Kopieer een regel uit de lijst `projecten`, bijvoorbeeld:

   ```ts
   { slug: 'bbz', naam: 'Bbz (bijstand voor zelfstandigen)', status: 'Beschikbaar', bijgewerkt: '2026-04-20' },
   ```

3. Pas de vier teksten aan:
   - `slug`: precies de bestandsnaam zonder `.md`, bijvoorbeeld `'aansluiting-amsterdam'`
   - `naam`: de naam die bezoekers zien
   - `status`: bijvoorbeeld `'In test'`
   - `bijgewerkt`: de datum in de vorm `'JJJJ-MM-DD'`
4. Laat de komma aan het eind van de regel staan.

Let op:
- Boven de lijst staat: "Alle projecten, statussen en datums zijn voorbeelden." Bij de kop van dit blok staat op de site ook het label "Voorbeeld".
- Niet elk project uit de lijst heeft al een eigen pagina. Er zijn nu alleen pagina's voor `aansluiting-s-hertogenbosch`, `basisproces-bijzondere-bijstand` en `status-voor-inwoners`. Komt een project zonder pagina bij de nieuwste 3, dan leidt de link naar een pagina die niet bestaat.

---

## 7. Je wijziging opslaan en controleren

### Opslaan

1. Klik rechtsboven op **Commit changes...**.
2. Schrijf bij **Commit message** kort wat je hebt veranderd. Bijvoorbeeld: `Tekst webinarpagina aangepast`.
3. Kies of je de wijziging direct opslaat, of op een nieuwe branch met een pull request.
4. Klik op **Commit changes** (of **Propose changes**).

> **Te bevestigen:** of beheerders direct mogen opslaan op de hoofdbranch, of altijd een pull request moeten maken die iemand anders controleert. Het team werkt nu met een branch `dev` en merge requests naar `dev`.

### Controleren

1. Bekijk je wijziging op GitHub. Open het bestand en kijk of de tekst klopt.
2. Kijk na de publicatie op de website of de tekst goed staat.
3. Ziet de pagina er kapot uit, of is de site niet bijgewerkt? Kijk dan bij [hoofdstuk 8](#8-veelgemaakte-fouten).

> **Te bevestigen:** hoe de website na een wijziging opnieuw gebouwd en gepubliceerd wordt. Bij een wijziging in `documentatie/` moet de site opnieuw gebouwd worden (`pnpm run build`). Lokaal leest nginx de gebouwde site uit `documentatie/build`. Er staat een `documentatie/vercel.json` in de repository, maar in de repository staat niet beschreven of en hoe de live site automatisch wordt bijgewerkt. Na de overdracht moet duidelijk zijn hoe lang het duurt voordat een wijziging zichtbaar is.

---

## 8. Veelgemaakte fouten

| Fout | Wat gebeurt er? | Oplossing |
| --- | --- | --- |
| Een quote weggehaald in `content.ts` (bijv. `titel: 'Wat is MijnInkomen?,`) | De site kan niet meer gebouwd worden. | Zet de quote terug. Elke tekst begint en eindigt met dezelfde quote. |
| Een komma weggehaald aan het eind van een regel in `content.ts` | De site kan niet meer gebouwd worden. | Zet de komma terug. Kijk naar de regels erboven en eronder. |
| Een apostrof in een tekst met enkele quotes (bijv. `'Gemeente 's-Hertogenbosch'`) | De tekst stopt te vroeg en de site kan niet meer gebouwd worden. | Gebruik dubbele quotes om de tekst: `"Gemeente 's-Hertogenbosch"`. |
| De naam voor de dubbele punt aangepast (bijv. `titel:` in `kop:`) | De tekst verdwijnt van de site, of de site kan niet meer gebouwd worden. | Zet de oude naam terug. Verander alleen tekst tussen quotes. |
| Een `waarde` aangepast in `documentatie/src/components/initiatief/content.ts` | Het formulier "Initiatief melden" werkt niet meer goed. De waarden moeten gelijk zijn aan die in `toegang-api/src/initiatieven.ts`. | Zet de oude waarde terug. Pas alleen het `label` aan. |
| Een regel `---` weggehaald in een `.md`-bestand | De instellingen van de pagina werken niet meer. De front matter staat dan als tekst op de pagina. | Zet de regel `---` terug, boven en onder de front matter. |
| Een losse `{`, `}` of `<` in een `.md`-bestand | De site kan niet meer gebouwd worden. | Haal het teken weg of schrijf het anders. |
| Een `import`-regel aangepast in `huidig.mdx` of `toekomst.mdx` | De kaarten met ontwikkelingen verdwijnen, of de site kan niet meer gebouwd worden. | Laat de regels die beginnen met `import` en de regels met `<CardGroup>` en `<PubliekeFeatures` staan. |
| Een webinardatum in de verkeerde vorm (bijv. `'9-12-2026'`) | Op de homepage en in het aanmeldformulier kan "Invalid Date" staan in plaats van de datum. | Gebruik altijd `'JJJJ-MM-DD'`, bijvoorbeeld `'2026-12-09'`. |
| Een webinardatum staat alleen in `documentatie/src/components/home/content.ts` | Bezoekers kunnen de datum kiezen, maar krijgen bij het aanmelden de melding "Kies een datum uit de lijst." | Vraag een developer om de datum ook in `toegang-api/src/webinar.ts` te zetten. |
| Een `naam` aangepast bij `velden` in `documentatie/src/components/webinar/content.ts` | Aanmelden voor een webinar werkt niet meer. | Zet de oude naam terug. Pas alleen `label`, `omschrijving` en `fout` aan. |
| `slug` in `projecten` past niet bij de bestandsnaam | De link op de homepage leidt naar een pagina die niet bestaat. | Maak de `slug` precies gelijk aan de bestandsnaam zonder `.md`. |
| Epic zonder label `Epic` of `publiek` | De ontwikkeling komt niet op de site. | Voeg beide labels toe. |
| Beschrijving van een epic niet in TOML-vorm | De kaart toont "Deze Epic moet nog uitgewerkt worden door het team". | Zet de regels `beschrijving = "..."` en `gebruikers = [...]` in de beschrijving. |

Twijfel je? Gebruik dan op GitHub de knop **Preview** (bij `.md`-bestanden) voordat je opslaat. Of vraag een developer om je wijziging te controleren in een pull request.

---

## 9. Open punten / Te bevestigen

1. **GitHub of GitLab:** de code staat nu op GitLab (gitlab.fdmci.hva.nl). Deze handleiding gaat uit van GitHub na de overdracht.
2. **Publiceren:** hoe de live website na een wijziging opnieuw gebouwd en gepubliceerd wordt, en hoe lang dat duurt. In de repository staat een `documentatie/vercel.json`, maar het proces is niet beschreven.
3. **Direct opslaan of pull request:** mogen beheerders direct op de hoofdbranch opslaan, of moet een wijziging eerst gecontroleerd worden?
4. **Koppeling met GitHub voor ontwikkelingen:** `documentatie/src/components/ontwikkelingen/PubliekeFeatures.tsx` toont nu de voorbeelddata uit `community/publiek.json`. Wanneer wordt de koppeling met `/api/roadmap/publiek/...` aangezet?
5. **Welke GitHub-repository:** de API leest de epics uit de repository die in `GITHUB_REPO_OWNER` en `GITHUB_REPO_NAME` staat. Welke repository is dat na de overdracht, en heeft de beheerder daar rechten om labels te zetten?
6. **Wanneer worden wijzigingen opgehaald:** de API reageert alleen op meldingen dat een issue is geopend, gesloten of van status veranderd. Een nieuw label of een nieuwe beschrijving komt misschien pas later op de site. Er is nog geen knop voor de handmatige vernieuwing.
7. **Statusnamen:** de statuslabels in de code zijn `In Behandeling`, `Trechter`, `Refinement` en `PI Ready`. De voorbeelddata in `community/publiek.json` gebruikt andere woorden, zoals "In ontwikkeling" en "In test". Welke woorden moeten bezoekers zien?
8. **Voorbeelddata in `community/publiek.json`:** bij "Waar werkt MijnInkomen naar" passen de titels niet bij de teksten. Een kaart over het basisproces bijzondere bijstand heeft bijvoorbeeld de titel "Stadspas". De site toont de `title`. Dit verdwijnt als de koppeling met GitHub aan staat.
9. **Kop op "Wat kan MijnInkomen":** in `documentatie/docs/ontwikkelingen/huidig.mdx` staat de kop "Waar we nu aan werken". Dat is dezelfde kop als op de toekomstpagina. Moet hier een andere kop staan, zoals "Wat MijnInkomen al kan"?
10. **Links op de kaarten:** de kaarten met ontwikkelingen hebben een link "Lees meer", maar die gaat nog nergens naartoe (`href="#"`). Moeten de kaarten naar de projectpagina's in `documentatie/src/pages/ontwikkelingen/project/` linken?
11. **Projecten op de homepage:** de lijst `projecten` in `documentatie/src/components/home/content.ts` is voorbeelddata. Niet elk project heeft een eigen pagina. Waar komt deze lijst na de overdracht vandaan?
