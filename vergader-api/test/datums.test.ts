import assert from 'node:assert/strict';
import { test } from 'node:test';
import { datumsTussen, isDatum, isOverlegOp, volgendeKeer, type Overleg } from '../src/datums.ts';

const overleg = (herhaling: Overleg['herhaling']): Overleg => ({
  id: 'x',
  naam: 'X',
  kort: 'X',
  wie: '',
  hoeVaak: '',
  tijd: '',
  waar: '',
  herhaling,
  agenda: [],
});

const stuurgroep = overleg({ soort: 'nde-weekdag', n: 2, weekdag: 4 });
const poOverleg = overleg({ soort: 'om-de-twee-weken', start: '2026-11-17' });
const community = overleg({ soort: 'nde-weekdag', n: 4, weekdag: 3, maanden: [2, 5, 8, 11] });

test('de tweede donderdag van elke maand', () => {
  assert.deepEqual(datumsTussen(stuurgroep, '2027-01-01', '2027-03-31'), ['2027-01-14', '2027-02-11', '2027-03-11']);
});

test('om de twee weken, ook vóór de startdatum', () => {
  assert.deepEqual(datumsTussen(poOverleg, '2026-11-01', '2026-12-31'), ['2026-11-03', '2026-11-17', '2026-12-01', '2026-12-15', '2026-12-29']);
});

test('alleen in de gekozen maanden', () => {
  assert.deepEqual(datumsTussen(community, '2027-01-01', '2027-12-31'), ['2027-02-24', '2027-05-26', '2027-08-25', '2027-11-24']);
});

test('een vijfde weekdag die niet bestaat, schuift niet door naar de volgende maand', () => {
  // Februari 2027 heeft geen vijfde maandag.
  assert.deepEqual(datumsTussen(overleg({ soort: 'nde-weekdag', n: 5, weekdag: 1 }), '2027-02-01', '2027-03-31'), ['2027-03-29']);
});

test('isOverlegOp en volgendeKeer', () => {
  assert.equal(isOverlegOp(stuurgroep, '2027-01-14'), true);
  assert.equal(isOverlegOp(stuurgroep, '2027-01-15'), false);
  assert.equal(volgendeKeer(stuurgroep, '2027-01-15'), '2027-02-11');
});

test('isDatum', () => {
  assert.equal(isDatum('2027-01-14'), true);
  assert.equal(isDatum('2027-02-30'), false);
  assert.equal(isDatum('14-01-2027'), false);
  assert.equal(isDatum(20270114), false);
});
