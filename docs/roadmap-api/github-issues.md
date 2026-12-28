# GitHub Issues

Binnen dit document staat verdere uitleg over de structuur van de issues. Momenteel haalt de Roadmap-API niet alle issues op, maar alleen specifieke issues binnen de issues die bestaan op de repo. Daarnaast, als je een verzoek doet naar een endpoint voor specifieke issues, worden de issues die je terug krijgt gebaseerd op attributen binnen, of labels op, de issues. Welke dit zijn en hoe je issues moet opstellen staat hier.

## Inleiding

[TOC]

## Waarom is er een specifieke structuur voor het opstellen van Epics / Features

Een van de requirements voor onze oplossing is dat issues vanuit Jira naar GitHub moeten kunnen, en vanuit GitHub naar onze web-app moeten kunnen. Voor de transitie tussen Jira en GitHub hebben we al een script kunnen opzetten die GitHub issues creëert vanuit de content uit een spreadsheet. Maar, niet alle informatie die nodig is voor de website staat binnen de Jira-issues. Daardoor moet die extra informatie binnenkomen bij GitHub. En dat kan alleen als de issues de correcte structuur hebben.

## Stappenplan voor het opstellen van een issue

1. Creëer een nieuwe issue met een willekeurige titel

    Deze stap is niet verplicht aangezien issues ook automatisch gemaakt kunnen worden vanuit Jira.

2. Geef de issue een label voor de type

    Hierbij kun je alleen één kiezen tussen de toegestane labels. Het is belangrijk om te onthouden dat Features alleen opgeslagen worden in de Roadmap-API, als ze de sub-issue zijn van een Epic. TODO

3. Geef de issue een label voor de status

    Hierbij kun je alleen één kiezen tussen de toegestane labels.

4. Voeg extra labels toe die van toepassing zijn

De volgende stappen hangen af van de type van de issue.

### Epics

5. Creëer de issue

    De issue heeft nog een description nodig voor de verschillende attributen die horen te komen, maar om dat makkelijk te kunnen opstellen is het handiger om het issuenummer te kunnen zien. Daarom creëren we alvast de issue. Nadat je de issue hebt gecreëerd kan je gemakkelijk de description aanpassen door op de drie puntjes te klikken.

6. Zet de code van de issue in de description

    Deze code hoort te komen vanuit Jira, maar als die er niet is, omdat je handmatig een nieuwe issue schrijft, moet je er wel voor zorgen dat de issue code uniek is. Dit kan bijvoorbeeld door het issuenummer te nemen, het nummer na de naam van de issue naast de #, en dat toe te voegen aan MI-: `MI-10` of `MI-32`.

7. Zet de beschrijving van de issue in de description
8. Zet extra attributen in de description die van toepassing zijn
9. Klik op Save

### Features

5. Zet de beschrijving in de issue

    Features hebben, momenteel ten minste, geen toml beschrijving. Dit betekent dat je gewoon de beschrijving van de issue direct kan schrijven in de description van de issue.

6. Creëer de issue
7. Voeg de issue toe als sub-issue van een epic

    Hierbij moet je klikken op het veld Relationships en Add parent. Daarna kan je de bijhorende epic voor de issue selecteren.

## Structuur

**Verplichte velden**: Binnen beide de labels en attributen zijn er sommige velden die ingevuld moeten worden. Dit komt dan waarschijnlijk doordat die informatie nodig is voor een goed verloop tijdens de transitie tussen GitHub en de Roadmap-API. Zulke velden worden weergegeven door middel van een uitroepteken voor de type van een attribuut, of een tag na de labelnaam: zoals `!<type>` of \<labelnaam> **-verplicht**. Als een verplichte veld niet aanwezig is wordt de issue niet opgeslagen op de server.

**Gelimiteerde velden**: Binnen beide de labels en attributen zijn er sommige velden die een gelimiteerde invoer bevatten. Zoals bij de issue type waar alleen "Epic" en "Feature" worden geaccepteerd als labels daarvoor. Als je deze invoer wil aanpassen, zoals bijvoorbeeld nieuwe velden toevoegen, kun je de code waar ***de meeste*** van zulke invoer wordt gecheckt vinden binnen de Roadmap-API folder in de [opslag.ts bestand](../../roadmap-api/src/opslag.ts).

