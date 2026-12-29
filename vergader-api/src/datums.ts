/**
 * DATUMS VAN DE OVERLEGGEN
 *
 * Een vast overleg heeft geen lijst met datums, maar een herhaalregel, zoals "elke tweede donderdag".
 * Dit bestand rekent uit op welke dagen een overleg is. De website rekent op dezelfde manier
 * (documentatie/src/components/vergaderingen/opslag.ts): houd die twee gelijk.
 *
 * Datums zijn tekst in de vorm JJJJ-MM-DD. We rekenen om 12.00 uur, zodat zomertijd geen dag verschuift.
 */

export type Herhaling =
  | { soort: 'nde-weekdag'; n: number; weekdag: number; maanden?: number[] }
  | { soort: 'om-de-twee-weken'; start: string };

export interface Overleg {
  id: string;
  naam: string;
  kort: string;
  wie: string;
  hoeVaak: string;
  tijd: string;
  waar: string;
  herhaling: Herhaling;
  agenda: string[];
}

export const naarDatum = (iso: string) => new Date(`${iso}T12:00:00`);

export const naarIso = (datum: Date) =>
  `${datum.getFullYear()}-${String(datum.getMonth() + 1).padStart(2, '0')}-${String(datum.getDate()).padStart(2, '0')}`;

export const vandaag = () => naarIso(new Date());

export const plusDagen = (iso: string, dagen: number) => {
  const datum = naarDatum(iso);
  datum.setDate(datum.getDate() + dagen);
  return naarIso(datum);
};

/** Is dit een echte datum, zoals 2027-01-12? (2027-02-30 telt niet.) */
export const isDatum = (waarde: unknown): waarde is string =>
  typeof waarde === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(waarde) && naarIso(naarDatum(waarde)) === waarde;

/** Alle dagen tussen van en tot (allebei meegerekend) waarop dit overleg is. */
export const datumsTussen = (overleg: Overleg, van: string, tot: string): string[] => {
  const begin = naarDatum(van);
  const eind = naarDatum(tot);
  const datums: string[] = [];
  const herhaling = overleg.herhaling;

  if (herhaling.soort === 'om-de-twee-weken') {
    const dag = naarDatum(herhaling.start);
    while (dag > begin) dag.setDate(dag.getDate() - 14);
    for (; dag <= eind; dag.setDate(dag.getDate() + 14)) {
      if (dag >= begin) datums.push(naarIso(dag));
    }
    return datums;
  }

  // Bijvoorbeeld de tweede donderdag: zoek in elke maand de eerste donderdag en tel er weken bij op.
  const maand = new Date(begin.getFullYear(), begin.getMonth(), 1, 12);
  for (; maand <= eind; maand.setMonth(maand.getMonth() + 1)) {
    if (herhaling.maanden && !herhaling.maanden.includes(maand.getMonth() + 1)) continue;
    const dag = new Date(maand);
    dag.setDate(1 + ((herhaling.weekdag - dag.getDay() + 7) % 7) + (herhaling.n - 1) * 7);
    // Een vijfde dinsdag bestaat niet in elke maand: dan valt de dag in de volgende maand.
    if (dag.getMonth() !== maand.getMonth()) continue;
    if (dag >= begin && dag <= eind) datums.push(naarIso(dag));
  }
  return datums;
};

/** Is er op deze dag echt een keer van dit overleg? */
export const isOverlegOp = (overleg: Overleg, datum: string) => datumsTussen(overleg, datum, datum).length === 1;

/** De eerstvolgende keer van dit overleg, vanaf vandaag, binnen een jaar. */
export const volgendeKeer = (overleg: Overleg, vanaf = vandaag()) => datumsTussen(overleg, vanaf, plusDagen(vanaf, 366))[0];
