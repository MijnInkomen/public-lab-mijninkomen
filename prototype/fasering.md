# Fasering prototype MijnInkomen

Door Isabella Jansen. Dit is een levend document: ik vul het aan zodra ik een nieuwe stap zet. In de geschiedenis van GitLab is te zien wanneer ik wat heb toegevoegd.

Ik heb een klikbaar prototype gemaakt van de MijnInkomen-website. Het begon met onderzoek en een schets op papier, groeide via drie versies van de openbare site (niveau 1), en daarna kwam de besloten communityomgeving (niveau 2) erbij. Hieronder vertel ik per fase wat ik deed. **Waarom** ik belangrijke keuzes maakte, met de onderbouwing uit Nielsen, de WCAG en NLDS, staat in `onderzoek/design-decisions.md`. De fasering van niveau 2 staat in `fasering-niveau-2.md`.

## Fase 1 – Onderzoek en een schets op papier

In sprint 1 en het begin van sprint 2 hebben we als team vooral informatie opgehaald. We hielden interviews en stelden veel vragen aan Vincent. Op basis van die requirements maakte ik een simpele schets op papier van wat er op niveau 1 moest komen, en daarna ben ik gewoon begonnen.

Ik ben zelf fan van Figma, maar ik koos ervoor om het prototype in code te laten bouwen met Claude. Zo is het meteen klikbaar, en kan mijn team precies zien welke NL Design System-componenten waar zijn gebruikt. Dat maakt het overnemen veel makkelijker. Ik gaf Claude alle input die nodig was: NL Design System, de WCAG en de eisen van het technische deel van mijn groep. Het ontwerp, de indeling en de keuzes blijven van mij; dat is de menselijke factor. Wat ik deed en wat AI deed, staat in de AI-verantwoording in de code.

Ik vind het erg leuk om op deze manier een prototype te bouwen. Als ik met een duidelijk idee of ontwerp kom, kan Claude dat heel goed uitwerken.

**Bewijs:** interviewverslagen, de schets op papier, notulen van sprint 1 en 2 (deels in GitLab, deels in Teams).

## Fase 2 – Huisstijl en techniek

Voordat ik pagina's maakte, legde ik de basis. Ik koos groen als hoofdkleur: blauw wordt al veel gebruikt door de overheid en financiële instanties, en groen past bij samenwerking en groei. Rood gebruik ik alleen als accent en geel alleen als versiering, en alle kleuren heb ik getest op contrast. Het logo is gebaseerd op een idee van de opdrachtgever: twee poppetjes in de M die elkaar vasthouden.

Omdat NL Design System een eis van de opdrachtgever is, gebruikt het prototype de officiële NLDS-componenten met onze eigen huisstijl. Het is gebouwd in React met TypeScript, dezelfde techniek als mijn team, zodat zij het makkelijk kunnen overnemen.

**Bewijs:** onderbouwing.md (kleurenpalet en logo), contrastcheck, logobestanden.

## Fase 3 – Versie 1 van niveau 1

De eerste versie van de openbare website had vier pagina's: Home, Over MijnInkomen, Samenwerken en Contact. Ik bouwde ze per pagina, op basis van mijn schetsen en de opgehaalde requirements. Op de homepage kwamen de logo's van Amsterdam, Den Haag en Utrecht, en een illustratie die ik met ChatGPT maakte en daarna zelf aanpaste.

Toen ik controleerde of alles klopte met NL Design System, bleek dat de eerste componenten zelfgemaakt waren. Die heb ik vervangen door de officiële NLDS-componenten, en het formulier heb ik verbeterd volgens de NLDS-richtlijnen. Deze versie stond als deelbare link online voor de opdrachtgever, en ging via een merge request naar de dev-branch van ons team.

**Bewijs:** link versie 1, screenshots, AI-verantwoording, merge request in GitLab.

## Fase 4 – Versie 2: een nieuwe paginastructuur

Na de eerste validatie met Vincent heb ik de opbouw van de site opnieuw bekeken. Ik schreef een paginastructuur voor niveau 1, onderbouwd met de interviews met Gert, Carl, Selmar en Vincent. Het uitgangspunt werd: informeren, niet werven, in gewone taal en snel te scannen. Het menu werd Home, Ontwikkelingen, Aansluiten en Contact, in de volgorde van de vragen die een bezoeker na elkaar heeft.

