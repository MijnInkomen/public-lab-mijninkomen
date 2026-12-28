# Toegankelijkheid van het prototype

Dit document hoort bij de overdracht van het prototype MijnInkomen (niveau 1, de openbare website, en niveau 2, de communityomgeving). Het legt uit hoe het prototype werkt voor mensen die geen muis gebruiken of niet (goed) kunnen zien, wat er is gebouwd en getest, en waar je op moet letten als je het verder bouwt.

De eis is: **WCAG 2.2, niveau AA**, met de componenten en de huisstijl van **NL Design System**, en teksten op **taalniveau B1**. Dat is ook de wettelijke eis voor websites van de overheid.

## Hoe gebruikt iemand die blind is een website?

Mensen die blind of slechtziend zijn, gebruiken een **schermlezer**: een programma dat voorleest wat er op het scherm staat. Bekende schermlezers zijn NVDA en JAWS (Windows) en VoiceOver (Mac, iPhone). Ze gebruiken geen muis, maar het toetsenbord:

| Toets | Wat het doet |
| --- | --- |
| **Tab** en **Shift + Tab** | Naar de volgende of vorige link, knop of invoerveld |
| **Enter** of **spatie** | Een link of knop gebruiken, een vinkje aan- of uitzetten |
| **Pijltjestoetsen** | Door de tekst lezen, of kiezen in een lijst |
| **Esc** | Een venster of paneel sluiten |
| **H** (in NVDA en JAWS) | Springen van kop naar kop: zo krijgt iemand snel een overzicht van de pagina |
| **D** (NVDA) of de rotor (VoiceOver) | Springen naar de grote delen van de pagina: kop, menu, inhoud, voet |

Daarom moet elke pagina een goede **volgorde**, duidelijke **koppen**, en **namen** voor alle knoppen, links en afbeeldingen hebben. Wie slechtziend is, zoomt vaak in, of gebruikt grotere tekst of meer contrast.

## Wat er in het prototype is gebouwd

### Op elke pagina

- **Skiplink** ("Naar de inhoud"): de eerste Tab op de pagina. Zo hoef je niet elke keer langs het hele menu (WCAG 2.4.1). NLDS Skip Link.
- **Landmarks:** kop (`header`), hoofdmenu en zijmenu (`nav` met een eigen naam), inhoud (`main`) en voet (`footer`). Een schermlezer kan er direct naartoe springen.
- **Eén H1 per pagina**, en de koppen daaronder in de goede volgorde (H2, H3, …), zonder over te slaan.
- **Paginatitel:** elke pagina heeft een eigen titel in het tabblad, bijvoorbeeld "Actielijst – Vergaderondersteuning – Communityomgeving – MijnInkomen" (WCAG 2.4.2).
- **Na het wisselen van pagina** gaat de focus naar de inhoud, zodat een schermlezer meteen de nieuwe pagina voorleest.
- **Taal:** de pagina staat op Nederlands (`lang="nl"`), zodat de schermlezer met een Nederlandse stem leest.
- **Zichtbare focus:** wie met Tab werkt, ziet altijd een duidelijke rand om het element waar je bent (WCAG 2.4.7).
- **Contrast:** alle tekst haalt minstens 4,5 : 1; randen van knoppen en vormen minstens 3 : 1. Geel gebruiken we alleen als versiering, nooit voor tekst.
- **Niet alleen kleur:** een status, een rol of "jouw gemeente" staat er altijd ook in woorden bij (WCAG 1.4.1).
- **Grote klikvlakken:** knoppen zijn minstens 24 bij 24 pixels, de meeste 44 bij 44 (WCAG 2.5.8).

### Per onderdeel

