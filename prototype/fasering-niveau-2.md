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

## Wat er nog komt

1. Uitzoeken of er ook features in Jira staan, en die dan toevoegen.
2. Valideren met Selmar en José.
3. De laatste puntjes op de i met mijn team, en daarna de overdracht.

## Bewijsstukken per fase

| Fase | Bron | Bewijs |
|---|---|---|
| 1 Eerste opzet | Document | Document van Tess (Teams), branch `feat/prototype-niveau-2` |
| 2 Feedback op document | Feedback | Document v1.1 met opmerkingen van Vincent |
| 3 Structuur en bediening | Eigen keuze | Screenshots, AI-verantwoording |
| 4 Overzichtelijker en levendiger | Eigen keuze | [Prototype versie 3](https://claude.ai/artifact/JhQMAcutRmxA7buTSndGDT), screenshots |
| 5 Feedback op prototype | Feedback en document | Berichten van Vincent, stakeholderanalyse, Excel-roadmap, document van Fares |
| Alle fases | | AI-verantwoording.md, geschiedenis in GitLab |
