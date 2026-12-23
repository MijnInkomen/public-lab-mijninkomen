/**
 * TEKSTEN VAN DE HOMEPAGE (versie 2)
 * ----------------------------------
 * Gebaseerd op de paginastructuur van Isabella (versie 2, na de feedback van de
 * opdrachtgever). Uitgangspunt: informeren, niet werven, in gewone taal.
 * De definitieve teksten keurt de opdrachtgever goed.
 */
import type { IconNaam } from '../components/Icon/Icon';
import { gemeenten } from './gemeenten';

export const wat = {
  bovenkop: 'Gemeenten werken samen',
  titel: 'Wat is MijnInkomen?',
  // Survey december: begin met wat het oplevert voor de inwoner en de consulent, daarna pas dat gemeenten samenwerken
  // December (Isabella): in de hero alleen de kern, in één zin. De rest staat in het blok "Nu en straks" eronder.
  // December (Isabella): duidelijker wat MijnInkomen ís, en voor wie. Bron: Jaarplan 2027 ("de gemeentelijke oplossing
  // voor digitale klantinteractie en procesafhandeling binnen de inkomensdienstverlening"), in B1-taal.
  tekst: 'MijnInkomen is de online dienst van gemeenten voor hulp bij een laag inkomen. Inwoners vragen er hulp aan, zoals bijstand, en volgen hoe het met hun aanvraag gaat. Consulenten handelen de aanvraag sneller af. En gemeenten bouwen MijnInkomen samen, zodat het voor iedereen steeds beter wordt.',
  // Survey december (Selmar, Hans, Gert, Carl): waar MijnInkomen op bouwt
  bouwtOp: 'MijnInkomen bouwt op de afspraken van GBI en werkt volgens Common Ground en open source.',
  bouwtOpLink: 'Lees waar MijnInkomen op bouwt',
};

// Onder de hero: wat MijnInkomen nu doet, wat er straks bij komt, en het doel
// (survey december: Selmar en Paul; Jaarplan 2027)
export const nuStraks = {
  bovenkop: 'Waar werken we naartoe?',
  titel: 'Nu en straks',
  punten: [
    { titel: 'Nu', tekst: 'Inwoners vragen hulp aan en zien hoe het met hun aanvraag gaat.' },
    { titel: 'Straks', tekst: 'Ook wijzigingen doorgeven, je lopende regelingen zien en meldingen krijgen, bijvoorbeeld over terugbetalen.' },
    { titel: 'Het doel', tekst: 'De bestaanszekerheid van inwoners verbeteren.' },
  ],
};

export const waarom = {
  bovenkop: 'Waarom samen?',
  titel: 'Eén oplossing voor meerdere gemeenten',
  punten: [
    // Survey december (Vincent): unique selling points uit het Jaarplan MijnInkomen 2027
    { icoon: 'mensen', titel: 'Eén oplossing', tekst: 'Gemeenten gebruiken samen één oplossing, in plaats van ieder zijn eigen software. Met het kernsysteem van de gemeente erbij is dat de hele digitale oplossing voor inkomen.' },
    { icoon: 'euro', titel: 'Minder werk voor consulenten', tekst: 'Consulenten hoeven aanvragen niet meer over te typen. Het doel voor 2027: 90% minder administratief werk bij bijstand (ALO).' },
    { icoon: 'ster', titel: 'Duidelijkheid voor inwoners', tekst: 'Inwoners zien waar hun aanvraag is en houden zelf de regie, in elke deelnemende gemeente op dezelfde manier.' },
  ] satisfies { icoon: IconNaam; titel: string; tekst: string }[],
};

export const deelnemers = {
  bovenkop: 'Wie doen mee?',
  titel: 'Deelnemende gemeenten',
  // De lijst staat in content/gemeenten.ts. Op de homepage alleen de logo's;
  // de rollen staan op de pagina "Hoe werken we samen?".
  gemeenten,
  tekst: 'Deze gemeenten werken samen aan MijnInkomen. Elke gemeente heeft een eigen rol in de samenwerking.',
  link: 'Lees hoe we samenwerken',
};

/**
 * Op de homepage: de 3 projecten die het laatst zijn bijgewerkt.
 * Komt vanzelf uit de projecten (datum "bijgewerkt"), dus niemand hoeft apart
 * nieuws te schrijven.
 */
export const recentBijgewerkt = {
  bovenkop: 'Recent bijgewerkt',
  titel: 'Wat er gebeurt',
  aantal: 3,
  link: 'Alle ontwikkelingen',
};

/** Knoppen in de introductie: door naar meer informatie */
export const doorklikken = {
  ontwikkelingen: 'Bekijk de ontwikkelingen',
  meerWeten: 'Meer weten',
};

export const webinarVerwijzing = {
  titel: 'Wil je meer weten?',
  tekst: 'In een webinar vertellen we wat MijnInkomen is en hoe de samenwerking werkt.',
  volgende: 'Het volgende webinar is op',
  link: 'Lees meer over het webinar',
};
