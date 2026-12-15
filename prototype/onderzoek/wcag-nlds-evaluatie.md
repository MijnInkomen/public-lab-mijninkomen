# WCAG- en NLDS-evaluatie van het prototype

**Isabella Jansen · Studio Public Lab (HvA) · 15 december 2026**

Dit is een stap van mijn leerdoel. Na het UX-onderzoek, de heuristische evaluatie en de ontwerpkeuzes (`design-decisions.md`) controleer ik nu het hele prototype op toegankelijkheid (WCAG 2.2, niveau AA) en op NL Design System (NLDS). Ook kijk ik of de inhoud logisch is: zeggen alle pagina's hetzelfde?

---

## 1. Wat heb ik gecontroleerd?

- **Alle pagina's:** de 35 vaste pagina's van niveau 1 en 2, plus de pagina's die per onderwerp worden gemaakt (een project, een gemeente, een overleg) en een adres dat niet bestaat.
- **Op een laptop** (zoals het prototype bedoeld is) en **op een smal scherm van 360 pixels breed**. Dat smalle scherm staat gelijk aan 400% inzoomen, en dat moet volgens WCAG ook werken.

## 2. Hoe heb ik het gedaan?

Ik heb in de browser een controle laten lopen over elke pagina. Die kijkt per pagina naar de punten hieronder. Daarna heb ik zelf de toetsenbordbediening en de logica van de inhoud nagelopen.

| Wat de controle bekijkt | WCAG-eis |
| --- | --- |
| Heeft elke afbeelding een beschrijving (alt), of is hij als versiering gemarkeerd? | 1.1.1 Niet-tekstuele content |
| Is er één hoofdkop (h1), en slaan de koppen geen niveau over? | 1.3.1 Info en relaties, 2.4.6 Koppen |
| Heeft elk invulveld een label? | 1.3.1, 3.3.2 Labels of instructies |
| Heeft elke tabel kopcellen? | 1.3.1 |
| Is het contrast van alle tekst groot genoeg (4,5 : 1, grote tekst 3 : 1)? | 1.4.3 Contrast |
| Past de pagina op 360 pixels, zonder heen en weer te scrollen? | 1.4.10 Reflow |
| Heeft de pagina een eigen titel? | 2.4.2 Paginatitel |
| Kun je naar de inhoud springen (skiplink), en gaat de focus na het wisselen van pagina naar de inhoud? | 2.4.1 Blokken omzeilen, 2.4.3 Focusvolgorde |
| Zie je altijd waar de focus is? | 2.4.7 Focus zichtbaar |
| Heeft elke knop en link een naam? Leiden links naar een bestaande pagina? | 2.4.4 Linkdoel, 4.1.2 Naam, rol, waarde |
| Zijn knoppen minstens 24 bij 24 pixels? | 2.5.8 Grootte van het aanwijsgebied |
| Staat de taal op Nederlands? | 3.1.1 Taal van de pagina |
| Bestaat elk id maar één keer, en wijzen verwijzingen (aria-controls, aria-labelledby) naar iets wat er is? | 4.1.2 |

## 3. Wat kwam eruit?

**Het meeste was al goed.** Op alle pagina's:

- hebben alle afbeeldingen een beschrijving, of zijn ze als versiering gemarkeerd;
- kloppen de koppen;
- hebben alle velden een label en alle knoppen een naam;
- staan er geen dubbele id's in.

**Contrast:** ik heb 2.885 stukjes tekst gemeten. Alles haalt de norm.

Ik vond **drie problemen**, en die heb ik meteen opgelost:

| # | Probleem | WCAG / Nielsen | Wat ik heb gedaan |
| --- | --- | --- | --- |
| 1 | Typte je een adres dat niet bestaat, dan zag je stil de homepage. Je wist dus niet dat er iets mis ging. | 2.4.4, Nielsen 9 (fouten herkennen en herstellen) | Er is nu een pagina "Deze pagina bestaat niet", met links naar de startpagina en naar Hulp (niveau 2) of Contact (niveau 1). |
| 2 | Op de Backlog waren de knoppen van de kaartjes maar 19 pixels hoog. | 2.5.8 | De knoppen zijn nu minstens 24 pixels hoog. |
| 3 | Op Hulp liep de knop "Start de rondleiding" bij 400% zoom buiten het scherm. | 1.4.10 | De knop gaat nu onder de tekst staan als er geen ruimte is. |

## 4. Logica: zeggen alle pagina's hetzelfde?

