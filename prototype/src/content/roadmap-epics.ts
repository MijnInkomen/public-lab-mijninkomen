/**
 * Alle epics van de roadmap MijnInkomen (feedback Vincent 24 november: zet alle epics in de roadmap).
 * Bron: Roadmap MijnInkomen.xlsx van Vincent van Beek, tabblad "20260515 Roadmap MijnInkomen" (15 mei 2026).
 * Overgenomen zoals in de Excel. Alleen opgeschoond: regeleindes, "Hygiene" en "Hygiëne" samengevoegd,
 * ontwikkellijn 0.7 / 70% ALO heet "MijnInkomen 0.7" en 1 heet "MijnInkomen 1.0", "Fomulier" verbeterd,
 * en een lege status is "Roadmap". Features staan nog niet in de Excel; die volgen uit de Jira-export.
 * Dit bestand is gemaakt met een klein script uit de Excel. Komt er een nieuwe versie, maak het dan opnieuw.
 */
export type EpicStatus = 'Roadmap' | 'Analyse' | 'Ontwerp' | 'Realisatie' | 'Niet doen';
export type Tertiaal = 'T1 2026' | 'T2 2026' | 'T3 2026' | '2027' | 'Nog niet gepland';

export type Epic = {
  id: string;
  /** Ontwikkellijn uit de Excel: de rij in de roadmap */
  lijn: string;
  epic: string;
  status: EpicStatus;
  tertiaal: Tertiaal;
  /** "Prio 1" in de kolom Tertiaal */
  prio?: boolean;
  usecase?: string;
  type?: string;
  /** S, M, L, XL of NTB (nog te bepalen) */
  effort?: string;
  leverancier?: string;
  eigenaar?: string;
  toelichting?: string;
};

/** De tertialen als kolommen, van links naar rechts */
export const tertiaalKolommen: Tertiaal[] = ['T1 2026', 'T2 2026', 'T3 2026', '2027', 'Nog niet gepland'];
/** Het tertiaal van nu (september – december 2026) */
export const tertiaalNu: Tertiaal = 'T3 2026';
export const tertiaalPeriode: Record<Tertiaal, string> = {
  'T1 2026': 'januari – april 2026',
  'T2 2026': 'mei – augustus 2026',
  // Jaarplan 2027: T3 2026 loopt door tot half februari 2027 (PI-kalender Den Haag)
  'T3 2026': 'september 2026 – half februari 2027',
  '2027': 'heel 2027',
  'Nog niet gepland': 'nog geen tertiaal gekozen',
};

/** De ontwikkellijnen, in de volgorde van de Excel */
export const ontwikkellijnen: string[] = [
  "Hygiëne",
  "API's",
  "MijnInkomen 0.7",
  "Basis",
  "Xtra regelingen",
  "Baseline UT-DH",
  "MijnInkomen 1.0",
  "Participatiewet in Balans",
  "Architectuur",
  "Doorontwikkeling",
  "Inzicht en regie",
  "Wijzigingen",
  "Xtra processen",
  "Toegang",
  "Nog te bepalen",
];

