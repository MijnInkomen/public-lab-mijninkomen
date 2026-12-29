/**
 * STARTGEGEVENS
 *
 * Bij de eerste start is de database leeg. Dan vullen we hem met community/vergaderingen.json:
 * de vaste overleggen, een paar voorbeeld-agendapunten en een voorbeeldverslag.
 * Daarna staat alles in de database en wordt het bestand niet meer gelezen.
 */
import { readFile } from 'node:fs/promises';
import { volgendeKeer, type Overleg } from './datums.ts';
import type { Startgegevens } from './opslag.ts';

interface Bestand {
  overleggen: Overleg[];
  /** Een voorbeeldpunt zonder datum hoort bij de eerstvolgende keer van dat overleg. */
  agendapunten?: (Omit<Startgegevens['agendapunten'][number], 'datum'> & { datum?: string })[];
  verslagen?: Startgegevens['verslagen'];
}

export const zetOmNaarStartgegevens = (bestand: Bestand, vanaf?: string): Startgegevens => ({
  overleggen: bestand.overleggen,
  agendapunten: (bestand.agendapunten ?? []).flatMap((punt) => {
    const overleg = bestand.overleggen.find((o) => o.id === punt.overlegId);
    const datum = punt.datum ?? (overleg && volgendeKeer(overleg, vanaf));
    return datum ? [{ ...punt, datum }] : [];
  }),
  verslagen: bestand.verslagen ?? [],
});

export const leesStartgegevens = async (pad: string) =>
  zetOmNaarStartgegevens(JSON.parse(await readFile(pad, 'utf8')) as Bestand);
