import assert from 'node:assert/strict';
import { test } from 'node:test';
import { controleerIndiening, controleerMelding, type Indiener } from '../src/initiatieven.ts';

const goedeMelding = {
  naam: '  Noor Bakker ',
  organisatie: 'Gemeente Zwolle',
  email: 'Noor@Zwolle.nl',
  titel: 'Hulp bij het invullen van een aanvraag',
  fase: 'bezig',
  omschrijving: 'Een stappenplan dat inwoners helpt.',
  link: 'https://www.zwolle.nl/hulp',
};

const indiener: Indiener = { id: 'abc', naam: 'Sam Lid', email: 'Lid@Test.nl', organisatie: 'Gemeente Utrecht' };

const goedeIndiening = {
  titel: 'Herinnering als een aanvraag bijna verloopt',
  soort: 'functie',
  omschrijving: 'Inwoners krijgen een bericht voordat hun aanvraag verloopt.',
};

test('een goede melding komt netjes terug: spaties weg, e-mail in kleine letters', () => {
  const { initiatief, fouten } = controleerMelding(goedeMelding);

  assert.equal(fouten, undefined);
  assert.equal(initiatief?.naam, 'Noor Bakker');
  assert.equal(initiatief?.email, 'noor@zwolle.nl');
  assert.equal(initiatief?.bron, 'openbaar');
  assert.equal(initiatief?.indienerId, null);
  assert.equal(initiatief?.soort, null);
});

test('een lege melding geeft voor elk verplicht veld een eigen fout', () => {
  const { initiatief, fouten } = controleerMelding({});

  assert.equal(initiatief, undefined);
  assert.deepEqual(Object.keys(fouten ?? {}), ['naam', 'organisatie', 'email', 'titel', 'fase', 'omschrijving']);
});

test('geen object of een verkeerd type is een fout, geen crash', () => {
  assert.ok(controleerMelding(null).fouten);
  assert.ok(controleerMelding({ ...goedeMelding, titel: ['lijst'] }).fouten?.titel);
});

test('alleen bekende keuzes worden geaccepteerd', () => {
  assert.ok(controleerMelding({ ...goedeMelding, fase: 'misschien' }).fouten?.fase);
  assert.ok(controleerIndiening({ ...goedeIndiening, soort: 'iets' }, indiener).fouten?.soort);
});

test('de link is niet verplicht, maar moet met https:// beginnen', () => {
  assert.equal(controleerMelding({ ...goedeMelding, link: '' }).initiatief?.link, null);
  assert.ok(controleerMelding({ ...goedeMelding, link: 'http://onveilig.nl' }).fouten?.link);
  assert.ok(controleerMelding({ ...goedeMelding, link: 'javascript:alert(1)' }).fouten?.link);
  assert.ok(controleerMelding({ ...goedeMelding, link: 'geen link' }).fouten?.link);
});

test('een te lange omschrijving wordt geweigerd', () => {
  assert.match(controleerMelding({ ...goedeMelding, omschrijving: 'x'.repeat(2001) }).fouten?.omschrijving ?? '', /2000/);
});

test('bij een indiening komen naam, e-mail en organisatie van de indiener, niet uit het formulier', () => {
  const { initiatief } = controleerIndiening({ ...goedeIndiening, naam: 'Nep', email: 'nep@test.nl' }, indiener);

  assert.equal(initiatief?.bron, 'community');
  assert.equal(initiatief?.indienerId, 'abc');
  assert.equal(initiatief?.naam, 'Sam Lid');
  assert.equal(initiatief?.email, 'lid@test.nl');
  assert.equal(initiatief?.organisatie, 'Gemeente Utrecht');
  assert.equal(initiatief?.fase, null);
});
