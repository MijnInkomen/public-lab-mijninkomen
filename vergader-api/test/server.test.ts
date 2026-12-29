import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import type { AddressInfo } from 'node:net';
import { volgendeKeer, type Overleg } from '../src/datums.ts';
import type { Agendapunt, Opslag } from '../src/opslag.ts';
import { maakServer } from '../src/server.ts';

const stuurgroep: Overleg = {
  id: 'stuurgroep',
  naam: 'Stuurgroep',
  kort: 'Stuurgroep',
  wie: 'Stuurgroep',
  hoeVaak: 'Elke tweede donderdag',
  tijd: '10.00 – 11.30 uur',
  waar: 'Online',
  herhaling: { soort: 'nde-weekdag', n: 2, weekdag: 4 },
  agenda: ['Opening'],
};
const datum = volgendeKeer(stuurgroep)!;

let punten: Agendapunt[] = [];
let losseIds = new Set<string>();
let storing = false;

// De API accepteert alleen echte ids: een uuid voor een punt, los-<uuid> voor een los overleg.
const puntId = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const losId = 'los-11111111-1111-4111-8111-111111111111';

const opslag: Opslag = {
  haalVasteOverleggenOp: async () => [stuurgroep],
  haalAllesOp: async () => {
    if (storing) throw new Error('Database weg');
    return { overleggen: [stuurgroep], losseMomenten: [], agendapunten: punten, verslagen: [] };
  },
  slaAgendapuntOp: async (punt, indiener) => {
    const opgeslagen = { ...punt, id: `id-${punten.length}`, door: indiener.naam, indienerId: indiener.id };
    punten.push(opgeslagen);
    return opgeslagen;
  },
  slaOverlegOp: async (overleg) => ({
    datum: overleg.datum,
    overleg: { ...stuurgroep, id: 'los-1', naam: overleg.naam },
  }),
  verwijderAgendapunt: async (id, indienerId) => {
    const index = punten.findIndex((p) => p.id === id);
    if (index === -1) return 'niet-gevonden';
    if (indienerId !== undefined && punten[index].indienerId !== indienerId) return 'niet-van-jou';
    punten.splice(index, 1);
    return 'verwijderd';
  },
  verwijderLosOverleg: async (id) => {
    const bestond = losseIds.has(id);
    losseIds.delete(id);
    return bestond;
  },
  vulAlsLeeg: async () => false,
  sluit: async () => {},
};

const server = maakServer(opslag);
let adres = '';
before(async () => {
  await new Promise<void>((klaar) => server.listen(0, klaar));
  adres = `http://localhost:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());
beforeEach(() => {
  punten = [];
  losseIds = new Set([losId]);
  storing = false;
});

const lid = { 'X-Auth-User-Id': 'lid-1', 'X-Auth-Naam': 'sam' };
const beheerder = { 'X-Auth-User-Id': 'beheer-1', 'X-Auth-Naam': 'kim', 'X-Auth-Groups': 'lid,admin' };
const punt = { overlegId: 'stuurgroep', datum, onderwerp: 'Huisstijl', toelichting: '', doel: 'Besluiten', minuten: 15 };
const losOverleg = { naam: 'Refinement', datum, tijd: '14.00 uur', waar: 'Online', wie: 'Iedereen', waarover: '' };

const post = (pad: string, koppen: Record<string, string>, inhoud: unknown) =>
  fetch(`${adres}${pad}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...koppen },
    body: typeof inhoud === 'string' ? inhoud : JSON.stringify(inhoud),
  });

test('zonder inlog krijg je niets', async () => {
  assert.equal((await fetch(`${adres}/api/vergaderingen`)).status, 401);
  assert.equal((await post('/api/vergaderingen/agendapunten', {}, punt)).status, 401);
});

test('een lid draagt een punt aan en ziet dat het van hem is, zonder Keycloak-ids', async () => {
  const antwoord = await post('/api/vergaderingen/agendapunten', lid, punt);
  assert.equal(antwoord.status, 201);
  assert.deepEqual(await antwoord.json(), { agendapunt: { ...punt, id: 'id-0', door: 'sam', vanMij: true } });

  const vanLid = await (await fetch(`${adres}/api/vergaderingen`, { headers: lid })).json();
  assert.equal(vanLid.isBeheerder, false);
  assert.deepEqual(vanLid.agendapunten, [{ ...punt, id: 'id-0', door: 'sam', vanMij: true }]);

  const vanBeheerder = await (await fetch(`${adres}/api/vergaderingen/`, { headers: beheerder })).json();
  assert.equal(vanBeheerder.isBeheerder, true);
  assert.equal(vanBeheerder.agendapunten[0].vanMij, false);
});