| Onderdeel | Hoe het toegankelijk is |
| --- | --- |
| **Afbeeldingen** | Elke afbeelding heeft een tekstalternatief (`alt`). Een logo heeft de naam van de gemeente. Afbeeldingen die alleen versiering zijn (iconen, de bij), hebben een leeg alt of `aria-hidden`, zodat de schermlezer ze overslaat. |
| **Formulieren** | Elk veld heeft een zichtbaar label. Verplichte velden hebben een * en `aria-required`; bovenaan staat "Velden met een * zijn verplicht". Een foutmelding staat bij het veld en wordt voorgelezen. Na versturen gaat de focus naar de melding. |
| **Tabellen** | Echte tabellen met kopcellen (`th`, `scope`). Een brede tabel staat in een vak dat je met het toetsenbord opzij kunt scrollen. |
| **Openklappen** (filters, Bijwerken, Lees waarom, de fasen-uitleg) | Een knop met `aria-expanded`: de schermlezer zegt "uitgevouwen" of "samengevouwen". Na sluiten gaat de focus terug naar de knop. |
| **Woordenlijst** (stippellijn onder moeilijke woorden) | Het woord is een knop; de uitleg klapt open onder het woord. Werkt met Enter, niet alleen met de muis erop (WCAG 1.4.13). Dicht met Esc, ergens anders klikken, of met Tab verder gaan. |
| **Bij, de assistent** | Het knopje heeft de naam "Vraag het Bij, de assistent". Het paneel opent zonder de pagina te blokkeren; de focus gaat naar het invoerveld. Nieuwe antwoorden worden voorgelezen (`role="log"`). Sluiten met het kruisje ("Bij sluiten") of Esc; de focus gaat terug naar het knopje. Groter maken kan met slepen, maar ook met de knop "Bij groter maken" en met de pijltjestoetsen op het hoekje (WCAG 2.5.7). |
| **Rondleiding en uitleg per pagina** | Een kaartje dat de pagina niet blokkeert. Bij elke stap gaat de focus naar de titel, zodat de uitleg wordt voorgelezen. "Stap 2 van 4" staat er in tekst. Stoppen met het kruisje ("Rondleiding stoppen") of Esc, met de vraag "Weet je het zeker?". |
| **Agenda** | Bladeren, Dag/Week/Maand en elk overleg zijn knoppen met tekst. De maand staat als kop tussen de pijltjes en wordt voorgelezen als hij verandert. |
| **Roadmap** | De tijdlijn heeft per ontwikkellijn een kop, en per periode een lijst met epics met een eigen naam (bijvoorbeeld "Inwoner centraal, T3 2026"). Zo leest een schermlezer hem als koppen en lijsten in plaats van als een tekening. De fase staat in woorden, niet alleen als icoon. |
| **Kaart van Nederland** (niveau 1) | De kaart is een afbeelding met een korte beschrijving. Alle gegevens staan óók in de tabel ernaast: dat is de echte bron voor een schermlezer. Elke rol heeft een eigen kleur én vorm. De twaalf provincies zijn alleen achtergrond; de beschrijving noemt ze. De legenda toont alleen de rollen die op de kaart staan. |
| **Organisatieschema** (niveau 1 en 2) | Gewone HTML met koppen en lijsten, geen plaatje. Een schermlezer leest het van boven naar beneden, in dezelfde volgorde als je het ziet. De lijntjes ertussen zijn versiering (`aria-hidden`). Inzoomen en grotere tekst werken gewoon. |
| **Nu en straks** (homepage) | Een genummerde lijst (`ol`), dus een schermlezer hoort "1 van 3". De iconen en de stippellijn zijn versiering. Op een smal scherm staan de stappen onder elkaar. |
| **Initiatief melden** (niveau 1) | Het plaatje en de iconen zijn versiering. "Zo gaat het verder" is een genummerde lijst en staat vóór het formulier, zodat je eerst weet wat er gebeurt. |
| **Vragen en ideeën** (niveau 2) | Het formulier heeft labels, een * bij verplichte velden en een foutmelding bij het veld. Bij "Beantwoorden" is een antwoord verplicht, behalve bij "In behandeling". De status staat altijd in woorden. Na opslaan wordt een melding voorgelezen (`role="status"`). De knop "Beantwoorden" zegt voor een schermlezer ook over welke vraag het gaat. |
| **"Bereid mijn overleg voor"** | Na klikken gaat de focus naar de kop "Je voorbereiding"; elk deel heeft een eigen kop en lijst. |
| **Instellingen** (eigen onderdeel in het menu, tussen Account en Hulp) | Tekstgrootte in 5 maten (87,5% tot 150%), meer contrast (donkerdere tekst en randen), en licht, donker of zoals op je computer. Geldt voor de hele site. Gewone keuzerondjes en vinkjes met een label, per groep een fieldset met een vraag. De donkere weergave is een voorbeeld; bij de echte bouw horen aparte donkere kleuren die je opnieuw op contrast controleert. |
| Statuslabel van een regeling (december) | Kleur, icoon én woord, net als op de tijdlijn, dus nooit alleen kleur (WCAG 1.4.1). Het icoon is versiering (aria-hidden). |
| Kiezen wat je ziet bij "Waar we nu aan werken" | Gewone keuzerondjes in een fieldset met een legend, dus met Tab en de pijltjes te bedienen. Hoeveel onderwerpen er staan, wordt voorgelezen (aria-live). |
| Uitklapbare uitleg (Initiatieven, Besluitenlogboek) | Een gewoon `details`/`summary`-element: werkt met Enter en spatie, en de schermlezer zegt of hij open of dicht is. |
| E-mailadressen bij contactpersonen | Een gewone `mailto`-link met het adres als tekst, dus een schermlezer leest het adres voor. Lange adressen breken af en lopen niet buiten de tabel. |
| Organisatieschema (organogram) | Het organogram is versiering voor het oog (de tekening zelf is `aria-hidden`; het vak heeft een korte beschrijving). Alle informatie staat ook als tekst in de lijst "Wat doet elke laag?": een genummerde lijst met een kop per laag. De betekenis van de lijnen en de iconen (groep mensen, uitvoering) staat in woorden onder het organogram, niet alleen als lijnsoort of plaatje. Op een smal scherm schuif je het organogram opzij. |
| Rollen bij de kaart | Een rol in de legenda of tabel is een knop (`aria-expanded`) die de uitleg open- en dichtklapt; Esc, Tab of ergens anders klikken sluit hem. |
| Wat is GBI? (stappen en labels) | De drie stappen zijn een genummerde lijst met een kop per stap; het cijfer in het rondje is versiering. De ontwerpen zijn een gewone lijst; "basis van MijnInkomen" staat er in woorden bij, niet alleen als kleur. |
| Initiatief melden en Al gemeld | Twee aparte pagina's met elk één h1 en een eigen paginatitel, en hetzelfde zijmenu als Ontwikkelingen en Meer weten. Het kruimelpad laat zien waar je bent. De twee soorten in de inleiding zijn een lijst met een naam ("Wat kun je melden?"); de iconen zijn versiering. Het zoekveld is hetzelfde als op de rest van de site (zie Zoekveld). Het aantal gevonden initiatieven wordt voorgelezen (`aria-live`). |
| Zoekveld (overal hetzelfde) | Een zichtbaar label "Zoeken", gekoppeld aan het veld; geen placeholder als enige uitleg. Het vergrootglas is versiering. Het veld staat in een zoek-gebied (`role="search"`) met een naam, zodat schermlezers ernaartoe kunnen springen. |
| Thema kiezen op de Tijdlijn | Een gewone keuzelijst met een label ("Thema") bij de andere filters. Het gekozen thema staat er in woorden onder, met een knop "Alles tonen". Het aantal epics wordt voorgelezen. |
| Tekening in de banner van de homepage | Versiering, dus een lege alt: een schermlezer slaat hem over. Er staat geen tekst in de tekening. Op een smal scherm staat hij onder de tekst. |
| Overleg toevoegen | Velden met een zichtbaar label, verplichte velden met een * en `aria-required`. Een fout staat boven het veld en de focus gaat naar het eerste foute veld. Na opslaan gaat de focus terug naar de knop en wordt de melding voorgelezen. |