Waar de echte informatie nog ontbrak, zette ik voorbeeldtekst met een duidelijk label "Voorbeeld". Het logo van 's-Hertogenbosch kwam erbij, met een blauw stukje in het streepje voor deze gemeente. Ik probeerde ook geel en blauw als accentkleuren in de tekeningen, maar vond dat niet mooi en ging terug naar groen.

**Bewijs:** document "Paginastructuur website MijnInkomen – niveau 1", onderbouwing.md, screenshots versie 2.

## Fase 5 – Versie 2.1: de feedback van Vincent verwerkt

Bij de volgende validatie was Vincent positief over de vormgeving, maar vond hij dat de site nog te veel aanstuurde op aansluiten. Zijn belangrijkste punt: de site moet vooral informeren en nieuwsgierig maken, en bij elk onderdeel moet duidelijk zijn waarom het er staat, waar de informatie vandaan komt en hoe het werkt. De tabel laat zien wat ik met elk punt heb gedaan.

| Feedback van Vincent                 | Wat ik veranderde                                                        |
|--------------------------------------|--------------------------------------------------------------------------|
| Homepage moet nieuwsgierig maken     | Kort overzicht met knoppen naar meer informatie                          |
| Informeren in plaats van werven      | "Aansluiten" werd "Meer weten"                                           |
| Verticaal menu bij veel informatie   | Zijmenu bij Ontwikkelingen en Meer weten                                 |
| Meer informatie bij projecttegels    | "Lees meer" met een detailpagina, de Stadspas als voorbeeld              |
| Dubbele informatie voorkomen         | Updates en Wat eraan komt weggehaald; "Recent bijgewerkt" op de homepage |
| Initiatief melden is iets anders     | Eigen pagina in het hoofdmenu, omdat het een actie is                    |
| Organisatie uitleggen                | Pagina "Hoe werken we samen?" met logo's en rollen                       |
| Eerst kennismaken, dan lid worden    | Pagina "Communitylid worden" en "Toegang aanvragen"                      |
| Werking beschrijven voor development | sitemap.md en componenten.md                                             |

Ik maakte ook eigen keuzes bovenop de feedback. "Wat eraan komt" haalde ik weg, omdat ik bezoekers feiten wil geven en geen plannen die nog kunnen veranderen. De rol "Sluit aan" vond ik vaag; die heet nu "Communitylid".

**Bewijs:** feedbackverslag van Vincent, link versie 2, onderbouwing.md, sitemap.md, componenten.md.

## Fase 6 – Kritische controle, WCAG en B1

Na het verwerken van de feedback liet ik het hele prototype nog een keer kritisch nalopen. Alle pagina's zijn getest op de WCAG: contrast, koppen, bediening met het toetsenbord en weergave op een telefoon. Daar kwamen geen fouten uit. De teksten heb ik op B1-niveau gebracht: moeilijke woorden vervangen, lange zinnen gesplitst en afkortingen uitgelegd.

Per verbeterpunt besliste ik zelf wat ik wel en niet aanpaste. Een voorstel om de naam van een onderdeel in het zijmenu te zetten, draaide ik juist om: die naam staat boven de paginatitel, zodat elke pagina dezelfde vaste opbouw heeft voor mensen die blind zijn en een schermlezer gebruiken. Dubbele informatie haalde ik weg, en bij Toegang aanvragen werd Functie een keuzelijst.

**Bewijs:** AI-verantwoording (controle op WCAG en B1, kritische controle), screenshots voor en na.

## Fase 7 – Het begin van niveau 2

Niveau 2 is het besloten deel voor communityleden. Het onderzoek, het bouwen, het contact met de opdrachtgever en het verwerken van de feedback werd te veel naast mijn andere taken. Daarom vroeg ik Tess om voor niveau 2 hetzelfde soort document te maken als ik voor niveau 1 had gemaakt. Haar deel heb ik tot nu toe verwerkt in het prototype: vijf pagina's met vergaderingen, de stand van zaken per gemeente, de roadmap en initiatieven.

Voor de demo werkt de knop Inloggen zonder gegevens, en alle namen zijn verzonnen voorbeelden. Het zijmenu stond eerst in het midden, maar belemmerde het beeld; ik zette het helemaal tegen de linkerkant, zoals in een werkprogramma. Dit is nog het begin: niveau 2 heeft nog genoeg validatie- en goedkeuringsmomenten nodig.