### Labels

Deze informatie moet, of wordt al automatisch, toegevoegd aan de issues binnen GitHub in de vorm van al gecreëerde labels.

#### Issue type: Epic / Feature **-verplicht**

Nadat een issue is gecreëerd op GitHub wordt die niet automatisch ingeladen bij de volgende vernieuwing van de Roadmap-API. Dit komt doordat de Roadmap-API alleen de informatie en sub-issues ophaalt als de issues een "Epic" label heeft. Hierbij worden de sub-issues, met een "Feature" label, beschouwd als Features. Als je dus een issue wil toevoegen aan de Roadmap API moet je het of een "Epic" label geven, of het een sub-issue maken van een Epic en het een "Feature" label geven.

#### Issue status: In Behandeling / Trechter / Refinement / PI Ready **-verplicht**

Deze label hoef je zelf niet te zetten op de issues en wordt automatisch gezet bij de transitie van Jira naar GitHub. Deze moet wel handmatig bij gehouden worden door het veranderen van de status label wanneer een issue naar de volgende status hoort te gaan.

#### Release version: "Inari" / "Junin" / "Kivu"

Deze label wordt ook automatisch opgehaald bij de transitie van Jira naar GitHub en hoef je dus niet handmatig toe te voegen. Deze label beschrijft tot welke release de issue zich bevindt.

#### Issue is beschermd: publiek

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Deze label wordt gebruikt bij het beslissen of een epic publiek bereikbaar is. Als een epic de "publiek" label heeft, geeft de Roadmap API die epic mee aan een verzoek naar de ontwikkelingen-endpoints.

#### Backlog type: roadmap / innovatie

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Als deze label "roadmap" is komt de epic op de MijnInkomen backlog. De innovatieve versie is nog niet opgezet, maar als je het die label geeft hoort het op de innovatieve backlog te komen. Zonder deze label komt het op geen van de backlogs.

### Attributen

Attributen worden, momenteel, alleen gebruikt om Epics.

Het grootste verschil tussen labels en attributen ligt in de eigenschap en sterkte van de informatie. Een groot probleem met de informatie die nodig is voor de website, is dat niet alles kan door middel van labels. Informatie zoals welk tertiaal de epic plaats vindt of de status van een epic, kan makkelijk vermeld worden met een kleine groep, al voor besliste termen; T1 of Trechter. Maar niet alle informatie heeft die eigenschap. Als je beschikking wilt tot de eigenaar van een specifieke epic dan bestaat zo'n lijst niet. De naam kan in principe alles zijn aangezien het draait om de naam van een persoon, hierdoor kunnen labels niet gebruikt worden voor deze informatie. Daarnaast, het hebben van labels dient ook structuur binnen GitHub. Het liefst wil je labels bewaren voor belangrijke informatie die in één oogopslag te zien moet zijn, zoals de tertiaal, en vermijdt je labels voor informatie die handig is om te weten maar niet zo belangrijk, denk aan de id van de issue binnen Jira.

