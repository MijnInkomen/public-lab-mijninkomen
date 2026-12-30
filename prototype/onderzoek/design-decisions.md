# Design decision document: MijnInkomen niveau 1 en 2

Door: Isabella Jansen.
Dit document hoort bij mijn leerdoel "Onderbouwd en toegankelijk UX/UI-design met de heuristieken van Nielsen". Het is de stap na het UX-onderzoek (`ux-onderzoek-nielsen.md`) en de heuristische evaluatie (`heuristische-evaluatie.md`).

## Waarom dit document

In de fasering (`fasering.md` en `fasering-niveau-2.md`) staat **wat** ik heb veranderd, in de volgorde waarin het gebeurde. Dit document gaat over **waarom**. Per belangrijke ontwerpkeuze leg ik uit:

- **Probleem:** wat er niet goed ging, of wat er nodig was;
- **Wat ik overwoog:** de opties die ik heb bekeken;
- **Mijn keuze:** wat ik heb gedaan;
- **Onderbouwing:** welke heuristiek van Nielsen, welke WCAG-eis of welk NLDS-uitgangspunt erachter zit, en welke feedback;
- **Bewijs:** waar je het terugziet (fasering, heuristische evaluatie of survey).

Ik gebruik de nummers van de heuristieken van Nielsen (2024): H1 zichtbaarheid van de status, H2 aansluiten bij de wereld van de gebruiker, H3 controle en vrijheid, H4 consistentie en standaarden, H5 fouten voorkomen, H6 herkennen in plaats van herinneren, H7 flexibiliteit en efficiëntie, H8 esthetisch en minimalistisch ontwerp, H9 fouten herkennen en herstellen, H10 hulp en documentatie.

## Overzicht

| Nr. | Beslissing | Niveau | Onderbouwing |
| --- | --- | --- | --- |
| 1 | Eén huisstijl en één lettertype voor beide niveaus | 1 en 2 | H4, NLDS (design tokens) |
| 2 | Een zijmenu op beide niveaus, dat je kunt inklappen | 1 en 2 | H4, H6, H7 |
| 3 | Bovenaan alleen de kern, de rest eronder | 1 | H8 |
| 4 | Lange pagina's opsplitsen in korte subpagina's | 1 | H8, H6 |
| 5 | Eén rustige werkbalk: zoeken in beeld, filters achter "Filteren" | 2 | H8, H7, wet van Hick |
| 6 | Geen eigen kleur per onderdeel, één groene huisstijl | 2 | H4, H8, feedback |
| 7 | Formulieren: sterretje bij verplichte velden, fout bij het veld, groene melding na versturen | 1 en 2 | H5, H9, H4, WCAG 3.3.1, 3.3.2, 4.1.3 |
| 8 | Dezelfde namen op niveau 1 en 2 ("Initiatief melden") | 1 en 2 | H4 |
| 9 | Een kaart altijd samen met een tabel, en rol met kleur én vorm | 1 | WCAG 1.1.1, 1.4.1 |
| 10 | Startpagina niveau 2: "Jouw planning" in plaats van een aparte pagina | 2 | H8, H1 |
| 11 | Woordenlijst bij moeilijke woorden | 1 en 2 | H2, H10, WCAG 3.1.3, 1.4.13 |
| 12 | Hulp en rondleiding per onderdeel uit het menu | 2 | H10, H6 |
| 13 | Instellingen: tekstgrootte, contrast en licht of donker | 1 en 2 | H7, WCAG 1.4.3, 1.4.4 |
| 14 | Vragen en ideeën met een vaste status | 2 | H1, feedback Selmar |
| 15 | De assistent Bij: een dier, eerlijk dat het een voorbeeld is | 2 | H10, H8, H2 |
| 16 | Stakeholderfeedback: eerst de punten van Selmar en José | 1 en 2 | Werkwijze |

## De beslissingen

### 1. Eén huisstijl en één lettertype voor beide niveaus

