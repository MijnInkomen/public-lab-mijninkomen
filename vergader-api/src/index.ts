import { maakOpslag } from './opslag.ts';
import { maakServer } from './server.ts';
import { leesStartgegevens } from './startgegevens.ts';

const leesInstelling = (naam: string) => {
  const waarde = process.env[naam];
  if (!waarde) throw new Error(`${naam} ontbreekt`);
  return waarde;
};

const opslag = await maakOpslag(leesInstelling('DATABASE_URL'));

// Is de database nog leeg, dan vullen we hem met de vaste overleggen uit vergaderingen.json.
const startbestand = process.env.STARTGEGEVENS;
if (startbestand && (await opslag.vulAlsLeeg(await leesStartgegevens(startbestand)))) {
  console.log('Database gevuld met de startgegevens');
}

maakServer(opslag).listen(4000, () => {
  console.log('Vergader-API luistert op poort 4000');
});