test('zonder naam gebruiken we het e-mailadres', async () => {
  await post('/api/vergaderingen/agendapunten', { 'X-Auth-User-Id': 'lid-2', 'X-Auth-Email': 'a@b.nl' }, punt);
  assert.equal(punten[0].door, 'a@b.nl');
});

test('een ongeldig punt geeft 422 met de fouten', async () => {
  const antwoord = await post('/api/vergaderingen/agendapunten', lid, { ...punt, onderwerp: '' });
  assert.equal(antwoord.status, 422);
  assert.deepEqual(await antwoord.json(), { fouten: { onderwerp: 'Vul het onderwerp in.' } });
  assert.equal(punten.length, 0);
});

test('kapotte of te grote invoer geeft 400', async () => {
  assert.equal((await post('/api/vergaderingen/agendapunten', lid, '{kapot')).status, 400);
  assert.equal((await post('/api/vergaderingen/agendapunten', lid, { ...punt, toelichting: 'x'.repeat(20_000) })).status, 400);
});

test('alleen een beheerder voegt een overleg toe', async () => {
  assert.equal((await post('/api/vergaderingen/overleggen', lid, losOverleg)).status, 403);
  assert.equal((await post('/api/vergaderingen/overleggen', { ...lid, 'X-Auth-Groups': 'administrator' }, losOverleg)).status, 403);

  const antwoord = await post('/api/vergaderingen/overleggen', beheerder, losOverleg);
  assert.equal(antwoord.status, 201);
  assert.equal((await antwoord.json()).moment.overleg.naam, 'Refinement');

  assert.equal((await post('/api/vergaderingen/overleggen', beheerder, { ...losOverleg, naam: '' })).status, 422);
});

const verwijder = (pad: string, koppen: Record<string, string>) =>
  fetch(`${adres}${pad}`, { method: 'DELETE', headers: koppen });

/** Zet een punt klaar zoals het in de database staat. */
const zetPuntKlaar = (n: number, indienerId: string | null) =>
  punten.push({ ...punt, doel: 'Besluiten', id: puntId(n), door: 'iemand', indienerId });

test('een lid verwijdert zijn eigen agendapunt, maar niet dat van een ander', async () => {
  zetPuntKlaar(1, 'lid-1');
  zetPuntKlaar(2, 'lid-2');
  zetPuntKlaar(3, null); // uit de startgegevens: van niemand

  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(2)}`, lid)).status, 403);
  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(3)}`, lid)).status, 403);
  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(1)}`, lid)).status, 204);
  assert.deepEqual(punten.map((p) => p.id), [puntId(2), puntId(3)]);
  // Al weg: 404.
  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(1)}`, lid)).status, 404);
});

test('een beheerder verwijdert elk agendapunt', async () => {
  zetPuntKlaar(1, 'lid-1');
  zetPuntKlaar(2, null);
  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(1)}`, beheerder)).status, 204);
  assert.equal((await verwijder(`/api/vergaderingen/agendapunten/${puntId(2)}`, beheerder)).status, 204);
  assert.equal(punten.length, 0);
});

test('alleen een beheerder verwijdert een los overleg', async () => {
  assert.equal((await verwijder(`/api/vergaderingen/overleggen/${losId}`, {})).status, 401);
  assert.equal((await verwijder(`/api/vergaderingen/overleggen/${losId}`, lid)).status, 403);
  assert.equal((await verwijder(`/api/vergaderingen/overleggen/${losId}`, beheerder)).status, 204);
  assert.equal((await verwijder(`/api/vergaderingen/overleggen/${losId}`, beheerder)).status, 404);
  // Een vast overleg heeft geen los-id en kan zo nooit weg.
  assert.equal((await verwijder('/api/vergaderingen/overleggen/stuurgroep', beheerder)).status, 404);
});

test('verwijderen met een ongeldig id of een andere methode', async () => {
  assert.equal((await verwijder('/api/vergaderingen/agendapunten/1%20OR%201=1', beheerder)).status, 404);
  assert.equal((await fetch(`${adres}/api/vergaderingen/agendapunten/${puntId(1)}`, { headers: lid })).status, 405);
  assert.equal((await post(`/api/vergaderingen/overleggen/${losId}`, beheerder, {})).status, 405);
});

test('verkeerde methode, onbekend pad en een storing', async () => {
  assert.equal((await fetch(`${adres}/api/vergaderingen`, { method: 'DELETE', headers: lid })).status, 405);
  assert.equal((await fetch(`${adres}/api/vergaderingen/agendapunten`, { headers: lid })).status, 405);
  assert.equal((await fetch(`${adres}/api/vergaderingen/iets`, { headers: lid })).status, 404);
  storing = true;
  assert.equal((await fetch(`${adres}/api/vergaderingen`, { headers: lid })).status, 500);
});