- **Probleem:** niveau 1 en 2 zijn twee delen van één website. Als ze er anders uitzien, voelt het als twee verschillende sites, en moet de gebruiker opnieuw leren hoe alles werkt.
- **Wat ik overwoog:** een eigen uitstraling voor het besloten deel, of alles gelijk.
- **Mijn keuze:** alles gelijk. Kleuren, lettertype, afstanden en hoeken staan op één plek als design tokens (`tokens.css`). Het lettertype is Source Sans 3. Eerst probeerde ik Atkinson Hyperlegible (de streep door de 0 vond ik onrustig) en Lexend (te breed en rond, de pagina voelde benauwd).
- **Onderbouwing:** H4 consistentie. NLDS werkt met design tokens, zodat de huisstijl los staat van de componenten. Een verzorgd uiterlijk laat mensen een site ook als makkelijker ervaren (Kurosu & Kashimura, 1995).
- **Bewijs:** `fasering.md` fase 8, `fasering-niveau-2.md` fase 6.

### 2. Een zijmenu op beide niveaus, dat je kunt inklappen

- **Probleem:** niveau 2 heeft veel pagina's. Zonder vast menu verlies je snel het overzicht. Op niveau 1 had "Meer weten" en "Ontwikkelingen" ook meerdere pagina's.
- **Wat ik overwoog:** tabbladen bovenaan, of een zijmenu.
- **Mijn keuze:** een zijmenu met iconen op beide niveaus, net als de website van NLDS. Je kunt het inklappen als je meer ruimte wilt.
- **Onderbouwing:** H6 herkennen in plaats van herinneren: je ziet altijd waar je bent en waar je heen kunt. H4: op beide niveaus werkt het menu hetzelfde. H7: inklappen geeft ervaren gebruikers meer ruimte.
- **Bewijs:** `fasering.md` (zijmenu niveau 1), `fasering-niveau-2.md` fase 3.

### 3. Bovenaan alleen de kern, de rest eronder

- **Probleem:** de homepage begon met drie alinea's tekst naast de foto. Je zag niet in één keer waar MijnInkomen over gaat.
- **Wat ik overwoog:** tekst inkorten en weglaten, of verplaatsen.
- **Mijn keuze:** in de hero staat nu één zin met de kern, en twee knoppen. Wat er ook stond (wat er straks bij komt, het doel, waar MijnInkomen op bouwt), staat verderop in een eigen blok "Nu en straks", als tijdlijntje met iconen. Er is niets weggehaald, alleen verplaatst.
- **Onderbouwing:** H8 esthetisch en minimalistisch ontwerp: elke extra zin bovenaan concurreert met de belangrijkste boodschap. De inhoud zelf komt uit de survey (Selmar en Paul) en het Jaarplan 2027.
- **Bewijs:** `fasering.md` fase 12.

### 4. Lange pagina's opsplitsen in korte subpagina's

- **Probleem:** "Hoe werken we samen?" was één lange pagina met rollen, kaart, organisatie, afspraken en techniek.
- **Wat ik overwoog:** uitklappers op één pagina, of aparte pagina's.
- **Mijn keuze:** drie korte pagina's in het zijmenu: "Wie doen mee?", "Zo is het georganiseerd" en "Waar MijnInkomen op bouwt". Het organisatieschema vervangt vier losse kaartjes.
- **Onderbouwing:** H8: per pagina één onderwerp. H6: in het zijmenu zie je meteen welke onderwerpen er zijn, zonder te scrollen. Uitklappers verbergen inhoud die iedereen moet kunnen zien.
- **Bewijs:** `fasering.md` fase 12.

### 5. Eén rustige werkbalk: zoeken in beeld, filters achter "Filteren"

