# GitHub API Communicatie

Voor het project moeten we features en epics vanuit GitHub renderen in de gebruikers browser. Dus moeten we op een manier, mogelijk via API calls of Webhooks, die features en epics vanuit GitHub ophalen. In dit document gaan we wat dieper op welke methode we gebruiken hiervoor, en waarom.

## API Calls

Deze sectie gaat over hoe ons systeem zou werken als we alleen gebruik maakte van API Calls.

Als een gebruiker een oproep doet naar de endpoint voor de features en epics, kunnen we eerst kijken hoe oud de opgeslagen informatie is. Dan als het ouder is dan een gezette periode, doen we eerst een API call naar GitHubs servers. Dan slaan we de resultaten van dat verzoek op en geven we de gebruiker de correcte informatie. Als het niet ouder is geven we de gebruiker gewoon direct de opgeslagen informatie en doen we nooit een API call naar GitHubs servers.

Diagram: [API Call Diagram](#api-call-diagram)

### API Call voordelen

- Simpel om op te zetten

### API Call nadelen

- Informatie is minder recent

    Als iemand een verzoek maakt voordat de periode af is, krijgen ze oude informatie. Zelfs als er al nieuwe informatie op GitHub staat.
- Maakt onnodige verzoeken

    Met deze methode moet je periodiek nieuwe verzoeken maken. Maar de meeste van de vernieuwing na het verzoek zullen geen veranderingen bevatten. Dat zijn dus een hoop extra verzoeken dan nodig is

## Webhooks

Deze sectie gaat over hoe ons systeem zou werken als we alleen gebruik maakte van een Webhook.

Bij webhooks stuurt GitHub automatisch de informatie als een Feature of Epic wordt aangepast in GitHub. Dus als een gebruiker een oproep doet naar het api, kan de server gewoon direct de opgeslagen data mee geven

Diagram: [Webhook Diagram](#webhook-diagram)

### Webhooks voordelen

- Informatie is zo recent als het kan

### Webhooks nadelen

- Lastiger om op te zetten, vooral in development
- Updates kunnen gemist worden

    Als GitHub een update krijgt, terwijl de MijnInkomen servers om een of andere reden offline staan. Wordt de opgeslagen informatie niet hernieuwd. Dus dan is de informatie op de website oud totdat er een nieuwe update op GitHub komt.

## Implementatie

De beste keuze voor ons gebruik, zal een combinatie van beide zijn. Het systeem zal normaal gebruik maken van Webhooks om veranderingen op de server te merken. Daarna maakt de server gebruik van een API call om de informatie op de server te hernieuwen. Daarnaast, wanneer iemand met admin rechten handmatig een API call doet naar een specifieke endpoint op de server, wordt er gebruikgemaakt van een API call om de informatie op de server te hernieuwen. Hierdoor kunnen de meeste updates automatisch gebeuren op een efficiënte manier en blijft de data op de server recent. Dan als er een fout gebeurt tijdens dit automatische proces, kan de data nog steeds handmatig hernieuwd worden.

De reden voor het gebruik van API Calls is dat we niet direct de nodige informatie kunnen halen uit de Webhook events. Dit komt doordat we alle features en epics willen ophalen binnen het project, niet alleen de nieuwe. Maar er is geen event die ons direct die informatie geeft, waardoor er gebruikgemaakt moet worden van een individuele API call. Hierdoor dienen de Webhooks-event meer als timing voor wanneer we een API call moeten doen, dan als informatiebron op zichzelf.

Diagram: [Implementatie Diagrammen](#implementatie-diagrammen)

### Debouncer

Eén probleem dat wel ontstaat bij dit ontwerp is het aantal verzoeken dat naar GitHub gaat. Developers zijn constant aan het werk binnen GitHub. Dus, als iemand veel verandering achter elkaar maakt op GitHub, wordt voor elk van die veranderingen een webhook event verstuurd. Elk van die events wordt geaccepteerd door onze server en zal als reactie zorgen voor een API call naar GitHub. GitHub heeft een maximum aantal aan tokens, qua het maken van verzoeken naar hun API, die je kan gebruiken, en dit gebruikt extra van zulke tokens, en kost dus extra geld om te onderhouden. Om dit te vermijden kan gebruikgemaakt worden van een debouncer. Hiermee wordt een timer gestart op het moment dat er een event binnenkomt. Als meer event daarna volgen voordat de timer is afgelopen, start de timer opnieuw vanaf het begin. Hierdoor, als er veel veranderingen gebeuren op GitHub in een korte periode, en dus veel webhook events achter elkaar worden verzonden, maakt de server van al die event één verzoek naar GitHub, wat tokens spaart.

### API Call type: GraphQL

Op eerste instantie verwachtte ik dat de simpelste methode via REST zou zijn. Dat was ook het eerste dat ik zag op GitHubs API documentatie. Maar na overwegen welke informatie we moeten ophalen per call, kwam ik tot de conclusie dat REST lastig ging zijn. Het probleem is dat er geen enkele endpoint is voor het ophalen van issues en hun sub-issues. Dus dan zouden we eerst een API call moeten maken voor alle issues in het project, en daarna per issue alle sub-issues ophalen, als het een epic is. Het is zeker mogelijk maar neemt veel meer calls dan zou horen te hoeven. [GraphQL](https://docs.github.com/en/graphql/overview/about-the-graphql-api#about-graphql) maakt het simpel doordat je met hun API type alleen **"één call"** hoeft te doen. Daarna haalt de server de informatie op en geeft het je in de aangegeven format. Daarnaast geeft GraphQL ook precies de informatie waar je voor vroeg, dus kunnen de json packages heen en weer zo klein als mogelijk zijn.

Eerder zit "één call" tussen aanhalingstekens doordat het niet letterlijk met één call kan, in sommige situaties. ALs er genoeg features en epics in de repo staan, moeten er wel meerdere verzoeken gemaakt worden; GitHub accepteer alleen 100 issues per verzoek. Dit maken van meerdere verzoeken kan door middel van paginering. Bij paginering maak je herhalend een nieuw verzoek gebaseerd op hoe ver je in de data set bent. [Lees hier meer](https://graphql.org/learn/pagination/).

### Authenticatie

In de communicatie met GitHub komt op drie plekken authenticatie voor:

1. Communicatie tussen de browser en onze server

    Sommige endpoints binnen in onze Node server zijn beschermd. Deze endpoints horen allen toegankelijk te zijn voor ingelogde gebruikers. Daarnaast is het vernieuw-endpoint ook beschermd. Dit endpoint wordt gebruikt om handmatig de GitHub informatie op de server te vernieuwen. Om ervoor te zorgen dat deze endpoint niet misbruikt wordt, horen alleen gebruikers met extra toegang, zoals admins, toegang te krijgen tot deze endpoint.

2. Communicatie tussen onze server en GitHub

    GitHub moet zeker zijn dat de API calls, naar een afgesloten repo, komen vanuit een gebruiker die daar toegang naar heeft. Dit doet GitHub door middel van tokens. Op je eigen account kun je een token creëren en deze toegang geven tot informatie waar jij toegang naar hebt. Als die token in een API call naar GitHub's API server zit, krijgt die API call toegang tot de informatie die jij toegankelijk hebt gemaakt voor de token; de token dient als toestemming. Wanneer de server probeert te communiceren met GitHub moet het daardoor met elke request een token mee geven.

3. Communicatie tussen GitHub en onze server

    GitHub kan niet inloggen als een gebruiker binnen onze authenticatiesysteem. Daarom moet de endpoint die webhook events accepteert publiek, ofwel niet afgesloten, zijn. Om ervoor te zorgen dat we nog steeds weten of de verzender van de webhook event GitHub is of niet, stuurt GitHub bij elke event een hash mee in de header. Deze hash is gecreëerd met de body van de request en een secret die ingevuld in GitHub staat. Bij elke request op de webhook endpoint checken we of er een hash is en of die hash klopt. En alleen als de hash klopt behandelen we de webhook event als een echte event.

## Diagrammen

*auth*: In deze diagrammen wordt auth geskipt voor overzichtelijkheid.

*endpoints*: De adressen benoemd in deze diagrammen, `api/github/publiek` bijvoorbeeld, zijn nog niet vast en voornamelijk bedoeld als voorbeeld.

servers:

- NginX: Nginx is onze reverse proxy. Dat is een soort server die staat tussen gebruikers en andere servers. Hierdoor hoeft een gebruiker alleen verzoeken te sturen naar één server toe. Dan gebaseerd op de structuur van het verzoek verstuurd nginx het verzoek door naar andere servers.
- Node server: De node server dient als onze API server. Alle verzoeken over data die op github staat gaat naar deze server toe. Hier wordt alle lokale GitHub informatie ook opgehaald vanuit de database.
- PostgreSQL: Dat is onze database server. Simpel gezegd de server waar al onze GitHub informatie wordt opgeslagen.

### API Call Diagram

Dit is de eerste ontwerp van hoe GitHub en onze server zouden communiceren. Hiervoor is uiteindelijk niet gekozen doordat veel API request nutteloos zouden zijn; de features en epics worden niet elk uur hernieuwd.

```mermaid
sequenceDiagram
    actor browser as Browser
    participant proxy as NginX
    participant node as Node Server
    participant github as GitHub API
    browser->>proxy: GET api/github/publiek
    activate browser
    activate proxy
    proxy->>node: GET api/github/publiek
    activate node
    deactivate proxy
    opt Laatste verzoek 1+ uur geleden
        node->>github: Verzoek epics en features
        github-->>proxy: Feature en Epic JSON
        proxy-->>node: Feature en Epics JSON
        node->>node: Json opslaan
    end
    node->>node: JSON ophalen
    node-->>proxy: Feature en Epic JSON
    activate proxy
    deactivate node
    proxy-->>browser: Feature en Epic JSON
    deactivate proxy
    deactivate browser
```

### Webhook Diagram

Dit is de tweede ontwerp van hoe GitHub en onze server zouden communiceren. Hiervoor is uiteindelijk niet gekozen doordat het niet mogelijk is. De informatie die we moeten ophalen vanuit GitHub, alle features en epics, worden niet gezet in de Webhook events body. Dus is het niet mogelijk om de Feature en Epic JSON uit een webhook event te halen.

```mermaid
sequenceDiagram
    actor browser as Browser
    participant proxy as NginX
    participant node as Node Server
    participant github as GitHub API
    opt Feature/Epic update
        github->>proxy: Feature en Epic JSON
        proxy->>node: Feature en Epic Json
        activate node
        node->>node: JSON opslaan
        deactivate node
    end
    browser->>proxy: GET api/github/publiek
    activate browser
    activate proxy
    proxy->>node: GET api/github/publiek
    activate node
    deactivate proxy
    node->>node: JSON ophalen
    node-->>proxy: Feature en Epic JSON
    activate proxy
    deactivate node
    proxy-->>browser: Feature en Epic JSON
    deactivate proxy
    deactivate browser
```

### Implementatie Diagrammen

Dit is de laatste ontwerp van hoe GitHub en onze server zouden communiceren. Dit combineert beide API call en Webhooks events om de zwaktes van beide, onnodige calls en niet genoeg informatie in de webhook events, weg te halen.

Updates:

- Binnen de diagram wordt ook de debounce mee genomen

```mermaid
---
title: Data vernieuwen
---
sequenceDiagram
    actor browser as Browser
    participant proxy as NginX
    participant node as Node Server
    participant github as GitHub API
    participant db@{ "type": "database"}
    alt Via Webhooks
        github->>proxy: Webhook event
        proxy->>node: Webhook event
        activate node
        node->>node: Creëer / Vernieuw Timer
        deactivate node
    else Handmatig
    browser->>proxy: GET api/github/vernieuw
    activate proxy
    proxy->>node: GET api/github/vernieuw
    deactivate proxy
    end
    Note over node: Dit gebeurt dus na het verloop van de timer<br/> of na een request naar de endpoint
    activate node
    node->>github: Verzoek epics en features
    github-->>node: Feature en Epic JSON
    node->>db: features en epics opslaan
    activate db
    deactivate node
    deactivate db

```

---

```mermaid
---
title: Data ophalen
---
sequenceDiagram
    actor browser as Browser
    participant proxy as NginX
    participant node as Node Server
    participant db@{ "type": "database"}
    browser->>proxy: GET api/github/publiek
    activate browser
    activate proxy
    proxy->>node: GET api/github/publiek
    activate node
    deactivate proxy
    node->>db: epics en features verzoeken
    activate db
    db-->>node: epics en features
    deactivate db
    node-->>proxy: Feature en Epic JSON
    activate proxy
    deactivate node
    proxy-->>browser: Feature en Epic JSON
    deactivate proxy
    deactivate browser
```
