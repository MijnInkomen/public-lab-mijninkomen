import { useEffect, useSyncExternalStore } from 'react';
import { naarDatum, naarIso } from './datums';
import type { Fouten, Moment, NieuwAgendapunt, NieuwOverleg, Overleg, Vergaderingen } from './types';

// Alles staat in de database van de vergader-api (/api/vergaderingen). Nginx laat alleen ingelogde leden door.
// Wat je aandraagt of toevoegt, gaat eerst naar de API; pas als die het heeft opgeslagen, komt het op de pagina.

let stand: Vergaderingen | undefined;
let laden: Promise<void> | undefined;
const luisteraars = new Set<() => void>();
const verander = (nieuw: Partial<Vergaderingen>) => {
  stand = { ...stand!, ...nieuw };
  luisteraars.forEach((luisteraar) => luisteraar());
};

export const isLosOverleg = (id: string) => id.startsWith('los-');

/**
 * Alle keren dat er overleg is tussen twee datums, op volgorde.
 * De vergader-api rekent op dezelfde manier (vergader-api/src/datums.ts): houd die twee gelijk.
 */
export const momentenTussen = (van: string, tot: string, overleggen: Overleg[], losse: Moment[] = []): Moment[] => {
  const begin = naarDatum(van);
  const eind = naarDatum(tot);
  const momenten = losse.filter((moment) => moment.datum >= van && moment.datum <= tot);

  for (const overleg of overleggen) {
    const herhaling = overleg.herhaling;
    if (herhaling.soort === 'om-de-twee-weken') {
      const dag = naarDatum(herhaling.start);
      while (dag > begin) dag.setDate(dag.getDate() - 14);
      for (; dag <= eind; dag.setDate(dag.getDate() + 14)) {
        if (dag >= begin) momenten.push({ datum: naarIso(dag), overleg });
      }
    } else {
      const maand = new Date(begin.getFullYear(), begin.getMonth(), 1, 12);
      for (; maand <= eind; maand.setMonth(maand.getMonth() + 1)) {
        if (herhaling.maanden && !herhaling.maanden.includes(maand.getMonth() + 1)) continue;
        const dag = new Date(maand);
        dag.setDate(1 + ((herhaling.weekdag - dag.getDay() + 7) % 7) + (herhaling.n - 1) * 7);
        // Een vijfde dinsdag bestaat niet in elke maand: dan valt de dag in de volgende maand.
        if (dag.getMonth() !== maand.getMonth()) continue;
        if (dag >= begin && dag <= eind) momenten.push({ datum: naarIso(dag), overleg });
      }
    }
  }
  return momenten.sort((a, b) => a.datum.localeCompare(b.datum));
};

const haalOp = () =>
  (laden ??= fetch('/api/vergaderingen', { credentials: 'same-origin' })
    .then((antwoord) => {
      if (!antwoord.ok) throw new Error('Niet ingelogd');
      return antwoord.json() as Promise<Vergaderingen>;
    })
    .then((gegevens) => verander(gegevens)));

/** De gegevens van de vergaderingen. Lukt het ophalen niet, dan gaat de bezoeker naar het inlogscherm. */
export const useVergaderingen = () => {
  useEffect(() => {
    // Ook bij een andere fout dan 401 sturen we bewust door naar het inlogscherm.
    haalOp().catch(() => window.location.assign('/inloggen/'));
  }, []);
  return useSyncExternalStore(
    (luisteraar) => {
      luisteraars.add(luisteraar);
      return () => luisteraars.delete(luisteraar);
    },
    () => stand,
    () => undefined,
  );
};

/** Lukt het niet, dan komen de meldingen per veld terug, of onder "algemeen" als het geen veld is. */
export class Opslagfout extends Error {
  constructor(readonly fouten: Fouten) {
    super(Object.values(fouten)[0] ?? 'Er ging iets mis');
  }
}

const verstuur = async <T>(pad: string, inhoud: object): Promise<T> => {
  let antwoord: Response;
  try {
    antwoord = await fetch(pad, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inhoud),
    });
  } catch {
    throw new Opslagfout({ algemeen: 'Er is geen verbinding. Probeer het opnieuw.' });
  }
  if (antwoord.ok) return antwoord.json() as Promise<T>;

  if (antwoord.status === 401) {
    window.location.assign('/inloggen/');
    throw new Opslagfout({ algemeen: 'Je bent niet meer ingelogd.' });
  }
  if (antwoord.status === 403) throw new Opslagfout({ algemeen: 'Alleen een beheerder kan een overleg toevoegen.' });
  if (antwoord.status === 422) {
    const { fouten } = (await antwoord.json()) as { fouten: Fouten };
    throw new Opslagfout(fouten);
  }
  throw new Opslagfout({ algemeen: 'Opslaan is niet gelukt. Probeer het later opnieuw.' });
};

export const draagAgendapuntAan = async (punt: NieuwAgendapunt) => {
  const { agendapunt } = await verstuur<{ agendapunt: Vergaderingen['agendapunten'][number] }>(
    '/api/vergaderingen/agendapunten',
    punt,
  );
  verander({ agendapunten: [...stand!.agendapunten, agendapunt] });
};

export const voegOverlegToe = async (overleg: NieuwOverleg) => {
  const { moment } = await verstuur<{ moment: Moment }>('/api/vergaderingen/overleggen', overleg);
  verander({ losseMomenten: [...stand!.losseMomenten, moment] });
};

/** Verwijdert iets via de API. Was het al weg (404), dan is dat ook goed: het resultaat is hetzelfde. */
const verwijder = async (pad: string, geenRechten: string) => {
  let antwoord: Response;
  try {
    antwoord = await fetch(pad, { method: 'DELETE', credentials: 'same-origin' });
  } catch {
    throw new Opslagfout({ algemeen: 'Er is geen verbinding. Probeer het opnieuw.' });
  }
  if (antwoord.ok || antwoord.status === 404) return;
  if (antwoord.status === 401) {
    window.location.assign('/inloggen/');
    throw new Opslagfout({ algemeen: 'Je bent niet meer ingelogd.' });
  }
  if (antwoord.status === 403) throw new Opslagfout({ algemeen: geenRechten });
  throw new Opslagfout({ algemeen: 'Verwijderen is niet gelukt. Probeer het later opnieuw.' });
};

/** Een beheerder verwijdert elk agendapunt, een lid alleen zijn eigen. De API controleert dat. */
export const verwijderAgendapunt = async (id: string) => {
  await verwijder(`/api/vergaderingen/agendapunten/${encodeURIComponent(id)}`, 'Je kunt alleen je eigen agendapunten verwijderen.');
  verander({ agendapunten: stand!.agendapunten.filter((punt) => punt.id !== id) });
};

/** Alleen een beheerder verwijdert een los overleg. De API controleert dat. */
export const verwijderOverleg = async (id: string) => {
  await verwijder(`/api/vergaderingen/overleggen/${encodeURIComponent(id)}`, 'Alleen een beheerder kan een overleg verwijderen.');
  verander({ losseMomenten: stand!.losseMomenten.filter((moment) => moment.overleg.id !== id) });
};

export const overlegLink = (id: string, datum: string) =>
  `/vergaderingen/overleg/?id=${encodeURIComponent(id)}&datum=${datum}`;