- **Probleem:** op de Tijdlijn, de Backlog en de Actielijst stonden vier tot zes filters en knoppen los boven de inhoud. Het oogde druk en de inhoud zakte naar beneden.
- **Wat ik overwoog:** alle filters laten staan, of ze bundelen.
- **Mijn keuze:** op elke pagina dezelfde werkbalk: alleen het zoekveld staat in beeld, de filters zitten achter één knop "Filteren". Eronder staan het aantal resultaten en de knop om iets toe te voegen.
- **Onderbouwing:** H8 en H7: wie alleen wil kijken, ziet geen keuzes die hij niet nodig heeft; wie wil filteren, vindt alles op één plek. Hoe meer keuzes je tegelijk ziet, hoe langer het kiezen duurt (wet van Hick; Hick, 1952). H4: overal dezelfde werkbalk.
- **Bewijs:** `fasering-niveau-2.md` fase 6, heuristische evaluatie.

### 6. Geen eigen kleur per onderdeel, één groene huisstijl

- **Probleem:** ik wilde niveau 2 levendiger maken en gaf elk onderdeel een eigen kleur (blauw, geel, groen, rood).
- **Wat ik overwoog:** kleur per onderdeel, of kleur alleen voor betekenis.
- **Mijn keuze:** terug naar één groene huisstijl. Kleur gebruik ik alleen waar die iets betekent, zoals een status ("Open" is geel, "Afgerond" is groen), en altijd met het woord erbij.
- **Onderbouwing:** bij het testen vond ik de kleuren per pagina onrustig: elke pagina voelde als een andere site (H4). H8: kleur als versiering leidt af. WCAG 1.4.1: kleur mag nooit de enige manier zijn om iets te laten zien.
- **Bewijs:** `fasering-niveau-2.md` fase 6.

### 7. Formulieren: sterretje, fout bij het veld, groene melding

- **Probleem:** eerst stond alleen "(niet verplicht)" bij een paar velden. Fouten verschenen bovenaan, ver van het veld. Ik twijfelde ook over een pop-up na het versturen.
- **Mijn keuze:**
  - een sterretje (*) bij elk verplicht veld, en bovenaan "Velden met een * zijn verplicht";
  - de foutmelding staat direct bij het veld, en de focus gaat naar het eerste fout ingevulde veld;
  - na het versturen een groene melding in de pagina, geen pop-up.
- **Onderbouwing:** H5 en H9: je ziet vooraf wat moet, en je ziet precies wat er mis is. WCAG 3.3.1 (fout aanwijzen) en 3.3.2 (labels of instructies). WCAG 4.1.3: de melding staat in een `role="status"`, zodat een schermlezer hem voorleest. H4: de rest van de site gebruikt ook een melding in de pagina; een pop-up zou de enige uitzondering zijn.
- **Bewijs:** heuristische evaluatie (punt N2-14 vervallen), user story #82 in GitLab.

### 8. Dezelfde namen op niveau 1 en 2

- **Probleem:** op niveau 1 heette het "Initiatief melden", op niveau 2 "Initiatief indienen".
- **Mijn keuze:** overal "Initiatief melden", met de knop "Initiatief versturen". Ook in de echte code.
- **Onderbouwing:** H4: hetzelfde ding heeft overal dezelfde naam. Zo hoeft niemand zich af te vragen of het twee verschillende dingen zijn.
- **Bewijs:** heuristische evaluatie, punt A-03.

### 9. Een kaart altijd samen met een tabel

- **Probleem:** een kaart van Nederland laat in één oogopslag zien waar gemeenten meedoen. Maar een kaart is een plaatje, en dat kan een schermlezer niet lezen.
- **Mijn keuze:** de kaart heeft een korte beschrijving, en dezelfde gegevens staan in een tabel ernaast. Elke rol heeft een eigen kleur én een eigen vorm (rondje, vierkant, ruit, open rondje). De kaart toont de twaalf provincies, met de echte grenzen (CBS, via cartomap).
- **Onderbouwing:** WCAG 1.1.1: een plaatje met informatie heeft een tekstalternatief; de tabel is dat alternatief. WCAG 1.4.1: de rol is ook zonder kleur te zien.
- **Bewijs:** `fasering.md` fase 9 en 12, `toegankelijkheid.md`.

### 10. "Jouw planning" op de startpagina van niveau 2