**Bewijs:** document "Website MijnInkomen – niveau 2" van Tess (in Teams), screenshots van mijn prototype van niveau 2, branch feat/prototype-niveau-2 in GitLab.

Hoe niveau 2 daarna verder is gegroeid, houd ik bij in `fasering-niveau-2.md`.

## Fase 8 – Heuristische evaluatie afgerond

**Bron:** Eigen onderzoek (heuristische evaluatie met de tien heuristieken van Nielsen, zie `onderzoek/heuristische-evaluatie.md`)

Ik heb de open bevindingen van niveau 1 opgelost of bewust laten staan. Het prototype is ontworpen voor een laptop; bevindingen die alleen op een telefoon spelen, heb ik weggelaten.

| Bevinding | Wat ik veranderde |
|---|---|
| Inloggen viel het meeste op, terwijl de meeste bezoekers geen lid zijn | Inloggen is nu een secundaire knop |
| Op de pagina Inloggen zag je niet waar je was | Inloggen in de kop krijgt dan een dikke streep, net als het menu |
| Je zag niet dat LinkedIn een andere website is | De link heet nu "Volg ons op LinkedIn (externe website)" |
| Hetzelfde icoon betekende op twee plekken iets anders | Eigen iconen op Home: een euroteken en een ster |
| "'s-Hertogenbosch" brak af over twee regels | Een streepje dat niet afbreekt |
| Stap 2 van Communitylid worden was geen actie, en noemde alleen de stuurgroep | "Plan een kennismakingsgesprek", met de stuurgroep en het programmateam |
| De datum van het kennismakingsgesprek moest je zelf typen | Je kiest de datum nu in een kalender |
| Het formulier Toegang aanvragen had geen eigen kopje | Kopje "Vraag toegang aan" |
| De privacyverklaring had geen klein kopje boven de titel | Klein kopje "Je gegevens" |
| Alleen "(niet verplicht)" bij het ene veld dat niet verplicht was | Een sterretje bij elk verplicht veld, ook voor schermlezers |

Daarnaast een frissere uitstraling voor niveau 1 en 2 samen, zodat ze op elkaar aansluiten: het lettertype Source Sans 3 in plaats van Segoe UI (het standaardlettertype van Windows), en kleine kopjes in gewone letters in plaats van HOOFDLETTERS. Eerst probeerde ik Atkinson Hyperlegible (streep door de 0) en Lexend (te breed en rond). Zie ook `fasering-niveau-2.md`, fase 6.

Bewust niet opgelost: de dubbele naam in het kruimelpad en het kleine kopje (een vaste opbouw voor schermlezers), en "Lees meer" naar een bijna lege projectpagina (de uitleg komt later van de opdrachtgever).

## Fase 9 – Kaart van Nederland (eigen initiatief, december)

Op de pagina **Hoe werken we samen?** staat nu een kaart van Nederland met de deelnemende gemeenten: Den Haag, Utrecht, Amsterdam, 's-Hertogenbosch, en Enschede en Lelystad die zich oriënteren. Zo zie je in één oogopslag waar MijnInkomen al wordt gebruikt. Dat maakt de samenwerking zichtbaar voor gemeenten van buiten, en het is de doelgroep van niveau 1.

- **Dezelfde gegevens als niveau 2:** de rollen komen overeen met de communityomgeving (Meefinancierende stad, Stapt in, Communitylid, In aantocht).
- **Tabel ernaast:** alle informatie van de kaart staat ook in een tabel, met per gemeente de rol en wat de gemeente doet. Voor een schermlezer is de tabel de echte bron; de kaart is een afbeelding met een korte beschrijving.
- **Niet alleen kleur:** elke rol heeft een eigen kleur én vorm (rond, vierkant, ruit, open rondje), en een legenda in woorden (WCAG 1.4.1). De vormen hebben een donkere rand, zodat ze ook op lichtgroen goed te zien zijn (WCAG 1.4.11).
- **Namen als tekst** op de kaart, en de kaart schaalt mee bij inzoomen (WCAG 1.4.10). Op een smaller scherm staat de tabel onder de kaart.
- **Uitbreiden:** komt er een gemeente bij, dan voeg je in `content/gemeenten.ts` één regel toe; kaart en tabel passen zich aan.
- Dit is eigen initiatief en nog niet getest met de opdrachtgever. Vindt hij het niets, dan haal ik het weg.

## Fase 10 – Feedback uit de survey verwerkt (december)

