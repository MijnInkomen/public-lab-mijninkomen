/**
 * TEKSTEN VAN DE PAGINA "INLOGGEN"
 * Inloggen is alleen voor communityleden (niveau 2). Wie nog geen lid is,
 * sturen we naar "Communitylid worden" (onder Meer weten).
 */

export const inloggenIntro = {
  bovenkop: 'Alleen voor communityleden',
  titel: 'Inloggen',
  tekst:
    'Deze omgeving is alleen voor communityleden: medewerkers van gemeenten en organisaties die meedoen met MijnInkomen.',
};

export const inlogFormulier = {
  tweestaps: 'Daarna vul je ook een code in uit een app op je telefoon. Dat heet tweestapsverificatie. Zo blijft de communityomgeving veilig.',
  knop: 'Inloggen',
  // Pop-up na Inloggen (28 december, keuze Isabella): rustiger dan twee knoppen naast elkaar
  keuzeTitel: 'Welkom! Is dit je eerste keer?',
  keuzeTekst: 'Wil je eerst een korte rondleiding langs alle onderdelen? Je kunt de rondleiding later ook starten bij Hulp.',
  keuzeDirect: 'Ga naar de communityomgeving',
  keuzeRondleiding: 'Ja, geef me een rondleiding',
  prototype: 'Prototype: je hoeft niets in te vullen. Klik op Inloggen om de communityomgeving te bekijken.',
};

export const geenLid = {
  titel: 'Nog geen communitylid?',
  tekst: 'Je wordt communitylid na een webinar en een kennismakingsgesprek. Lees hoe dat werkt.',
  link: 'Communitylid worden',
  toegangTitel: 'Kennismakingsgesprek gehad?',
  toegangTekst: 'Dan kun je toegang tot de communityomgeving aanvragen.',
  toegangKnop: 'Toegang aanvragen',
};

export const toegang = {
  bovenkop: 'Alleen na een kennismakingsgesprek',
  formulierTitel: 'Vraag toegang aan',
  titel: 'Toegang aanvragen',
  tekst: 'Heb je een kennismakingsgesprek gehad? Dan kun je hier toegang tot de communityomgeving aanvragen.',
  letOp: 'Nog geen kennismakingsgesprek gehad? Dan kun je nog geen toegang aanvragen.',
  letOpLink: 'Lees hoe je communitylid wordt',
  knop: 'Toegang aanvragen',
  bevestiging: 'Bedankt! Dit is een prototype: je aanvraag is niet echt verstuurd en er zijn geen gegevens opgeslagen.',
  daarnaTitel: 'Wat gebeurt er daarna?',
  daarna: [
    'Het programmateam controleert je aanvraag. Dat duurt ongeveer 5 werkdagen.',
    'Je krijgt een e-mail. Daarmee maak je een account en zet je de code-app op je telefoon klaar.',
  ],
};
