import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Nederlandstalige versie van de gidsen (2026-12-19), naar het model van de-guides.ts.
 * Lezers: houders van een Nederlands of Belgisch paspoort — beide zonder voorwaarde op de
 * visa-waiverlijst (NZeTA, geen visum) en beide op de eGate-lijst (bron: nzeta-eligibility.md).
 * ⚠️ Cijfers komen uit F (data/facts.ts). Niet zelf in de tekst typen.
 * ⚠️ Verblijf: 3 maanden per binnenkomst (6 maanden geldt alleen voor Britse paspoorten).
 */

/* Controledatum van de pagina's uit pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 november 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Aanpassen als F verandert */
const DECISION = "72 uur";
const ADDED = "2026-11-15";

const INZ_NZETA = {
  label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
  url: "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/",
};
const INZ_WAIVER = {
  label: "Immigration New Zealand — Visa Waiver Visitor Visa",
  url: "https://www.immigration.govt.nz/visas/visa-waiver-visitor-visa/",
};
const INZ_WAIVER_LIST = {
  label: "Immigration New Zealand — Visa waiver countries and territories",
  url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
};
const APP_STORE = {
  label: "Apple App Store — NZeTA (Ministry of Business, Innovation and Employment)",
  url: "https://apps.apple.com/nz/app/nzeta/id1470900142",
};