Zeven stakeholders vulden de vragenlijst in. De pagina's van de website kregen gemiddeld een 7,4 voor duidelijkheid. De punten waar geen nieuwe inhoud of beslissing voor nodig was, heb ik meteen verwerkt:

- **Home:** de tekst begint nu met wat MijnInkomen oplevert voor de inwoner en de consulent, en pas daarna dat gemeenten het samen maken.
- **Ontwikkelingen:** het woord "aanvraag" staat erbij, en beide pagina's zeggen wat het verschil is: wat al af is, en waar nog aan wordt gebouwd.
- **Meer weten:** onderaan elke pagina staat een duidelijk blok "Nog vragen?" met de knop "Neem contact op".
- **Initiatief melden:** een nieuw kopje "Wat kun je melden?": een idee, een vraag, een ontwerp of software die al werkt, altijd over inkomensondersteuning.

Ook nieuw: **het logo is nu een SVG** (vector), op niveau 1 en 2. Het is opnieuw opgebouwd uit mijn ontwerp, met dezelfde letters, vormen en groentinten, maar met strakke randen. De oude PNG had vage randjes, en een SVG blijft op elk formaat scherp.

De andere punten (GBI, Common Ground, de rollen, de jaarplanning, een filmpje) staan in de keuzelijst voor de opdrachtgever, omdat daar tekst of een beslissing van MijnInkomen voor nodig is.

## Fase 11 – De punten van Selmar en José verwerkt (december)

De punten van Selmar en José uit de survey heb ik meteen verwerkt, omdat zij de belangrijkste stakeholders zijn:

- **Home:** de tekst zegt nu ook wat er straks bij komt (wijzigingen doorgeven, je lopende regelingen zien, meldingen) en wat het doel is: de bestaanszekerheid van inwoners verbeteren. Eronder staat waar MijnInkomen op bouwt, met een link.
- **Ontwikkelingen:** bovenaan staat het doel: op den duur alle inkomensregelingen, altijd met oplossingen voor alle gemeenten.
- **Hoe werken we samen?:** Amsterdam is meefinancierende stad, de rollen heten "Meefinancierende stad", "Gebruikende gemeente" en "Kandidaat-lid", en de stuurgroep is de G3 plus één vertegenwoordiger van de kleinere gemeenten. De losse kaartjes zijn vervangen door een schema van de organisatie. Nieuw is het blok "Waar MijnInkomen op bouwt": GBI, Common Ground en open source, aansluiten op kernsystemen en zaaksystemen, en het integraal klantbeeld (ook gevraagd door Hans, Carl en Gert).
- **Initiatief melden:** een nieuw kopje "Waar zoeken we naar?": goede resultaten kunnen een deel van MijnInkomen worden, en elk idee wordt beoordeeld op wat het oplevert voor de inwoner en de consulent.

De kaart en de tabel passen zich vanzelf aan de nieuwe rollen aan. Het filmpje over MijnInkomen en het controleren van de voorbeelden bij Ontwikkelingen liggen bij MijnInkomen.

## Fase 12 – Jaarplan 2027 verwerkt en "Hoe werken we samen?" opgesplitst (december)

We kregen het **Jaarplan MijnInkomen 2027** (versie 1.0, 10 december 2026). Daarmee heb ik de website bijgewerkt:

- **Home, "Waarom samen?":** de drie punten komen nu uit het jaarplan: één oplossing samen met het kernsysteem, minder werk voor consulenten (het doel: 90% minder administratief werk bij ALO), en duidelijkheid en regie voor inwoners. Dat vroeg Vincent in de survey.
- **De feiten kloppen weer:** Utrecht is sinds juni 2026 live met ALO, Amsterdam zit sinds augustus in de stuurgroep en wil medio 2027 live, bijzondere bijstand wordt nog gebouwd (dus niet meer bij "Wat MijnInkomen al kan"), en 's-Hertogenbosch doet een GBI-pilot en is "Kandidaat-lid". Over de stuurgroep staat er nu dat er later één vertegenwoordiger van de kleinere gemeenten bij kan komen; dat is nog niet zeker.

**"Hoe werken we samen?" was één lange pagina.** Nu zijn het drie korte pagina's in het zijmenu: "Wie doen mee?" (de kaart en de rollen), "Zo is het georganiseerd" (het schema en de afspraken) en "Waar MijnInkomen op bouwt". De logo's staan er niet meer dubbel; die staan al op de homepage.

