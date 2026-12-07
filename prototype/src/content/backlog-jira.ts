/**
 * De backlog van MijnInkomen: alle epics uit de Jira-export (feedback Vincent 24 november:
 * "zet alle epics en features in de roadmap vanuit de Jira-export").
 * Bron: MijnInkomen_Roadmap.xlsx (Jira-export, project TIO), aangeleverd door Isabella op 24 november 2026.
 * Overgenomen zoals in Jira. Alleen vertaald naar B1: "PI Ready" → "Klaar voor planning",
 * de voortgang (On track / At risk) in het Nederlands, de labels DM26T2 / DM26T3 → "T2 2026" / "T3 2026".
 * Weggelaten: TIO-262 "Epic template" en TIO-263 "nieuw" (geen echte epics).
 * Dit bestand is gemaakt met een klein script uit de export. Komt er een nieuwe export, maak het dan opnieuw.
 */
export type BacklogStatus = 'Trechter' | 'Refinement' | 'Klaar voor planning' | 'In behandeling';
export type Voortgang = 'Op schema' | 'Risico' | 'Risico door afhankelijkheden' | 'Groot risico';

export type BacklogEpic = {
  code: string;
  naam: string;
  status: BacklogStatus;
  /** Labels DM26T2 / DM26T3: in welk tertiaal */
  tertialen?: string[];
  /** Label "Stretch": als er tijd over is */
  stretch?: boolean;
  /** Progress indicator in Jira */
  voortgang?: Voortgang;
  componenten?: string[];
  /** Releaseversie (Inari, Junin, Kivu) */
  release?: string;
  /** Story points */
  punten?: number;
  /** Bovenliggend roadmap-item in Jira */
  ouder?: string;
  /** Toelichting bij de voortgang */
  toelichting?: string;
};

/** De kolommen van het bord, in de volgorde van de werkstroom in Jira */
export const backlogStatussen: { status: BacklogStatus; uitleg: string }[] = [
  { status: 'Trechter', uitleg: 'Idee of wens. Nog niet uitgewerkt.' },
  { status: 'Refinement', uitleg: 'Wordt uitgewerkt en ingeschat.' },
  { status: 'Klaar voor planning', uitleg: 'Uitgewerkt en klaar om in te plannen (PI Ready).' },
  { status: 'In behandeling', uitleg: 'Er wordt nu aan gewerkt.' },
];