export const nlGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "benodigde-documenten",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Benodigde documenten",
    title: "Wat u nodig hebt voor de NZeTA-aanvraag",
    description:
      "Een geldig paspoort, een foto van uw gezicht, een e-mailadres en een betaalkaart. Waaraan de foto moet voldoen en welke vragen u verder krijgt.",
    related: ["nzeta-aanvragen", "geldigheid-paspoort", "kinderen-en-babys", "behandeltijd"],
    blocks: [
      { p: `De NZeTA-aanvraag is kort. Voor de meeste reizigers volstaat het om deze vier dingen bij de hand te hebben.` },
      {
        p: `Nederlandse en Belgische paspoorten staan zonder voorwaarde op de officiële lijst van landen en gebieden met visumvrijstelling. Met een van deze paspoorten vraagt u een NZeTA aan, geen visum.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "De vier belangrijkste dingen" },
      {
        ul: [
          `Een paspoort dat geldig is voor uw reis — de reistoestemming is eraan gekoppeld.`,
          `Een foto van uw gezicht, die tijdens de aanvraag wordt gemaakt.`,
          `Een e-mailadres dat u ook onderweg kunt raadplegen.`,
          `Een creditcard of debetkaart voor de betaling.`,
        ],
      },
      { h2: "Over de foto" },
      {
        p: `De app maakt de foto rechtstreeks. Kijk recht in de camera, zorg voor gelijkmatig licht, zet hoed en zonnebril af en kies een rustige achtergrond. Vermijd vooral schaduwen op uw gezicht.`,
      },
      { h2: "Vragen die u moet beantwoorden" },
      {
        ul: [
          `Strafrechtelijke veroordelingen, ook als die lang geleden zijn.`,
          `Of u ooit uit een land bent uitgezet of de toegang tot een land is geweigerd.`,
          `Het doel van uw reis en — voor cruisepassagiers — het schip.`,
        ],
      },
      {
        note: `Antwoord naar waarheid. Een antwoord dat gecontroleerd moet worden, vertraagt de beslissing. Een onjuist antwoord kan daarentegen tot een weigering leiden en gevolgen hebben voor latere aanvragen.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "status-controleren",
    enSlug: "status-check",
    added: ADDED,
    nav: "Status controleren",
    title: "Zo controleert u de status van uw NZeTA",
    description:
      "Waar de bevestiging naartoe wordt gestuurd, hoe u een bestaande NZeTA controleert en wat u doet als de e-mail niet aankomt.",
    related: ["behandeltijd", "officiele-website", "geldigheid", "nzeta-geweigerd"],
    blocks: [
      {
        p: `De beslissing wordt per e-mail verstuurd naar het adres dat u in de aanvraag hebt opgegeven. U hoeft niets af te drukken — de reistoestemming is elektronisch aan uw paspoort gekoppeld.`,
      },
      { h2: "Als de e-mail niet is aangekomen" },
      {
        ul: [
          `Kijk eerst in uw map met spam of ongewenste e-mail.`,
          `Controleer of het adres dat u in de aanvraag hebt ingevuld een tikfout bevat.`,
          `Immigration New Zealand heeft een eigen pagina om de status op te vragen: nzeta.immigration.govt.nz/check-status.`,
          `Wacht de volledige behandeltijd af voordat u ervan uitgaat dat er iets is misgegaan.`,
        ],
      },
      { h2: "Een oudere NZeTA controleren" },
      {
        p: `Hebt u de aanvraag meer dan ${F.validYears} jaar geleden ingediend, dan is de NZeTA verlopen. Weet u niet zeker of de uwe nog geldig is, controleer dat dan het veiligst via het officiële kanaal van Immigration New Zealand — niet via een externe website die om uw paspoortnummer vraagt.`,
      },
      {
        note: `Let goed op waar u uw paspoortgegevens invult. De enige echte kanalen zijn immigration.govt.nz en de officiële app.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "zes-maanden-in-twaalf-maanden",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} maanden in 12 maanden`,
    title: `De regel die uw verblijf echt begrenst: ${F.stayMaxInTwelveMonths} maanden in 12 maanden`,
    description: `${F.stayMonths} maanden per binnenkomst is niet het hele verhaal: in totaal mag u maximaal ${F.stayMaxInTwelveMonths} maanden binnen 12 maanden in Nieuw-Zeeland doorbrengen, ongeacht het aantal reizen.`,
    related: ["verblijfsduur", "vertrekken-en-terugkeren", "verblijf-verlengen", "nzeta-of-visum"],
    blocks: [
      {
        p: `Veel reisgidsen stoppen bij „${F.stayMonths} maanden per binnenkomst”. Dat klopt, maar het is niet de grens waarop reizigers in de praktijk vastlopen. Immigration New Zealand begrenst ook de totale duur: u mag Nieuw-Zeeland binnen ${2 * F.stayMaxInTwelveMonths} maanden maximaal ${F.stayMaxInTwelveMonths} maanden bezoeken.`,
      },
      { h2: "Waarom er twee getallen zijn" },
      {
        p: `De grens per binnenkomst bepaalt hoe lang één verblijf mag duren: met een Nederlands of Belgisch paspoort ${F.stayMonths} maanden (de ${F.stayUkMonths} maanden gelden alleen voor Britse paspoorten). De regel „${F.stayMaxInTwelveMonths} maanden in ${2 * F.stayMaxInTwelveMonths}” bepaalt hoeveel van het jaar u in totaal in het land mag doorbrengen. Aan beide grenzen moet u zich houden.`,
      },
      { h2: "Wat dit in de praktijk betekent" },
      {
        ul: [
          `Twee afzonderlijke verblijven van elk ${F.stayMonths} maanden in één jaar brengen u op de bovengrens van ${F.stayMaxInTwelveMonths} maanden.`,
          `De periode is voortschrijdend, geen kalenderjaar — er wordt teruggerekend vanaf de dag waarop u wilt binnenkomen.`,
        ],
      },
      { h2: `Als u uw ${F.stayMaxInTwelveMonths} maanden al hebt opgebruikt` },
      {
        p: `Immigration New Zealand is hier duidelijk over: wie binnen 12 maanden al ${F.stayMaxInTwelveMonths} maanden in Nieuw-Zeeland heeft verbleven, moet vóór de reis een bezoekersvisum (Visitor Visa) aanvragen. Met de NZeTA reizen is dan geen optie, en de beslissing valt voordat u aan boord gaat.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Een goedgekeurde NZeTA heft deze regel niet op. Ze staat u toe om te reizen; ze bevestigt niet dat u uw tegoed van ${F.stayMaxInTwelveMonths} maanden nog niet hebt opgebruikt.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "vertrekken-en-terugkeren",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Vertrekken en terugkeren",
    title: `Beginnen uw ${F.stayMonths} maanden opnieuw als u kort het land verlaat?`,
    description: `Een uitstapje naar Australië en terug levert u geen nieuwe ${F.stayMonths} maanden op. Wat opnieuw begint, wat niet, en waarom herhaalde binnenkomsten vragen oproepen.`,
    related: ["zes-maanden-in-twaalf-maanden", "verblijfsduur", "verblijf-verlengen", "geldigheid-paspoort"],
    blocks: [
      {
        p: `Bij visumvrij reizen naar Nieuw-Zeeland wordt dit punt vaak verkeerd begrepen. Het korte antwoord is: nee. Een uitstapje naar Australië of een eiland in de Stille Oceaan, gevolgd door een terugkeer, geeft u geen nieuwe ${F.stayMonths} maanden.`,
      },
      { h2: "Wat opnieuw begint en wat niet" },
      {
        ul: [
          `De termijn per binnenkomst begint wel opnieuw — elke nieuwe binnenkomst is een nieuw verblijf van maximaal ${F.stayMonths} maanden.`,
          `De totale grens niet — het blijft bij maximaal ${F.stayMaxInTwelveMonths} maanden binnen ${2 * F.stayMaxInTwelveMonths} maanden.`,
          `Uw NZeTA verandert in geen geval: die is ${F.validYears} jaar geldig en voor meerdere binnenkomsten.`,
        ],
      },
      {
        p: `Uitreizen levert dus geen nieuwe tijd op. Het verdeelt alleen de tijd die u al hebt over meerdere verblijven. Hebt u 4 van uw ${F.stayMaxInTwelveMonths} maanden gebruikt, dan blijven er na vertrek en terugkeer nog 2 over.`,
      },
      { h2: "Het patroon telt net zo zwaar als de optelsom" },
      {
        p: `Grensambtenaren bekijken uw reisgedrag als geheel, niet elke binnenkomst afzonderlijk. Wie elke drie maanden voor drie dagen het land uit gaat en de rest van het jaar in Nieuw-Zeeland doorbrengt, woont daar — wat de stempels ook zeggen. Houd rekening met vragen over uw banden met Nederland of België, over uw werk en over hoe u een lang verblijf bekostigt.`,
      },
      { h2: "Wat u bij terugkeer bij u moet hebben" },
      {
        ul: [
          `Uw ticket voor de doorreis of terugreis.`,
          `Bewijs van voldoende middelen — ${F.fundsPerMonth} per maand, of ${F.fundsPerMonthPrepaid} per maand als uw accommodatie al is betaald.`,
          `Iets wat aantoont dat u teruggaat: een baan, een huurcontract, een inschrijving bij een opleiding, familieverplichtingen.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Vraagt uw plan echt om meer dan ${F.stayMaxInTwelveMonths} maanden per jaar, vraag dan vóór de reis een bezoekersvisum aan in plaats van te vertrouwen op herhaalde binnenkomsten.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "verblijf-verlengen",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Verblijf verlengen",
    title: "Kunt u een visumvrij verblijf in Nieuw-Zeeland verlengen?",
    description:
      "De NZeTA zelf kan niet worden verlengd. Wel kunt u vanuit Nieuw-Zeeland een bezoekersvisum aanvragen — en daarbij komt het aan op het tijdstip.",
    related: ["zes-maanden-in-twaalf-maanden", "verblijfsduur", "nzeta-of-visum", "medische-behandeling"],
    blocks: [
      {
        p: `De NZeTA is geen visum en kent geen verlengingsprocedure. Uw reistoestemming, die ${F.validYears} jaar geldig is, gaat over de toestemming om aan boord te gaan — niet over de toestemming om langer te blijven. Wie langer wil blijven dan het visumvrije verblijf toestaat, heeft een andere verblijfsstatus nodig: een bezoekersvisum (Visitor Visa).`,
      },
      { h2: "Vraag het aan voordat uw verblijf afloopt" },
      {
        p: `Een aanvraag die u indient terwijl u nog rechtmatig in Nieuw-Zeeland verblijft, wordt heel anders behandeld dan een aanvraag na afloop van uw toegestane verblijf. Zodra u de termijn overschrijdt, verblijft u onrechtmatig in het land. Dat heeft gevolgen voor toekomstige aanvragen in Nieuw-Zeeland en kan ook in andere landen gevolgen hebben. Laat de datum niet verstrijken terwijl u nog twijfelt.`,
      },
      { h2: `De bovengrens van ${F.stayMaxInTwelveMonths} maanden blijft gelden` },
      {
        p: `Ook een bezoekersvisum valt onder de totale grens voor bezoekers. Volgens de richtlijnen van Immigration New Zealand mogen bezoekers maximaal ${F.stayMaxInTwelveMonths} maanden binnen ${2 * F.stayMaxInTwelveMonths} maanden in Nieuw-Zeeland zijn; een langer verblijf moet apart worden onderbouwd.`,
      },
      { h2: "Wat een bezoekersvisum vraagt en de NZeTA niet" },
      {
        ul: [
          `Bewijs van voldoende middelen voor de volledige verlengde periode.`,
          `Een reden voor het langere verblijf die past bij een bezoek.`,
          `Bewijs dat u weer vertrekt — banden met uw thuisland.`,
          `In sommige gevallen medische documenten of bewijs van goed gedrag.`,
        ],
      },
      { h2: "Wat een verlenging u niet geeft" },
      {
        ul: [
          `Het recht om voor een Nieuw-Zeelandse werkgever te werken.`,
          `Onbeperkt studeren — als bezoeker is een opleiding beperkt tot ${F.studyMonthsInTwelveMonths} maanden binnen ${2 * F.stayMaxInTwelveMonths} maanden.`,
          `Een verblijfsrecht (Residence) of een weg daarnaartoe.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Aanvragen worden uitsluitend bij Immigration New Zealand ingediend. Geen enkele derde partij kan een verblijf voor u verlengen, en geen betaalde dienst versnelt de beslissing.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "geldigheid-paspoort",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Geldigheid paspoort",
    title: "Hoe lang moet uw paspoort nog geldig zijn voor Nieuw-Zeeland?",
    description: `Uw paspoort moet nog minstens ${F.passportValidityMonths} maanden na uw geplande vertrek uit Nieuw-Zeeland geldig zijn — niet vanaf aankomst. Een nieuw paspoort maakt de NZeTA ongeldig.`,
    related: ["geldigheid", "dubbele-nationaliteit", "kinderen-en-babys", "verblijfsduur"],
    blocks: [
      {
        p: `Immigration New Zealand eist dat uw paspoort nog minstens ${F.passportValidityMonths} maanden geldig is na de datum waarop u Nieuw-Zeeland wilt verlaten. Lees dat nauwkeurig: er wordt gerekend vanaf vertrek, niet vanaf aankomst. Een paspoort dat vier maanden na de landing verloopt, kan toch onvoldoende zijn als u drie maanden blijft.`,
      },
      { h2: "Reken vanaf het einde van de reis" },
      {
        ul: [
          `Neem uw geplande vertrekdatum uit Nieuw-Zeeland.`,
          `Tel daar ${F.passportValidityMonths} maanden bij op.`,
          `Op die datum moet uw paspoort nog geldig zijn.`,
        ],
      },
      { h2: "Nieuw paspoort betekent nieuwe NZeTA" },
      {
        p: `De NZeTA is elektronisch gekoppeld aan het paspoort waarmee u de aanvraag hebt gedaan. Vernieuwt u uw paspoort, dan gaat de reistoestemming niet over op het nieuwe — ook al zouden de ${F.validYears} jaar eigenlijk nog niet verstreken zijn. U moet vóór de reis een nieuwe aanvragen.`,
      },
      { h2: "Reis met het paspoort waarmee u hebt aangevraagd" },
      {
        p: `Hebt u meer dan één nationaliteit, dan moet het paspoort dat u bij het inchecken laat zien het paspoort zijn waaraan uw NZeTA is gekoppeld. Laat u het andere paspoort zien, dan vindt het systeem geen reistoestemming en kunt u niet aan boord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Beschadigde paspoorten zijn een risico op zich. Een pagina met persoonsgegevens die door water is beschadigd of is ingescheurd, kan worden afgewezen, ook als de vervaldatum klopt, en de chip is in de NZeTA-app mogelijk niet uit te lezen.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "douanevrijstellingen",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Douanevrijstellingen",
    title: "Douanevrijstellingen in Nieuw-Zeeland: goederen, alcohol, tabak en contant geld",
    description: `Goederen boven ${F.customsGoodsAllowance}, meer dan ${F.customsCigarettes} sigaretten en contant geld vanaf ${F.customsCashThreshold} moet u bij aankomst aangeven.`,
    related: ["biobeveiliging", "aankomstverklaring", "medicijnen", "geld-en-fooien"],
    blocks: [
      {
        p: `Douane en biobeveiliging zijn twee afzonderlijke controles met eigen regels. Biobeveiliging gaat over alles wat de natuur van Nieuw-Zeeland kan schaden; de douane over heffingen, GST en verboden goederen. U kunt de ene controle passeren en bij de andere worden tegengehouden.`,
      },
      { h2: "In het buitenland gekochte goederen" },
      {
        p: `Goederen met een totale waarde van meer dan ${F.customsGoodsAllowance} die u in het buitenland hebt verworven of belastingvrij hebt gekocht, moet u aangeven — geschenken inbegrepen. Medereizigers kunnen hun vrijstellingen niet samenvoegen tot een groter bedrag.`,
      },
      { h2: "Alcohol en tabak" },
      {
        ul: [
          `De vrijstellingen voor alcohol en tabak gelden pas vanaf ${F.customsAlcoholAgeMin} jaar.`,
          `Alcohol: meer dan ${F.customsSpiritsBottles} flessen sterke drank (elk tot 1,125 liter) en ${F.customsWineBeerLitres} liter wijn of bier moet u aangeven.`,
          `Tabak: meer dan ${F.customsCigarettes} sigaretten of ${F.customsCigarettes} gram tabaksproducten moet u aangeven.`,
        ],
      },
      { h2: "Contant geld" },
      {
        p: `Wie ${F.customsCashThreshold} of meer bij zich heeft — of de tegenwaarde in een andere valuta —, moet dat aangeven. Daaronder vallen ook reischeques, bankcheques en postwissels, niet alleen bankbiljetten. De aangifte zelf is geen probleem; haar achterwege laten wel.`,
      },
      { h2: "Wat een fout kost" },
      {
        p: `Een onjuiste of onvolledige aangifte kost u ter plekke ${F.biosecurityInstantFine} — hetzelfde bedrag als bij niet-aangegeven risicogoederen voor de biobeveiliging.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Taxfree-aankopen onderweg naar Nieuw-Zeeland tellen ook mee voor de vrijstelling voor goederen. Dat u ze na de beveiligingscontrole hebt gekocht, verandert daar niets aan.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicijnen",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medicijnen meenemen",
    title: "Receptgeneesmiddelen meenemen naar Nieuw-Zeeland",
    description: `Toegestaan is een voorraad receptgeneesmiddelen voor maximaal ${F.medsMonthsPrescription} maanden, bij middelen die onder de opiumwetgeving vallen slechts ${F.medsMonthsControlled} maand. Voor beide zijn bewijsstukken en aangifte nodig.`,
    related: ["douanevrijstellingen", "aankomstverklaring", "medische-zorg", "vloeistoffen-handbagage"],
    blocks: [
      {
        p: `Nieuw-Zeeland beschouwt medicijnen voor eigen gebruik als invoer, en de regels hangen af van het soort medicijn. Een fout op dit punt is een van de weinige manieren waarop een probleemloze aankomst verandert in een lang gesprek aan de grens.`,
      },
      { h2: "De twee grenzen" },
      {
        ul: [
          `Receptgeneesmiddelen: een voorraad voor maximaal ${F.medsMonthsPrescription} maanden.`,
          `Orale anticonceptie: een voorraad voor maximaal ${F.medsMonthsContraceptive} maanden.`,
          `Medicijnen die tegelijk verdovende middelen zijn (controlled drugs): een voorraad voor slechts ${F.medsMonthsControlled} maand.`,
        ],
      },
      {
        p: `Bij de verdovende middelen wordt het lastig. Sterke pijnstillers, sommige ADHD-medicijnen en sommige slaapmiddelen vallen eronder, ook als ze thuis heel gewoon worden voorgeschreven.`,
      },
      { h2: "Wat u bij u moet hebben" },
      {
        ul: [
          `Een kopie van het recept of een brief van uw arts waaruit blijkt dat u met het medicijn wordt behandeld.`,
          `Het medicijn in de originele, geëtiketteerde verpakking — niet in een pillendoos.`,
          `Bij verdovende middelen moet de brief de naam en de sterkte van het medicijn vermelden.`,
        ],
      },
      { h2: "Aangeven" },
      {
        p: `Medicijnen geeft u op in de New Zealand Traveller Declaration. Verdovende middelen moeten worden aangegeven. De aangifte is geen probleem; aankomen met een niet-aangegeven verdovend middel wel.`,
      },
      {
        source: {
          label: "Ministry of Health / Medsafe — Bringing medicines into New Zealand",
          url: "https://www.health.govt.nz/regulation-legislation/medicines-control/bringing-medicines-into-new-zealand",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Medicines",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/medicines",
        },
      },
      {
        note: `Duurt uw reis langer dan de toegestane hoeveelheid reikt, regel de behandeling dan in Nieuw-Zeeland in plaats van meer mee te nemen. Wat boven de toegestane hoeveelheid uitgaat, geldt als invoer en niet meer als eigen gebruik.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruise",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Cruise",
    title: "Cruisepassagiers hebben een NZeTA nodig — ongeacht hun nationaliteit",
    description:
      "Bij aankomst per cruiseschip speelt de lijst van visumvrije landen geen rol: elke passagier heeft een NZeTA nodig, ook baby's.",
    related: ["geldigheid", "kinderen-en-babys", "nzeta-aanvragen", "aankomstverklaring"],
    blocks: [
      {
        p: `Deze regel werkt anders dan veel mensen verwachten. Bij vliegreizen is de NZeTA alleen bedoeld voor paspoorten uit visumvrije landen. Bij cruises geldt ze voor iedereen — welk paspoort u ook hebt. Voor u als houder van een Nederlands of Belgisch paspoort verandert er in de praktijk niets: u hebt in beide gevallen een NZeTA nodig.`,
      },
      { h2: "Waarom het anders is" },
      {
        p: `Een cruiseschip doet binnen enkele dagen meerdere havens aan. In plaats van elke passagier in elke haven afzonderlijk te controleren, eist Nieuw-Zeeland de reistoestemming vooraf van alle passagiers en handelt het de aankomst van het schip als geheel af.`,
      },
      { h2: "Wat dit in de praktijk betekent" },
      {
        ul: [
          `Elke passagier heeft een eigen NZeTA nodig, ook baby's.`,
          `Nationaliteit geeft geen vrijstelling — de lijst van visumvrije landen is hier niet de maatstaf.`,
          `Vraag de NZeTA aan voordat u aan boord gaat, niet pas in de eerste Nieuw-Zeelandse haven.`,
        ],
      },
      { h2: "Vertrouw niet op de rederij" },
      {
        p: `Sommige rederijen herinneren hun gasten eraan, andere niet — de verantwoordelijkheid ligt hoe dan ook bij u. Aan het begin van een cruise niet aan boord worden toegelaten is erger dan een weigering op het vliegveld, want het schip vertrekt zonder u.`,
      },
      { source: INZ_NZETA },
      {
        note: `De reistoestemming is ${F.validYears} jaar geldig. Eén aanvraag dekt dus ook latere cruises in die periode — zolang u nog hetzelfde paspoort hebt.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-geweigerd",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA geweigerd",
    title: "Wat er gebeurt als uw NZeTA wordt geweigerd",
    description:
      "Een geweigerde NZeTA is niet het einde van de reis. Een nieuwe aanvraag met dezelfde gegevens verandert het resultaat echter niet. Wat de volgende stap is.",
    related: ["behandeltijd", "nzeta-of-visum", "status-controleren", "veelgemaakte-fouten"],
    blocks: [
      {
        p: `De meeste NZeTA-aanvragen worden automatisch goedgekeurd. Wordt een aanvraag niet goedgekeurd, dan wordt ze ofwel doorgestuurd voor handmatige beoordeling — dat duurt gewoon langer — ofwel geweigerd. Dat zijn twee verschillende dingen, en ze vragen om een verschillende reactie.`,
      },
      { h2: "Stel eerst vast in welke situatie u zit" },
      {
        ul: [
          `Nog in behandeling: de beslissing duurt doorgaans ${DECISION}, soms langer. Wacht af in plaats van opnieuw aan te vragen.`,
          `Geweigerd: uw aanvraag is beoordeeld en afgewezen. Nog een NZeTA met dezelfde gegevens leidt tot hetzelfde resultaat.`,
        ],
      },
      { h2: "Waarom NZeTA's worden geweigerd" },
      {
        ul: [
          `Uw paspoort valt niet onder de visumvrijstelling.`,
          `De ingevulde gegevens komen niet overeen met het paspoort.`,
          `Vragen over strafrechtelijke veroordelingen of uw immigratieverleden die een volledige beoordeling vereisen.`,
          `U hebt uw tegoed aan bezoekerstijd al opgebruikt.`,
        ],
      },
      { h2: "Wat u in plaats daarvan kunt doen" },
      {
        p: `Gaat het om een invoerfout, dan is het gerechtvaardigd om die te corrigeren en opnieuw aan te vragen. Komt de NZeTA voor u niet in aanmerking, dan loopt de weg via een bezoekersvisum — een uitgebreidere aanvraag die door een medewerker wordt beoordeeld. Dien niet de ene NZeTA-aanvraag na de andere in in de hoop op een ander resultaat: dat patroon wordt zelf onderdeel van uw dossier.`,
      },
      { h2: "Laat het niet door derden „oplossen”" },
      {
        p: `Geen enkele tussenpersoon heeft invloed op de beslissing, en niemand kan namens u bezwaar maken. Aanvragen worden uitsluitend bij Immigration New Zealand ingediend: ${F.feeApp} in de app of ${F.feeWeb} via de website.`,
      },
      { source: INZ_NZETA },
      {
        note: `Ook een goedgekeurde NZeTA garandeert geen toegang. Daarover beslist de grensautoriteit bij aankomst, en een weigering aan de grens is iets anders dan een geweigerde NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dubbele-nationaliteit",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dubbele nationaliteit",
    title: "Dubbele nationaliteit: met welk paspoort vraagt u de NZeTA aan?",
    description:
      "De NZeTA is gekoppeld aan precies één paspoort, en met dat paspoort moet u reizen. Een tweede nationaliteit is geen probleem — het verkeerde paspoort bij het inchecken wel.",
    related: ["geldigheid-paspoort", "geldigheid", "veelgemaakte-fouten", "nzeta-aanvragen"],
    blocks: [
      {
        p: `De regel is kort: de NZeTA is elektronisch gekoppeld aan het paspoort waarmee u de aanvraag hebt gedaan, en met precies dat paspoort moet u reizen. Al het andere volgt daaruit.`,
      },
      { h2: "Welk paspoort u kiest" },
      {
        ul: [
          `Het moet een paspoort zijn van een land of gebied met visumvrijstelling — anders is de NZeTA met dat document niet mogelijk. Nederlandse en Belgische paspoorten voldoen daaraan.`,
          `Komt maar één van uw paspoorten in aanmerking, neem dan dat paspoort.`,
          `Komen beide in aanmerking, neem dan het paspoort dat u daadwerkelijk bij u hebt en bij het inchecken laat zien.`,
        ],
      },
      { h2: "Waar het misgaat" },
      {
        p: `De luchtvaartmaatschappij vergelijkt het paspoort in uw hand met het register. Is de NZeTA aan uw andere paspoort gekoppeld, dan vindt het systeem niets — en precies daarop gaat het personeel bij de incheckbalie af.`,
      },
      { h2: "Als u een van de paspoorten vernieuwt" },
      {
        p: `Een nieuw paspoort betekent een nieuwe NZeTA, ook al zou de reistoestemming anders ${F.validYears} jaar geldig zijn. Dat geldt voor het paspoort waaraan de NZeTA is gekoppeld.`,
      },
      { h2: "Nieuw-Zeelandse nationaliteit" },
      {
        p: `Is een van uw nationaliteiten de Nieuw-Zeelandse, dan reist u met het Nieuw-Zeelandse paspoort en hebt u helemaal geen NZeTA nodig. Een aanvraag met uw andere paspoort verandert daar niets aan.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "kinderen-en-babys",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Kinderen en baby's",
    title: "Hebben kinderen en baby's een eigen NZeTA nodig?",
    description:
      "Ja. Iedere reiziger heeft een NZeTA op eigen naam nodig — ook baby's die op schoot bij een ouder vliegen en geen eigen stoel hebben.",
    related: ["kosten", "benodigde-documenten", "geldigheid-paspoort", "cruise"],
    blocks: [
      {
        p: `Ja — iedere reiziger heeft er een nodig, ook baby's. Er bestaat geen gezinsaanvraag, en een kind kan niet worden bijgeschreven op de reistoestemming van een ouder. Ieder heeft een eigen paspoort en dus ook een eigen NZeTA.`,
      },
      { h2: "Dit geldt ook voor" },
      {
        ul: [
          `Baby's die op schoot bij een ouder vliegen zonder eigen stoel.`,
          `Kinderen die op de boeking van de ouders staan, maar een eigen paspoort hebben.`,
          `Cruisepassagiers van elke leeftijd.`,
        ],
      },
      { h2: "Aanvragen voor een kind" },
      {
        ul: [
          `Gebruik de paspoortgegevens van het kind, niet die van een ouder.`,
          `De eisen voor de foto gelden ook voor kinderen — let er bij baby's extra op.`,
          `Elke aanvraag kost ${F.feeApp} in de app of ${F.feeWeb} via de website, plus de heffing van ${F.ivl} waar die van toepassing is.`,
        ],
      },
      { h2: "Reken voor het hele gezin" },
      {
        p: `Een gezin van vier dient vier afzonderlijke aanvragen in en betaalt vier keer de heffing. Wie elke aanvraag via de app doet, bespaart per persoon het verschil tussen ${F.feeApp} en ${F.feeWeb} — en dat loopt op.`,
      },
      { h2: "Kinderpaspoorten verlopen eerder" },
      {
        p: `Kinderpaspoorten worden voor kortere periodes afgegeven dan paspoorten voor volwassenen. Een NZeTA is ${F.validYears} jaar geldig, maar het paspoort van een kind kan eerder verlopen — en dan is ook de NZeTA niet meer bruikbaar. Controleer de vervaldatum voordat u ervan uitgaat dat de reistoestemming van vorig jaar ook de reis van dit jaar dekt.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australische-burgers-en-ingezetenen",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Woonachtig in Australië",
    title: "Australische burgers hebben geen NZeTA nodig, permanente ingezetenen wel",
    description:
      "Australische burgers hebben voor Nieuw-Zeeland geen visum en geen NZeTA nodig. Wie alleen een permanente verblijfsstatus in Australië heeft, moet er vóór vertrek een aanvragen.",
    related: ["dubbele-nationaliteit", "wat-is-de-nzeta", "nzeta-aanvragen", "welke-reistoestemming"],
    blocks: [
      {
        p: `Deze pagina is voor u van belang als u in Australië woont of naast de Nederlandse of Belgische ook de Australische nationaliteit hebt. Nieuw-Zeeland behandelt het Australische staatsburgerschap en de Australische permanente verblijfsstatus (Permanent Residence) verschillend — dat moet u weten voordat u boekt.`,
      },
      { h2: "Als u Australisch staatsburger bent" },
      {
        p: `U hebt geen visum en geen NZeTA nodig. Immigration New Zealand rekent Australische staatsburgers tot de reizigers die geen van beide nodig hebben. U reist wel met uw Australische paspoort en vult zoals iedereen de aankomstverklaring in. Hebt u ook een Nederlands of Belgisch paspoort, dan hangt het ervan af met welk paspoort u reist — zie de pagina over dubbele nationaliteit.`,
      },
      { h2: "Als u in Australië een permanente verblijfsstatus hebt" },
      {
        p: `U hebt een NZeTA nodig. Een permanente verblijfsstatus in Australië geeft niet hetzelfde recht op toegang als het staatsburgerschap, en luchtvaartmaatschappijen controleren vóór het instappen of de reistoestemming er is. Met uw Nederlandse of Belgische paspoort vraagt u haar aan zoals elke andere reiziger — vóór de reis, niet op het vliegveld.`,
      },
      {
        note: `Een Australisch visum is niet hetzelfde als een Australische permanente verblijfsstatus. Weet u niet zeker wat u hebt, controleer dan de toekenningsbrief (grant letter) van het Department of Home Affairs voordat u erop vertrouwt.`,
      },
      { h2: "Doorreis naar Australië" },
      {
        p: `Reist u via Nieuw-Zeeland naar of vanuit Australië, dan hebt u voor de toegang tot Australië een geldig visum van de Australische overheid nodig. Nieuw-Zeeland geeft dat niet af, en de NZeTA vervangt het niet.`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── medical-treatment ── */
  {
    slug: "medische-behandeling",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Medische behandeling",
    title: "Voor een medische behandeling naar Nieuw-Zeeland? De NZeTA volstaat niet",
    description:
      "Is een medische behandeling het doel van de reis, dan vereist Immigration New Zealand een Medical Treatment Visitor Visa. De NZeTA dekt dat niet.",
    related: ["medische-zorg", "nzeta-of-visum", "verblijf-verlengen", "medicijnen"],
    blocks: [
      {
        p: `Een NZeTA dekt gewone bezoeken — vakantie, familiebezoek, zakelijke afspraken. Wie speciaal reist om zich te laten behandelen, valt onder andere regels.`,
      },
      { h2: "Wat in plaats daarvan nodig is" },
      {
        p: `Immigration New Zealand verwijst reizigers die voor een medische behandeling komen naar het Medical Treatment Visitor Visa. Dat is een visumaanvraag met eigen eisen, niet iets waarvoor u de NZeTA kunt gebruiken.`,
      },
      { h2: "Als u tijdens de reis ziek wordt" },
      {
        p: `Dat is een andere situatie. Een behandeling voor iets wat tijdens uw bezoek gebeurt, is niet hetzelfde als een reis met als doel behandeling. Moet u daardoor langer blijven dan uw verblijf toestaat, dan gaat het om een verlenging — en die kaart u het best aan voordat uw huidige verblijf afloopt.`,
      },
      {
        note: `Het openbare gezondheidsstelsel van Nieuw-Zeeland dekt de meeste bezoekers niet. Sluit vóór vertrek een reisverzekering met dekking voor medische kosten af, ongeacht de reden van uw reis.`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── nzeta-or-visitor-visa ── */
  {
    slug: "nzeta-of-visum",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA of visum?",
    title: "NZeTA of bezoekersvisum: wat hebt u echt nodig?",
    description: `De NZeTA dekt korte bezoeken met een paspoort uit een visumvrij land. Langere verblijven, werk, studie langer dan ${F.studyMonthsInTwelveMonths} maanden en medische behandeling vereisen een visum.`,
    related: ["wat-is-de-nzeta", "verblijfsduur", "werken-en-studeren", "medische-behandeling"],
    blocks: [
      {
        p: `De meeste reizigers hoeven maar twee vragen te beantwoorden: valt mijn paspoort onder de visumvrijstelling, en past mijn reis binnen een bezoekersverblijf? Is het antwoord twee keer ja, dan is de NZeTA de juiste weg. Nederlandse en Belgische paspoorten staan zonder voorwaarde op de officiële lijst van landen met visumvrijstelling — voor u draait het dus om de tweede vraag.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Een NZeTA volstaat als" },
      {
        ul: [
          `U een paspoort hebt van een land of gebied met visumvrijstelling.`,
          `U per verblijf maximaal ${F.stayMonths} maanden blijft (de ${F.stayUkMonths} maanden gelden alleen voor reizigers met een Brits paspoort).`,
          `U niet werkt en een opleiding niet langer dan ${F.studyMonthsInTwelveMonths} maanden duurt.`,
        ],
      },
      { h2: "U hebt in plaats daarvan een bezoekersvisum nodig als" },
      {
        ul: [
          `Uw paspoort niet op de lijst van visumvrije landen staat.`,
          `U langer wilt blijven dan de visumvrijstelling toestaat.`,
          `U de afgelopen 12 maanden al ${F.stayMaxInTwelveMonths} maanden in het land bent geweest.`,
          `U reist voor een medische behandeling.`,
          `U overstapt op een andere luchthaven dan Auckland.`,
        ],
      },
      { h2: "Het prijsverschil is groot" },
      {
        p: `Een NZeTA kost ${F.feeApp} via de officiële app plus de heffing van ${F.ivl}, samen dus ${F.totalApp}. Een bezoekersvisum kost aanzienlijk meer en wordt trager beslist. Nog een reden om vóór het betalen na te gaan wat voor u geldt.`,
      },
      {
        note: `Immigration New Zealand biedt een controlehulpmiddel dat deze vraag voor uw paspoort en uw reis precies beantwoordt. Gebruik dat in plaats van conclusies te trekken uit een samenvatting — ook uit deze.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (Engelse pages-guides.ts · gecontroleerd 15 November 2026) ── */
  {
    slug: "veelgemaakte-fouten",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Veelgemaakte fouten",
    title: "Veelgemaakte fouten bij de NZeTA — en hoe u ze voorkomt",
    description:
      "Verkeerd paspoort, afwijkende gegevens, te late aanvraag, vergeten NZTD: fouten die u het instappen kunnen kosten, telkens op basis van officiële informatie.",
    related: ["nzeta-aanvragen", "dubbele-nationaliteit", "aankomstverklaring", "nzeta-app"],
    blocks: [
      {
        p: `Elk van de volgende punten is gebaseerd op wat Immigration New Zealand en de Nieuw-Zeelandse douane (New Zealand Customs) publiceren. De meeste zijn eenvoudig te voorkomen als u ze vóór de aanvraag kent.`,
      },
      { h2: "1. De NZeTA aanvragen met een ander paspoort" },
      {
        p: `Volgens Immigration New Zealand moet u de NZeTA aanvragen met een paspoort, en wel met hetzelfde paspoort waarmee u reist. Hebt u meer dan één paspoort, vraag haar dan aan met het paspoort dat u bij het inchecken laat zien.`,
      },
      { h2: "2. Gegevens die niet bij het paspoort passen" },
      {
        p: `De gegevens in uw NZeTA moeten altijd overeenkomen met die in het paspoort waarmee u naar Nieuw-Zeeland reist. Vergelijk naam, paspoortnummer en data vóór het verzenden met het paspoort zelf.`,
      },
      { h2: "3. Te kort voor vertrek aanvragen" },
      {
        p: `Immigration New Zealand vraagt u ${DECISION} in te plannen. De beoordeling kan volgens eigen opgave tot 3 dagen duren, en langer als er nader moet worden gecontroleerd. Vraag de NZeTA ruim vóór vertrek aan.`,
      },
      { h2: "4. Ervan uitgaan dat één aanvraag voor het hele gezin geldt" },
      {
        p: `Op de website is voor elke meereizende persoon een eigen aanvraag nodig. In de officiële app kunt u NZeTA's voor maximaal 10 personen tegelijk aanvragen.`,
      },
      { h2: "5. Zonder bevestiging inchecken" },
      {
        p: `Volgens Immigration New Zealand moet u de bevestigingsmail van uw NZeTA bij het inchecken bij de hand hebben. Bewaar die zo dat u haar op het vliegveld kunt openen.`,
      },
      { h2: "6. Een niet-officieel kanaal gebruiken" },
      {
        p: `Immigration New Zealand raadt aan de NZeTA aan te vragen via de officiële website of de officiële app. De adressen van beide kanalen vindt u op onze pagina over de officiële website en app.`,
      },
      { h2: "7. De New Zealand Traveller Declaration vergeten" },
      {
        p: `De NZeTA en de New Zealand Traveller Declaration (NZTD) zijn twee afzonderlijke dingen. Volgens New Zealand Customs moet iedereen die Nieuw-Zeeland binnenkomt een NZTD invullen.`,
      },
      { h2: "8. Een transit verwarren met een tussenstop" },
      {
        ul: [
          `Een transit via Nieuw-Zeeland is alleen mogelijk via Auckland International Airport.`,
          `U moet in de transitzone van de luchthaven blijven.`,
          `U mag maximaal 24 uur in transit blijven. Wie langer dan 24 uur moet blijven, is geen transitpassagier.`,
        ],
      },
      { h2: "9. De grens van 12 maanden uit het oog verliezen" },
      {
        p: `Volgens Immigration New Zealand mag u binnen 12 maanden maximaal ${F.stayMaxInTwelveMonths} maanden in Nieuw-Zeeland zijn. Tel dus uw eerdere verblijven bij elkaar op voordat u de volgende reis plant. Daarnaast moet u over minstens ${F.fundsPerMonth} per maand beschikken, of ${F.fundsPerMonthPrepaid} per maand als uw accommodatie al is betaald.`,
      },
      {
        note: `Twijfelt u of een van deze punten op uw reis van toepassing is, kijk dan vóór vertrek op de NZeTA-pagina van Immigration New Zealand.`,
      },
      { source: INZ_NZETA },
      {
        source: {
          label: "New Zealand Customs Service — Travel by air",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air",
        },
      },
    ],
  },

  /* ── nzeta-app ── */
  {
    slug: "nzeta-app",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "De NZeTA-app",
    title: "De officiële NZeTA-app: wat ze kan en wie ze uitgeeft",
    description:
      "De gratis NZeTA-app is van het Nieuw-Zeelandse ministerie MBIE. Voor iOS en Android, tot 10 personen per betaling, goedkoper dan de website.",
    related: ["nzeta-aanvragen", "officiele-website", "kinderen-en-babys", "veelgemaakte-fouten"],
    blocks: [
      {
        p: `Immigration New Zealand biedt twee manieren om een NZeTA aan te vragen: de website en de mobiele app. De app wordt uitgegeven door het Nieuw-Zeelandse Ministry of Business, Innovation and Employment (MBIE), dat haar omschrijft als de gratis, officiële app van de Nieuw-Zeelandse overheid.`,
      },
      { h2: "Waar u haar vindt" },
      {
        ul: [
          `Apple App Store (iOS): vermeld als NZeTA, ontwikkelaar Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): ontwikkelaar Ministry Of Business, Innovation & Employment, pakketnaam nz.govt.mbie.eta.`,
          `Links naar beide stores staan op de NZeTA-pagina van Immigration New Zealand.`,
        ],
      },
      {
        p: `Het downloaden is gratis. De aanvraag en de betaling van de kosten, inclusief de International Visitor Conservation and Tourism Levy (IVL), regelt u in de app.`,
      },
      { h2: "Wat de app kan" },
      {
        ul: [
          `Ze scant uw paspoort en neemt zo uw gegevens over.`,
          `Ze scant uw creditcard of debetkaart voor de betaling.`,
          `U kunt tot 10 NZeTA's voor uw gezin of groep in één betaling aanvragen en betalen.`,
          `MBIE noemt de app de snelste weg naar de NZeTA; de aanvraag zou minder dan 5 minuten duren.`,
        ],
      },
      { h2: "Waarom de app in plaats van de website" },
      {
        p: `Volgens Immigration New Zealand is de app goedkoper dan de website, en kunt u ermee voor maximaal 10 personen tegelijk aanvragen. Op de website heeft elke persoon een eigen aanvraag nodig. Immigration New Zealand vermeldt de prijs als „vanaf ${F.feeApp}”.`,
      },
      { h2: "Nieuwe functies volgens MBIE" },
      {
        ul: [
          `Versie 1.6.0 (26 oktober 2025): sinds 3 november 2025 kunnen reizigers uit China en uit landen van het Pacific Islands Forum met een geldig Australisch visum een NZeTA aanvragen voor de reis van Australië naar Nieuw-Zeeland.`,
          `Versie 1.7.8: het scherm voor het vastleggen van de paspoortgegevens is verbeterd, en er is meer informatie over hoe Immigration New Zealand gegevens verzamelt en bewaart, in het bijzonder biometrische gegevens.`,
        ],
      },
      {
        note: `De status van een aanvraag kunt u controleren op de pagina van Immigration New Zealand onder nzeta.immigration.govt.nz/check-status.`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "Google Play — NZeTA (Ministry Of Business, Innovation & Employment)",
          url: "https://play.google.com/store/apps/details?id=nz.govt.mbie.eta",
        },
      },
    ],
  },

  /* ── official-website ── */
  {
    slug: "officiele-website",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Officiële website",
    title: "De officiële NZeTA-website en -app: zo herkent u ze",
    description:
      "Twee officiële wegen naar de NZeTA: de website van Immigration New Zealand en de app ervan. Op welke adressen u moet letten en welke pagina's officieel zijn.",
    related: ["nzeta-aanvragen", "nzeta-app", "status-controleren", "aankomstverklaring"],
    blocks: [
      {
        p: `Immigration New Zealand raadt aan de NZeTA aan te vragen via de officiële website of de officiële app. Op deze pagina staan de adressen van die kanalen, zodat u kunt controleren waar u zich bevindt voordat u paspoort- of kaartgegevens invult.`,
      },
      { h2: "De officiële kanalen" },
      {
        ul: [
          `Informatie: immigration.govt.nz — de NZeTA-pagina linkt naar het aanvraagformulier en naar de app.`,
          `Aanvraagformulier: nzeta.immigration.govt.nz`,
          `Status opvragen: nzeta.immigration.govt.nz/check-status`,
          `App: NZeTA, ontwikkelaar Ministry of Business, Innovation and Employment in de App Store, pakket nz.govt.mbie.eta op Google Play.`,
        ],
      },
      { h2: "De officiële prijs" },
      {
        p: `Immigration New Zealand vermeldt de prijs als „vanaf ${F.feeApp}” en wijst erop dat de app goedkoper is dan de website. Hoe aanvraagkosten en heffing zijn opgebouwd, leest u op onze pagina over de kosten.`,
      },
      { h2: "Andere officiële pagina's voor uw reis" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Volgens New Zealand Customs moet iedereen die Nieuw-Zeeland binnenkomt een verklaring indienen, en het indienen is gratis.`,
      },
      {
        note: `Deze website is een onafhankelijke gids. Ze neemt geen aanvragen of betalingen in ontvangst. NZeTA-aanvragen worden uitsluitend ingediend via de hierboven genoemde officiële website en app.`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
    ],
  },

  /* ── news ── */
  {
    slug: "nieuws",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Nieuws",
    title: "Nieuws over de NZeTA en de grens: gedateerde wijzigingen uit officiële bronnen",
    description:
      "Wijzigingen aan de NZeTA, de eGates en het vervoer van en naar luchthavens die bezoekers in Nieuw-Zeeland raken — telkens met datum en officiële bron.",
    related: ["egate-nieuw-zeeland", "wat-is-de-nzeta", "openbaar-vervoer", "nzeta-app"],
    blocks: [
      {
        p: `Hier staan wijzigingen die wij hebben bevestigd op officiële pagina's van de Nieuw-Zeelandse overheid en de vervoersbedrijven, de nieuwste eerst. De lijst is niet volledig: alleen wat wij op een officiële pagina konden bevestigen, wordt opgenomen.`,
      },
      { h2: "23 november 2026 — Christchurch Metro accepteert geen Metrocards en geen contant geld meer" },
      {
        p: `In de Metro-bussen in Christchurch worden Metrocards en contant geld nog geaccepteerd. Volgens Christchurch Airport worden ze echter op 23 november 2026 afgeschaft. Vanaf die datum kunt u ritten met Metro niet meer met een Metrocard of contant betalen. Metro gebruikt voor betalingen en tickets inmiddels Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Tot september 2027 — eGates worden vervangen" },
      {
        p: `New Zealand Customs vervangt tot september 2027 landelijk de eGates en wijst erop dat dit tot langere wachttijden dan normaal kan leiden. Wie in die periode vertrekt, moet volgens de douane beslist extra tijd inplannen voor vertrek en douaneafhandeling.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 november 2025 — NZeTA voor onderdanen van China en het Pacific Islands Forum bij reizen vanuit Australië" },
      {
        p: `Onderdanen van China of van een land van het Pacific Islands Forum die met een geldig Australisch visum van Australië naar Nieuw-Zeeland reizen, kunnen een NZeTA aanvragen. Volgens de release notes van MBIE bij versie 1.6.0 van de NZeTA-app geldt dat voor reizen vanaf 3 november 2025. Welke Australische visa in aanmerking komen, bepaalt Immigration New Zealand; controleer dat vóór de aanvraag op de NZeTA-pagina. Voor reizigers met een Nederlands of Belgisch paspoort verandert hierdoor niets.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 oktober 2025 — eGates voor 11 extra landen en gebieden" },
      {
        p: `De douane heeft de eGates opengesteld voor paspoorthouders uit Argentinië, Brazilië, Chili, Mexico, Hongkong, Maleisië, Taiwan, Thailand, de Filipijnen, de Seychellen en San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mei 2025 — eGates voor 11 extra landen en gebieden" },
      {
        p: `De douane heeft Andorra, IJsland, Liechtenstein, Monaco, Noorwegen, Vaticaanstad, Macau, Oman, Koeweit, Bahrein en de Verenigde Arabische Emiraten aan de eGate-lijst toegevoegd.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 september 2024 — eGates voor alle 27 EU-lidstaten" },
      {
        p: `Sinds 23 september 2024 kunnen houders van een elektronisch paspoort uit alle 27 lidstaten van de Europese Unie — dus ook uit Nederland en België — de Nieuw-Zeelandse eGates gebruiken bij aankomst en vertrek.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 mei 2024 — Minimumleeftijd voor eGates verlaagd van 12 naar ${F.egateMinAge} jaar` },
      {
        p: `De douane heeft de minimumleeftijd voor de eGates verlaagd van 12 naar ${F.egateMinAge} jaar en de gates opengesteld voor zes extra landen.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for 10-year-olds and six more countries",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-10-year-olds-and-six-more-countries",
        },
      },
    ],
  },
];
