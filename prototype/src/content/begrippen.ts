/**
 * WOORDENLIJST IN GEWONE TAAL (niveau 2, december, idee Isabella)
 * Moeilijke woorden uit de samenwerking, uitgelegd op taalniveau B1.
 * - In de tekst bovenaan een pagina krijgen deze woorden een stippellijn: klik erop voor de uitleg.
 * - Op de pagina Hulp staat de hele lijst.
 * - Bij kan ze ook uitleggen: "Wat is een epic?"
 * Een woord toevoegen? Zet het in de lijst hieronder. "vormen" zijn de schrijfwijzen die in teksten
 * voorkomen (bijvoorbeeld meervoud); ze worden herkend zonder hoofdletters.
 */
export type Begrip = { woord: string; vormen: string[]; uitleg: string };

export const begrippen: Begrip[] = [
  { woord: 'Backlog', vormen: ['backlog'], uitleg: 'De lijst met alles wat nog gebouwd moet worden, op volgorde van belang.' },
  { woord: 'Community', vormen: ['community'], uitleg: 'Iedereen die samenwerkt in MijnInkomen: de gemeenten, het programmateam en partners.' },
  { woord: 'Epic', vormen: ['epics', 'epic'], uitleg: 'Een groot onderdeel dat MijnInkomen bouwt, zoals "Status van je aanvraag zien". Een epic bestaat uit kleinere features.' },
  { woord: 'Feature', vormen: ['features', 'feature'], uitleg: 'Een kleiner stuk van een epic: één ding dat een inwoner of medewerker ermee kan doen.' },
  { woord: 'GitHub', vormen: ['github'], uitleg: 'Een programma waarin het bouwteam de code en het werk bijhoudt.' },
  { woord: 'Initiatief', vormen: ['initiatieven', 'initiatief'], uitleg: 'Een idee of project van een gemeente of organisatie dat kan helpen bij inkomensondersteuning.' },
  { woord: 'Jira', vormen: ['jira'], uitleg: 'Een programma waarin het bouwteam de planning en de taken bijhoudt.' },
  { woord: 'Leverancier', vormen: ['leveranciers', 'leverancier'], uitleg: 'Het bedrijf dat een deel van MijnInkomen bouwt.' },
  // December (survey, Gert: "waarom MijnInkomen 0.7 en 1.0?"). Bron: Roadmap-Excel ("0.7 / 70% ALO") en Jaarplan 2027
  { woord: 'MijnInkomen 0.7', vormen: ['mijninkomen 0.7'], uitleg: 'De huidige versie van de bijstandsaanvraag (ALO). Die is voor ongeveer 70% af. De epics in deze lijn maken hem af.' },
  { woord: 'MijnInkomen 1.0', vormen: ['mijninkomen 1.0'], uitleg: 'De volledige versie van MijnInkomen, met grotere verbeteringen, zoals een eenvoudigere aanvraag en een besluit dat direct definitief is.' },
  { woord: 'Ontwikkellijn', vormen: ['ontwikkellijnen', 'ontwikkellijn'], uitleg: 'Een groep epics die bij elkaar horen, bijvoorbeeld alles over één regeling.' },
  { woord: 'Product owner', vormen: ['product owners', 'product owner', 'po-overleg'], uitleg: 'Iemand die bepaalt wat er gebouwd wordt, en in welke volgorde. In het PO-overleg stemmen de product owners dat af.' },
  { woord: 'Regeling', vormen: ['regelingen', 'regeling'], uitleg: 'Een vorm van inkomensondersteuning van de gemeente, zoals bijzondere bijstand.' },
  { woord: 'Roadmap', vormen: ['roadmap'], uitleg: 'De planning: wat MijnInkomen gaat bouwen, en wanneer.' },
  { woord: 'Stuurgroep', vormen: ['stuurgroep'], uitleg: 'De groep die de grote besluiten neemt over MijnInkomen, met mensen van de deelnemende gemeenten.' },
  { woord: 'Tertiaal', vormen: ['tertialen', 'tertiaal'], uitleg: 'Een periode van vier maanden. T1 is januari tot en met april, T2 mei tot en met augustus, T3 september tot en met december.' },
];

/** Zoek een begrip in een vraag of tekst (zonder hoofdletters) */
export const vindBegrip = (tekst: string) => {
  const t = tekst.toLowerCase();
  return begrippen.find((b) => b.vormen.some((v) => t.includes(v)));
};