Om die problemen tegen te gaan is ervoor gekozen om structuur te brengen in de body van de epics. Binnen dit systeem bevat de body van een epic niet gewoon de beschrijving van de epic, de body wordt binnen de Roadmap API gezien als een [toml-string](#toml). Het voordeel hiervan is dat meer informatie kan bestaan binnen de issues. Daarnaast wordt toml niet tegengehouden door de zwaktes die labels hebben. Ook is toml een simpele taal om te leren en gemaakt om makkelijk lees- en schrijfbaar te zijn voor mensen. Het enige nadeel is dat dit wel betekent dat epics hun bodies goed geformuleerd moeten worden, voordat de Roadmap API de juiste informatie kan opslaan in de database. Als de body niet goed geformuleerd is behandelt de Roadmap API het als een missende verplichte veld; de issue wordt genegeerd.

Als een niet technische developer hoef je niet al te veel te letten op de types. De grootste waarde van informatie zal liggen bij de description, syntax en toml-example velden. De type is bedoelt zodat mensen die weten wat het betekent meer gemakkelijk kunnen zien wat de structuur is. Met dat gezegd te hebben, zit hier een kleine uitleg van de mogelijke waardes:

string
: Een stuk tekst tussen twee aanhalingstekens: `"voorbeeld tekst"`

float
: Een kommagetal: `10.30`

int
: Een nummer zonder komma: `10`

bool
: Een waar of onwaar waarde: `true` of `false`

x[]
: Een array met verschillende waardes van x: `[1, 2, 3, 4, 5]` als int[] of `["Foo", "Bar", "Baz"]` als string[]

#### code

- Description

    Alle Epics en Features horen vanuit Jira te komen. In dit veld hoort de issuecode van de issue binnen Jira te staan. Als de issue op een of andere manier niet uit Jira komt, en dus geen issuecode heeft, moet je zelf een code creëren. Deze is nodig voor het correct key'en van de elementen binnen docusaurus / react. Een goede strategie is om te beginnen met `MI-` en daarna het nummer van de issue eraan toe te voegen. Hierdoor verminder je de kans op botsingen aangezien dat vermeden moet worden.

- Type

    !string

- Syntax

    `code = "<string>"`

- Toml Example

    ```toml
    code = "TIO-67"
    ```

#### beschrijving

- Description

    Aangezien de body van de issue nu niet meer gebruikt kan worden als body, moet de beschrijving ook als eigenschap staan binnen de toml-body. Hierin wordt dan de beschrijving van de issue vermeldt.

- Type

    !string

- Syntax

    `beschrijving = "<string>"`

- Toml Example

    ```toml
    beschrijving = "Dit is mijn beschrijving"
    ```

#### tertialen

- Description

    Binnen deze attribuut komt te staan over welke tertialen de issue plaats vindt / vond. Hier is het belangrijk dat je de syntax format goed volgt, anders begrijpt de browser niet wat ermee bedoelt wordt. De server accepteert alle string arrays voor tertialen, maar de browser behandelt het filteren en groeperen van de epics gebaseerd op de tertialen. En daar zal het dan fout gaan.

- Type

    string[]

- Syntax

    `tertialen = ["T<1, 2, 3> <jaartal>", ...]`

    Het is hier belangrijk dat je eerst de tertiaal zet, dus T1, T2 of T3, en daarna het jaartal, zoals 2026 of 2027, met een spatie tussen ze.

- Toml Example

    ```toml
    tertialen = ["T1 2026", "T2 2026", "T3 2026", "T1 2027"]
    ```

#### progressie

- Description

    Binnen deze attribuut komt informatie te staan over de progressie van de issue. Binnen dit veld staat er een naam attribuut en een beschrijving attribuut. De toegestane invoer voor de naamveld wordt bijgehouden in de Roadmap-API en moet precies hetzelfde zijn, of anders wordt het niet begrepen.

- Type

    {"naam": string, "beschrijving": string}

- Syntax

    `progressie = {naam = "<string>", beschrijving = "<string>"}`

    Het is hier belangrijk dat de naam veld één van deze is: "ON_TRACK" / "AT_RISK_TAME" / "AT_RISK_DEPENDENCIES" / "AT_RISK_DANGEROUS".

- Toml Example

    ```toml
    progressie = {
        naam = "ON_TRACK",
        beschrijving = "Alles is goed aan het verlopen."
    }
    ```

#### points

- Description

    Binnen deze attribuut komt te staan hoeveel Story Points de issue waard is.

- Type

    float

- Syntax

    `points = <float>`

- Toml Example

    ```toml
    points = 3.0
    ```

#### ouder

- Description

    Binnen deze attribuut komt informatie te staan over de ouder issue vanuit Jira. Binnen dit veld staat er een naam attribuut en een beschrijving attribuut.

- Type

    {"code": string, "beschrijving": string}

- Syntax

    `ouder = {code = "<string>", beschrijving = "<string>"}`

- Toml Example

    ```toml
    ouder = {
        code = "RMAP-67",
        beschrijving = "Dit is een ouder hun beschrijving!"
    }
    ```

#### eigenaars

- Description

    Binnen deze attribuut komt te staan wie de issue beheren.

- Type

    string[]

- Syntax

    `eigenaars = ["<string>", ...]`

- Toml Example

    ```toml
    eigenaars = ["Foo", "Bar", "Baz"]
    ```

#### onderdelen

- Description

    Binnen deze attribuut komt te staan wat de onderdelen / onderwerpen zijn van de issue. Deze veld is gelijk aan de Componenten veld.

- Type

    string[]

- Syntax

    `onderdelen = ["<string>", ...]`

- Toml Example

    ```toml
    onderdelen = ["Foo", "Bar", "Baz"]
    ```

## Voorbeelden

### Identiteit en toegang: inloggen met meerdere verificatiemethoden

![Visueel voorbeeld van voorbeeld epic 1](./img/epic-voorbeeld-1.png)

#### Labels

- Epic
- In Behandeling
- Inari

#### Description

```toml
code = "MI-1"
beschrijving = "Deze epic richt zich op het inloggen met meerdere verificatiemethoden, zodat we gebruikers veilig en passend toegang geven tot hun inkomenszaken. De oplossing wordt afgestemd op de behoeften van gebruikers en betrokken teams."
tertialen = ["T1 2026", "T2 2026"]
progressie = {
    naam = "ON_TRACK",
    beschrijving = "Werk en afhankelijkheden passen binnen de huidige planning."
}
points = 8.0
eigenaars = ["Team Atlas", "Team Rivier"]
onderdelen = ["Toegang", "MijnInkomen"]
```

### Aanvragen en dossiers: afgeronde dossiers archiveren

![Visueel voorbeeld van voorbeeld epic 2](./img/epic-voorbeeld-2.png)

#### Labels

- Epic
- PI Ready
- Inari

#### Description

```toml
code = "MI-40"
beschrijving = "Deze epic richt zich op het afgeronde dossiers archiveren, zodat we aanvraag- en dossierprocessen voorspelbaar en transparant ondersteunen. De oplossing wordt afgestemd op de behoeften van gebruikers en betrokken teams."
tertialen = ["T1 2027"]
ouder = {
    code = "TIO-130",
    beschrijving = "Onderdeel van de overkoepelende epic 'Aanvragen en dossiers: aanvragen stapsgewijs invullen'."
}
eigenaars = ["Team Rivier", "Team Sprong"]
onderdelen = ["Dossiers", "MijnInkomen"]
```

### Afgeronde dossiers archiveren ondersteunen

![Visueel voorbeeld van voorbeeld feature 1](./img/feature-voorbeeld-1.png)

#### Labels

- Feature
- Inari

#### Description

```text
Maak de kernstroom voor afgeronde dossiers archiveren beschikbaar met duidelijke stappen en feedback.
```

#### Parent Issue

Aanvragen en dossiers: afgeronde dossiers archiveren

## Termen

Roadmap-API
: De server die dient als "tussenpersoon" tussen de gebruiker die informatie uit GitHub wil, en GitHub's server

Endpoint
: Een adres op de server waar verzoeken naar toe kunnen gaan.

GitHub
: Het samenwerkingsplatform dat de developers gebruiken voor het schrijven en de versiebeheer van hun code

Jira
: Het samenwerkingsplatform dat momenteel al wordt gebruikt binnen de samenwerking en de bron van alle issues

Repo
: De folder, binnen GitHub, waar alle code van de developers is opgeslagen

Issue
: Een werkitem binnen Jira of GitHub; een Feature of Epic

Sub-Issue
: Een issue die onderdeel is van een grotere issue; meestal alleen een Feature

TOML
: Een taal voor het opslaan van informatie. Meer over de taal op [de officiële website](https://toml.io/en/) en meer over de regels in [hun documentatie](https://toml.io/en/v1.1.0)