## Wat er is getest

| Test | Hoe | Uitkomst |
| --- | --- | --- |
| Automatische controle van alle 31 pagina's | Een eigen controle in de browser op: afbeeldingen zonder alt, knoppen en links zonder naam, velden zonder label, dubbele id's, koppen die overslaan, het aantal H1's, tabindex groter dan 0, focusbare elementen in verborgen delen, en `aria-controls` dat nergens naar wijst | Eén soort fout gevonden en opgelost: knoppen wezen met `aria-controls` naar een paneel dat nog dicht was. Daarna: geen problemen |
| Heuristische evaluatie (Nielsen) met WCAG-toets | Zie `onderzoek/heuristische-evaluatie.md` | 32 problemen, 30 opgelost, 2 bewust niet |
| Contrast | Kleuren uit de huisstijl nagerekend | Alle tekst minstens 4,5 : 1 |
| Controle van alle pagina's (15 december) | Koppen, alt-teksten, labels, namen, links, id's, contrast (2.885 stukjes tekst), klikvlakken en 400% zoom, op 35 pagina's plus de pagina's per project, gemeente en overleg. Zie `onderzoek/wcag-nlds-evaluatie.md` | 4 problemen gevonden en opgelost |
| Toetsenbord en focus | Bij het bouwen van de rondleiding, Bij, Hulp, de woordenlijst en de voorbereiding gecontroleerd in de browser: waar de focus naartoe gaat, wat een schermlezer hoort (namen en `aria-expanded`), en of Esc sluit | Werkt zoals bedoeld. Een volledige test met een echte schermlezer is nog niet gedaan (zie hieronder) |