- **Probleem:** ik twijfelde over een aparte pagina "Mijn planning" met je afspraken en acties.
- **Wat ik overwoog:** een extra pagina in het menu, of alles op de startpagina.
- **Mijn keuze:** één blok "Jouw planning" op de startpagina: eerst wat te laat is, dan alles op datum. De losse blokken "Mijn acties" en "Volgende overleggen" zijn weg.
- **Onderbouwing:** een aparte pagina zou vooral hetzelfde nog een keer laten zien (H8). Op de startpagina zie je meteen wat je moet doen (H1). In de survey wilden 6 van de 7 stakeholders hun open acties op de startpagina zien, en 5 van de 7 hun volgende overleg.
- **Bewijs:** `fasering-niveau-2.md` fase 6, survey vraag 13.

### 11. Woordenlijst bij moeilijke woorden

- **Probleem:** woorden als "epic", "tertiaal" en "stuurgroep" zijn niet voor iedereen duidelijk. De site moet op taalniveau B1.
- **Mijn keuze:** bij zulke woorden een stippellijn. Klik je erop, dan zie je in één zin wat het betekent. De uitleg gaat dicht met Esc, als je ergens anders klikt, of als je met Tab verder gaat. Op de Hulp-pagina staat de hele woordenlijst.
- **Onderbouwing:** H2: de site spreekt de taal van de gebruiker, en legt vaktaal uit waar die nodig is. H10: hulp op de plek waar je die nodig hebt. WCAG 3.1.3 (ongebruikelijke woorden) en WCAG 1.4.13 (inhoud die verschijnt, moet je kunnen sluiten).
- **Bewijs:** `fasering-niveau-2.md` fase 7, `toegankelijkheid.md`.

### 12. Hulp en rondleiding per onderdeel uit het menu

- **Probleem:** niet iedereen weet meteen hoe het platform werkt. Een lange handleiding leest bijna niemand.
- **Mijn keuze:** een pagina "Hulp" die het zijmenu volgt. Per onderdeel kies je "Ik snap dit onderdeel niet", of je kiest één pagina. Dan neemt een korte rondleiding je mee over die pagina. Je kunt altijd stoppen, met een vraag of je het zeker weet.
- **Onderbouwing:** H10: hulp die aansluit bij de taak. H6: de onderdelen hebben dezelfde namen en iconen als in het menu. H3: je kunt de rondleiding altijd verlaten.
- **Bewijs:** `fasering-niveau-2.md` fase 6.

### 13. Instellingen: tekstgrootte, contrast en licht of donker

- **Probleem:** gebruikers zien niet allemaal even goed, en werken in verschillende omstandigheden.
- **Mijn keuze:** één pagina "Instellingen" met vijf tekstgroottes, een vinkje voor meer contrast, en licht, donker of "zoals op mijn computer". Het geldt voor de hele site.
- **Onderbouwing:** H7: de gebruiker past de site aan zichzelf aan. WCAG 1.4.4: tekst moet tot 200% groter kunnen zonder dat er iets verloren gaat. WCAG 1.4.3: voldoende contrast. Donker is in het prototype een voorbeeld; bij de echte bouw komen er eigen donkere kleuren, die opnieuw op contrast worden getoetst.
- **Verbetering 17 december:** de donkere weergave was eerst het hele scherm omgedraaid (filter). Dat gaf pikzwart met felwit, en het contrast van gekleurde tekst klopte niet meer, dus het voldeed niet aan WCAG. Nu heeft donker eigen kleuren: een zacht donker groengrijs in plaats van zwart, gebroken wit in plaats van wit, en een lichter groen voor links en knoppen. Alle teksten op 20 pagina's zijn nagemeten: niets komt onder 4,5:1. Instellingen is ook een eigen onderdeel in het menu geworden, tussen Account en Hulp, omdat het geen accountgegevens zijn maar hoe je de website wilt zien (H4: dingen staan waar je ze verwacht).
- **Bewijs:** `fasering-niveau-2.md` fase 7, `toegankelijkheid.md`.

