# GitHub Issues

Binnen dit document staat verdere uitleg over de structuur van de issues. Momenteel haalt de Roadmap-API niet alle issues op, maar alleen specifieke issues binnen de issues die bestaan op de repo. Daarnaast als je een verzoek doet naar een endpoint voor specifieke issues, worden de issues die je terug krijgt gebaseerd attributen binnen de issues. Welke dit zijn en hoe je issues moet opstellen staat hier.

## Waarom is er een specifieke structuur voor het opstellen van Epics / Features

Een van de requirements voor onze oplossing is dat issues vanuit Jira naar GitHub moeten kunnen, en vanuit GitHub naar onze web-app moeten kunnen. Voor de transitie tussen Jira en GitHub hebben we al een script kunnen opzetten die GitHub issues creëert vanuit de content uit een spreadsheet. Maar, niet alle informatie die nodig is voor de website staat binnen de Jira-issues. Daardoor moet die extra informatie binnenkomen bij GitHub. En dat kan alleen als de issues de correcte structuur hebben.

## Structuur

### Labels

Deze informatie moet, of wordt al automatisch, toegevoegd aan de issues binnen GitHub in de vorm van al gecreëerde labels.

#### Issue Type: Epic / Feature

Nadat een issue is gecreëerd op GitHub wordt die niet automatisch ingeladen bij de volgende vernieuwing van de Roadmap-API. Dit komt doordat de Roadmap-API alleen de informatie en sub-issues ophaalt als de issues een "Epic" label heeft. Hierbij worden de sub-issues allemaal beschouwd als Features. Als je dus een issue wil toevoegen aan de API moet de issues, of de parent van de issue, de "Epic" label hebben. In de toekomst is het idee om ook te implementeren dat sub-issues alleen worden opgehaald als ze de "Feature" label hebben, maar dat is nog niet geïmplementeerd.

#### Issue Status: In Behandeling / Trechter / Refinement / PI Ready

Deze label hoef je zelf niet te zetten op de issues en wordt automatisch gezet bij de transitie van Jira naar GitHub. Deze moet wel handmatig bij gehouden worden door het veranderen van de status label wanneer een issue naar de volgende status hoort te gaan.

#### Tertiaal: T1 / T2 / T3

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Deze label verteld over binnen welk tertiaal de epic of feature valt. Als er geen tertiaal-label is toegevoegd aan de issues, wordt deze beschouwd voor volgend jaar.

#### Issue is beschermd: publiek

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Deze label wordt gebruikt bij het beslissen of een epic publiek bereikbaar is. Als een epic de "publiek" label heeft, geeft de API die epic mee aan een verzoek naar de ontwikkelingen-endpoints.

#### Backlog type: roadmap / innovatie

Deze label wordt niet automatisch gezet en moet je handmatig toevoegen. Als deze label "roadmap" is komt de epic op de MijnInkomen backlog. Als de label "innovatie" is komt het op de innovatieve backlog. Zonder deze label komt het op geen van de backlogs.

### Attributen

Het grootste verschil tussen labels en attributen ligt in de eigenschap en sterkte van de informatie. Een groot probleem met de informatie die nodig is voor de website, is dat niet alles kan door middel van labels. Informatie zoals welk tertiaal de epic plaats vindt of de status van een epic, kan makkelijk vermeld worden met een kleine groep, al voor besliste termen; T1 of Trechter. Maar niet alle informatie heeft die eigenschap. Als je beschikking wilt tot de eigenaar van een specifieke epic dan bestaat zo'n lijst niet. De naam kan in principe alles zijn aangezien het draait om de naam van een persoon, hierdoor kunnen labels niet gebruikt worden voor deze informatie. Daarnaast, het hebben van labels dient ook structuur binnen GitHub. Het liefst wil je labels bewaren voor belangrijke informatie die in één oogopslag te zien moet zijn, zoals de tertiaal, en vermijdt je labels voor informatie die handig is om te weten maar niet zo belangrijk, denk aan de id van de issue binnen Jira.

Om die problemen tegen te gaan is ervoor gekozen om structuur te brengen in de body van de epics. Binnen het systeem bevat de body van een epic niet gewoon de beschrijving van de epic, de body wordt binnen de API gezien als een [toml-string](https://toml.io/en/). Het voordeel hiervan is dat meer informatie kan komen binnen de issues. Daarnaast wordt toml niet tegengehouden door de zwaktes die labels hebben. Ook is toml een simpele taal om te leren en gemaakt om makkelijk lees- en schrijfbaar te zijn voor mensen. Het enige nadeel is dat dit wel betekent dat epics hun bodies goed geformuleerd moeten worden, voordat de API de juiste informatie kan opslaan in de database. De API slaat namelijk null op voor attributen die horen te staan in de toml, als de body geen toml is. Hierdoor is het nodig om per epic te checken of er een beschrijving mist. Als er geen beschrijving is voor een epic, dan weetje daardoor dat die epic nog niet goed geformuleerd is. Wat je dan kan vermelden in de front-end.

- beschrijving

    Binnen deze attribuut komt wat normaal de body van de issue zou zijn.

- gebruikers

    Binnen deze attribuut komen de gebruikers van de epic.