### Nog te doen (aanrader voor de bouw)

Automatische tests vinden ongeveer een derde van de toegankelijkheidsproblemen. Daarom adviseren we, vóór het echt gebouwd wordt:

1. **Een test met een schermlezer:** NVDA (gratis, Windows) of VoiceOver (Mac). Doorloop de belangrijkste taken: inloggen, een actie bijwerken, een besluit opzoeken, een initiatief melden.
2. **Een test met iemand die een schermlezer dagelijks gebruikt.** Die vindt dingen die wij niet zien. Organisaties zoals Accessibility.nl of Stichting Accessibility kunnen helpen.
3. **Inzoomen tot 200% en 400%:** niets mag wegvallen of over elkaar heen staan.
4. **Een officieel toegankelijkheidsonderzoek** en een toegankelijkheidsverklaring op de website (verplicht voor overheidssites).

## Checklist voor wie het verder bouwt

- [ ] Elke nieuwe pagina: één H1, koppen in volgorde, een eigen paginatitel.
- [ ] Elke afbeelding: een `alt`, of leeg als het versiering is.
- [ ] Elke knop en link: een naam die zegt wat er gebeurt. Een icoonknop krijgt `aria-label`.
- [ ] Elk invoerveld: een zichtbaar label; verplicht met * en `aria-required`; fouten bij het veld.
- [ ] Iets dat openklapt: `aria-expanded`, en na sluiten de focus terug naar de knop.
- [ ] Nooit alleen kleur: zet de betekenis er altijd in woorden bij.
- [ ] Gebruik de NLDS-componenten en de tokens in `styles/tokens.css`; maak geen eigen kleuren.
- [ ] Teksten op taalniveau B1. Een nieuw moeilijk woord? Zet het in de woordenlijst (`content/begrippen.ts`).
- [ ] Test met alleen het toetsenbord voordat je iets oplevert.

**Donkere weergave (17 december).** Eerst werd het hele scherm omgedraaid; dat gaf pikzwart met felwit en klopte niet met WCAG 1.4.3. Nu heeft donker eigen kleuren (zie `styles/base.css`). Gemeten op 20 pagina's van niveau 1 en 2: geen enkele tekst onder 4,5:1. Lopende tekst 13,5:1, minder belangrijke tekst 8,6:1, links 8,9:1, koppen 11,3:1, tekst op knoppen 8,9:1, rand van invoervelden 4,7:1 (WCAG 1.4.11).

**Pop-up na Inloggen (28 december).** Een native `<dialog>` met `showModal()`: de focus gaat naar de eerste knop en blijft in de pop-up, Esc sluit hem, en de titel en uitleg zijn gekoppeld met `aria-labelledby` en `aria-describedby`. Beide knoppen zijn minstens 44 pixels hoog (WCAG 2.5.8).