### 14. Vragen en ideeën met een vaste status

- **Probleem:** Selmar wilde dat communityleden een vraag of idee bij de roadmap kunnen insturen, en dat er altijd een antwoord komt.
- **Mijn keuze:** een pagina "Vragen en ideeën" met een vaste weg: Open, In behandeling, en dan Beantwoord, Afgewezen of Opgenomen in de roadmap. Bij elke epic op de tijdlijn staat een link die het formulier meteen invult. Nieuwe vragen zijn een vast agendapunt in de community-vergadering.
- **Onderbouwing:** H1: je ziet altijd hoe het met je vraag staat. De status staat in woorden, niet alleen in kleur (WCAG 1.4.1).
- **Bewijs:** `fasering-niveau-2.md` fase 9, survey (Selmar).

### 15. De assistent Bij

- **Probleem:** ik wilde het platform persoonlijker maken, en mensen helpen die iets snel willen weten, zoals hun deadlines van deze week.
- **Aanleiding:** het idee van een assistent had ik al langer. De vergelijking met Alkemio (adviesrapport, december) gaf me de laatste zet. Ik wilde dat MijnInkomen echt een sterk platform is, en keek daarom wat Alkemio heeft en MijnInkomen nog niet. Eén daarvan: Alkemio heeft AI-assistenten (Virtual Contributors). Het prototype is de lat voor elk platform, dus moet het ook laten zien wat MijnInkomen met een assistent zou kunnen. Zo heb ik MijnInkomen nog een stap hoger getild, en op eigen initiatief Bij toegevoegd.
- **Wat ik overwoog:** een poppetje of een dier; als dier eerst een bij, toen een bever, en daarna toch de bij.
- **Mijn keuze:** een bij, in het geel van het logo. Een dier staat voor iedereen, zonder dat je kiest hoe een persoon eruitziet. Een bijenvolk werkt samen aan één doel, net als de gemeenten. Bovenin het venster staat dat het een voorbeeld is met vaste antwoorden. Het venster kun je groter maken en sluiten met een kruisje.
- **Onderbouwing:** H10: snelle hulp in gewone taal. H2: vragen stellen zoals je dat normaal doet. H8: de bij zit rustig in de hoek en opent alleen als je erop klikt. Eerlijk zijn over wat het wel en niet kan, past bij betrouwbaar ontwerpen voor de overheid.
- **Bewijs:** `fasering-niveau-2.md` fase 6. Dit is eigen initiatief: als de opdrachtgever het niet wil, gaat het eruit.

### 16. Werkwijze: eerst de punten van Selmar en José

- **Probleem:** de survey leverde ongeveer 40 verbeterpunten op van zeven stakeholders. Niet alles kan, en niet alles weegt even zwaar.
- **Mijn keuze:** de punten van Selmar en José (de belangrijkste stakeholders) verwerk ik meteen. Kleine punten zonder nieuwe inhoud bouw ik ook alvast. De rest leg ik voor in een keuzelijst met MoSCoW, met per punt van wie het komt en of we de informatie al hebben.
- **Onderbouwing:** zo bouw ik eerst wat de belangrijkste gebruikers nodig hebben, en beslist de opdrachtgever over de rest. Elke keuze is na te lezen.
- **Bewijs:** keuzelijst "Resultaten survey MijnInkomen", `fasering-niveau-2.md` fase 8 en 9.

### 17. Een tekening in de banner in plaats van een foto

