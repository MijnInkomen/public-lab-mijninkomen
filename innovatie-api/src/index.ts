// Start de backend. In Docker staat de map community/ op /data (zie docker-compose.yml).
import { maakServer } from './server.ts';

const BESTAND = process.env.BACKLOG_BESTAND ?? '/data/innovatie-backlog.json';
const POORT = 4000;

maakServer(BESTAND).listen(POORT, () => {
  console.log(`Innovatie-API luistert op poort ${POORT} en leest ${BESTAND}`);
});
