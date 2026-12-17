# Initiatieven: overdracht

Op beide niveaus kun je nu een initiatief melden, en dat wordt opgeslagen in de database. Wat nog moet: de pagina **Ingediende initiatieven** laat nog voorbeelddata zien. Die pagina moet de echte initiatieven uit de database gaan tonen. Dit document legt uit hoe het nu werkt en hoe je dat kunt doen.

User story: [link naar de user story in GitLab]. Gemaakt door Isabella op de branch `feat/initiatief-formulier`.

## Wat er nu werkt

| Waar | Wat je ziet | Wie |
| --- | --- | --- |
| `/initiatief-melden/` (menu bovenaan) | Formulier Initiatief melden | Iedereen, zonder inloggen (niveau 1) |
| `/initiatieven/melden/` (zijmenu, onder Initiatieven) | Hetzelfde formulier, zonder naam en e-mail: die komen uit je account | Alleen ingelogde leden (niveau 2) |
| `/api/beheer/initiatieven` | Lijst met alle initiatieven (JSON) | Alleen beheerders |

## Hoe het werkt, stap voor stap

1. Iemand vult het formulier in en klikt op **Initiatief versturen**.
2. Het formulier controleert eerst zelf of alles goed is ingevuld. Zo zie je een fout meteen.
3. Daarna gaat het naar de backend (`toegang-api`). Die controleert alles nog een keer, want de controle in de browser kun je overslaan.
4. Is alles goed? Dan zet de backend het initiatief in de tabel `initiatieven` met status `ingediend`. Het formulier toont een groen vak met een bedankje.
5. Is er iets fout? Dan stuurt de backend per veld een foutmelding terug. Het formulier zet die bij het juiste veld.

Op niveau 2 vult een lid geen naam en e-mail in. Die haalt de backend uit het account van het lid. Zo kan niemand een initiatief melden namens iemand anders.

## Welke bestanden doen wat

| Bestand | Wat het doet |
| --- | --- |
| `documentatie/src/pages/initiatief-melden.tsx` | Pagina van niveau 1 |
| `documentatie/docs/communityomgeving/initiatief-melden.mdx` | Pagina van niveau 2 |
| `documentatie/src/components/initiatief/InitiatiefFormulier.tsx` | Het formulier zelf, voor allebei |
| `documentatie/src/components/initiatief/content.ts` | Alle teksten en velden van het formulier |
| `toegang-api/src/initiatieven.ts` | Controle van wat iemand invult |
| `toegang-api/src/initiatieven-opslag.ts` | De tabel maken en initiatieven opslaan |
| `toegang-api/src/server.ts` | De adressen (routes) van de API |
| `nginx/default.conf` | Wie bij welk adres mag (niveau 2 alleen na inloggen) |
| `toegang-api/test/initiatieven.test.ts` en `server.test.ts` | Automatische tests |

## De tabel `initiatieven`

| Kolom | Wat erin staat |
| --- | --- |
| `id` | Uniek nummer (uuid) |
| `bron` | `openbaar` (niveau 1) of `community` (niveau 2) |
| `indiener_id` | Het Keycloak-id van het lid; leeg bij niveau 1 |
| `naam`, `organisatie`, `email` | Van wie het initiatief is |
| `titel`, `omschrijving`, `link` | Het initiatief zelf |
| `fase` | Alleen niveau 1: `idee`, `bezig` of `klaar` |
| `soort` | Alleen niveau 2: `functie`, `regeling`, `software` of `anders` |
| `status` | `ingediend`, `in-beoordeling`, `doorgestroomd`, `geparkeerd` of `afgewezen`. Dit zijn dezelfde id's als in `community/innovatie-backlog.json` |
| `aangemaakt_op`, `bijgewerkt_op` | Datum en tijd |

## Volgende stap: de echte initiatieven tonen op Ingediende initiatieven

De pagina **Ingediende initiatieven** is `InnovatieBacklog.tsx`. Die leest nu `community/innovatie-backlog.json` met voorbeelddata. Zo kun je de echte initiatieven tonen:

1. **Maak een adres voor leden.** Voeg in `toegang-api/src/server.ts` een `GET /api/initiatieven/community` toe, voor ingelogde leden. Stuur **geen e-mailadressen** mee: die zijn alleen voor beheer. Nginx laat dit adres al alleen toe na inloggen.
2. **Zet de velden om naar wat de pagina verwacht** (het type `Initiatief` in `documentatie/src/components/innovatie/types.ts`):

   | Pagina (`Initiatief`) | Uit de tabel |
   | --- | --- |
   | `id` | `id` |
   | `titel`, `omschrijving` | `titel`, `omschrijving` |
   | `gemeente` | `organisatie` |
   | `ingediend` | de datum van `aangemaakt_op` (JJJJ-MM-DD) |
   | `status` | `status` (zelfde id's, dus niets omzetten) |
   | `beoordeling` | nog leeg: `{}`, alles nog niet beoordeeld |
   | `besluit` | `null` |

   De criteria en statussen kun je uit `innovatie-backlog.json` blijven halen, of ook in de API zetten.
3. **Laat de pagina het nieuwe adres lezen.** Pas in `InnovatieBacklog.tsx` het `ADRES` aan. Er staat al een idee om dit via de roadmap-api te doen (`/api/roadmap/privaat/innovatie`). Spreek in het team af welke API het wordt.
4. **Haal het vak "voorbeeldgegevens" weg** zodra de echte data er staat (`voorbeelddata` in de JSON).

Daarna kan dit nog:

- [ ] Beheer kan de status wijzigen en een besluit met motivatie toevoegen.
- [ ] Een e-mail naar het programmateam bij een nieuw initiatief (`toegang-api/src/mail.ts` heeft al een voorbeeld).
- [ ] De indiener kan het eigen initiatief bijwerken, zoals in het prototype.
- [ ] De vragen in het formulier afstemmen met Selmar en José. Ze komen nu uit het prototype.

## Zelf testen

**Automatische tests:**

```bash
cd toegang-api
npm install
npm test
```

**In de browser** (zie ook de README):

1. Bouw de website: `cd documentatie`, `pnpm run build`, `cd ..`.
2. Start alles: `docker compose up -d --build`.
3. Ga naar http://localhost:3000/initiatief-melden/ en verstuur een initiatief.
4. Log in als beheerder en open http://localhost:3000/api/beheer/initiatieven. Je ziet het initiatief in de lijst.

**Let op:**

- **nginx start niet als de roadmap-api niet draait.** Lokaal heeft de roadmap-api een GitHub-token nodig. Vul anders tijdelijk een neppe waarde in bij `GITHUB_AUTH_TOKEN`, `GITHUB_REPO_OWNER`, `GITHUB_REPO_NAME` en `GITHUB_WEBHOOK_SECRET` in je eigen `.env`.
- **Had je de tabel `initiatieven` al eerder aangemaakt?** De lijst met statussen is aangepast. Met `docker compose down -v` begin je met een lege database. Let op: daarmee verwijder je ook je lokale testaccounts en aanvragen.