- **Probleem:** de banner van de homepage had een foto van mensen met het logo en de gemeenten erop getekend. De tekst was goed, maar het beeld zei weinig over MijnInkomen en voelde als een standaardfoto.
- **Wat ik overwoog:** een tekening in drie stappen (inwoner, consulent, gemeenten), de foto kleiner met een kerncijfer, een kaart van Nederland met de gemeenten, en een tekening met gebouwen uit verschillende steden.
- **Wat ik probeerde:** eerst de kaart. Die klopte inhoudelijk, maar maakte de banner vol en zwaar. Daarna de tekening met gebouwen, eerst in alleen groen en daarna met de accentkleuren.
- **Mijn keuze:** rechts de tekening met gebouwen uit verschillende steden en een fietser op een brug, in de vier kleuren van het streepje onder het menu. De gebouwen staan op de onderrand van de banner.
- **Onderbouwing:** de tekening laat zonder woorden zien waar het om gaat: verschillende gemeenten, één verbinding. Hij is rustig en vriendelijk, en de kleuren komen terug uit de bovenkant van de pagina (Nielsen 4 en 8: consistentie en een rustig, minimalistisch ontwerp). Het is versiering, dus een schermlezer slaat hem over (lege alt). Op een smal scherm staat hij onder de tekst.
- **Bewijs:** `fasering.md` fase 14, `assets/skyline.png`.

### 18. Het organisatieschema rustiger

- **Probleem:** het schema "Van stuurgroep tot community" was dominant: grote blokken, een donkergroen vlak bovenaan en alle tekst gecentreerd. Het trok meer aandacht dan de rest van de pagina.
- **Mijn keuze:** een lijst van boven naar beneden met links een lijn en stippen. De stuurgroep heeft een gevulde stip, de rest een open stip. Naam en uitleg staan links uitgelijnd. De rollen in de community zijn kleine labels.
- **Onderbouwing:** Nielsen 8 (rustig en minimalistisch ontwerp): de volgorde van boven naar beneden zegt al wie boven wie staat, daar zijn geen zware blokken voor nodig. Links uitgelijnde tekst leest makkelijker dan gecentreerde. Het is een genummerde lijst, dus een schermlezer hoort de volgorde (WCAG 1.3.1). De rand van de stippen heeft genoeg contrast (WCAG 1.4.11).
- **Daarna een organogram:** ook de rustige lijst bleek niet overzichtelijk genoeg; je zag niet in één keer wie boven wie staat en hoe de lijnen lopen. Nu is het een organogram met doorgetrokken pijlen (besluiten en opdrachten, omlaag) en stippellijnen (input en advies, omhoog), en de community met een gestippelde rand omdat die niet meebeslist. De lange teksten staan in een uitklapper. Het organogram is een afbeelding voor het oog; de volledige uitleg staat als tekst in de lijst (WCAG 1.1.1), en op een smal scherm kun je het opzij schuiven (een schema mag dat, WCAG 1.4.10).
- **Laatste stap:** in het organogram gingen de lijnen naar de drie teams dubbel, en je zag niet meteen wie mensen zijn en wat uitvoering is. Nu staan de teams samen in een vak "Uitvoering" met één pijl omlaag en één stippellijn omhoog. Stuurgroep, programmateam en community hebben een icoon met mensen; de uitvoering een takenlijst. De uitleg per laag is een rustige lijst in plaats van kaarten. De inhoud bleef gelijk.
- **Inhoud gecontroleerd:** eerst legde ik het schema naast het Jaarplan 2027 en maakte ik er een interpretatie van, met een label. Ik heb het aan Vincent voorgelegd; hij wees naar het document Governance MijnInkomen (concept 0.9, april 2026). Nu volgt het schema dat document: stuurgroep, programmateam, teams (analyse, ontwerp en realisatie, implementatie) en community, met een bronvermelding. Les: een interpretatie niet laten staan als er een bron is; navragen bij de opdrachtgever leverde de juiste bron op.
- **Bewijs:** `fasering.md` fase 15, `components/OrganisatieSchema`, Governance MijnInkomen (concept 0.9, april 2026), Jaarplan MijnInkomen 2027.

### 19. "Wat is GBI?" als stappen in plaats van tekst