**De kaart heeft nu de twaalf provincies**, met de echte grenzen (bron: cartomap, gebaseerd op CBS/PDOK), vereenvoudigd zodat de site licht blijft. De legenda toont alleen de rollen die op de kaart staan. De kaart blijft een afbeelding met een beschrijving, en alle gegevens staan ook in de tabel.

**De homepage had te veel tekst bovenaan.** In de hero staat nu alleen de kern, in één zin: inwoners vragen online hulp aan, consulenten handelen het snel af, en gemeenten maken het samen. Wat er eerst ook stond, staat nu verderop in een eigen blok "Nu en straks" (na "Wie doen mee?"; direct onder de hero oogde het druk), als een tijdlijntje met iconen: een vinkje voor "Nu", een pijl voor "Straks" en een vlag voor "Het doel", verbonden door een stippellijn. Het is een genummerde lijst, dus een schermlezer hoort de volgorde; de iconen en de lijn zijn versiering. Op een smal scherm staan ze onder elkaar en de zin over GBI en Common Ground. Er is niets weggehaald, alleen verplaatst.

**"Initiatief melden" was te vol.** De pagina is nu korter en rustiger:

- Het plaatje is een lamp met een vinkje (een idee dat aankomt), in plaats van drie poppetjes die niet vertelden waar de pagina over gaat.
- "Wat kun je melden?" zijn twee korte blokjes met een icoon: een idee, of een uitgewerkt idee (een ontwerp of iets wat al gebouwd is). Een vraag is geen initiatief; daarvoor staat er een link naar Contact. Eén zin eronder zegt waar we naar kijken (wat het oplevert voor de inwoner en de consulent).
- "Voor wie is dit?" staat nu in de inleiding: het kan ook als je gemeente of organisatie nog niet meedoet.
- Voor het formulier staan drie genummerde stappen: wat er gebeurt nadat je iets meldt. Zo weet je vooraf waar je aan begint.
- Het formulier zelf is niet veranderd, zodat het gelijk blijft aan de echte code (user story #82).

Toegankelijk: het plaatje en de iconen zijn versiering (aria-hidden), de tekst staat er altijd bij. De stappen zijn een genummerde lijst, dus een schermlezer leest "1 van 3".

**Wat is GBI? (feedback Hans Eggels, 15 december).** Op de pagina "Waar MijnInkomen op bouwt" staat nu bovenaan een eigen stuk over GBI: een samenwerking van gemeenten (motto "Samen beter"), al ongeveer tien jaar bezig, met vaste afspraken over de woorden en gegevens rond inkomen (de ontologie) en bouwbare ontwerpen voor ALO, IIT, bijzondere bijstand en terugvorderen en invorderen. GBI maakt de ontwerpen; gemeenten en leveranciers bouwen de software. Den Haag bouwde MijnInkomen op het ontwerp voor ALO. Met een link naar de ontologie. Bron: de mail van Hans en de GDAI.

## Fase 13 – Bespreking surveyresultaten met Vincent (15 december)

Uit de bespreking met Vincent kwamen vier punten voor de website, die ik in het prototype heb gebouwd:

- **Ontwikkelingen › Wat MijnInkomen al kan:** een tabel "Welke gemeente gebruikt welke regeling?", met dezelfde labels (kleur, icoon en woord) als in de communityomgeving. (P10)
- **Ontwikkelingen › Waar we nu aan werken:** je kiest bovenaan wat je wilt zien: alles, nieuwe functies of nieuwe gemeenten. Een schermlezer hoort hoeveel onderwerpen er dan staan. (W14)
- **Initiatief melden:** een blok "Al gemelde initiatieven" met twee voorbeelden, duidelijk gemarkeerd als voorbeelddata, zodat je ziet wat er al is en dubbel werk voorkomt. (W17)
- **Zo is het georganiseerd:** wat gemeenten samen doen via MijnInkomen en wat ze zelf regelen, naast elkaar. Bron: het Jaarplan 2027. (W9)

## Fase 14 – Nieuwe banner op de homepage (15 december)

De foto met het logo erop sprak me niet aan. De tekst bleef hetzelfde, maar rechts staat nu een tekening met gebouwen uit verschillende steden, verbonden door een brug met een fietser. De gebouwen staan op de onderrand van de banner. Een doorlopende lijn over de hele breedte heb ik geprobeerd, maar die oogde zwaar, dus die is weg. De kleuren komen uit het streepje onder het menu (groen, rood, geel en blauw), zodat de bovenkant van de pagina terugkomt. Eerst probeerde ik een kaart van Nederland met de gemeenten; die maakte de banner te vol, dus die heb ik weer weggehaald. Waarom ik dit koos: zie `onderzoek/design-decisions.md`, keuze 17.

## Fase 15 – Ruimte tussen de blokken (15 december)

Bij het nalopen zag ik dat het kopje "Welke gemeente gebruikt welke regeling?" tegen de kaartjes erboven plakte. De oorzaak: tien blokken op de website gebruikten een klasse voor ruimte erboven, maar die klasse had nog geen opmaak. Nu heeft hij één vaste ruimte, en staan alle tien blokken (bij Ontwikkelingen, Initiatief melden en Meer weten) in één keer goed los van wat erboven staat. Zie ook `onderzoek/wcag-nlds-evaluatie.md`, probleem 4.

**Het organisatieschema was te dominant.** Grote blokken, een donkergroen vlak bovenaan en alle tekst in het midden. Nu is het een rustige lijst van boven naar beneden: links een lijn met stippen (de stuurgroep een gevulde stip), rechts de naam en één zin, links uitgelijnd zodat het makkelijk leest. De rollen in de community zijn kleine labels. Het blijft een genummerde lijst, dus een schermlezer hoort de volgorde. Het schema staat ook bij Rollen en contactpersonen op niveau 2, en is daar dus ook rustiger.

**De inhoud van het schema komt nu uit de bron.** Eerst had ik het schema zelf afgeleid uit het jaarplan, met het label "interpretatie". Vincent wees ons op een document van Selmar en José: **Governance MijnInkomen** (concept 0.9, 2 april 2026). Volgens dat document zijn de lagen: de **stuurgroep** (neemt de besluiten, stelt de roadmap vast; met de business owners en informatiemanagers van de steden en het programmateam), het **programmateam** (de regie: programmamanager, product owner, implementatiemanager en domeinarchitect), de **teams** (Analyse: wat en waarom; Ontwerp en realisatie: hoe; Implementatie: in gebruik nemen bij gemeenten) en de **community** (gemeenten, leveranciers en landelijke partijen: geven input, maar beslissen niet mee). Onder de lijst staat: besluiten gaan van boven naar beneden, input gaat van onder naar boven. Het label "Voorbeeld" en de zin over de interpretatie zijn weg; er staat nu een bronvermelding.

**"Wat is GBI?" was een lap tekst.** Nu staat er één zin uitleg, daarna drie stappen naast elkaar (GBI maakt de afspraken, gemeenten en leveranciers bouwen, MijnInkomen is zo'n oplossing) en de vier ontwerpen van GBI als labels. Het ontwerp voor ALO heeft een label "basis van MijnInkomen". De link naar de ontologie is weg van de openbare website: die pagina is technisch en voor de meeste bezoekers niet nuttig. De links staan wel op niveau 2, bij GBI-standaarden. De stappen zijn een genummerde lijst, dus een schermlezer hoort de volgorde.

Ook de ruimte boven blokken is iets kleiner gemaakt (2,5rem in plaats van 4rem): de klasse had al ruimte eronder, dus samen werd het te veel.

**"Initiatief melden" in twee pagina's.** De bovenkant was druk en deels dubbel. De bovenkop "Initiatief melden" zei hetzelfde als de titel, dus die is weg. "Wat kun je melden?" was een eigen blok met twee kaarten; nu zijn het twee korte regels met een icoon in de inleiding. De al gemelde initiatieven staan op een eigen pagina (`/initiatief-melden/gemeld`). Net als bij Ontwikkelingen en Meer weten staat er nu een zijmenu, zodat je makkelijk wisselt. "Al gemelde initiatieven" staat bovenaan in het menu: eerst kijken, dan melden. Beide pagina's verwijzen ook naar elkaar in een licht vakje ("Kijk eerst of jouw idee er al is" en "Staat jouw idee er niet tussen? Meld je initiatief"). Op de pagina met al gemelde initiatieven staat een zoekveld: je zoekt op woorden, een gemeente of een organisatie, zonder op hoofdletters of accenten te letten. Je ziet meteen hoeveel initiatieven er gevonden zijn, en als er niets is, een link om je idee te melden. Er staan nu vier voorbeelden, zodat het zoeken iets laat zien.

**Overal een witte achtergrond.** Op de pagina's met een zijmenu (Ontwikkelingen, Meer weten) was de achtergrond lichtgrijs-groen, terwijl Home en Contact wit waren. Dat kwam door een stijl die voor niveau 2 bedoeld was, maar ook op niveau 1 werkte. Daarna heb ik de lichte achtergrond ook op niveau 2 weggehaald: de hele site is nu wit. Kaarten en tabellen hebben een rand, dus ze staan nog steeds los van de pagina.

**Eén zoekveld voor de hele site.** Op niveau 1 had het zoekveld een lang label en uitleg, op niveau 2 alleen "Zoeken". Nu is er één onderdeel (`components/Zoekveld`): het korte label "Zoeken" en een vergrootglas in het veld. Het wordt gebruikt bij Al gemelde initiatieven (niveau 1) en bij het Besluitenlogboek, de Actielijst, de Tijdlijn en de Backlog (niveau 2). Waar filters bij horen, staat de knop Filteren ernaast. "Heb je een vraag? Neem contact op" staat nu onder het formulier. Alle links op deze pagina's gebruiken het NLDS-linkcomponent.

**De titel van de homepage is groter** ("Wat is MijnInkomen?"), omdat het de eerste indruk van de site is. Hij schaalt mee met het scherm en staat op een laptop op één regel; de tekstkolom is daarvoor iets breder gemaakt. Andere pagina's houden de gewone grootte.

**De tekst onder de titel is duidelijker.** Er stond niet wat MijnInkomen ís, en "gemeenten maken en verbeteren het samen" was vaag. Nu: MijnInkomen is de online dienst van gemeenten voor hulp bij een laag inkomen. Inwoners vragen er hulp aan en volgen hun aanvraag, consulenten handelen de aanvraag sneller af, en gemeenten bouwen MijnInkomen samen, zodat het steeds beter wordt. De omschrijving komt uit het Jaarplan 2027, in B1-taal.

**Hoe werken we samen? compacter.** Het blok "Wat betekenen de rollen?" onder de kaart is weg. De rollen in de legenda en in de tabel hebben nu een stippellijn: klik erop en je ziet wat de rol betekent (net als de woordenlijst op niveau 2, maar zonder link naar die lijst). Onder de legenda staat: "Klik op een rol voor de uitleg. Alle gemeenten in deze rollen zijn lid van de community." De kaart en de tabel staan iets verder uit elkaar.

**Het organisatieschema als organogram.** De inhoud is niet veranderd, maar de lijst was nog niet overzichtelijk genoeg. Nu is het een organogram: de stuurgroep (donkergroen) en de community (gestippelde rand, want die beslist niet mee) bovenaan, het programmateam in het midden, en de drie teams naast elkaar eronder. Doorgetrokken pijlen zijn besluiten en opdrachten (omlaag), stippellijnen zijn input en advies (omhoog); elke lijn heeft een klein label. Onder het organogram staat wat de lijnen betekenen, en de uitgebreide tekst per laag staat in een uitklapper "Wat doet elke laag?".

**Organogram: uitvoering en mensen duidelijker.** De drie teams staan nu samen in één vak "Uitvoering" met een icoon van een takenlijst. Van het programmateam gaat één pijl omlaag naar dat vak, en één stippellijn omhoog (input). Zo zijn er geen dubbele lijnen meer bij "Ontwerp en realisatie". De stuurgroep, het programmateam en de community hebben een icoon met mensen, zodat je ziet dat dat groepen mensen zijn. De uitklapper "Wat doet elke laag?" is een rustige lijst geworden: per laag de naam, wat de laag doet en één uitleg, zonder kaarten. De inhoud is niet veranderd.

## Hoe ik werk

Zodra de requirements zijn opgehaald, bedenk ik per pagina wat erin moet komen. Dat leg ik vast in een schets of document, en dan laat ik het bouwen met de eisen van NL Design System, de WCAG en development erbij. Daarna bekijk ik het zelf in de browser en beslis ik wat beter moet.

Dit was nooit in één keer perfect. Ik heb het ontwerp meerdere keren met Vincent gevalideerd en steeds aangepast. Elke keuze leg ik vast in de onderbouwing, en in de AI-verantwoording staat wat ik deed en wat AI deed.

Ik werk volgens de samenwerkingsafspraken van mijn team: elke versie staat op een eigen branch in GitLab, en gaat via een merge request naar dev die een teamgenoot goedkeurt. Met de README, de sitemap en componenten.md kan development zien hoe alles werkt en waar de informatie vandaan komt.

## Waar ik nu sta en wat er nog komt

Niveau 1 en niveau 2 zijn allebei uitgewerkt. Het prototype is getoond in de live demo van 25 november en getoetst met een survey onder zeven stakeholders (gemiddeld 4,6 van de 5 sterren). De punten van Selmar en José en het Jaarplan 2027 zijn verwerkt. Over de andere punten uit de survey beslist Vincent in de keuzelijst.

De volgende stappen zijn:

1.  De keuzes van Vincent in de keuzelijst verwerken.
2.  Testrondes met medestudenten en ouders, en zo mogelijk met Gert en Carl.
3.  Mijn leerdoel afronden: de WCAG- en NLDS-evaluatie is klaar (`onderzoek/wcag-nlds-evaluatie.md`); nog te doen zijn het validatie- en feedbackverslag, de voor- en na-analyse en de reflectie.
4.  De overdracht en het handboek, samen met mijn team.
5.  Het beheer: hoe redacteuren de site straks aanpassen. Ik geef Amin en Benito tips over wat logisch is.

## Bewijsstukken per fase

| Fase         | Bewijs                                                      | Waar te vinden                                                                                 |
|--------------|-------------------------------------------------------------|------------------------------------------------------------------------------------------------|
| 1 Onderzoek  | Interviewverslagen, schets op papier, notulen sprint 1 en 2 | GitLab (map docs), notulen in Teams, eigen schets                                              |
| 2 Huisstijl  | Kleurenpalet, contrastcheck, logo                           | onderbouwing.md                                                                                |
| 3 Versie 1   | Link versie 1, screenshots, merge request                   | [Link versie 1](https://claude.ai/artifact/YJW3WewgLvKftYtmA9EoYo), GitLab                     |
| 4 Versie 2   | Paginastructuur niveau 1, screenshots                       | Eigen document, onderbouwing.md                                                                |
| 5 Versie 2.1 | Feedbackverslag van Vincent, link versie 2                  | [Link versie 2](https://claude.ai/artifact/GB4aieUrnUGjK1U97CM5AK), sitemap.md, componenten.md |
| 6 Controle   | WCAG- en B1-controle                                        | AI-verantwoording.md                                                                           |
| 7 Niveau 2   | Document van Tess, screenshots van het prototype            | Teams (document van Tess), branch feat/prototype-niveau-2                                      |
| 8 Evaluatie  | Heuristische evaluatie en UX-onderzoek                      | onderzoek/heuristische-evaluatie.md, onderzoek/ux-onderzoek-nielsen.md                         |
| 9 Kaart      | Kaart van Nederland met tabel                               | Pagina "Wie doen mee?", toegankelijkheid.md                                                    |
| 10 Survey    | Surveyrapport, keuzelijst voor Vincent, Selmar en José      | Survio-rapport (PDF), keuzelijst "Resultaten survey MijnInkomen" (Claude Docs)                 |
| 11 Selmar en José | Hun punten uit de survey, verwerkt in het prototype    | Keuzelijst (kolom "Gevraagd door"), fasering-niveau-2.md fase 9                                |
| 12 Jaarplan  | Jaarplan MijnInkomen 2027, kaart met provincies, opgesplitste pagina's | Jaarplan (versie 1.0, 10 december 2026), prototype                                  |
| Ontwerpkeuzes | Waarom ik de belangrijkste keuzes maakte                   | onderzoek/design-decisions.md                                                                  |
| WCAG- en NLDS-evaluatie | Alle pagina's gecontroleerd op toegankelijkheid, NLDS en logica | onderzoek/wcag-nlds-evaluatie.md |
| Advies       | Prototype vergeleken met Alkemio                            | Adviesrapport (PDF, versie 1.0, 21 december 2026), door de opdrachtgever gebruikt in een mail aan Selmar                                                                |
| Laatste versie | Vaste link van het hele prototype (niveau 1 en 2) | [Vaste versie 28 december](https://claude.ai/artifact/PvoTZkQVKLsaGXnTcKiYuc) |
| Alle fases   | Wat ik deed en wat AI deed                                  | AI-verantwoording.md                                                                           |