De labels per regeling gebruiken op alle pagina's dezelfde gegevens. Dat geldt voor niveau 1, Status per regeling, Rollen en de gemeentepagina's. Ze kunnen dus niet uit elkaar lopen. Wel vond ik **vier plekken** waar de voorbeelddata iets anders zei dan het Jaarplan 2027:

| Waar | Wat er stond | Wat het nu is |
| --- | --- | --- |
| Nieuws op Home (niveau 2) | "Enschede en Lelystad treden toe" | "Amsterdam in de stuurgroep" (augustus 2026). Enschede en Lelystad oriënteren zich nog. |
| Nieuws en besluitenlogboek | Utrecht live met ALO op 1 oktober | Utrecht live op 1 juni 2026 |
| Besluitenlogboek | "Enschede en Lelystad mogen toetreden" | "Enschede en Lelystad krijgen een kennismakingsgesprek over deelname" |
| Besluitenlogboek | "Epics en user stories voortaan in GitHub, niet meer in Jira" | "Epics en features houden we bij in Jira; de code en de wijzigingen staan in GitHub". Zo zegt de Roadmap-pagina het ook. |

Er was ook nog één ding: de aansluiting van Amsterdam stond bij Ontwikkelingen op "In onderzoek", maar bij de regelingen op "In ontwikkeling". Nu staat hij op beide plekken op "In ontwikkeling".

Verder heb ik de namen in het zijmenu vergeleken met de koppen van de pagina's. Waar ze verschillen, is dat een groep met onderdelen (bijvoorbeeld "Vergaderondersteuning" opent "Agenda's"). Het onderdeel zelf is in het menu aangegeven, dus dat klopt.

## 5. NL Design System

- **Componenten:** kop, alinea, link, knop en skiplink komen uit NL Design System (de "candidate"-componenten). Ze worden 87 keer gebruikt.
- **Huisstijl in tokens:** alle kleuren, letters en afstanden staan in één bestand (`styles/tokens.css`), met 148 tokens in drie lagen: merk, algemeen en component. Zo werkt NLDS ook. Een andere huisstijl kan dus zonder dat je de componenten aanpast.
- **Eigen componenten:** voor onderdelen die NLDS (nog) niet heeft, heb ik eigen componenten gemaakt, zoals het statuslabel, het zijmenu, de kaart en de woordenlijst. Die volgen dezelfde regels: tokens in plaats van vaste kleuren, een zichtbare focus en gewone HTML-elementen waar het kan (`details`, `fieldset`, `table`).
- **Niet volgens NLDS:** de formulieren gebruiken nog eigen velden in plaats van NLDS-componenten. Dat komt doordat de formuliercomponenten van NLDS nog in ontwikkeling zijn. Voor de echte bouw is dit een aandachtspunt.

## 6. Wat is nog niet getest?

- **Een test met een echte schermlezer** (NVDA op Windows of VoiceOver op Mac), het liefst met iemand die er dagelijks mee werkt. De automatische controle zegt dat de namen en de structuur kloppen, maar niet hoe prettig het voelt. Dit is de belangrijkste volgende stap.
- **De donkere weergave** is een voorbeeld. In de echte bouw moet die eigen kleuren krijgen, en dan moet het contrast opnieuw gemeten worden.
- **Taalniveau B1** heb ik tijdens het schrijven aangehouden, maar niet met een tool gemeten.

## 7. Conclusie

Het prototype voldoet op de punten die ik automatisch kon meten aan WCAG 2.2 AA. De drie problemen die ik vond, zijn opgelost. De voorbeelddata klopt nu met het Jaarplan 2027.

Wat ik hiervan leer: één controle over alle pagina's tegelijk vindt dingen die je per pagina mist, zoals een te kleine knop op één plek. Maar zo'n controle ziet niet of de inhoud klopt. De fouten in de voorbeelddata vond ik pas toen ik zelf de pagina's naast het jaarplan legde.

**Volgende stap in mijn leerdoel:** het validatie- en feedbackverslag (de survey, de bespreking met Vincent en wat ermee is gedaan).

---

## Bronnen

MijnInkomen. (2026, 10 december). *Jaarplan MijnInkomen 2027* (versie 1.0) [Intern document].

Nielsen, J. (2024, 30 januari). *10 usability heuristics for user interface design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

NL Design System. (z.d.). *Componenten*. Geraadpleegd op 15 december 2026, van https://nldesignsystem.nl/componenten

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
