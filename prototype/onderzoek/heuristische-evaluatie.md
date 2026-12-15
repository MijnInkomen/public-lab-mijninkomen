# Heuristische evaluatie – niveau 1 en 2

Door Isabella Jansen. Dit is een levend document: ik vul het aan tijdens sprint 3 en 4. In de geschiedenis van GitLab is te zien wanneer ik wat heb gevonden en opgelost.

Hier houd ik bij welke problemen er in het prototype van niveau 1 en niveau 2 zitten, hoe ernstig ze zijn en wat ermee gebeurt. De aanpak komt uit mijn UX-onderzoek (`ux-onderzoek-nielsen.md`): ik beoordeel met de tien heuristieken van Nielsen, toets aan de WCAG en los op met NLDS.

## Zo heb ik het aangepakt

1. Ik loop het prototype pagina voor pagina langs, in de volgorde van het menu. Eerst niveau 1, daarna niveau 2.
   Ik ben begonnen met niveau 1. Aan het eind van het project ligt de focus meer op niveau 2, en beide niveaus zijn belangrijk. Daarom heb ik de evaluatie uitgebreid met niveau 2, en met de aansluiting tussen de twee niveaus.
2. Per pagina kijk ik naar gebruiksvriendelijkheid, toegankelijkheid en visuele consistentie, op een laptop. Het prototype is ontworpen voor gebruik op een laptop. Een telefoon valt buiten de scope, en daarom heb ik bevindingen die alleen op een telefoon spelen weggelaten.
3. Elk probleem krijgt een nummer (E-01 voor niveau 1, N2-01 voor niveau 2, A-01 voor de aansluiting tussen de niveaus), de heuristiek die het raakt en een ernstscore.
4. Ook teamgenoten en stakeholders mogen pagina's beoordelen. Hun naam komt bij "Beoordeeld door".
5. Is een probleem opgelost? Dan zet ik de status op Opgelost.

**Status:** Open · Bezig · Opgelost · Niet oplossen (met reden)

## Ernstschaal (Nielsen, 1994)

| Score | Betekenis |
| --- | --- |
| 0 | Geen probleem |
| 1 | Alleen cosmetisch: oplossen als er tijd over is |
| 2 | Klein probleem: lage prioriteit |
| 3 | Groot probleem: belangrijk om op te lossen |
| 4 | Ernstig probleem: moet opgelost worden voor de oplevering |

Problemen met score 3 en 4 los ik als eerste op.

---

# Niveau 1

## Op elke pagina (kop, kruimelpad en voet)

De kop, het kruimelpad en de voet staan op elke pagina. Een probleem daarin zie je dus overal terug. Daarom staan deze problemen apart, voor de pagina's zelf.

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-01 | 1 Systeemstatus, 3 Controle | Er was geen kruimelpad. Bezoekers zagen niet waar een pagina in de site zit en konden niet snel een niveau terug. | 2 | Opgelost |
| E-03 | 8 Minimalistisch | Inloggen is de grootste en opvallendste knop in de kop, terwijl de meeste bezoekers van niveau 1 nog geen lid zijn. | 2 | Opgelost: Inloggen is nu een secundaire knop (wit met rand) en valt minder op dan de andere knoppen |
| E-04 | 8 Minimalistisch | De naam van het onderdeel staat nu twee keer boven elkaar: in het kruimelpad en in het kopje boven de titel. Let op: het kopje is een bewuste keuze, voor een vaste opbouw voor schermlezers. | 1 | Niet oplossen: het kleine kopje geeft elke pagina dezelfde opbouw, ook voor schermlezers. Dat weegt zwaarder dan de dubbele naam |
| E-05 | 1 Systeemstatus | "Volg ons op LinkedIn" gaat naar een andere website, maar dat zie je niet aan de link. | 1 | Opgelost: de link heet nu "Volg ons op LinkedIn (externe website)". Iedereen ziet het, en een schermlezer leest het voor |

## Home

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-06 | 4 Consistentie | Hetzelfde icoon betekent op verschillende plekken iets anders. Het staafdiagram staat bij "Lagere kosten" en op Hoe werken we samen? bij "Programmateam". De lamp staat bij "Dezelfde goede ervaring" en bij "Werkgroepen". | 1 | Opgelost: op Home staan nu eigen iconen: een euroteken bij Lagere kosten en een ster bij Dezelfde goede ervaring |

## Ontwikkelingen – Wat MijnInkomen al kan

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-07 | 1 Systeemstatus, 8 Minimalistisch | Bij projecten zonder uitleg (bijvoorbeeld IOAW) leidt "Lees meer" naar een bijna lege pagina met "nog geen uitgebreide informatie". De bezoeker klikt voor niets. Dit geldt ook voor Waar we nu aan werken en de projectpagina's. | 2 | Niet oplossen (voor nu): de uitleg over deze projecten komt later van de opdrachtgever. Tot die tijd blijft de pagina zo |

