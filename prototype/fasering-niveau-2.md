# Fasering niveau 2 – de communityomgeving

Door Isabella Jansen. Dit is een levend document: na elke stap in niveau 2 vul ik het aan. Per fase staat wat er veranderde en waar het vandaan kwam: van mijzelf, uit feedback, of uit een nieuw of verbeterd document. In de geschiedenis van GitLab is te zien wanneer ik wat heb toegevoegd. De fasering van niveau 1 staat in `fasering.md`.

**Waar komt een wijziging vandaan?**

| Label | Betekenis |
|---|---|
| Document | Uit een (verbeterd) document, zoals het document van Tess of een document van de opdrachtgever |
| Feedback | Uit feedback van Vincent, Selmar, José, mijn team of mijn docent |
| Eigen keuze | Iets wat ik zelf heb bedacht of verbeterd, na het bekijken van het prototype |

## Fase 1 – Eerste opzet uit het document van Tess

**Bron:** Document

Tess maakte het document "Website MijnInkomen – niveau 2" met de onderdelen van de communityomgeving. Daarmee bouwde ik de eerste opzet: Home, Vergaderingen, Stand van zaken steden, Roadmap en Initiatieven, met een zijmenu tegen de linkerkant van het scherm. Alle namen en gegevens waren verzonnen voorbeelden.

**Bewijs:** document "Website MijnInkomen – niveau 2" (v1), branch `feat/prototype-niveau-2`.

## Fase 2 – Feedback van Vincent op het document verwerkt

**Bron:** Feedback (op het document, versie 1.1)

Vincent gaf feedback in het document. Die heb ik stap voor stap verwerkt:

| Feedback van Vincent | Wat ik veranderde |
|---|---|
| De homepage moet bij je rol passen | Home is rolgericht: snelkoppelingen, overleggen en acties passen bij je rol |
| Rollen en contactpersonen samen | Eén overzicht per gemeente |
| Vier statussen per regeling | In gebruik, In ontwikkeling, In onderzoek, Niet in gebruik |
| Alleen epics en features op de roadmap | Geen user stories; die blijven in Jira en GitHub |
| Initiatieven actueel houden | "Laatst bijgewerkt" en bijwerken door de indiener |
| Zoeken in besluiten | Besluitenlogboek met filters, ook op datum |
| De naam van het onderdeel | "Vergaderingen" werd "Vergaderondersteuning" |

**Bewijs:** document "Website MijnInkomen – niveau 2 v1.1" met de opmerkingen van Vincent.

## Fase 3 – Eigen verbeteringen: structuur en bediening

**Bron:** Eigen keuze

Toen ik het prototype zelf doorklikte, zag ik dingen die beter konden:

- Elk subkopje in het zijmenu kreeg een eigen pagina, zoals op de website van NL Design System. Zo hoef je niet meer te scrollen.
- Account staat los onderaan in het zijmenu. De naam van de gebruiker staat niet meer in de kop.
- De agenda werd een echte agenda, met dag, week en maand.
- Je naam en e-mailadres wijzig je zelf, direct op de plek (met een potloodje). Andere wijzigingen vraag je aan bij beheer.
- Het zijmenu van niveau 1 staat nu ook tegen de linkerkant, zodat beide niveaus hetzelfde werken.
- Ik vergeleek het prototype nog een keer met het document. De switch "Bekijk als" haalde ik weg, omdat dat geen eis was.

**Bewijs:** screenshots voor en na, AI-verantwoording.

## Fase 4 – Eigen verbeteringen: overzichtelijker en levendiger

**Bron:** Eigen keuze (voor het gesprek met Vincent)

Ik liep elke pagina na met de vraag: is dit duidelijk, en kun je er iets mee?

