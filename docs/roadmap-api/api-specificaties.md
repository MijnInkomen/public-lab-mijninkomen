# Api Specificaties

In dit bestand worden de endpoints van de roadmap api verder uitgewerkt.

## Table Of Contents

- [Api Specificaties](#api-specificaties)
  - [Table Of Contents](#table-of-contents)
  - [Endpoints](#endpoints)
    - [Keywords](#keywords)
    - [GET `/publiek/huidig`](#get-publiekhuidig)
      - [Response](#response)
      - [Voorbeeld](#voorbeeld)
    - [GET `/publiek/toekomstig`](#get-publiektoekomstig)
      - [Response](#response-1)
      - [Voorbeeld](#voorbeeld-1)
    - [GET `/privaat/innovatie` -login\_required](#get-privaatinnovatie--login_required)
      - [Response](#response-2)
      - [Voorbeeld](#voorbeeld-2)
    - [GET `/privaat/roadmap` -login\_required](#get-privaatroadmap--login_required)
      - [Response](#response-3)
      - [Voorbeeld](#voorbeeld-3)
    - [PATCH `/update` -admin\_required](#patch-update--admin_required)
      - [Response](#response-4)
    - [POST `/webhook` -github](#post-webhook--github)
      - [Request](#request)
      - [Response](#response-5)

## Endpoints

Voor meer uitleg achter de types van de json response eigenschappen kun je in de roadmap-api folder in het [opslag.ts](../../roadmap-api/src/opslag.ts) bestand kijken.

### Keywords

|Keyword|Betekenis|
|-|-|
|admin_required|Alleen ingelogde gebruikers deel van niveau 3 (admin / developers) kunnen requests hiernaar maken|
|login_required|Alleen ingelogde gebruikers deel van niveau 2 (community leden) en 3 (admin / developers) kunnen request hiernaar maken|
|github|Alleen GitHub hoort hiernaar verzoeken te maken, maar het er zit geen inlog achter|

### GET `/publiek/huidig`

#### Response

Een JSON bestand met publieke epics die huidig al in MijnInkomen zitten

**Format:**

```json
{
    "huidig": [
        {
            "title": <naam epic>,
            "description": <description epic>,
            "gebruikers": [
                <naam stad/organisatie>,
                ...
            ],
            "status": <status epic>,
            "isOpen": <epic is afgemaakt?>
        },
        ...
    ]
}
```

#### Voorbeeld

http

GET /publiek/huidig

**Response:**

```json
{
    "huidig": [
        {
            "title": "Stadspas",
            "description": "Korting op sport, cultuur en activiteiten voor inwoners met een laag inkomen.",
            "gebruikers": [
                "Den Haag",
                "Utrecht"
            ],
            "status": "In Behandeling",
            "isOpen": True
        },
        {
            "description": "Geld om van te leven als je te weinig inkomen hebt en geen andere uitkering kunt krijgen.",
            "heading": "Algemene bijstand (ALO)",
            "title": "Algemene bijstand (ALO)",
            "gebruikers": [
                "Den Haag",
                "Utrecht"
            ],
            "status": "Trechter",
            "isOpen": False
        }
    ]
}
```

### GET `/publiek/toekomstig`

#### Response

Een JSON bestand met publieke epics waar MijnInkomen momenteel aan werkt

**Format:**

```json
{
    "toekomstig": [
        {
            "title": <naam epic>,
            "description": <description epic>,
            "gebruikers": [
                <naam stad/organisatie>,
                ...
            ],
            "status": <status epic>,
            "isOpen": <epic is afgemaakt?>
        },
        ...
    ]
}
```

#### Voorbeeld

http

GET /publiek/toekomstig

**Response:**

```json
{
    "toekomstig": [
        {
            "title": "Stadspas",
            "description": "Eén vaste manier om bijzondere bijstand aan te vragen en af te handelen, voor alle gemeenten.",
            "gebruikers": [
                "Den Haag",
                "Utrecht"
            ],
            "status": "In Behandeling",
            "isOpen": True
        },
        {
            "title": "Algemene bijstand",
            "description": "Amsterdam gaat MijnInkomen gebruiken. We testen samen of alles goed werkt.",
            "gebruikers": [
                "Amsterdam"
            ],
            "status": "PI Ready",
            "isOpen": False
        }
    ]
}
```

### GET `/privaat/innovatie` -login_required

#### Response

Een JSON bestand met de afgesloten epics die in de innovatie backlog zitten

**Format:**

```json
{
    "innovatie": [
        {
            "title": <naam epic>,
            "description": <description epic>,
            "labels": [
                <labels of epic>,
                ...
            ],
            "gebruikers": [
                <naam stad/organisatie>,
                ...
            ],
            "status": <naam status epic>,
            "isOpen": <epic is afgemaakt?>,
            "features": [
                {
                    "title": <naam feature>,
                    "description": <description feature>,
                    "isOpen": <feature is afgemaakt?>
                },
                ...
            ]
        },
        ...
    ]
}
```

#### Voorbeeld

http

GET /privaat/innovatie

**Response:**

```json
{
    "innovatie": [
        {
            "heading": "Stadspas",
            "title": "Stadspas",
            "description": "Korting op sport, cultuur en activiteiten voor inwoners met een laag inkomen.",
            "labels": [
                "epic",
                "Trechter",
                "innovatie"
            ],
            "gebruikers": [
                "Den Haag",
                "Utrecht"
            ],
            "status": "Trechter",
            "isOpen": True,
            "features": [
                {
                    "title": "Algemene bijstand",
                    "description": "Amsterdam gaat MijnInkomen gebruiken. We testen samen of alles goed werkt.",
                    "isOpen": False
                }
            ]
        }
    ]
}
```

### GET `/privaat/roadmap` -login_required

#### Response

Een JSON bestand met publieke epics waar MijnInkomen momenteel aan werkt

**Format:**

```json
{
    "roadmap": [
        {
            "title": <naam epic>,
            "description": <description epic>,
            "labels": [
                <labels of epic>,
                ...
            ],
            "gebruikers": [
                <naam stad/organisatie>,
                ...
            ],
            "status": <naam status epic>,
            "isOpen": <epic is afgemaakt?>,
            "features": [
                {
                    "title": <naam feature>,
                    "description": <description feature>,
                    "isOpen": <feature is afgemaakt?>
                },
                ...
            ]
        },
        ...
    ]
}
```

#### Voorbeeld

http

GET /privaat/roadmap

**Response:**

```json
{
    "roadmap": [
        {
            "heading": "Stadspas",
            "title": "Stadspas",
            "description": "Korting op sport, cultuur en activiteiten voor inwoners met een laag inkomen.",
            "labels": [
                "epic",
                "Trechter",
                "innovatie"
            ],
            "gebruikers": [
                "Den Haag",
                "Utrecht"
            ],
            "status": "Trechter",
            "isOpen": True,
            "features": [
                {
                    "title": "Algemene bijstand",
                    "description": "Amsterdam gaat MijnInkomen gebruiken. We testen samen of alles goed werkt.",
                    "isOpen": False
                }
            ]
        }

    ]
}
```

### PATCH `/update` -admin_required

#### Response

Een http response zonder body waarbij de status verwijst naar of het vernieuwen succesvol was.

- **Status code 401:** Je hebt geen toestemming tot het maken van dit verzoek
- **Status code 200:** Alles is goed gegaan het updaten was succesvol

### POST `/webhook` -github

#### Request

Een X-Hub-Signature-256 header voor de validatie

#### Response

Een http response zonder body waarbij de status verwijst naar of het pakket succesvol was aangekomen.

- **Status code 400:** De verstuurde hash komt niet overeen met onze eigen berekende hash
- **Status code 200:** Het pakket is succesvol aangekomen