## Ontwikkelingen – Waar we nu aan werken

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-08 | 8 Esthetisch | "'s-Hertogenbosch" breekt af over twee regels ("'s-" en "Hertogenbosch"). | 1 | Opgelost: een streepje dat niet afbreekt, zodat "'s-Hertogenbosch" op één regel blijft |

## Ontwikkelingen – Projectpagina

Beoordeeld door: Isabella

Geen problemen gevonden.

## Meer weten – Hoe werken we samen?

Beoordeeld door: Isabella

Geen problemen gevonden.

## Meer weten – Webinar

Beoordeeld door: Isabella

Geen problemen gevonden.

## Meer weten – Kennismakingsgesprek

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-02 | 4 Consistentie, 5 Fouten voorkomen | Bij Functie moest je zelf typen, terwijl je bij Toegang aanvragen uit een lijst kiest. | 1 | Opgelost |

## Meer weten – Communitylid worden

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-09 | 4 Consistentie | Bij stap 2 staat dat je het gesprek voert met "de stuurgroep". Op de pagina Kennismakingsgesprek staat "de stuurgroep en het programmateam". | 2 | Opgelost: op beide plekken staat nu "de stuurgroep en het programmateam" |
| E-10 | 4 Consistentie | Drie stappen zijn een actie ("Volg een webinar", "Toegang aanvragen", "Inloggen"), maar stap 2 is alleen een woord ("Kennismakingsgesprek"). | 1 | Opgelost: stap 2 heet nu "Plan een kennismakingsgesprek", net zo'n actie als de andere stappen |

## Initiatief melden

Beoordeeld door: Isabella

Geen problemen gevonden.

## Contact

Beoordeeld door: Isabella

Geen problemen gevonden.

## Inloggen

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-11 | 1 Systeemstatus, 4 Consistentie | In de kop zie je niet dat je op de pagina Inloggen bent. Bij de andere pagina's zie je dat wel in het menu. De knop Inloggen staat hier ook twee keer: in de kop en onder het formulier. | 1 | Opgelost: Inloggen in de kop krijgt een dikke streep onder de tekst als je op die pagina bent, net als het menu. De knop onder het formulier blijft, want daarmee log je in |

## Toegang aanvragen

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-12 | 5 Fouten voorkomen | De datum van het kennismakingsgesprek typ je zelf. Iedereen schrijft een datum anders, en een tikfout wordt niet opgemerkt. | 1 | Opgelost: je kiest de datum nu in een kalender. Een datum in de toekomst wordt geweigerd |
| E-13 | 4 Consistentie | Het formulier heeft geen eigen kopje. De formulieren op Kennismakingsgesprek ("Kennismakingsgesprek aanvragen") en Initiatief melden ("Meld je initiatief") hebben dat wel. | 1 | Opgelost: het formulier heeft nu het kopje "Vraag toegang aan" |

## Privacyverklaring

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| E-14 | 4 Consistentie | Dit is de enige pagina zonder klein kopje boven de titel. | 1 | Opgelost: de pagina heeft nu het kleine kopje "Je gegevens" |

---

# Niveau 2

Niveau 2 heb ik beoordeeld met de weging uit mijn UX-onderzoek: hier wegen systeemstatus, controle, flexibiliteit en een rustig ontwerp het zwaarst, omdat gebruikers het platform steeds opnieuw gebruiken om te werken. Een deel van de problemen kwam uit de feedback van Vincent (opdrachtgever) en uit de demo van 25 november.

## Home

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-01 | 8 Minimalistisch | De groene welkomstbalk was te groot en te dominant, en de tekst eronder te lang. De belangrijke informatie stond pas lager op de pagina. | 2 | Opgelost: een kleinere, platte balk met alleen het aantal open acties en het volgende overleg |
| N2-02 | 1 Systeemstatus | Een actie die te laat was, zag je alleen aan de datum. Je moest zelf uitrekenen of het te laat was. | 3 | Opgelost: een rood label "te laat" en een geel label "bijna", altijd met tekst (WCAG 1.4.1) |
| N2-03 | 6 Herkennen | De snelkoppelingen pasten bij je functie, maar niet bij wat je echt gebruikt. | 1 | Opgelost: "Verder waar je was", met je laatst bekeken pagina's |

## Vergaderondersteuning

Beoordeeld door: Isabella, met feedback van Vincent

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-04 | 8 Minimalistisch | In het besluitenlogboek stonden alle filters altijd open. De pagina was daardoor druk. | 2 | Opgelost: de zoekbalk blijft in beeld, de andere filters zitten achter de knop "Filteren" (met aria-expanded) |
| N2-05 | 3 Controle | Op Home zag je dat je eigen actie te laat was, maar je kon er op de Actielijst niets mee. | 3 | Opgelost: je eigen acties werk je bij met een potloodje (status, nieuwe datum, opmerking) |
| N2-06 | 3 Controle | Je kon geen agendapunt inbrengen voor een overleg (feedback Vincent). | 3 | Opgelost: de knop "Agendapunt aandragen" met een kort formulier |

