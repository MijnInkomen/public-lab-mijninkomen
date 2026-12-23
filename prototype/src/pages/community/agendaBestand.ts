/**
 * "Zet in mijn agenda" (survey december, Gert: "de agenda in je eigen Outlook zetten")
 * Maakt een agendabestand (.ics) van één overleg. Dat is een standaard die Outlook, Google Agenda
 * en Apple Agenda allemaal openen: je opent het bestand en het overleg staat in je agenda.
 *
 * Verbeterd op 17 december (de eerste versie werkte niet goed):
 * - Tijden staan nu in UTC (met een Z). Outlook weigerde het oude bestand, omdat daarin een
 *   tijdzone stond zonder de beschrijving van die tijdzone.
 * - Komma's en puntkomma's in de tekst worden goed weggeschreven (anders brak de plaats af).
 * - Het downloadlinkje wordt even echt aan de pagina toegevoegd, en pas na het klikken opgeruimd.
 *   Sommige browsers (Firefox, Safari) downloaden anders niets.
 * - De knop staat nu ook in de agenda zelf, ook bij een overleg dat je zelf hebt toegevoegd.
 */
import type { OverlegMoment } from '../../content/community';

/** "14.00–15.00 uur" → ['14:00', '15:00']; zonder tijd: 09:00–10:00 */
function tijden(tijd: string): [string, string] {
  const t = (tijd.match(/\d{1,2}[.:]\d{2}/g) ?? []).map((x) => x.replace('.', ':').padStart(5, '0'));
  const begin = t[0] ?? '09:00';
  const eind = t[1] ?? `${String(Number(begin.slice(0, 2)) + 1).padStart(2, '0')}:${begin.slice(3)}`;
  return [begin, eind];
}

/** Nederlandse tijd op die dag → UTC in agendavorm (20261217T130000Z). De browser rekent zomer- en wintertijd uit. */
function naarUtc(datum: string, tijd: string) {
  return new Date(`${datum}T${tijd}:00`).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
}

/** Tekst veilig maken voor een agendabestand */
const veilig = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

export function agendaBestand(m: OverlegMoment, link?: string) {
  const [begin, eind] = tijden(m.overleg.tijd);
  const regels = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MijnInkomen//Prototype//NL',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${m.overleg.id}-${m.datum.replace(/-/g, '')}@mijninkomen-prototype`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${naarUtc(m.datum, begin)}`,
    `DTEND:${naarUtc(m.datum, eind)}`,
    `SUMMARY:${veilig(`${m.overleg.naam} (MijnInkomen)`)}`,
    `LOCATION:${veilig(m.overleg.waar)}`,
    `DESCRIPTION:${veilig(`Met: ${m.overleg.wie}${link ? `\nAgenda en stukken: ${link}` : ''}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return regels.join('\r\n') + '\r\n';
}

export function zetInMijnAgenda(m: OverlegMoment, link?: string) {
  const url = URL.createObjectURL(new Blob([agendaBestand(m, link)], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${m.overleg.naam.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${m.datum}.ics`;
  a.hidden = true;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 1000);
}
