import assert from 'node:assert/strict';
import { test } from 'node:test';
import { volgendeKeer, plusDagen, vandaag, type Overleg } from '../src/datums.ts';
import { controleerAgendapunt, controleerOverleg } from '../src/validatie.ts';

const stuurgroep: Overleg = {
  id: 'stuurgroep',
  naam: 'Stuurgroep',
  kort: 'Stuurgroep',
  wie: '',
  hoeVaak: '',
  tijd: '',
  waar: '',
  herhaling: { soort: 'nde-weekdag', n: 2, weekdag: 4 },
  agenda: [],
};
const datum = volgendeKeer(stuurgroep)!;
const goed = { overlegId: 'stuurgroep', datum, onderwerp: '  Nieuwe huisstijl  ', toelichting: '', doel: 'Besluiten', minuten: 15 };

test('een goed agendapunt komt erdoor, zonder spaties', () => {
  assert.deepEqual(controleerAgendapunt(goed, [stuurgroep]), {
    agendapunt: { ...goed, onderwerp: 'Nieuwe huisstijl' },
  });
});

test('een agendapunt met fouten geeft per veld een melding', () => {
  const { fouten } = controleerAgendapunt({ overlegId: 'bestaat-niet', datum: 'morgen', onderwerp: ' ', doel: 'Kletsen', minuten: 7 }, [stuurgroep]);
  assert.deepEqual(Object.keys(fouten ?? {}).sort(), ['datum', 'doel', 'minuten', 'onderwerp', 'overlegId']);
});

test('een agendapunt op een dag zonder overleg, in het verleden of te ver vooruit', () => {
  assert.equal(controleerAgendapunt({ ...goed, datum: plusDagen(datum, 1) }, [stuurgroep]).fouten?.datum, 'Op deze datum is dit overleg er niet.');
  assert.equal(controleerAgendapunt({ ...goed, datum: plusDagen(vandaag(), -1) }, [stuurgroep]).fouten?.datum, 'Kies een datum in de komende vier maanden.');
  assert.equal(controleerAgendapunt({ ...goed, datum: plusDagen(vandaag(), 200) }, [stuurgroep]).fouten?.datum, 'Kies een datum in de komende vier maanden.');
});

test('geen object is een ongeldig verzoek', () => {
  assert.deepEqual(controleerAgendapunt([], [stuurgroep]), { fouten: { algemeen: 'Ongeldig verzoek.' } });
  assert.deepEqual(controleerOverleg('tekst'), { fouten: { algemeen: 'Ongeldig verzoek.' } });
});

test('een los overleg', () => {
  const overleg = { naam: 'Refinement', datum: vandaag(), tijd: '14.00 – 15.00 uur', waar: 'Online', wie: 'Iedereen', waarover: '' };
  assert.deepEqual(controleerOverleg(overleg), { overleg });
  const { fouten } = controleerOverleg({ ...overleg, naam: '', datum: plusDagen(vandaag(), -1), waar: 'x'.repeat(101) });
  assert.deepEqual(fouten, {
    naam: 'Geef het overleg een naam.',
    datum: 'Kies een datum vanaf vandaag.',
    waar: 'Gebruik maximaal 100 tekens.',
  });
});