- **Besluitenlogboek:** de zoekbalk blijft in beeld, de andere filters zitten achter een knop "Filteren".
- **Status per regeling:** elke status een eigen kleur. Alle kleuren voldoen aan de WCAG.
- **Roadmap:** elke fase een eigen icoontje, en de roadmap werd een tijdlijn met balken.
- **Initiatieven:** je eigen initiatief werk je direct in het overzicht bij. Bij een afgewezen initiatief lees je met "Lees waarom" het hele bericht. Met een vinkje zie je alleen je eigen initiatieven. De aparte pagina "Initiatief bijwerken" is weg.
- **Namen:** "Initiatieven & innovaties" werd "Initiatieven", omdat een innovatie hier ook een initiatief is.
- **Intro's:** elke pagina vertelt kort wat je ziet en wat je eraan hebt ("Hier zie je … Zo …").
- **Agenda:** rustiger, met een kleur per overleg.
- **Home:** levendiger, maar alleen in het groen van MijnInkomen, met een welkomstbalk en tegels met icoontjes.
- **Actielijst:** je eigen acties kun je bijwerken (status, nieuwe datum, opmerking). Acties die te laat zijn, zie je meteen.
- **Account:** ook je telefoonnummer wijzig je zelf.
- **Zijmenu:** elk onderdeel een icoon, en het menu is in te klappen.

**Bewijs:** link naar het prototype (versie 3), screenshots, AI-verantwoording.

## Fase 5 – Feedback van Vincent op het prototype verwerkt

**Bron:** Feedback (op het prototype) en Document (stakeholderanalyse, Excel-roadmap, document van Fares)

Vincent bekeek het prototype en was positief. Hij noemde het een showcase voor samenwerken. Zijn punten heb ik zo verwerkt:

| Feedback van Vincent | Wat ik veranderde | Bron |
|---|---|---|
| Zet alle stakeholders erin | "Rollen en contactpersonen" toont de deelnemende gemeenten met hun rol en contactpersonen (elke persoon een eigen vakje), en de leveranciers. Ik koos alleen de rollen die voor de communityomgeving belangrijk zijn. Een apart blok "Wie is wie" haalde ik weer weg, omdat het dubbel was. | Stakeholderanalyse van Vincent, Governance MijnInkomen |
| Zet alle epics in de roadmap | De tijdlijn toont alle epics uit de roadmap-Excel, per ontwikkellijn (zoals in de Excel, zodat collega's het herkennen) en per tertiaal. Eerst zie je het overzicht; per ontwikkellijn klap je de epics open. | Roadmap MijnInkomen.xlsx (versie 15 mei 2026) |
| Het document van Fares over de aansluitvoorwaarden | Nieuwe pagina "Voorwaarden voor deelname" bij Stand van zaken steden. Wat nog niet zeker is, heeft het label "Nog te bevestigen". | Aanvaardvoorwaarden deelname MijnInkomen (Fares Kamel) |
| Zet alle epics uit de Jira-export erin | Nieuwe pagina "Backlog": alle 62 epics uit Jira als bord, met de stappen uit Jira (Trechter, Refinement, Klaar voor planning, In behandeling). Zo staat er nu echt een roadmap én een backlog onder "Roadmap & backlog". | Jira-export (MijnInkomen_Roadmap.xlsx) |
| Hoe voer ik zaken op? Vooral agenda | Knop "Agendapunt aandragen" in de agenda, met een kort formulier | Governance MijnInkomen (het programmateam maakt de agenda) |

Eigen keuzes in deze fase:

- In het prototype staan geen e-mailadressen of telefoonnummers van echte mensen (privacy).
- Sanne de Vries blijft de verzonnen gebruiker uit Utrecht, maar is nu informatieanalist. De echte product owner van Utrecht is José Korwa.
- Op Status per regeling staan nu de echte regelingen en gemeenten uit de roadmap van Vincent.
- Op Home staat "Verder waar je was": je laatst bekeken pagina's, in plaats van pagina's die bij je functie horen.

**Nog open:** features staan niet in de Jira-export (alleen epics); een mogelijke koppeling met samenopen.nl.

**Bewijs:** WhatsApp-berichten van Vincent, stakeholderanalyse, Roadmap MijnInkomen.xlsx, Jira-export, document van Fares, link naar het prototype.

## Fase 6 – Feedback uit de kennisdelingssessie van 25 november verwerkt

**Bron:** Feedback (kennisdelingssessie met de stakeholders van MijnInkomen, 25 november)

Tijdens de live demo gaven de stakeholders veel reacties. Vincent: "Ze worden hier hebberig!" Hun punten heb ik zo verwerkt:

| Feedback | Wat ik veranderde | Bron |
|---|---|---|
| Bij een vergadering maak je notulen, en daar horen de besluiten en actiepunten bij (José) | Bij elk overleg dat geweest is, zie je in de agenda wat er uit het verslag komt: de samenvatting, de besluiten en de actiepunten, met een link naar het Besluitenlogboek en de Actielijst. Bij het stuurgroepoverleg van 12 november staat een ingevuld voorbeeld. | Feedback José |
| Kan een vergadering in Teams worden opgenomen, met het verslag erin en de acties en besluiten automatisch verwerkt? | Het voorbeeldverslag komt "uit de opname in Teams". Hoe je het verslag uit Teams in de omgeving zet, komt in het handboek. Het echte automatisch verwerken hoort bij de bouw, niet bij het prototype. | Feedback stakeholders |
| Hoe voer ik nieuwe besluiten op? | Knop "Besluit toevoegen" in het Besluitenlogboek | Feedback stakeholders |
| Kan je al makkelijk acties toevoegen? | Knop "Actie toevoegen" in de Actielijst | Feedback stakeholders |
| De actielijst moet echt gericht zijn op de community | De tekst bovenaan zegt nu dat het de acties van de hele MijnInkomen-community zijn. Bij elke actie zie je uit welk overleg hij komt. | Feedback stakeholders |
| Hoe werk ik het overzicht van rollen en contactpersonen bij? | Boven de tabel staat nu hoe het werkt: je eigen gegevens wijzig je zelf bij Account (met een link), een nieuwe contactpersoon vraagt zelf toegang aan, en de rol van een gemeente verandert alleen na een besluit van de stuurgroep. | Feedback stakeholders |
| Roadmap: graag de thema's op hoofdlijnen | Bovenaan de Tijdlijn staat het blok "Op hoofdlijnen" met vijf thema's als tegels (icoon, naam en aantal epics). Daaronder staan alle epics. | Feedback stakeholders |
| De tijdlijn is te technisch | De inhoud blijft hetzelfde, maar het is makkelijker te lezen: bovenaan staat een rustig blok "Op hoofdlijnen" met tegels voor de doelen en de thema's. Klik je op een thema, dan gaan in de tijdlijn alleen de ontwikkellijnen van dat thema open. De kolommen heten naar de maanden ("sep – dec 2026") in plaats van "T3 2026". Alle knoppen en filters staan samen in één werkbalk. | Feedback stakeholders |
| De doelen van de jaarplanning ontbreken | Bovenaan de Tijdlijn staan de doelen voor 2027, met het label "Voorstel: nog te bevestigen met de jaarplanning" | Feedback stakeholders |
| Overal alleen over MijnInkomen spreken, niet over een stad | "Jira (Den Haag)" heet nu "Jira MijnInkomen" | Feedback stakeholders |

Eigen keuzes in deze fase:

- Niemand wijzigt de gegevens van een ander. Je wijzigt alleen je eigen gegevens, bij Account. Dat is veiliger en beter voor de privacy.
- In de agenda staat de maand nu tussen de pijltjes, en "Agendapunt aandragen" staat klein onder de agenda. Bovenaan was het te druk.
- Op de Tijdlijn staan alle knoppen en filters nu samen in één rustige werkbalk. Alleen zoeken staat altijd in beeld; de andere filters zitten achter Filteren, net als in het Besluitenlogboek. Er is één knop met pijltjes in plaats van twee: "Alles uitklappen" wordt "Alles inklappen" zodra er iets open staat.
- De knoppen "Besluit toevoegen" en "Actie toevoegen" staan rechts naast het aantal resultaten, onder de zoekbalk. Zo blijft het rustig.
- Bij een verslag hoef je in het prototype niets in te vullen. Ik laat alleen zien wat erin komt.
- Na een eigen review van niveau 2 (9 december) heb ik nog een paar dingen verbeterd:
  - De pagina om een initiatief te melden heet nu ook in het prototype "Initiatief melden", net als op niveau 1 en in de echte code. De knop heet "Initiatief versturen".
  - De Backlog heeft dezelfde werkbalk als de Tijdlijn: alleen zoeken staat in beeld, de andere filters zitten achter Filteren. Op de kaartjes staan maanden in plaats van "T2 2026"; de code uit Jira staat in de details.
  - De thema's hebben korte namen en staan met z'n vijven naast elkaar. "Wat betekenen de fasen?" klap je zelf open.
  - De introducties boven de pagina's zijn korter: één of twee zinnen, in plaats van tekst die herhaalt wat de knoppen al zeggen (B1).
  - Frissere stijl voor heel niveau 2: een lichte achtergrond met witte vlakken erop, afgeronde hoeken en een zachte schaduw, en luchtigere tabellen. Het Besluitenlogboek, de Actielijst, de Tijdlijn en de Backlog hebben nu allemaal dezelfde werkbalk. De groene huisstijl en de NLDS-componenten blijven hetzelfde, en het contrast blijft boven 4,5 : 1.
  - Frisser en prettiger om te gebruiken, met psychologische principes als onderbouwing:
    - Lettertype Source Sans 3 in plaats van Segoe UI (het standaardlettertype van Windows): open, rustig en goed leesbaar. Eerst probeerde ik Atkinson Hyperlegible (de streep door de 0 vond ik onrustig) en Lexend (te breed en rond, waardoor de pagina vol en benauwd voelde). Daarnaast meer witruimte tussen de blokken en een bredere inhoud, zodat de pagina de ruimte op een laptop beter gebruikt. Een verzorgd uiterlijk laat mensen een site ook als makkelijker ervaren (aesthetic-usability effect, Kurosu & Kashimura, 1995). Dit geldt voor niveau 1 en 2.
    - Grotere titels en kleine kopjes in gewone letters in plaats van HOOFDLETTERS: rustiger en makkelijker te lezen.
    - Home is nu een overzicht in twee kolommen: links wat jij moet doen (Mijn acties, Eerstvolgende overleggen), rechts wat er speelt (Laatste nieuws, Laatste besluiten). "Verder waar je was" staat als kleine knoppen direct onder de welkomstbalk. Zo zie je in één scherm waar je staat, en wat je aandacht vraagt staat bovenaan.
    - Een voortgangsbalk bij Mijn acties op Home ("1 van de 3 acties afgerond"). Wie ziet hoe ver hij is, maakt een taak eerder af (goal-gradient effect, Kivetz, Urminsky & Zheng, 2006).
    - Minder keuzes tegelijk in beeld: de filters zitten achter Filteren. Hoe minder keuzes, hoe sneller je beslist (wet van Hick, 1952).
    - Wat bij elkaar hoort, staat in één vak (werkbalk): zo zie je meteen de samenhang (Gestalt-principe 'common region', Palmer, 1992).
  - Unieker, met functies die alleen bij deze samenwerking passen (en die Alkemio niet standaard heeft, zie het adviesrapport):
    - **Een pagina per gemeente** (`/community/steden/gemeente/<naam>`): de rol, de contactpersonen, de regelingen, de open acties, de besluiten en de initiatieven van één gemeente bij elkaar. Je komt er via de naam van een gemeente in Rollen en contactpersonen, Status per regeling, de Actielijst en Initiatieven.
    - **Een pagina per overleg** (`/community/vergaderingen/overleg/<overleg>/<datum>`) in drie stappen: Voorbereiden (vaste agenda en aangedragen punten), Tijdens (wanneer, waar, wie) en Na het overleg (verslag, besluiten en acties). De stap van nu is gemarkeerd. Dit sluit aan bij de vraag van José dat besluiten en acties bij de notulen horen. Je komt er vanuit de agenda en vanuit Home.
    - **Jouw planning** op Home, in plaats van een aparte pagina (keuze Isabella: minder druk). Eén lijst op datum met alles wat jij moet doen of bijwonen: eerst wat te laat is, dan deze week, dan later. Overleggen, acties en je eigen agendapunten staan door elkaar, elk met een eigen icoon, met de voortgangsbalk erboven. De losse blokken "Mijn acties", "Eerstvolgende overleggen" en "Verder waar je was" zijn weg.
    - **Sinds je laatste bezoek** op Home: hoeveel nieuwe besluiten en initiatieven er zijn, en hoeveel van je acties te laat zijn, met een link naar elk.
    - **Van idee tot inwoner**: bij elk initiatief zie je de weg die het aflegt: gemeld, beoordeeld, op de roadmap, in ontwikkeling, live bij inwoners. Zo zie je dat meedenken iets oplevert.
  - **Bij, de assistent** (idee Isabella, nog te testen met de opdrachtgever): rechtsonder op elke pagina van niveau 2 een rond knopje met een vrolijke bij. Je stelt Bij een vraag, zoals "Welke deadlines heb ik deze week?", "Wat is er de afgelopen maand besloten?", "Wanneer is het volgende overleg?" of "Wie is de contactpersoon van Utrecht?". Bij antwoordt met de gegevens uit de omgeving en een link naar de pagina. Waarom een bij: een bijenvolk werkt samen aan één doel, net als de gemeenten, en iedereen kent "zo bezig als een bij". Een dier in plaats van een poppetje, omdat een dier voor iedereen staat. Ik heb ook een bever geprobeerd (samen bouwen), in drie versies, maar de bij vond ik vrolijker en herkenbaarder. Het geel van de bij is aangepast naar het geel van MijnInkomen (#e8b547, uit het streepje van het logo), zodat hij in het kleurenpalet past. In het paneel staat eerlijk dat het een assistent is die alleen in deze omgeving zoekt (AI Act), en dat het in het prototype een voorbeeld is met vaste antwoorden. Vindt de opdrachtgever het niets, dan haal ik het weg.
  - **Bij groter en de melding korter** (review 10 december). Het paneel van Bij was klein, en de gele melding nam veel ruimte in. De melding is nu één korte regel: "Prototype: Bij is nog geen werkende AI en antwoordt met vaste regels." Het paneel maak je zelf groter of kleiner, net als een gewoon venster: sleep aan de linkerrand, de bovenrand of het hoekje linksboven. Je ziet daar geen icoon; de muisaanwijzer verandert, zoals je gewend bent. De knoppen voor groter maken en sluiten staan rechtsboven, net als bij een gewoon venster. Omdat slepen niet voor iedereen makkelijk is (WCAG 2.5.7), kan het ook met het icoon met de twee pijltjes bovenin (groter of kleiner maken), en met de pijltjestoetsen op het hoekje. Sluiten is nu een kruisje. Beide icoonknoppen hebben een tekst voor schermlezers ("Bij groter maken", "Bij sluiten") en zijn 44 bij 44 pixels groot. De gekozen grootte wordt onthouden in de browser.
  - Een agendapunt aandragen kan alleen nog bij een overleg dat nog moet komen.
  - **Rondleiding voor wie voor het eerst inlogt** (feedback docent Martin, uitwerking Isabella). Een heel implementatieplan schrijven we niet, want het is niet zeker dat MijnInkomen dit prototype gaat bouwen. Wat wel helpt om het platform echt te gaan gebruiken: een rondleiding. Op de pagina Inloggen staat nu naast Inloggen de knop "Voor het eerst inloggen". Daarna vraagt de omgeving: "Wil je een korte rondleiding?". In 12 stappen leidt een kaartje je langs Home, Jouw planning, het menu, de Agenda, de Actielijst, het Besluitenlogboek, Stand van zaken steden, de Roadmap, Initiatieven, Account, Hulp en Bij. Het onderdeel waar de stap over gaat, krijgt een groene rand. Je kunt teruggaan, stoppen, en de rondleiding altijd opnieuw starten via Bij. Toegankelijk: de focus gaat bij elke stap naar de uitleg, er staat "Stap 3 van 12" in tekst, en Esc stopt.
  - **Stoppen met een kruisje en "Weet je het zeker?"** (review 10 december). Het knopje "Stoppen" is vervangen door een kruisje rechtsboven in het kaartje. Klik je erop (of druk je op Esc), dan vraagt het kaartje eerst: "Weet je zeker dat je wilt stoppen?", met "Nee, ga verder" en "Ja, stoppen". Zo stop je niet per ongeluk, en je kunt altijd terug. Het kruisje heeft een tekst voor schermlezers ("Rondleiding stoppen") en is 44 bij 44 pixels groot (WCAG 2.5.8).
  - **Hulp: "Ik snap … niet" in plaats van een handleiding** (review 10 december, idee Isabella). Onderaan in het menu, onder Account, staat nu **Hulp**. Eerst was het plan een geschreven handleiding per pagina. Maar wie een pagina niet snapt, wil niet een lange tekst lezen, maar het zien op de pagina zelf. Daarom volgt Hulp precies het zijmenu: dezelfde onderdelen, namen en iconen, zodat je meteen herkent wat je niet snapt. Per onderdeel staat de vraag "Wat wil je uitgelegd krijgen?" met kleine knoppen: "Alles" (Bij legt alle pagina's van dat onderdeel achter elkaar uit) en de pagina's met de namen uit het menu, bijvoorbeeld alleen de Actielijst. Om het rustig te houden, staat de bij alleen bovenaan en rechtsonder, niet in elk kaartje. Bij brengt je naar die pagina en legt hem stap voor stap uit, met hetzelfde kaartje en dezelfde groene rand als de rondleiding. Je kunt het ook aan Bij vragen: "Ik snap de roadmap niet". Bovenaan Hulp start je de hele rondleiding. Voor het programmateam is het ook een template: bij elk onderdeel is een lege plek voor een uitlegvideo, die MijnInkomen later zelf kan maken (met ondertiteling en een uitgeschreven tekst, WCAG 1.2).
  - Sanne gaat als informatieanalist ook naar het PO-overleg, zodat Home het eerstvolgende overleg goed laat zien.
- De doelen voor 2027 en de indeling in thema's zijn een voorstel van mij, omdat ik de echte jaarplanning niet heb. Daarom staat er een label bij.
- Alle nieuwe formulieren werken zoals de andere: een sterretje bij verplichte velden, de foutmelding bij het veld, en de focus gaat naar het formulier en daarna terug naar de knop (WCAG).
- Een paar punten horen in het handboek, en niet in het prototype: vergaderen in Teams en laten transcriberen, het verslag bij het overleg zetten, de actielijst gebruiken, en de rollen en contactpersonen bijwerken. Die heb ik doorgegeven voor het handboek.

**Bewijs:** aantekeningen van de kennisdelingssessie van 25 november, link naar het prototype.

## Fase 7 – Laatste sprint: het platform eigen en handig maken (eigen initiatief)

Na de feedback heb ik gekeken wat MijnInkomen echt uniek, persoonlijk en duidelijk maakt, bovenop wat de stakeholders vroegen. Ik voer het stap voor stap in, de belangrijkste eerst. Bij alles blijft het prototype voldoen aan WCAG 2.2 AA en NL Design System, en moet het goed werken met alleen een toetsenbord en met een schermlezer.

| Stap | Wat | Waarom | Toegankelijkheid |
| --- | --- | --- | --- |
| 1 | **Woordenlijst in gewone taal.** Moeilijke woorden zoals epic, feature, stuurgroep, regeling en tertiaal hebben in de tekst bovenaan een pagina een groene stippellijn. Klik erop, dan zie je in één zin wat het betekent. Op Hulp staat de hele woordenlijst, en Bij kan het ook uitleggen ("Wat is een epic?"). | Taalniveau B1: niet iedereen in de samenwerking kent de woorden van het bouwteam. De feedback van 25 november zei ook dat de roadmap te technisch was. | Het woord is een knop met "uitgevouwen/samengevouwen" voor schermlezers. Werkt met klikken en met Enter, niet alleen met de muis erop (WCAG 1.4.13). Dichtdoen kan met nog een keer klikken, Esc, ergens anders op het scherm klikken, of met Tab verder gaan. Het vakje schuift op als het niet op het scherm past. |
| 2 | **"Bereid mijn overleg voor".** Op de pagina van een overleg dat nog moet komen, staat een knop. Bij zet dan op een rij: wat er sinds het vorige overleg is besloten, welke acties uit dit overleg nog openstaan (en welke van jou zijn), en welke agendapunten er zijn. Je kunt het ook aan Bij vragen. | In de interviews kwam naar voren dat mensen langs elkaar heen praten en niet weten wat er al besloten is. Zo begint iedereen met dezelfde informatie. Het sluit aan op de feedback van José: besluiten en acties horen bij het overleg. | Na het klikken gaat de focus naar de kop "Je voorbereiding", zodat een schermlezer meteen voorleest. Elk deel heeft een eigen kop en een lijst. Er staat bij dat Bij dit in het prototype met vaste regels opzoekt. |
| 3 | **Mijn gemeente eerst.** Op Home staat onder je naam "Alles over jouw gemeente: Utrecht", met een link naar de pagina van je gemeente. In Rollen en contactpersonen en in Status per regeling staat je eigen gemeente bovenaan, met een licht groene achtergrond en het label "jouw gemeente". In het Besluitenlogboek zie je bij een besluit over jouw gemeente hetzelfde label. Wie landelijk werkt (programmateam), ziet de gewone volgorde. Ga je met de muis over een andere rij, dan wordt die lichtgrijs, zodat alleen je eigen gemeente groen is. Op de Actielijst staan zoeken, status en "alleen mijn acties" nu netjes op één lijn, net als bij het Besluitenlogboek. | Persoonlijk: je ziet eerst wat over jou gaat, zonder te zoeken of te filteren. De gemeente komt uit je account, dus je hoeft niets in te stellen. | "Jouw gemeente" staat er als tekst bij, niet alleen als kleur (WCAG 1.4.1). Een schermlezer leest "Utrecht, jouw gemeente". |
| 4 | **Kaart van Nederland op niveau 1** (pagina Hoe werken we samen?), met dezelfde gemeenten en rollen als hier. Zie fasering.md, fase 9. | Laat in één oogopslag zien waar MijnInkomen al wordt gebruikt. | Tabel ernaast met dezelfde gegevens; elke rol een eigen kleur én vorm, met legenda in woorden. |
| 5 | **"Zet in mijn agenda".** Op de pagina van een overleg, bij Tijdens, maakt deze knop een agendabestand (.ics) met de datum, de tijd, de plek en een link naar de pagina van het overleg. | Met één klik staat het overleg in Outlook, zonder overtypen. | Een gewone knop met tekst; onder de knop staat wat je krijgt. |
| 6 | **Wekelijkse samenvatting per e-mail** (later: elke week, elke maand of nooit, zie stap 9). Bij Account zet je aan of uit dat je elke maandag een korte mail krijgt: je open acties, je volgende overleg, nieuwe besluiten en initiatieven. Er staat een voorbeeld van de mail bij. In het prototype wordt nog niets verstuurd. | Mensen komen niet vanzelf terug naar een platform. Een korte mail herinnert ze eraan, en brengt ze naar wat voor hen belangrijk is. | Een vinkje met een label, in een groep met een kop (fieldset en legend). Het voorbeeld klap je open. |
| 7 | **Leesvoorkeuren** (later verplaatst naar Instellingen, zie stap 9). Bij Account kies je voor grotere tekst en/of meer contrast. Dat geldt meteen voor de hele website, niveau 1 en 2, en wordt onthouden op je computer. | Niet iedereen leest even makkelijk. Zo past de site zich aan de lezer aan, zonder dat de huisstijl verandert. | Grotere tekst: alles groeit 12,5% mee (WCAG 1.4.4). Meer contrast: grijze tekst en lichte randen worden donkerder. Gewone vinkjes met een label. |
| 8 | **Toegankelijkheid nagelopen en vastgelegd.** Alle 31 pagina's van niveau 1 en 2 automatisch gecontroleerd: afbeeldingen zonder alt, knoppen en links zonder naam, velden zonder label, dubbele id's, koppen die overslaan, het aantal H1's, en verwijzingen die nergens naartoe gaan. Eén soort fout gevonden en opgelost (knoppen die met `aria-controls` naar een paneel wezen dat nog dicht was). Alles staat in het nieuwe document `toegankelijkheid.md`: hoe iemand die blind is de site gebruikt, wat er per onderdeel is gebouwd, wat er getest is, wat er nog getest moet worden, en een checklist voor wie het verder bouwt. | Het prototype moet ook werken voor mensen die blind zijn en een schermlezer gebruiken, en wie het overneemt moet weten waar op te letten. | Zie `toegankelijkheid.md`. Nog te doen: een test met een echte schermlezer (NVDA of VoiceOver) en met iemand die er dagelijks mee werkt. |
| 9 | **Eén pagina Instellingen.** De leesvoorkeuren en meldingen stonden onderaan Mijn gegevens. Nu staan ze overzichtelijk op een eigen pagina: Account › Instellingen. Daar kies je: **tekstgrootte in 5 maten** (Kleiner, Normaal, Groot, Groter, Grootst, met "Aa" in de echte maat), **licht, donker of zoals op je computer**, **meer contrast**, en of je een **samenvatting per e-mail** wilt: elke week, elke maand of nooit (met een voorbeeld van de mail). De donkere weergave is in het prototype een voorbeeld: het scherm wordt omgekeerd, foto's en de bij niet. Bij de echte bouw maak je beter aparte donkere kleuren. | Alles wat je zelf kunt instellen op één plek, zoals mensen dat van andere apps kennen. Vijf tekstmaten helpen slechtzienden; donker is prettig voor wie snel last heeft van fel licht. | Elke groep is een fieldset met een vraag (legend), met gewone keuzerondjes en vinkjes met een label. Tekst tot 150% zonder dat er iets wegvalt (WCAG 1.4.4). Contrast blijft in donker ongeveer gelijk. |
| 10 | **Inloggen en beveiliging duidelijker.** Eerst stond er alleen "Heb je een nieuwe telefoon? Vraag een wijziging aan". Niet duidelijk waarom. Nu staat er: hoe je inlogt (e-mailadres, wachtwoord, code uit een app), waarom er een code van je telefoon nodig is (wie je wachtwoord heeft, kan er zonder jouw telefoon niet bij), en wat je doet als je een nieuwe telefoon hebt, je telefoon kwijt bent of je wachtwoord vergeten bent. | De pagina moet uitleggen waar de beveiliging goed voor is, anders snapt niemand waarom je beheer moet vragen bij een nieuwe telefoon. | Koppen per onderdeel, een genummerde lijst voor de stappen, teksten op B1. |

## Eigen initiatief: nog te testen met de opdrachtgever

In de laatste sprint heb ik een paar dingen uit eigen initiatief toegevoegd. Het doel: de opdrachtgever en de stakeholders laten zien hoe makkelijk de samenwerkomgeving kan worden, bovenop wat ze zelf vroegen. Het gaat om:

- Bij, de assistent (met een eigen grootte en de uitleg per pagina);
- de rondleiding voor wie voor het eerst inlogt;
- de pagina Hulp, met uitleg per onderdeel of per pagina.

Dit is nog niet getest met de opdrachtgever. Vindt de opdrachtgever het niets, dan haal ik het simpelweg weg, of passen we het aan, bijvoorbeeld een ander figuurtje dan de bij. De rest van het prototype werkt ook zonder deze onderdelen.

## Wat er nog komt

1. De doelen en de thema's van de roadmap bevestigen met de jaarplanning.
2. Valideren met Selmar en José, en de testrondes met medestudenten en ouders. Daarin ook testen of Bij, de rondleiding en Hulp blijven.
3. De laatste puntjes op de i met mijn team, en daarna de overdracht en het handboek.

## Bewijsstukken per fase

| Fase | Bron | Bewijs |
|---|---|---|
| 1 Eerste opzet | Document | Document van Tess (Teams), branch `feat/prototype-niveau-2` |
| 2 Feedback op document | Feedback | Document v1.1 met opmerkingen van Vincent |
| 3 Structuur en bediening | Eigen keuze | Screenshots, AI-verantwoording |
| 4 Overzichtelijker en levendiger | Eigen keuze | [Prototype versie 3](https://claude.ai/artifact/JhQMAcutRmxA7buTSndGDT), screenshots |
| 5 Feedback op prototype | Feedback en document | Berichten van Vincent, stakeholderanalyse, Excel-roadmap, document van Fares |
| 6 Feedback kennisdelingssessie | Feedback | Aantekeningen van 25 november, prototype |
| Alle fases | | AI-verantwoording.md, geschiedenis in GitLab |