## Stand van zaken steden

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-07 | 1 Systeemstatus, 6 Herkennen | De status per regeling stond alleen als tekst. Je zag niet in één oogopslag waar iets in gebruik was. | 2 | Opgelost: elke status een eigen kleur, altijd met de tekst erbij. Alle kleuren voldoen aan het contrast van de WCAG (1.4.3) |
| N2-08 | 8 Minimalistisch | Het blok "Wie is wie" herhaalde de contactpersonen uit de tabel. | 1 | Opgelost: het blok is weg; elke contactpersoon staat in een eigen vakje in de tabel |

## Roadmap & backlog

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-09 | 8 Minimalistisch, 7 Flexibiliteit | Met alle 65 epics tegelijk open was de tijdlijn te druk om te lezen. | 3 | Opgelost: eerst zie je per ontwikkellijn het aantal epics; je klapt een lijn zelf open |
| N2-10 | 6 Herkennen | De fases waren alleen aan kleur te herkennen. Dat werkt niet voor mensen die kleuren slecht zien. | 3 | Opgelost: elke fase heeft een eigen icoon, en een rand die genoeg contrast heeft (WCAG 1.4.1 en 1.4.11) |

## Initiatieven

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-11 | 7 Flexibiliteit | Je initiatief bijwerken kon alleen op een aparte pagina. | 2 | Opgelost: bijwerken met een potloodje direct in het overzicht, alleen voor je eigen initiatieven |
| N2-12 | 9 Fouten herstellen, 10 Hulp | Bij een afgewezen initiatief zag je niet waarom het was afgewezen. | 2 | Opgelost: de knop "Lees waarom" toont het hele bericht |
| N2-13 | 5 Fouten voorkomen | In het formulier stond alleen "(niet verplicht)" bij het ene veld dat niet verplicht was. Welke velden wel verplicht waren, moest je zelf afleiden. | 2 | Opgelost: een sterretje bij elk verplicht veld, met uitleg boven het formulier. Schermlezers horen "verplicht" via aria-required (WCAG 3.3.2) |

## Zijmenu en Account

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| N2-14 | 7 Flexibiliteit, 8 Minimalistisch | Het zijmenu nam veel ruimte in op pagina's met grote tabellen, zoals de roadmap. | 2 | Opgelost: het menu is in te klappen. Ingeklapt zie je iconen, met een labeltje dat je met Esc wegzet (WCAG 1.4.13) |
| N2-15 | 3 Controle | Je telefoonnummer kon je alleen via beheer laten wijzigen. | 1 | Opgelost: je wijzigt je telefoonnummer zelf, net als je naam en e-mailadres |

---

# Aansluiting tussen niveau 1 en 2

Beoordeeld door: Isabella

| Nr | Heuristiek | Probleem | Ernst | Status |
| --- | --- | --- | --- | --- |
| A-01 | 4 Consistentie | Het zijmenu van niveau 1 werkte anders dan dat van niveau 2: zonder iconen en niet in te klappen. | 2 | Opgelost: beide zijmenu's werken nu hetzelfde |
| A-02 | 4 Consistentie, 2 Echte wereld | Niveau 1 en 2 gaven verschillende informatie over dezelfde gemeenten en regelingen, met andere woorden voor de status ("Beschikbaar" tegenover "In gebruik"). | 3 | Opgelost: niveau 1 gebruikt nu dezelfde, meest actuele informatie en dezelfde woorden als niveau 2 |
| A-03 | 4 Consistentie | De pagina om een initiatief te melden heette op niveau 2 anders dan op niveau 1. | 1 | Opgelost: allebei heten ze "Initiatief melden" en ze gebruiken hetzelfde formulier |

---

# Conclusie

In totaal heb ik 32 problemen gevonden: 14 op niveau 1, 15 op niveau 2 en 3 in de aansluiting tussen de niveaus. Daarvan heb ik er 30 opgelost. Bij 2 problemen heb ik bewust besloten ze niet op te lossen, met een reden erbij (E-04 en E-07).

**Wat het vaakst voorkwam:** heuristiek 4, Consistentie. Vooral op niveau 1 werkten dingen op de ene pagina anders dan op de andere, bijvoorbeeld kopjes, iconen en woorden. Op niveau 2 ging het vaker over 1, Zichtbaarheid van de systeemstatus: zie je wat de stand van zaken is, bijvoorbeeld bij te late acties?

**Wat ik ervan heb geleerd:**
- Kleine verschillen vallen pas op als je pagina voor pagina kijkt. Zelf zie je ze niet meer, omdat je het ontwerp al kent.
- Niet elk probleem moet worden opgelost. Soms is er een goede reden om iets zo te laten, zoals een vaste opbouw voor schermlezers. Die afweging leg ik vast.
- Bij elke oplossing let ik op de WCAG: informatie nooit alleen met kleur, en wat je ziet, moet een schermlezer ook kunnen voorlezen.

**Na de evaluatie:** welke ontwerpkeuzes ik daarna maakte, en waarom, staat in `design-decisions.md`.

---

## Bron

Nielsen, J. (1994). *Severity ratings for usability problems*. Nielsen Norman Group. <https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/>
