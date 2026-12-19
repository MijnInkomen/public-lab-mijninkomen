# Extra Documentatie over het Werkproces

Voor onze studie is het belangrijk dat iedereen bijdraagt aan het programmeren, zelfs de DBE'ers. Hierbij is het belangrijk dat iedereen begrijpt hoe het programmeren binnen dit project hoort te verlopen. Daarom moet er duidelijk gemaakt worden hoe je binnen het project goed te werk kan gaan. Daarnaast moet dit op een manier die makkelijk te begrijpen is voor mensen die niet heel technisch zijn. Dit bestand dient als die documentatie.

Als je wilt werken aan code binnen dit project is het belangrijk dat je dit bestand hebt gelezen. Hierdoor werkt iedereen volgens de zelfde regels en kunnen veel problemen of lastigheden vermeden worden. Ook is dit bestand handig om te lezen als je ergens vastloopt. Want mogelijk staat de oplossing, of de stappen die je moet verrichten voor de oplossing, al binnen dit bestand.

Als je tegen een probleem aanloopt, dat nog niet gedocumenteerd staat binnen dit project, is het handig om dit te melden aan de groep. Dan kan een technische developer te werk om dat probleem en de oplossing te documenteren binnen dit project.

Als je helemaal geen idee hebt waar je kan beginnen, begin dan met het lezen van de [README](./../README.md).

## Werken met Branches