export const backlog: BacklogEpic[] = [
  { code: 'TIO-46', naam: 'ALO: Reguliere wijzigingen en bugfixes', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', punten: 5, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-267', naam: 'BBZ: Reguliere wijzigingen en bugfixes', status: 'Trechter', tertialen: ['T2 2026'], punten: 0 },
  { code: 'TIO-159', naam: 'Stadspas: Reguliere wijzigingen en bugfixes', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', punten: 1, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Alleen reactief noodzakelijke dingen.' },
  { code: 'TIO-49', naam: 'Geharmoniseerde autorisatiematrix GZAC', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', componenten: ['GZAC'], release: 'Inari', punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-48', naam: 'Aansluiting HaalCentraal - bewoning', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', componenten: ['GZAC', 'Ketenvoorziening'], release: 'Inari', punten: 1, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-126', naam: 'Printstraat aansluiten op O-pas, ALO en BBZ', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', componenten: ['Architectuur', 'Document', 'GZAC', 'Platform'], release: 'Inari', punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'OMCNotify aansluiting werkt technisch, eerste implementatie op O-pas.' },
  { code: 'TIO-53', naam: 'ALO Koppelvlak: Impactanalyse volledige benutting', status: 'Klaar voor planning', tertialen: ['T2 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['Datawarehouse', 'GZAC', 'Kernsysteem', 'Werkdomein'], punten: 1, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Analyse in concept geleverd. Realiteitgehalte in keten nog te reviewen.' },
  { code: 'TIO-127', naam: 'Informatieverzoek harmoniseren', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', componenten: ['Document', 'GZAC', 'NLPortal'], release: 'Junin', punten: 5, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Bevat diverse verbeteringen o.b.v. eerste gebruik Utrecht.' },
  { code: 'TIO-52', naam: 'ALO Koppelvlak: Verbeteringen instap-versie', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Op schema', componenten: ['GZAC', 'Kernsysteem'], release: 'Junin', punten: 1, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-9', naam: 'Geharmoniseerd aanvraagformulier BB overige kosten', status: 'In behandeling', tertialen: ['T2 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['Formulier'], punten: 5, ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)', toelichting: 'Wordt opgeleverd door formulierenteam, voor implementatie afhankelijk van GZAC afhandelproces BB.' },
  { code: 'TIO-56', naam: 'P-wet in balans: Verkorte aanvraagprocedure ALO', status: 'Refinement', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Op schema', componenten: ['Formulier', 'GZAC'], punten: 1, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Deadline 1-1-2027. Impact bepaald en prioriteit verhoogd.' },
  { code: 'TIO-57', naam: 'P-wet in balans: Businessservice Vaststellen Inkomen aanpassing', status: 'Klaar voor planning', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Op schema', componenten: ['GZAC'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Deadline 1-1-2027. Prioriteit verhoogd, impact nog te bepalen.' },
  { code: 'TIO-4', naam: 'Afhandelproces BB (MVP)', status: 'Refinement', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['GZAC'], punten: 8, ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)', toelichting: 'MVP en implementatie(datum) nog te bepalen.' },
  { code: 'TIO-47', naam: 'Upgrade GZAC naar Valtimo v13', status: 'In behandeling', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Groot risico', componenten: ['Architectuur', 'GZAC', 'Platform'], release: 'Kivu', punten: 8, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Huidige 13 versie is beheersmatig onvoldoende. Simulatie korte termijn risico’s loopt deze sprint en escalatie lange termijn oplossing naar architecten in gang gezet.' },
  { code: 'TIO-58', naam: 'Herstructurering repositories MijnInkomen voor multi-gemeente inrichting', status: 'Refinement', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['GZAC'], punten: 5, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Mogelijk afhankelijkheid met V13. Tevens afhankelijk van aanpassing in product.' },
  { code: 'TIO-129', naam: 'Aanpassingen t.b.v. BIO/ENSIA audit', status: 'Refinement', tertialen: ['T3 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['Architectuur', 'GZAC', 'Platform', 'Privacy'], punten: 3, toelichting: 'Productaanpassing nodig.' },
  { code: 'TIO-128', naam: 'NLPortal security aanpassen volgens BDO rapport', status: 'Refinement', tertialen: ['T3 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['NLPortal', 'Security'], punten: 3, toelichting: 'Betreft productaanpassingen in NLPortal. Beleggen bij platformorganisatie.' },
  { code: 'TIO-16', naam: 'Mutaties verwerken BB', status: 'Refinement', tertialen: ['T3 2026'], voortgang: 'Risico door afhankelijkheden', componenten: ['Formulier'], punten: 1, ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)', toelichting: 'Geen voortgang op realisatie in T2.' },
  { code: 'TIO-60', naam: 'ALO met gebruik van persoonsgegevens rechtstreeks bij HaalCentraal', status: 'Refinement', tertialen: ['T3 2026'], componenten: ['GZAC', 'Ketenvoorziening'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-268', naam: 'ALO met collectieve wijzingen normen', status: 'Refinement', tertialen: ['T3 2026'], punten: 1 },
  { code: 'TIO-214', naam: 'Aansluiting ALO op scanstraat', status: 'Refinement', tertialen: ['T3 2026'], componenten: ['GZAC', 'Platform'], punten: 5 },
  { code: 'TIO-269', naam: 'ALO met addtionele voorliggende voorzieningen en uitsluitingsgronden', status: 'Refinement', tertialen: ['T3 2026'], componenten: ['GZAC'], punten: 5 },
  { code: 'TIO-208', naam: 'Stuurinformatie in dashboard ALO', status: 'Refinement', tertialen: ['T3 2026'], componenten: ['GZAC'], punten: 3 },
  { code: 'TIO-160', naam: 'Digitale partnerlogin en identiteit vaststellen', status: 'Refinement', tertialen: ['T3 2026'], stretch: true, componenten: ['Formulier', 'GZAC'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Nieuw. Onderdeel van crisispakket DH.' },
  { code: 'TIO-209', naam: 'Werkverdeling in teams', status: 'Refinement', tertialen: ['T3 2026'], componenten: ['GZAC'], punten: 3 },
  { code: 'TIO-10', naam: 'Geharmoniseerd aanvraagformulier BB Bewindvoering voor professionals', status: 'Refinement', tertialen: ['T2 2026', 'T3 2026'], voortgang: 'Risico', componenten: ['Formulier'], punten: 5, ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)', toelichting: 'On hold vanwege vakantie. Specs niet helemaal af. Nog te refinen en plannen met formulierenteam.' },
  { code: 'TIO-273', naam: 'Den Bosch - Technische start van pilot Mijn Inkomen', status: 'In behandeling', voortgang: 'Op schema', ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Technische installatie loopt rechtstreeks Den Bosch naar Ritense.' },
  { code: 'TIO-51', naam: 'Harmoniseren aanvraagformulier Levensonderhoud / IOAW', status: 'Refinement', tertialen: ['T3 2026'], stretch: true, componenten: ['Formulier', 'GZAC'], punten: 5, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Naast tekstueel rechttrekken formulier in T3 alleen het design voor generiek formulier.' },
  { code: 'TIO-287', naam: 'Buiten behandeling stelling', status: 'Refinement', voortgang: 'Risico door afhankelijkheden', componenten: ['Document', 'GZAC'], ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Ontbrekende processtap, planning nog onzeker.' },
  { code: 'TIO-62', naam: 'Uitbreiding ALO-aanvraagformulier met routering naar Werk (inclusief partner)', status: 'Trechter', componenten: ['Formulier', 'GZAC', 'Werkdomein'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-64', naam: 'Naam-nummercontrole op IBAN in OpenFormulieren', status: 'Trechter', componenten: ['Formulier', 'GZAC'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-54', naam: 'Volledige benutting ALO Koppelvlak', status: 'Trechter', voortgang: 'Risico door afhankelijkheden', componenten: ['Architectuur', 'Datawarehouse', 'GZAC', 'Kernsysteem'], punten: 8, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Volledige benutting betekent koppelvlak 1 keer aanroepen. Het ketenontwerp moet eerst af zijn voor implementatie.' },
  { code: 'TIO-61', naam: 'Documentatie MijnInkomen-oplossing', status: 'Trechter', voortgang: 'Op schema', componenten: ['Kwaliteit'], punten: 8, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-241', naam: 'Domeinregister Inkomen versie 1 tbv BB draagkracht', status: 'Trechter', componenten: ['GZAC'], punten: 5 },
  { code: 'TIO-50', naam: 'Geharmoniseerde draagkrachtberekening Bijzonder Bijstand', status: 'Trechter', componenten: ['GZAC'], punten: 5, ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)' },
  { code: 'TIO-63', naam: 'Batchoutput vanuit GZAC voor scriptverwerking in Socrates', status: 'Trechter', voortgang: 'Risico door afhankelijkheden', componenten: ['GZAC', 'Kernsysteem'], ouder: 'Digitaliseren aanvraag bijzondere bijstand (BB)', toelichting: 'Actie Ritense om een oplossingsvoorstel te doen in afstemming met Wigo4it.' },
  { code: 'TIO-65', naam: 'Onderzoek harmonisatie documenten- en brievensysteem binnen MijnInkomen', status: 'Trechter', componenten: ['Architectuur', 'Platform'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-55', naam: 'Basisafhandelproces BBZ', status: 'Trechter', ouder: 'Doorontwikkeling digitalisering IO – ALO' },
  { code: 'TIO-218', naam: 'Aanvraag Studietoeslag', status: 'Trechter', componenten: ['Formulier', 'GZAC'] },
  { code: 'TIO-242', naam: 'Aanvraag Kinderopvangvergoeding', status: 'Trechter', componenten: ['Formulier', 'GZAC'] },
  { code: 'TIO-243', naam: 'DigiD Partner', status: 'Trechter', componenten: ['Formulier', 'Platform'] },
  { code: 'TIO-244', naam: 'DigiD Bewindvoerder', status: 'Trechter', componenten: ['Formulier', 'Platform'] },
  { code: 'TIO-245', naam: 'Vooringevuld aanvraagformulier LO met Suwinet', status: 'Trechter', componenten: ['Formulier', 'Ketenvoorziening', 'Platform', 'Privacy'] },
  { code: 'TIO-246', naam: 'Rechtservice met advies op besluit (rood/groen/oranje)', status: 'Trechter', componenten: ['Architectuur', 'GZAC', 'Kernsysteem'] },
  { code: 'TIO-247', naam: 'Koppelvlak beslissen voor ALO', status: 'Trechter', componenten: ['Architectuur', 'GZAC', 'Kernsysteem'] },
  { code: 'TIO-248', naam: 'Geharmoniseerd wijzigingenformulier', status: 'Trechter', componenten: ['Architectuur', 'Formulier', 'GZAC', 'Kernsysteem'] },
  { code: 'TIO-249', naam: 'Automatisch besluit aanvraag BB bewindvoering en rechtshulp (BB pro)', status: 'Trechter', componenten: ['Architectuur', 'Formulier', 'GZAC', 'Kernsysteem'] },
  { code: 'TIO-250', naam: 'Afhandelproces BB met vaststelservices', status: 'Trechter', componenten: ['GZAC'] },
  { code: 'TIO-251', naam: 'Afhandelproces aanvraag IIT NUG', status: 'Trechter', componenten: ['Formulier', 'GZAC'] },
  { code: 'TIO-252', naam: 'Socrates vorderingen in IKO en portaal', status: 'Trechter', componenten: ['GZAC', 'Kernsysteem'] },
  { code: 'TIO-253', naam: 'Socates Diensten op IKO en portaal', status: 'Trechter', componenten: ['GZAC', 'Kernsysteem'] },
  { code: 'TIO-254', naam: 'CRM gegevens zoals telefoon en mail en voorkeuren in portaal', status: 'Trechter', componenten: ['NLPortal', 'Platform'] },
  { code: 'TIO-255', naam: 'Afhandelproces mutaties', status: 'Trechter', componenten: ['NLPortal', 'Platform'] },
  { code: 'TIO-256', naam: 'Koppelvlak wijzigingen Socrates', status: 'Trechter', componenten: ['Architectuur', 'GZAC', 'Kernsysteem'] },
  { code: 'TIO-257', naam: 'Documenten uit Socrates in IKO en portaal', status: 'Trechter', componenten: ['Architectuur', 'GZAC', 'Kernsysteem', 'NLPortal'] },
  { code: 'TIO-258', naam: 'Contactmomenten in MijnInkomen', status: 'Trechter', componenten: ['GZAC'] },
  { code: 'TIO-290', naam: 'UX-verbeteringen Release Junin', status: 'Klaar voor planning', release: 'Junin' },
  { code: 'TIO-306', naam: 'Stopflow formulieren', status: 'Trechter', componenten: ['Platform'] },
  { code: 'TIO-308', naam: 'Beleidsharmonisatie BB', status: 'Trechter' },
  { code: 'TIO-312', naam: 'ALO aanvraag voor Dak en Thuislozen', status: 'Trechter' },
  { code: 'TIO-313', naam: 'ALO aanvraag voor statushouders', status: 'Trechter' },
  { code: 'TIO-321', naam: 'Businessservice Vaststellen Inkomen herontwerp', status: 'Trechter', tertialen: ['T3 2026'], voortgang: 'Op schema', componenten: ['GZAC'], punten: 3, ouder: 'Doorontwikkeling digitalisering IO – ALO', toelichting: 'Deadline 1-1-2027. Prioriteit verhoogd, impact nog te bepalen.' },
];
