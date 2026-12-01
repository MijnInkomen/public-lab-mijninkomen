# Roadmap API

Binnen dit project hebben we een server genoemd de Roadmap API. Het doel van deze server is voor het opslaan en doorgeven van Feature en Epic informatie uit Github. Dit betekent dat als de frontend een request wil doen voor Feature en/of Epic informatie, gaat het naar deze server.

## Info

- **Directory**: [roadmap-api](../../roadmap-api/)
- **Adres**: /api/roadmap
- **Port**: 4000
- **Type**: Node Ts

## Github Communicate

Eén van de taken die aan de Roadmap API ligt, is het interacteren met GitHub. Dit moet het doen om de Features en Epics op te halen en op te slaan. De Features en Epics staan namelijk als issues op GitHub. Voor een verdieping in hoe de server communiceert met GitHub, kun je naar de [Github Communicatie](./github-communicate.md) bestand gaan.

## Database Structuur

Eén van de taken die aan de Roadmap API ligt, is het opslaan van de Features en Epics. Origineel worden de Features en Epics opgeslagen in GitHub als issues. Daarna worden ze opgehaald door de server. Maar om onnodige verzoeken naar GitHub te vermijden, worden de Features en Epics ook opgeslagen op de server zelf. Als we dat niet deden zou voor elk verzoek van Features en Epics een verzoek gaan naar GitHub, wat na genoeg verzoeken extra gold kost. Voor een verdieping in hoe de Features en Epics lokaal worden opgeslagen in PostgreSQL, kun je naar de [Database documentatie](./database.md) bestand gaan.

## API Specificaties

Eén van de taken die aan de Roadmap API ligt, is het verwerken van http verzoeken vanaf gebruikers. De Roadmap API is de server die interacteert met gebruikers hun verzoeken naar data die origineel uit GitHub komt. Voor een verdieping in de structuur van de opgezette endpoints, kun je naar de [API Specificaties](./api-specificaties.md) bestand gaan.