Het proces met branches is al uitgelegd in het [samenwerkingscontract](./samenwerkingscontract.md#branches) en dus ga ik hier niet verder op in.

## Code Reviews

Voordat een branch gemerged kan worden naar de dev branch, moet de branch eerst een merge request krijgen die gereviewd moet worden. Dat reviewproces kan alleen gedaan worden door developers met technische ervaring: Amin, Benito en Tess. Voordat je het reviewproces kan starten moeten er wel een aantal dingen in orde zijn:

1. Je branch moet up to date zijn

    Als er nieuwe merges zijn gemaakt naar de dev branch voordat jouw issue af was, is het altijd goed om even de dev branch te mergen naar je eigen branch om te kijken of er enige problemen zijn. Zulke problemen hoeven niet zo zeer merge-conflicts te zijn, het kan ook een feature zijn die niet werkt na een specifieke verandering. Daarnaast, door middel van deze merge naar je eigen branch, kun je erachter komen of de merge naar dev een merge-conflict zal creëren. Als er een merge-conflict ontstaat tijdens die merge van jouw branch naar dev, kun je verder lezen bij het merge-conflict deel.

    De terminal command die moet worden uitgevoerd:

    `git merge dev`

2. Check dat alle code production-ready is

    Hiermee wordt bedoeld dat onnodige regels, zoals comments of code die alleen tijdelijk bedoelt was voor het testen, uit de branch zijn voordat je het merged. Ook moet er op de branch alleen bestand komen die horen te bestaan op repo, dus geen environment bestanden en houd de .gitignore accuraat.

    Hiervoor is geen terminal command die je kan uitvoeren. Je moet handmatig elk bestand checken die je hebt [aangeraakt](#wat-als-ik-niet-weet-welke-code-ik-heb-aangepast) voor zulke informatie.

3. Check dat alle veranderingen niks hebben gebroken

    Check dan niet alleen de features die zijn toegevoegd binnen de branch, maar ook features binnen bestanden die afhangen van code die je hebt verandert.

    Hiervoor is geen terminal command die je kan uitvoeren. Je moet handmatig de servers opstarten en kijken of alles dat je hebt [aangeraakt](#wat-als-ik-niet-weet-welke-code-ik-heb-aangepast) nog werkt

4. Test alle veranderde code

    Het is niet nodig om elke test van elke folder uit te voeren, maar voer vooral wel de tests uit die gaan over code die je hebt [aangeraakt](#wat-als-ik-niet-weet-welke-code-ik-heb-aangepast). Dit betekent:

    - Heb je code verandert in de documentatie folder?

        1. Begin de servers met docker
        2. Open een terminal
        3. Voer `cd documentatie` uit
        4. Voer `pnpm test:e2e` uit

        Daarna horen de resultaten in de terminal te komen.

    - Heb je code verandert in de toegang-api folder?

        1. Open een terminal
        2. Voer `cd toegang-api` uit
        3. Voer `npm test` uit
        4. Voer `npm run typecheck` uit

    - Heb je code verandert in de roadmap-api folder?

        1. Open een terminal
        2. Voer `cd roadmap-api` uit
        3. Voer `npm test` uit
        4. Voer `npm run typecheck` uit

Na die 4 stappen hoor je in principe klaar te zijn voor het maken van een merge-request

Hierbij wordt dan gekeken naar de duidelijkheid van de code, kunnen delen beter of duidelijker opgeschreven worden, en de kwaliteit van de code, zijn er enige bugs die niet eerder gezien werden. Het belangrijkste om te onthouden is dat het doel van de code reviews niet is om de code "perfect" te maken. Tijdens de review wordt er niet gelet op de kleinste details, het gaat er meer om het grote geheel.

### Wat in de situatie van een merge conflict

Als er een merge-conflict gebeurt hoef je niet te stressen. Het belangrijkste is dat je eerst kijkt bij welke bestanden de merge-conflict plaatsvindt. Als het een klein aantal bestanden is, zoals 5 of minder, of als het vooral text is en niet echt code, kun je kijken of je de merge-conflict zelf kan oplossen. Als dat niet lukt of als je niet weet hoe dat moet, is het handig als je naar een van de technische groepsgenoten gaat en hun hierover informeert. Zij kunnen het probleem dan oplossen.

### Wat als ik niet weet welke code ik heb aangepast?

Het zou soms kunnen gebeuren dat je compleet vergeet welke code je hebt aangepast binnen de repo. Om erachter te komen welke code je hebt aangepast kun je mogelijk gebruik maken van GitLab:

1. Push je branch naar GitLab
2. Open GitLab
3. Open de sidebar
4. Onder "code" klik op "Branches"
5. Klik op de drie puntjes naast jouw branch en selecteer compare
6. Selecteer bij de Target in plaats van "main" "dev"
7. Klik op Compare
8. Aan de linkerkant, met mogelijk een beetje naar beneden scrollen als je veel commits hebt, hoor je nu te kunnen zien welke bestanden je hebt verandert

### Het reviewproces kort samengevat

#### Meld de merge-request voor een snellere reactie

Nadat je de merge-request hebt gecreëerd wordt het niet in een keer gemerged. Zelfs voordat de branch wordt gecheckt door een technische developer, moet je eerst melden dat de merge-request bestaat. Anders is de kans groot dat de technische developers eroverheen zullen kijken. Probeer dan ook meteen direct aan iemand te vragen of ze het kunnen checken; dat zorgt voor de grootste kans dat er snel aan gewerkt wordt.

#### Houd de merge-request in de gaten

Het is ook belangrijk om periodiek de merge-request te checken. Niet elke request wordt in een keer gemerged en je wil zo snel als mogelijk is weten of er iets mis is. Hierdoor kun je er snel aan werken en de reviewer opnieuw vragen voor een review. Want, je moet eerst een goedgekeurde review ontvangen voordat je kan mergen. Dus je kan niet alle problemen fixen en daarna direct mergen; je hebt een nieuwe review nodig. Deze nieuwe review mag wel door hetzelfde persoon gedaan worden.

Als er meerdere personen zijn gekozen voor het doen van de review, moeten alle personen hun akkoord geven. De enige reden waarom dat gebroken zou kunnen worden, is als er een tijdslimiet is. En die keuze kan alleen gemaakt worden door een technische developer.

#### Wat komt na de merge-review

Nadat een developer naar je branch heeft gekeken, is er een kans dat ze nog veranderingen willen voordat de merge gebeurt. Deze veranderingen komen dan in de vorm van comments. De stijl en vorm van de comments hangen af van de manier waarop de review is gedaan. Maar, je hoort altijd informatie te kunnen vinden over de review op de overview pagina van je merge-request.

Het is belangrijk dat je veranderingen maakt waar veranderingen horen te komen en daarna reageert op de comment. Als je iets niet begrijpt of vragen hebt over een comment, kun je altijd reageren op de comment met je vraag. Maar, herinner dat niet iedereen daarover emails krijgt, dus is het ook een optie om een bericht buiten GitLab te sturen. Nadat alle comments benadert zijn kun je opnieuw vragen voor een review om het proces over te herstarten.

Tot slot hoort de laatste reviewer die hun akkoord gaf de merge-request te mergen.

### Belangrijkste punten tijdens een review

- De structuur van de code, is het makkelijk te volgen en duidelijk.
- De gebruikte oplossingen binnen de code, zijn de problemen die voortkwamen op de beste manier opgelost.
- De mogelijke valkuilen binnen de code, waar kunnen bugs ontstaan of zijn er momenteel bugs.
