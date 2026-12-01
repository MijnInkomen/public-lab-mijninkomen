# PostgreSQL Database

Voor het lokaal opslaan van de features en epics gebruiken we een Postgres database. Op eerste instantie was het idee om alle informatie rauw op te slaan in een json-bestand. Dit is veel simpeler om te implementeren, maar heeft als nadelen dat het onhandig wordt voor het schalen. Daardoor werd uiteindelijk gekozen voor een sql database. Er is specifiek gekozen voor Postgres, doordat deze database al op twee andere plaatsen werd gebruikt binnen het project.

## ERD

- x? = Is x of Null
- x[] = array met alleen waardes waarvan de type x is

```mermaid
erDiagram
    issues }o--o{ labels: has

    issues {
        uuid id PK
        uuid? parent_id FK "Alleen features hebben deze"
        text issue_type "Moet in (epic, feature) zijn"
        text title
        text? description
        text[]? gebruikers
        boolean open "Default is False"
        text status "Moet in ('In Behandeling', 'Trechter', 'Refinement', 'PI Ready') zijn;</br>Default is 'In Behandeling'"
    }

    labels {
        text name PK
    }
```


## Keuzes

### Issue_type en parent_id als eigenschappen

In principe is het mogelijk om de issue_type eigenschap te laten vallen, doordat de parent_id al een aanwijzing is voor wat een feature is en wat een epic is; null bij epics en gevuld bij features. Hiervoor is niet gekozen voor de mogelijkheid van features zonder epics. Wat niet mogelijk zou zijn met zo'n structuur.

### Issue_type terwijl de info staat in de labels

Of een issue een feature of epic is wordt besloten door welke labels het heeft. Als het een "feature" label heeft is het een feature, en als het een "epic" label heeft is het een epic. Dus je zou door middel van de labels kunnen filteren tussen epics en features. Hiervoor is uiteindelijk niet gekozen voor simpliciteit.

### Gebruikers is array maar labels individuele tabel

De belangrijkste informatie binnen de GitHub issues die opgehaald moeten worden staat in de labels. Deze bepalen of het een epic of feature is, of het publiek of niet moet zijn, etc. Door dat en doordat issues vaak opgehaald zullen worden gebaseerd op hun labels, is er gekozen om de labels in hun eigen tabel te zetten. Tussen de issues en labels komt dan een many to many relatie. Voor de implementatie van die relatie is gebruik gemaakt van een standaard tabel:

```mermaid
erDiagram
    issue_labels {
        uuid issue_id PK, FK
        text label PK, FK
    }
```

De gebruikers eigenschap zal minder gebruikt worden voor queries. Daarom is er gekozen om dat te doen in de vorm van een text array.
