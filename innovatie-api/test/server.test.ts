import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { maakServer, PAD } from '../src/server.ts';

const map = await mkdtemp(join(tmpdir(), 'innovatie-api-'));
const goed = join(map, 'goed.json');
const kapot = join(map, 'kapot.json');
const backlog = { voorbeelddata: true, initiatieven: [{ id: 'een', titel: 'Test' }] };

const server = maakServer(goed);
const kapotteServer = maakServer(kapot);
const adres = (s: typeof server) => `http://localhost:${(s.address() as AddressInfo).port}`;

before(async () => {
  await writeFile(goed, JSON.stringify(backlog));
  await writeFile(kapot, '{ dit is geen json');
  await new Promise<void>((klaar) => server.listen(0, klaar));
  await new Promise<void>((klaar) => kapotteServer.listen(0, klaar));
});

after(() => {
  server.close();
  kapotteServer.close();
});

test('GET geeft de backlog uit het bestand terug', async () => {
  const antwoord = await fetch(adres(server) + PAD);
  assert.equal(antwoord.status, 200);
  assert.equal(antwoord.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await antwoord.json(), backlog);
});

test('Een ander adres geeft 404', async () => {
  const antwoord = await fetch(adres(server) + '/api/iets-anders');
  assert.equal(antwoord.status, 404);
});

test('Iets anders dan GET geeft 405', async () => {
  const antwoord = await fetch(adres(server) + PAD, { method: 'POST' });
  assert.equal(antwoord.status, 405);
  assert.equal(antwoord.headers.get('allow'), 'GET');
});

test('Een kapot bestand geeft 500 en de server blijft draaien', async () => {
  const antwoord = await fetch(adres(kapotteServer) + PAD);
  assert.equal(antwoord.status, 500);
  const nogmaals = await fetch(adres(server) + PAD);
  assert.equal(nogmaals.status, 200);
});
