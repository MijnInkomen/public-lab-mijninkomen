import assert from 'node:assert/strict';
import { test } from 'node:test';
import { controleerWebinarAanmelding } from '../src/webinar.ts';

const VANDAAG = '2026-10-31';

const goedeAanmelding = {
  naam: '  Noor Bakker ',
  organisatie: 'Gemeente Zwolle',
  email: 'Noor@Zwolle.nl',
  datum: '2026-11-11',
};

test('een goede aanmelding komt netjes terug: spaties weg, e-mail in kleine letters', () => {
  const { aanmelding, fouten } = controleerWebinarAanmelding(goedeAanmelding, VANDAAG);

  assert.equal(fouten, undefined);
  assert.deepEqual(aanmelding, {
    naam: 'Noor Bakker',
    organisatie: 'Gemeente Zwolle',
    email: 'noor@zwolle.nl',
    webinarDatum: '2026-11-11',
  });
});

test('lege velden krijgen elk een eigen foutmelding', () => {
  const { aanmelding, fouten } = controleerWebinarAanmelding({ naam: '   ' }, VANDAAG);

  assert.equal(aanmelding, undefined);
  assert.deepEqual(Object.keys(fouten ?? {}), ['naam', 'organisatie', 'email', 'datum']);
});

test('geen object of een verkeerd type is een fout, geen crash', () => {
  assert.ok(controleerWebinarAanmelding(null, VANDAAG).fouten);
  assert.ok(controleerWebinarAanmelding({ ...goedeAanmelding, datum: ['2026-11-11'] }, VANDAAG).fouten?.datum);
});

test('een te lange naam of organisatie wordt geweigerd', () => {
  const lang = 'x'.repeat(201);
  const { fouten } = controleerWebinarAanmelding({ ...goedeAanmelding, naam: lang, organisatie: lang }, VANDAAG);

  assert.deepEqual(Object.keys(fouten ?? {}), ['naam', 'organisatie']);
});

test('een verkeerd e-mailadres wordt geweigerd', () => {
  for (const email of ['geen-mail', 'noor@zwolle', 'noor bakker@zwolle.nl']) {
    assert.match(controleerWebinarAanmelding({ ...goedeAanmelding, email }, VANDAAG).fouten?.email ?? '', /geldig e-mailadres/);
  }
});

test('een datum die niet in de lijst staat, wordt geweigerd', () => {
  for (const datum of ['2026-11-12', '11-11-2026', 'morgen']) {
    assert.match(controleerWebinarAanmelding({ ...goedeAanmelding, datum }, VANDAAG).fouten?.datum ?? '', /uit de lijst/);
  }
});

test('een datum in het verleden wordt geweigerd, ook als die in de lijst staat', () => {
  assert.match(controleerWebinarAanmelding({ ...goedeAanmelding, datum: '2026-10-14' }, VANDAAG).fouten?.datum ?? '', /al geweest/);
});

test('op de dag van het webinar kun je je nog aanmelden', () => {
  assert.equal(controleerWebinarAanmelding(goedeAanmelding, '2026-11-11').fouten, undefined);
  assert.ok(controleerWebinarAanmelding(goedeAanmelding, '2026-11-12').fouten?.datum);
});
