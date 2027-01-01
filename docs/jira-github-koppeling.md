# Koppeling met Jira en GitHub

Binnen dit document staat hoe je de koppeling tussen Jira en GitHub kan opzetten. Dit document gaat over hoe dat moet tijdens beide development en production. Daardoor is het handig om dit door te nemen als: je moeite hebt met het opstarten van die verbinding, of als je net begint.

Voor meer informatie over de server die de GitHub issues ophaalt en verwerkt, Roadmap-API, kun je verder gaan naar [het index bestand](./roadmap-api/index.md) in de roadmap-api folder.

## Jira naar GitHub

Het transporteren van Jira-issues naar GitHub is deels opgelost. Zo kun je vanuit Jira handmatig issues exporteren als een csv, en is er binnen GitHub een action op de repo voor het importeren van issues vanuit een csv. Het enige probleem is dat de formaten van de csv's verschillen. Momenteel is er, binnen dit project, geen tool voor het vertalen van de Jira-csv naar de GitHub-csv. Maar, als de Jira-csv is vertaald in de format die nodig is voor de GitHub action, is het zo simpel als de bestand erin zetten:

1. Exporteer de issues vanuit Jira in de csv format
2. Vertaal de csv naar de format die nodig is voor de action **(Momenteel niet in het project)**
3. Verplaats de vertaalde csv in de .github/data folder in root van de repo.
4. Hernoem het bestand naar "github_issues_mijninkomen.csv"
5. Voer de GitHub-action uit

### Meer informatie over de GitHub-action

De action, of workflow, die binnen onze repo in GitHub wordt gebruikt voor het importeren van de issues vanuit een csv, is niet gemaakt door ons. We hebben hiervoor een externe library gebruikt. De yaml voor de workflow is te vinden in het .github/workflows folder met de naam "import_issues.yml" en meer informatie over de library is te vinden in de marketplace genaamd [Issue Importer Action](https://github.com/marketplace/actions/issue-importer-action), door dsanchezcr.

### Welke verschillen zitten in de csv's

Zoals eerder gezegd heeft de csv die geëxporteerd wordt uit Jira een andere structuur dan die nodig is voor het importeren naar GitHub, maar waar ligt het verschil dan? Het verschil ligt volledig bij de kolommen die aanwezig zijn:

#### Jira-kolommen

- Issuetype
- Issuecode
- Issue id
- Samenvatting
- Status
- Componenten
- Componenten
- Componenten
- Componenten
- Labels
- Aangepast veld (Progress indicator)
- Aangepast veld (Toelichting Progress Indicator)
- Releaseversie
- Aangepast veld (Story Points)
- Bovenliggende code
- Parent summary

#### GitHub-kolommen

- title
- body
- labels
- assignees
- milestone

### Een Tool maken voor het vertalen

Het is handig om een tool te maken voor het vertalen, als die nog niet bestaat. Anders moeten de csv's bij elke update handmatig vertaald moeten worden. Momenteel is geen tool voor het vertalen binnen de repo, maar als je van plan bent om een te maken moet je wel rekening houden met de Roadmap-API server. Dit komt doordat de issues op GitHub een specifieke format moeten volgen om gelezen te kunnen worden door de Roadmap-API server. Als je daar geen rekening mee houdt moet er nog steeds heel veel handmatig verandert worden op GitHub voordat de issues kunnen komen op de website. De structuur van de body en labels, die de GitHub-issues moeten hebben na de vertaling, moet overeen komen met het format binnen de [GitHub issue documentatie](./roadmap-api/github-issues.md).

## Aanpassingen binnen GitHub

Nadat de issues zijn geïmporteerd naar GitHub moeten ze mogelijk nog wat handmatige aanpassingen krijgen. Sommige informatie die binnen de issues mogen zitten in GitHub zijn namelijk niet in de issues in Jira. Om die informatie toe te voegen moeten er dus handmatige veranderingen komen om het goed te maken. De extra velden die de issues mogen hebben staan binnen de [GitHub issue documentatie](./roadmap-api/github-issues.md).

## GitHub naar Roadmap-API

Nadat de issues in de juiste format staan binnen GitHub, zijn ze klaar om geïmporteerd te worden naar de Roadmap-API server. Voordat dat kan moet de server wel toegang krijgen tot de informatie, en moeten webhook events verstuurd kunnen worden naar de server.

### Roadmap-API server toegang geven

Om de server toegang te geven tot de informatie binnen GitHub, moet het eerst de informatie krijgen over de repo waar alles op staat. Anders kan het de repo niet vinden. Om dat voor elkaar te krijgen moet je in het .env bestand de GITHUB_REPO_OWNER en GITHUB_REPO_NAME veranderen. Hierbij is de GITHUB_REPO_OWNER of de naam van de gebruiker, of de naam van de organisatie, die de repo beheert. En, is de GITHUB_REPO_NAME de naam van de repo.

Daarnaast heeft de server ook een authenticatie-token nodig. Dit is nodig zodat de server informatie van de repo kan ophalen zelfs als hij privé is. Daarvoor moet je binnen GitHub een authenticatie-token creëren en die in binnen het GITHUB_AUTH_TOKEN veld op de .env zetten.

### Opzetten van Webhook events

Voor het opzetten van de webhook events heeft GitHub de locatie, waar de events naar toe horen te gaan, nodig. Tijdens production is het zo simpel als het invoeren van de link naar de endpoint op je server bij GitHub: `https://<link-naar-de-server>.nl/api/roadmap/webhook`. Maar, voor het testen tijdens development is dat niet echt mogelijk. Om ervoor te zorgen dat je nog steeds de webhook events kan gebruiken tijdens development, kun je gebruik maken van smee.io. De manier om dit te doen staat in [het readme bestand](../README.md#6-back-end-lokaal-starten) bij het back-end kopje op stap 2b.

Daarna moet je ervoor zorgen dat de webhook events goed zijn ingesteld:

1. Open de webhook event of creëer een nieuwe
2. Verander de Payload URL naar de link naar de server of de smee client.
3. Zet de content type naar application/json
4. Zet de SSL verificatie op aan
5. Selecteer als trigger individuele events
6. Selecteer alle types gekozen binnen de Roadmap-API
7. Zet de webhook op Active
8. Update de webhook

#### Welke event-types zijn gekozen binnen de Roadmap-API

De webhook events die de server accepteert, en dus alles dat je hoort te selecteren als trigger, staat binnen de code van de server. Het is te vinden in de roadmap-api/src folder in het [github.ts](../roadmap-api/src/github.ts) bestand. Hierbij staan alle webhook events die geselecteerd horen te worden in de ALLOWED_EVENTS Set aan de bovenkant van het bestand.
