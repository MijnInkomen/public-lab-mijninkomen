import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { leesStartgegevens } from '../src/startgegevens.ts';

test('vergaderingen.json wordt goede startgegevens', async () => {
  const gegevens = await leesStartgegevens(fileURLToPath(new URL('../../community/vergaderingen.json', import.meta.url)));
  assert.deepEqual(gegevens.overleggen.map((o) => o.id), ['stuurgroep', 'po-overleg', 'community']);
  // Voorbeeldpunten zonder datum horen bij de eerstvolgende keer van hun overleg.
  assert.equal(gegevens.agendapunten.length, 2);
  for (const punt of gegevens.agendapunten) assert.match(punt.datum, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(gegevens.verslagen.length, 1);
});