- **Probleem:** de uitleg over GBI was drie alinea's en een opsomming. Belangrijke informatie, maar niemand leest het.
- **Mijn keuze:** één zin uitleg, daarna drie stappen naast elkaar (wie maakt wat, wie bouwt, waar MijnInkomen staat) en de vier ontwerpen als labels. Het ontwerp waar MijnInkomen op bouwt (ALO) heeft een eigen label.
- **Onderbouwing:** Nielsen 8 (rustig en minimalistisch ontwerp) en 6 (herkennen in plaats van herinneren): in één oogopslag zie je hoe GBI en MijnInkomen samenhangen. De stappen zijn een genummerde lijst (WCAG 1.3.1). De link naar de ontologie heb ik weggehaald: de pagina is technisch en sluit niet aan bij bezoekers van de openbare website (Nielsen 2: aansluiten bij de wereld van de gebruiker). Wie er meer van wil weten, vindt de links op niveau 2.
- **Bewijs:** `fasering.md` fase 15, `pages/meer-weten/Samenwerken.tsx`.

### 20. "Initiatief melden" in twee pagina's

- **Probleem:** de pagina deed te veel tegelijk: uitleggen wat je kunt melden, al gemelde initiatieven tonen, uitleggen wat er daarna gebeurt, en het formulier. De bovenkant had een bovenkop die hetzelfde zei als de titel.
- **Mijn keuze:** de meldpagina doet één ding: melden. Wat je kunt melden staat in twee korte regels in de inleiding. De al gemelde initiatieven staan op een eigen pagina met een zoekveld. Een zijmenu (net als bij Ontwikkelingen en Meer weten) maakt wisselen makkelijk, met "Al gemelde initiatieven" bovenaan: eerst kijken, dan melden.
- **Onderbouwing:** Nielsen 8 (rustig en minimalistisch ontwerp): wat niet nodig is om te melden, staat niet in de weg. Nielsen 6 (herkennen in plaats van herinneren): de verwijzing "Kijk eerst of jouw idee er al is" staat bovenaan, op het moment dat het nodig is. Het menu-item blijft actief op beide pagina's, en het kruimelpad laat zien waar je bent (WCAG 2.4.8). Zoeken in plaats van scrollen (Nielsen 7: flexibel en efficiënt), met hetzelfde zoekveld als op de rest van de site (Nielsen 4), het aantal resultaten dat wordt voorgelezen (WCAG 4.1.3) en een uitweg als er niets is gevonden (Nielsen 9). Dezelfde opbouw met zijmenu als de andere pagina's (Nielsen 4: consistentie).
- **Bewijs:** `fasering.md` fase 15, `pages/InitiatiefMelden.tsx`.

## Wat ik hiervan leer

- **Toegankelijk en mooi gaan samen.** Bijna elke keuze die het ontwerp rustiger maakte (minder tekst bovenaan, één werkbalk, één kleur), maakte het ook toegankelijker.
- **Testen met mijn eigen ogen is niet genoeg.** De kleuren per pagina en het lettertype Lexend leken eerst een goed idee. Pas toen ik ze zag in het hele prototype, merkte ik dat het onrustig werd. Daarom wil ik nog testen met medestudenten, ouders en de stakeholders.
- **Feedback weegt niet allemaal even zwaar.** Door per punt te noteren van wie het komt, kan ik uitleggen waarom ik iets wel of niet heb gedaan.

**Volgende stap:** de controle van het hele prototype op WCAG, NLDS en logica staat in `wcag-nlds-evaluatie.md`.

## Bronnen

- Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology, 4*(1), 11–26. <https://doi.org/10.1080/17470215208416600>
- Kurosu, M., & Kashimura, K. (1995). Apparent usability vs. inherent usability: Experimental analysis on the determinants of the apparent usability. In *Conference Companion on Human Factors in Computing Systems* (pp. 292–293). ACM. <https://doi.org/10.1145/223355.223680>
- Nielsen, J. (2024). *10 usability heuristics for user interface design*. Nielsen Norman Group. <https://www.nngroup.com/articles/ten-usability-heuristics/>
- NL Design System. (z.d.). *Componenten*. <https://nldesignsystem.nl/componenten>
- W3C. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. <https://www.w3.org/TR/WCAG22/>