export const epics: Epic[] = [
  { id: 'e01', lijn: 'Hygiëne', epic: 'Bugs en kleine wijzigingen', status: 'Ontwerp', tertiaal: 'T1 2026', usecase: 'UC2.1', type: 'Configuratie, implementatie', effort: 'S', leverancier: 'Ritense', eigenaar: 'Matthijs', toelichting: 'De inhoudelijke sturing op bugs en wijzigingsverzoeken dient te worden aangescherpt. Een actueel en volledig overzicht is te allen tijde vereist. Dit vormt een integraal onderdeel van de business-implementatie en de bijbehorende feedbackloop en nazorg.' },
  { id: 'e02', lijn: 'API\'s', epic: 'API roadmap 2026 vaststellen o.b.v. API strategie en usecases raadpleeg-API\'s.', status: 'Analyse', tertiaal: 'T1 2026', usecase: 'Generiek', type: 'Vooronderzoek', effort: 'NTB', leverancier: 'G4/W4', eigenaar: 'Selmar', toelichting: 'De API-roadmap 2026 wordt vastgesteld op basis van de API-strategie en de usecases voor raadpleeg-API\'s. Besluitvorming is afhankelijk van de nog te ontvangen API-strategie en de terugkoppeling op de ingediende raadpleeg-API-usecases.' },
  { id: 'e03', lijn: 'Hygiëne', epic: 'Valtimo 13 upgrade SD1', status: 'Ontwerp', tertiaal: 'T1 2026', usecase: 'Generiek', type: 'Feature', effort: 'M', leverancier: 'Ritense', eigenaar: 'Matthijs', toelichting: 'In T1 wordt een spike uitgevoerd ter bepaling van de benodigde effort. Afhankelijk van de uitkomst vindt realisatie plaats in de laatste sprint van T1 of aan het begin van T2.' },
  { id: 'e04', lijn: 'MijnInkomen 0.7', epic: 'Aansluiting HaalCentraal - bewoning', status: 'Realisatie', tertiaal: 'T1 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Ritense', eigenaar: 'Adnan', toelichting: 'De infrastructuur is gereed. De release wordt op een geschikt moment ingepland zodra dit is bepaald.' },
  { id: 'e05', lijn: 'Basis', epic: 'Geavanceerde autorisatiematrix (alle IO processen)', status: 'Realisatie', tertiaal: 'T1 2026', usecase: 'Generiek', type: 'Configuratie', effort: 'M', leverancier: 'Ritense', eigenaar: 'Adnan', toelichting: 'De oplevering is afgerond. In de volgende sprint wordt gestart met de testfase.' },
  { id: 'e06', lijn: 'Basis', epic: 'Printstraat geschikt maken voor SZW', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Feature', effort: 'M', leverancier: 'Platform', eigenaar: 'Selmar', toelichting: 'Over de oplossingsrichting is nog overleg gaande met het platform en DPZ. Voor tijdige levering in T2 dient het platform de benodigde onderdelen voor de zomer op te leveren.' },
  { id: 'e07', lijn: 'Basis', epic: 'Scanstraat aansluiten op GZAC', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Feature', effort: 'S', leverancier: 'Platform', eigenaar: 'Adnan Afstemmen met Utrechste architect Constantijn Masselink', toelichting: 'Dit betreft de verwerking van binnenkomende post en email en deze te koppelen aan de zaak. Prioritering door het platform is nog niet bevestigd. Voor realisatie in T2 is oplevering door het platform voor de zomer vereist.' },
  { id: 'e08', lijn: 'Xtra regelingen', epic: 'Basis afhandelproces als MVP voor bijzondere bijstand gebruikmakend van bestaande bouwblokken, géén nieuwe features.', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.2', type: 'Configuratie', effort: 'S', leverancier: 'Ritense', eigenaar: 'Michael Klaarbergen', toelichting: 'Een MVP-inrichting van het afhandelproces voor bijzondere bijstand, gebruikmakend van bestaande bouwblokken zonder nieuwe functionaliteit. Het proces omvat: ontvangst van het aanvraagformulier, opslag van alle velden in GBI, gebruik van generieke velden voor sturing, bronbevraging, informatieverzoek zonder koppeling met het kernsysteem, vastlegging van het besluit en vrije rapportage.' },
  { id: 'e09', lijn: 'Baseline UT-DH', epic: 'Geharmoniseerd aanvraagformulier BB overige kosten (allesbehalve Bewindvoering)', status: 'Analyse', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.2', type: 'Configuratie', effort: 'M', leverancier: 'Formulier', eigenaar: 'ntb', toelichting: 'Het formulier van gemeente Utrecht wordt als basis overgenomen. Prioritering hiervan bij het formulierenteam wordt een uitdaging en deze is randvoorwaardelijk voor de werking van het nieuwe afhandelingsproces.' },
  { id: 'e10', lijn: 'Hygiëne', epic: 'UC specificatie en testbasis en realisatie', status: 'Analyse', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Documentatie', effort: 'M', leverancier: 'Ritense', eigenaar: 'ntb', toelichting: 'Betreft het opstellen van use case-specificaties, testbasis en ontwerpbesluiten, deels met terugwerkende kracht. Er wordt onderzocht of AI-ondersteuning kan worden ingezet. Specificaties worden aangeleverd aan Ritense.' },
  { id: 'e11', lijn: 'Baseline UT-DH', epic: 'Gelijktrekken ALO formulier nav geharmoniseerde Utrecht aanpassingen', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Formulier', eigenaar: 'Rob', toelichting: 'Utrecht heeft bij livegang afwijkingen geïntroduceerd op het Haagse formulier. Deze worden eerst geharmoniseerd voordat verdere verbeteringen worden opgepakt.' },
  { id: 'e12', lijn: 'MijnInkomen 0.7', epic: 'Verbeterd aanvraagformulier LO (incl impact op GZAC contract en vaststelservices)', status: 'Analyse', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Configuratie', effort: 'M', leverancier: 'Formulier, Ritense', eigenaar: 'Rob', toelichting: 'Dit betreft een aanpassing van het aanvraagformulier in het kader van de bredere formulierwijziging voor Utrecht, inclusief de impact op het GZAC-contract en de vaststellervices.' },
  { id: 'e13', lijn: 'Baseline UT-DH', epic: 'Harmoniseren repositories Utrecht en Den Haag tot één MijnInkomen versie (NLPortal, GZAC)', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'Generiek', type: 'Feature', effort: 'M', leverancier: 'Ritense', eigenaar: 'Matthijs', toelichting: 'De repositories van Utrecht en Den Haag worden samengevoegd tot één gezamenlijke MijnInkomen-versie, waarbij zowel NLPortal als GZAC worden geharmoniseerd.' },
  { id: 'e14', lijn: 'MijnInkomen 0.7', epic: 'Koppelvlak behandelen: bronbevraging BRP, restcall in plaats van e-mail en overige verbeteringen (o.a. status IBAN)', status: 'Ontwerp', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'Feature', effort: 'M', leverancier: 'Wigo4it', eigenaar: 'Adnan', toelichting: 'Een aantal verbeteringen om het huidige gebruik van het koppelvlak Behandelen beter te ondersteunen: BRP-bronbevraging, een restcall ter vervanging van e-mail en overige optimalisaties zoals de IBAN-statusverwerking.' },
  { id: 'e15', lijn: 'MijnInkomen 0.7', epic: 'CBS rapportage en actualiseren klant GZAC of opvoeren dienst in Socrates', status: 'Analyse', tertiaal: 'T2 2026', prio: true, usecase: 'UC2.1', type: 'NTB', effort: 'NTB', leverancier: 'NTB', eigenaar: 'Paul', toelichting: 'Eerst een impactanalyse en keuze: klant-opvoer in GZAC actualiseren of de dienst in Socrates opvoeren. De impact van een werkwijze waarbij opvoer aan het einde van de behandeling plaatsvindt i.p.v. aan het begin, moet worden bepaald.' },
  { id: 'e16', lijn: 'MijnInkomen 0.7', epic: 'Volledig koppelvlak behandelen Socrates voor ALO', status: 'Ontwerp', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Ritense', toelichting: 'Afhankelijk van de impactanalyse rondom timing van klant-/dienstopvoer in Socrates. Zodra de dienst is aangemaakt, worden alle gegevens ingevuld en wordt de scheiding tussen behandeling en levering doorgevoerd.' },
  { id: 'e17', lijn: 'MijnInkomen 1.0', epic: 'Vereenvoudigde aanvraag zonder a priori bewijslast in slim formulier', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'M', leverancier: 'Formulier', toelichting: 'Gestart wordt met een vooronderzoek voordat verdere stappen worden gezet.' },
  { id: 'e18', lijn: 'Participatiewet in Balans', epic: 'Participatiewet in Balans: Verkorte aanvraagprocedure voor terugkeerders', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'M', leverancier: 'Formulieren', eigenaar: 'Paul', toelichting: 'Terug naar de analysefase; eerdere pogingen tot een alomvattende oplossing zijn nog niet geslaagd. Wordt mogelijk gecombineerd met de vereenvoudigde aanvraag van gemeente Utrecht.' },
  { id: 'e19', lijn: 'Baseline UT-DH', epic: 'Geharmoniseerd aanvraagformulier BB Bewindvoering voor professionals', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.2', type: 'Configuratie', effort: 'S', leverancier: 'Formulier', toelichting: 'Het formulier van gemeente Utrecht wordt als basis overgenomen.' },
  { id: 'e20', lijn: 'Baseline UT-DH', epic: 'Geharmoniseerd wijzigingsformulier BB', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.4', type: 'Configuratie', effort: 'S', leverancier: 'Formulier', toelichting: 'Petra heeft de Haagse wensen uitgewerkt. Samen met een eventueel bestaand Utrecht-formulier vormt dit de basis voor een geharmoniseerd ontwerp.' },
  { id: 'e21', lijn: 'MijnInkomen 0.7', epic: 'Uitbreiding ALO (formulier) met routering naar werk inclusief partner', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Formulier, Ritense?', toelichting: 'Betreft aanpassingen in het formulier waar nodig. Daarnaast wordt onderzocht of GZAC een signaal naar Werk kan afgeven.' },
  { id: 'e22', lijn: 'Xtra regelingen', epic: 'Basis afhandelproces als MVP voor aanvraag BBZ', status: 'Ontwerp', tertiaal: 'T2 2026', usecase: 'UC2.1.1', type: 'Implementatie', effort: 'S', leverancier: 'Ritense', toelichting: 'MVP-inrichting van het afhandelproces voor BBZ-aanvragen, gebruikmakend van bestaande bouwblokken. Dit is een versimpeling van het huidige proces.' },
  { id: 'e23', lijn: 'Architectuur', epic: 'Documenten/brieven systeem', status: 'Roadmap', tertiaal: 'T2 2026', usecase: 'Generiek', type: 'Component', effort: 'NTB', leverancier: 'CIO', toelichting: 'In T2 wordt uitsluitend het vooronderzoek opgeleverd. Hier wordt gekeken naar eventuele vervanging van SmartDocs en DocSys waar we niet tevreden over zijn.' },
  { id: 'e24', lijn: 'Participatiewet in Balans', epic: 'Participatiewet in Balans: Herziende vaststelling inkomen', status: 'Roadmap', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Ritense', toelichting: 'Betreft aanpassingen op vaststellen Inkomen om te voldoen aan de Participatiewet in Balans.' },
  { id: 'e25', lijn: 'Xtra regelingen', epic: 'Batchoutput in GZAC voor scriptverwerking in Socrates (oa BB pro en IIT)', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.2', type: 'Feature', effort: 'M', leverancier: 'Ritense', toelichting: 'Socrates verwacht een lijst als input. Onderzocht wordt of dit via een export kan worden opgelost, als vervanging van de huidige scriptverwerking. Ritense brengt scenario\'s in kaart; hierover wordt ook het gesprek met Socrates aangegaan.' },
  { id: 'e26', lijn: 'Basis', epic: 'Aansluiting HaalCentraal', status: 'Ontwerp', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S?', leverancier: 'Ritense', toelichting: 'SUWI-net wordt vervangen door HaalCentraal. Het certificaat is beschikbaar. Nog te valideren of HaalCentraal alle benodigde gegevens bevat.' },
  { id: 'e27', lijn: 'Basis', epic: 'Plugin: Naam nummer controle op IBAN', status: 'Roadmap', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Feature', effort: 'M', leverancier: 'Platform', toelichting: 'Maykin ontwikkelt een plugin waarmee de automatische IBAN-controle in het formulier wordt gefaciliteerd.' },
  { id: 'e28', lijn: 'Hygiëne', epic: 'Aanpassingen tbv BIO/ENSIA audit', status: 'Roadmap', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Feature', effort: 'NTB', leverancier: 'Platform', toelichting: 'Generiek op te pakken. Oplevering vóór oktober. Aanbeveling: onderzoek de mogelijkheden via OTEL/LDV.' },
  { id: 'e29', lijn: 'MijnInkomen 1.0', epic: 'Geharmoniseerd BBZ afhandelproces inclusief refactoring', status: 'Niet doen', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'L', leverancier: 'Ritense', toelichting: 'De effort is te hoog in verhouding tot het volume. Advies: niet oppakken.' },
  { id: 'e30', lijn: 'MijnInkomen 1.0', epic: 'Afhandelproces voor bijzondere doelgroepen met aanvullende vaststelservices', status: 'Niet doen', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'M', leverancier: 'Ritense', toelichting: 'De effort is te hoog in verhouding tot het volume. Advies: niet oppakken.' },
  { id: 'e31', lijn: 'MijnInkomen 1.0', epic: 'Vooringevulde aanvraag ALO met DKD', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'Feature', effort: 'M', leverancier: 'Formulier', toelichting: 'het mag iig. Er is een plugin. Is er al een gemeente die dit toepast?' },
  { id: 'e32', lijn: 'MijnInkomen 1.0', epic: 'Rechtservice met advies op besluiten (rood, oranje, groen spoor) die we integreren in GZAC', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'NTB', effort: 'NTB', leverancier: 'NTB', toelichting: 'Groot deel zit al in de vaststelservices. Wigo4it is hiermee bezig. Moet externe DMN aanroepen. experiment: beslisboom door AI laten uitvoeren' },
  { id: 'e33', lijn: 'MijnInkomen 1.0', epic: 'Afhandelproces voor bijzondere doelgroepen met aanvullende vaststelservices', status: 'Niet doen', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'M', leverancier: 'Ritense' },
  { id: 'e34', lijn: 'MijnInkomen 1.0', epic: 'Koppelvlak beslissen in Socrates zodat het besluit in GZAC definitief is (incl. mandaten)', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'Feature', effort: 'XL', leverancier: 'Wigo4it', toelichting: 'exacte betekenis van het koppelvlak moet duidelijk worden let op het verschil tussen koppelvlak en notificatie. Wijzigingen in de referteperiode (behandeltermijn) staan er ook nog niet in' },
  { id: 'e35', lijn: 'Baseline UT-DH', epic: 'Geharmoniseerd wijzigingsformulier LO', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.4', type: 'Configuratie', effort: 'L', leverancier: 'Formulier', toelichting: 'Er is ook fine tuning van het formulier voor nodig' },
  { id: 'e36', lijn: 'Basis', epic: 'DigiD Partner', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC5.1', type: 'Feature', effort: 'NTB', leverancier: 'Platform' },
  { id: 'e37', lijn: 'Basis', epic: 'DigiD Bewindvoerder', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC5.2', type: 'Feature', effort: 'NTB', leverancier: 'Platform' },
  { id: 'e38', lijn: 'Basis', epic: 'Controle op naam / IBAN in aanvraagformulier ALO', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Formulieren', toelichting: 'Die is er inmiddels wel. Er is wel 4-ogen-principe voor nodig' },
  { id: 'e39', lijn: 'Doorontwikkeling', epic: 'BB Pro', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.2', type: 'Configuratie', effort: 'L', leverancier: 'Ritense, Wigo4IT', toelichting: 'Hiervoor is de feature batch output nodig, deze wordt opgepakt in T2.' },
  { id: 'e40', lijn: 'Doorontwikkeling', epic: 'Afhandelproces BB inclusief aanvullende vaststelservices (Basisproces gelijktrekken met ALO)', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.2', type: 'Implementatie', effort: 'M', leverancier: 'Ritense' },
  { id: 'e41', lijn: 'Doorontwikkeling', epic: 'Afhandelproces aanvraag IIT NUG inclusief aanvullende vaststelservices', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.2', type: 'Implementatie', effort: 'S', leverancier: 'Ritense' },
  { id: 'e42', lijn: 'Doorontwikkeling', epic: 'Draagkrachtberekening (eigen bijdrage voor BB als vaststelservice)', status: 'Roadmap', tertiaal: 'T2 2026', usecase: 'UC2.2', type: 'Configuratie, feature', effort: 'M', leverancier: 'Ritense' },
  { id: 'e43', lijn: 'Inzicht en regie', epic: 'Socrates Vorderingen raadpleeg API aansluiten op IKO/NLPortal', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC3.1' },
  { id: 'e44', lijn: 'Inzicht en regie', epic: 'Socrates Diensten raadpleeg API aansluiten op IKO/NLPortal', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC3.1' },
  { id: 'e45', lijn: 'Inzicht en regie', epic: 'CRM gegevens zoals telefoon en mail en voorkeuren in portaal', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC5.3', type: 'Feature', effort: 'NTB', leverancier: 'Platform' },
  { id: 'e46', lijn: 'Wijzigingen', epic: 'Generiek afhandelproces als MVP voor andere mutaties', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.4', type: 'Implementatie', effort: 'S', leverancier: 'Ritense' },
  { id: 'e47', lijn: 'Xtra regelingen', epic: 'Basis afhandelproces als MVP voor bijzondere doelgroepen', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.1.1', type: 'Implementatie', effort: 'S', leverancier: 'Ritense' },
  { id: 'e48', lijn: 'Xtra regelingen', epic: 'Generiek afhandelproces als MVP voor andere regelingen', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.?', type: 'Implementatie', effort: 'S', leverancier: 'Ritense' },
  { id: 'e49', lijn: 'Xtra regelingen', epic: 'Aanvraagformulier BB geschikt maken voor IIT en TCZG', status: 'Roadmap', tertiaal: 'T3 2026', usecase: 'UC2.2', type: 'Implementatie', effort: 'S', leverancier: 'Formulier' },
  { id: 'e50', lijn: 'Inzicht en regie', epic: 'Documenten API aansluiten op IKO', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC3.2' },
  { id: 'e51', lijn: 'Inzicht en regie', epic: 'Socrates persoonlijke gegevens in datalaag als enabler voor pro-actieve dienstverlening (bijv. notificaties in burgerportaal)', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC4.1' },
  { id: 'e52', lijn: 'Wijzigingen', epic: 'Vanuit extern systeem (Socrates) een zaak starten in GZAC (indien info van burger nodig is)', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.3', type: 'Feature', leverancier: 'Ritense' },
  { id: 'e53', lijn: 'Wijzigingen', epic: 'Afhandelproces wijzigingen LO met toets door vaststelservice op delta', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.4' },
  { id: 'e54', lijn: 'Wijzigingen', epic: 'Afhandelproces wijzigingen BB met toets door vaststelservice op delta', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.4', type: 'Configuratie' },
  { id: 'e55', lijn: 'Wijzigingen', epic: 'Koppelvlak wijzigingen in Socrates', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.4', type: 'Feature', leverancier: 'Wigo4it' },
  { id: 'e56', lijn: 'Xtra processen', epic: 'Heronderzoek zaken', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.5' },
  { id: 'e57', lijn: 'Xtra processen', epic: 'Initieren van verleningen bestaande regeling', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.6', type: 'Feature', leverancier: 'Ritense' },
  { id: 'e58', lijn: 'Xtra processen', epic: 'Afhandelproces beeindiging als uitbreiding op wijzingen', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.7' },
  { id: 'e59', lijn: 'Hygiëne', epic: 'GBI koppelvlak aanvragen toepassen op ALO formulier', status: 'Roadmap', tertiaal: '2027', usecase: 'UC2.1', type: 'Configuratie', effort: 'L', leverancier: 'Formulier, Ritense', toelichting: 'eerst verloopstekker in GZAC (zie volgende regel)? Anders moet het formulier aangepakt worden. Is er al een gemeente die een GBI-aanvraagformulier heeft?' },
  { id: 'e60', lijn: 'Hygiëne', epic: 'Transformator OpenFormulieren GBI koppelvlak aanvragen toepassen op ALO formulier', status: 'Roadmap', tertiaal: '2027', usecase: 'UC2.1', type: 'Configuratie', effort: 'L', leverancier: 'Formulier, Ritense', toelichting: 'eerst verloopstekker in GZAC? Anders moet het formulier aangepakt worden. Is er al een gemeente die een GBI-aanvraagformulier heeft?' },
  { id: 'e61', lijn: 'Toegang', epic: 'Adviestool voor de burger voor alle regelingen die gebruik maakt van de rechtservice', status: 'Roadmap', tertiaal: '2027', usecase: 'UC1.1', type: 'NTB', effort: 'NTB', leverancier: 'NTB' },
  { id: 'e62', lijn: 'Nog te bepalen', epic: 'Tweestatussen migranten', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.1', type: 'NTB', effort: 'NTB', leverancier: 'NTB' },
  { id: 'e63', lijn: 'Participatiewet in Balans', epic: 'Participatiewet in balans: Vakantietoeslag', status: 'Roadmap', tertiaal: 'Nog niet gepland', usecase: 'UC2.1', type: 'NTB', effort: 'NTB', leverancier: 'NTB' },
  { id: 'e64', lijn: 'MijnInkomen 0.7', epic: 'Informatieverzoek harmoniseren', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Configuratie', effort: 'S', leverancier: 'Ritense' },
  { id: 'e65', lijn: 'MijnInkomen 0.7', epic: 'Verbeteringen NL Portal t.b.v. gebruikerservaring', status: 'Analyse', tertiaal: 'T2 2026', usecase: 'UC2.1', type: 'Feature', effort: 'M', leverancier: 'Platform' },
];
