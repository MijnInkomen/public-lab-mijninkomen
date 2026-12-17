# GitHub Issues

Binnen dit document staat verdere uitleg over de structuur van de issues. Momenteel haalt de Roadmap-API niet alle issues op, maar alleen specifieke issues binnen de issues die bestaan op de repo. Daarnaast als je een verzoek doet naar een endpoint voor specifieke issues, worden de issues die je terug krijgt gebaseerd attributen binnen de issues. Welke dit zijn en hoe je issues moet opstellen staat hier.

## Waarom is er een specifieke structuur voor het opstellen van Epics / Features

Een van de requirements voor onze oplossing is dat issues vanuit Jira naar GitHub moeten kunnen, en vanuit GitHub naar onze web-app moeten kunnen. Voor de transitie tussen Jira en GitHub hebben we al een script kunnen opzetten die GitHub issues creëert vanuit de content uit een spreadsheet. Maar, niet alle informatie die nodig is voor de website staat binnen de Jira-issues. Daardoor moet die extra informatie binnenkomen bij GitHub. En dat kan alleen als de issues de correcte structuur hebben.

## Structuur

**Verplichte velden**: Binnen beide de labels en attributen zijn er sommige velden die ingevuld moeten worden. Dit komt dan waarschijnlijk doordat die informatie nodig is voor een goed verloop tijdens de transitie tussen GitHub en de Roadmap API. Zulke velden worden weergegeven door middel van een uitroepteken voor de type van een attribuut, of een tag na de labelnaam: zoals `!<type>` of \<labelnaam> **-verplicht**. Als een verplichte veld niet aanwezig is wordt de issue niet opgeslagen op de server.

**Gelimiteerde velden**: Binnen beide de labels en attributen zijn er sommige velden die een gelimiteerde invoer bevatten. Zoals bij de issue type waar alleen "Epic" en "Feature" worden geaccepteerd als labels daarvoor. Als je deze invoer wil aanpassen, zoals bijvoorbeeld nieuwe velden toevoegen, kun je de code waar ***de meeste*** van zulke invoer wordt gecheckt vinden binnen de Roadmap API folder in de [opslag.ts bestand](../../roadmap-api/src/opslag.ts).

### Labels

Deze informatie moet, of wordt al automatisch, toegevoegd aan de issues binnen GitHub in de vorm van al gecreëerde labels.

#### Issue type: Epic / Feature **-verplicht**

Nadat een issue is gecreëerd op GitHub wordt die niet automatisch ingeladen bij de volgende vernieuwing van de Roadmap-API. Dit komt doordat de Roadmap-API alleen de informatie en sub-issues ophaalt als de issues een "Epic" label heeft. Hierbij worden de sub-issues, met een "Feature" label, beschouwd als Features. Als je dus een issue wil toevoegen aan de API moet je het of een "Epic" label geven, of het een sub-issue maken van een Epic en het een "Feature" label geven.

#### Issue status: In Behandeling / Trechter / Refinement / PI Ready **-verplicht**

Deze label hoef je zelf niet te zetten op de issues en wordt automatisch gezet bij de transitie van Jira naar GitHub. Deze moet wel handmatig bij gehouden worden door het veranderen van de status label wanneer een issue naar de volgende status hoort te gaan.

#### Release version: "Inari" / "Junin" / "Kivu"

Deze label wordt ook automatisch opgehaald bij de transitie van Jira naar GitHub en hoef je dus niet handmatig toe te voegen. Deze label beschrijft tot welke release de issue zich bevindt.

#### Issue is beschermd: publiek

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Deze label wordt gebruikt bij het beslissen of een epic publiek bereikbaar is. Als een epic de "publiek" label heeft, geeft de API die epic mee aan een verzoek naar de ontwikkelingen-endpoints.

#### Backlog type: roadmap / innovatie

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Als deze label "roadmap" is komt de epic op de MijnInkomen backlog. De innovatieve versie is nog niet opgezet, maar als je het die label geeft hoort het op de innovatieve backlog te komen. Zonder deze label komt het op geen van de backlogs.

### Attributen

Het grootste verschil tussen labels en attributen ligt in de eigenschap en sterkte van de informatie. Een groot probleem met de informatie die nodig is voor de website, is dat niet alles kan door middel van labels. Informatie zoals welk tertiaal de epic plaats vindt of de status van een epic, kan makkelijk vermeld worden met een kleine groep, al voor besliste termen; T1 of Trechter. Maar niet alle informatie heeft die eigenschap. Als je beschikking wilt tot de eigenaar van een specifieke epic dan bestaat zo'n lijst niet. De naam kan in principe alles zijn aangezien het draait om de naam van een persoon, hierdoor kunnen labels niet gebruikt worden voor deze informatie. Daarnaast, het hebben van labels dient ook structuur binnen GitHub. Het liefst wil je labels bewaren voor belangrijke informatie die in één oogopslag te zien moet zijn, zoals de tertiaal, en vermijdt je labels voor informatie die handig is om te weten maar niet zo belangrijk, denk aan de id van de issue binnen Jira.

Om die problemen tegen te gaan is ervoor gekozen om structuur te brengen in de body van de epics. Binnen dit systeem bevat de body van een epic niet gewoon de beschrijving van de epic, de body wordt binnen de API gezien als een [toml-string](https://toml.io/en/). Het voordeel hiervan is dat meer informatie kan bestaan binnen de issues. Daarnaast wordt toml niet tegengehouden door de zwaktes die labels hebben. Ook is toml een simpele taal om te leren en gemaakt om makkelijk lees- en schrijfbaar te zijn voor mensen. Het enige nadeel is dat dit wel betekent dat epics hun bodies goed geformuleerd moeten worden, voordat de API de juiste informatie kan opslaan in de database. Als de body niet goed geformuleerd is behandelt de API het als een missende verplichte veld; de issue wordt genegeerd.

#### code

- Description

    Alle Epics en Features horen vanuit Jira te komen. In dit veld hoort de issuecode van de issue binnen Jira te staan. Als de issue op een of andere manier niet uit Jira komt, en dus geen issuecode heeft, moet je zelf een code creëren. Deze is nodig voor het correct key'en van de elementen binnen docusaurus / react. Een goede strategie is om te beginnen met `MI-1` en zo stapsgewijs door gaan met elke nieuwe die je moet toevoegen. Hierdoor verminder je de kans op botsingen aangezien dat vermeden moet worden.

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

    Binnen deze attribuut komt informatie te staan over de progressie van de issue. Binnen dit veld staat er een naam attribuut en een beschrijving attribuut. De toegestane invoer voor de naamveld wordt bijgehouden in de Roadmap API en moet precies hetzelfde zijn, of anders wordt het niet begrepen.

- Type

    {"naam": string, "beschrijving": string}

- Syntax

    `tertialen = {naam = <string>, beschrijving = <string>}`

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

    `ouder = {code = <string>, beschrijving = <string>}`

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

    `eigenaars = [<string>, ...]`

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

    `onderdelen = [<string>, ...]`

- Toml Example

    ```toml
    onderdelen = ["Foo", "Bar", "Baz"]
    ```
