import { useEffect, useSyncExternalStore } from 'react';
import { naarDatum, naarIso, plusDagen, vandaag } from './datums';
import type { Agendapunt, Moment, Overleg, Vergaderingen } from './types';

// Aangedragen agendapunten en toegevoegde overleggen staan, net als in het prototype, alleen in het geheugen
// van de browser. Na herladen zijn ze weg. Voor echt opslaan is een API nodig.

interface Stand {
  overleggen: Overleg[];
  losseMomenten: Moment[];
  agendapunten: Agendapunt[];
  verslagen: Vergaderingen['verslagen'];
}

let stand: Stand | undefined;
let laden: Promise<void> | undefined;
let volgendId = 1;
const luisteraars = new Set<() => void>();
const verander = (nieuw: Partial<Stand>) => {
  stand = { ...stand!, ...nieuw };
  luisteraars.forEach((luisteraar) => luisteraar());
};

export const isLosOverleg = (id: string) => id.startsWith('los-');

/** Alle keren dat er overleg is tussen twee datums, op volgorde. */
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
        if (dag >= begin && dag <= eind) momenten.push({ datum: naarIso(dag), overleg });
      }
    }
  }
  return momenten.sort((a, b) => a.datum.localeCompare(b.datum));
};

// De inhoud staat bewust niet in de build: alles in de build is openbaar. Nginx geeft dit bestand alleen na inloggen vrij.
const haalOp = () =>
  (laden ??= fetch('/community/vergaderingen.json')
    .then((antwoord) => {
      if (!antwoord.ok) throw new Error('Niet ingelogd');
      return antwoord.json() as Promise<Vergaderingen>;
    })
    .then((gegevens) => {
      const komend = momentenTussen(vandaag(), plusDagen(vandaag(), 120), gegevens.overleggen);
      const agendapunten = gegevens.agendapunten.flatMap((punt) => {
        const datum = punt.datum ?? komend.find((moment) => moment.overleg.id === punt.overlegId)?.datum;
        return datum ? [{ ...punt, datum, id: volgendId++ }] : [];
      });
      verander({ overleggen: gegevens.overleggen, losseMomenten: [], agendapunten, verslagen: gegevens.verslagen });
    }));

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

export const draagAgendapuntAan = (punt: Omit<Agendapunt, 'id'>) =>
  verander({ agendapunten: [...stand!.agendapunten, { ...punt, id: volgendId++ }] });

export const voegOverlegToe = (gegevens: {
  naam: string;
  datum: string;
  tijd: string;
  waar: string;
  wie: string;
  waarover: string;
}) =>
  verander({
    losseMomenten: [
      ...stand!.losseMomenten,
      {
        datum: gegevens.datum,
        overleg: {
          id: `los-${volgendId++}`,
          naam: gegevens.naam,
          kort: gegevens.naam,
          wie: gegevens.wie,
          hoeVaak: 'Eenmalig',
          tijd: gegevens.tijd,
          waar: gegevens.waar,
          herhaling: { soort: 'nde-weekdag', n: 1, weekdag: 1, maanden: [] },
          agenda: gegevens.waarover ? [gegevens.waarover] : ['De agenda volgt'],
        },
      },
    ],
  });

export const overlegLink = (id: string, datum: string) => `/vergaderingen/overleg/?id=${id}&datum=${datum}`;
