import { FACTS as F, type LangContent } from "./_schema";
import { NL_PRACTICAL } from "./nl-practical";

/* F.decisionTypical ("72 hours") in het Nederlands. Als F wijzigt, ook hier aanpassen. */
const DECISION = "72 uur"; // = F.decisionTypical

/*
 * Nederlands (/nl/). Lezers = houders van een Nederlands of Belgisch paspoort.
 *
 * Beide landen staan zonder voorwaarde op de officiële lijst van visumvrije landen
 * (nzeta-eligibility.md) → NZeTA volstaat, geen visum.
 * Verblijf: 3 maanden per binnenkomst (6 maanden geldt alleen voor Britse paspoorten),
 * maximaal 6 maanden binnen 12 maanden.
 * Bedragen altijd uit F (data/facts.ts), nooit letterlijk.
 */
export const nl: LangContent = {
  code: "nl",
  htmlLang: "nl",
  label: "Nederlands",
  audience: "Reizigers met een Nederlands of Belgisch paspoort",
  siteName: "NZeTA Gids",
  tagline: "De reistoestemming voor Nieuw-Zeeland, stap voor stap uitgelegd",
  homeTitle: `NZeTA voor Nederlanders en Belgen: ${F.totalApp} in totaal, ${F.validYears} jaar geldig`,
  homeDescription: `Nederlandstalige gids over de NZeTA: aanvraagkosten ${F.feeApp} plus heffing ${F.ivl}, samen ${F.totalApp}. ${F.validYears} jaar geldig, verblijf tot ${F.stayMonths} maanden per binnenkomst.`,
  homeLead: `Met een Nederlands of Belgisch paspoort heeft u voor Nieuw-Zeeland geen visum nodig, maar wel een NZeTA. Beide landen staan zonder voorwaarden op de officiële lijst van visumvrije landen. De NZeTA kost ${F.feeApp} via de officiële app, plus de heffing van ${F.ivl} — samen ${F.totalApp}. Het besluit volgt doorgaans binnen ${DECISION}.`,
  officialLinkLabel: "Aanvragen op de officiële website van Nieuw-Zeeland",
  sticky: {
    title: `NZeTA aanvragen — ${F.totalApp} inclusief heffing`,
    sub: "Officiële app en website van Immigration New Zealand · onafhankelijke gids",
    button: "Nu aanvragen",
  },
  disclaimer:
    "Dit is een onafhankelijke gids. Wij zijn niet verbonden aan de Nieuw-Zeelandse overheid, nemen geen aanvragen in behandeling en rekenen geen kosten.",
  ui: {
    updated: "Bijgewerkt",
    pages: "Alle onderwerpen",
    backToTop: "Naar boven",
    languages: "Taal",
    years: "jaar geldig",
    monthsPerEntry: "maanden per binnenkomst",
    decision: "Besluit meestal binnen",
    faq: "Veelgestelde vragen",
  },
  pages: [
    {
      slug: "wat-is-de-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Wat is de NZeTA",
      title: "Wat is de NZeTA? Een reistoestemming, geen visum",
      description:
        "De NZeTA is een voorafgaande toestemming voor visumvrije paspoorten. Wat ze dekt, wie ze nodig heeft en wat ze uitdrukkelijk niet is.",
      blocks: [
        {
          p: `De New Zealand Electronic Travel Authority (NZeTA) is een toestemming die u vóór vertrek moet hebben. Ze geldt voor reizigers met een paspoort van een visumvrij land — Nederland en België staan zonder voorwaarden op die lijst — en daarnaast voor cruisepassagiers en voor transit via Auckland.`,
        },
        { h2: "Het is geen visum" },
        {
          p: `Dat is het belangrijkste punt. Met de NZeTA mag u aan boord gaan en zich bij aankomst melden. Of u het land daadwerkelijk in mag, beslist de grensautoriteit in Nieuw-Zeeland, niet de NZeTA.`,
        },
        {
          ul: [
            `Ze is elektronisch aan uw paspoort gekoppeld — er hoeft niets te worden afgedrukt.`,
            `Ze is ${F.validYears} jaar geldig en voor meerdere binnenkomsten.`,
            `Ze staat een verblijf toe van maximaal ${F.stayMonths} maanden per binnenkomst.`,
          ],
        },
        {
          note: `Zes maanden verblijf geldt alleen voor Britse paspoorten. Met een Nederlands of Belgisch paspoort is het ${F.stayMonths} maanden — ook als u elders iets anders leest.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "kosten",
      enSlug: "cost",
      nav: "Kosten",
      title: `Wat kost de NZeTA? ${F.totalApp} — in twee delen`,
      description: `De aanvraagkosten bedragen ${F.feeApp} in de officiële app (${F.feeWeb} via de browser). Daar komt de heffing IVL van ${F.ivl} bij.`,
      blocks: [
        {
          p: `De prijs wordt vaak verkeerd weergegeven, omdat ze uit twee delen bestaat en per aanvraagkanaal verschilt.`,
        },
        { h2: "De twee onderdelen" },
        {
          ul: [
            `Aanvraagkosten: ${F.feeApp} via de officiële app, ${F.feeWeb} via de website.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Samen: ${F.totalApp} via de app, ${F.totalWeb} via de website.`,
          ],
        },
        { h2: "Waarom andere sites meer vragen" },
        {
          p: `Commerciële bemiddelaars vullen hetzelfde formulier in en rekenen daar servicekosten bovenop. Zij beslissen niet over de aanvraag en kunnen die ook niet versnellen. In beide gevallen neemt dezelfde instantie het besluit.`,
        },
        {
          note: `De app is goedkoper dan de aanvraag via de browser. Dat is geen korting van een bureau, maar het officiële prijsverschil.`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "verblijfsduur",
      enSlug: "length-of-stay",
      nav: "Verblijfsduur",
      title: `Hoe lang mag u met een NZeTA blijven? ${F.stayMonths} maanden`,
      description: `Met een Nederlands of Belgisch paspoort is dat maximaal ${F.stayMonths} maanden per binnenkomst — en hooguit ${F.stayMaxInTwelveMonths} maanden binnen 12 maanden.`,
      blocks: [
        {
          p: `Per binnenkomst mag u maximaal ${F.stayMonths} maanden blijven. Daarachter zit echter een tweede grens die veel reizigers over het hoofd zien.`,
        },
        { h2: `Hooguit ${F.stayMaxInTwelveMonths} maanden binnen 12 maanden` },
        {
          p: `Nieuw-Zeeland rekent terug vanaf de geplande vertrekdatum. Binnen die periode van 12 maanden mag u in totaal niet langer dan ${F.stayMaxInTwelveMonths} maanden in het land zijn geweest. Meermaals vertrekken en terugkeren heft die grens niet op.`,
        },
        { h2: "Wat de grensautoriteit verder wil zien" },
        {
          ul: [
            `Een paspoort dat bij vertrek nog minstens ${F.passportValidityMonths} maanden geldig is.`,
            `Een bewijs van doorreis of terugreis.`,
            `Voldoende middelen voor uw verblijf: ongeveer ${F.fundsPerMonth} per maand, of ${F.fundsPerMonthPrepaid} als uw accommodatie al betaald is.`,
          ],
        },
        {
          note: `De geldigheid van het paspoort wordt gerekend vanaf de geplande vertrekdatum, niet vanaf de dag van aankomst.`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "werken-en-studeren",
      enSlug: "work-and-study",
      nav: "Werken en studeren",
      title: `Mag u werken met een NZeTA? Nee — studeren tot ${F.studyMonthsInTwelveMonths} maanden wel`,
      description: `Een verblijf als bezoeker staat cursussen tot ${F.studyMonthsInTwelveMonths} maanden toe. Werken is niet toegestaan, en dat begrip is ruimer dan velen denken.`,
      blocks: [
        {
          p: `Met de NZeTA komt u als bezoeker het land in. De voorwaarden voor een bezoekersverblijf bepalen wat u daar mag doen — en die zijn strikt.`,
        },
        { h2: "Werken is niet toegestaan" },
        {
          p: `Dat geldt ook als de werkzaamheden kort zijn, onbetaald lijken of worden vergoed door een werkgever buiten Nieuw-Zeeland. Als verdienen deel uitmaakt van het reisdoel, heeft u een werkvisum nodig.`,
        },
        { h2: `Studeren tot ${F.studyMonthsInTwelveMonths} maanden` },
        {
          p: `Korte cursussen zijn mogelijk. De grens ligt bij ${F.studyMonthsInTwelveMonths} maanden onderwijs binnen 12 maanden. Voor langere opleidingen is een studentenvisum nodig; een inschrijving die al rond is, verandert daar niets aan.`,
        },
        {
          ul: [
            `Een congres bijwonen is doorgaans geen probleem — er betaald spreken wel.`,
            `Vrijwilligerswerk kan als werk gelden als het een betaalde functie vervangt.`,
            `Op afstand werken voor een buitenlandse werkgever is niet vanzelf toegestaan.`,
          ],
        },
        {
          note: `Twijfelt u, vraag het dan vóór de reis na bij Immigration New Zealand. Aan de grens worden geweigerd kost veel meer dan die vraag.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visitor Visa",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/visitor-visa",
          },
        },
      ],
    },
    {
      slug: "nzeta-aanvragen",
      enSlug: "how-to-apply",
      nav: "Aanvragen",
      title: "Hoe u de NZeTA aanvraagt — en waar",
      description: `De aanvraag verloopt via de officiële app of de website van Nieuw-Zeeland. Het besluit volgt meestal binnen ${DECISION}.`,
      blocks: [
        {
          p: `Er zijn precies twee officiële kanalen: de app van Immigration New Zealand en de website van die dienst. Al het andere is een tussenpersoon. Met een Nederlands of Belgisch paspoort kunt u zonder aanvullende voorwaarden aanvragen: beide landen staan onvoorwaardelijk op de lijst van visumvrije landen.`,
        },
        { h2: "Wat u bij de hand moet hebben" },
        {
          ul: [
            `Het paspoort waarmee u daadwerkelijk reist.`,
            `Een betaalmiddel voor ${F.totalApp} (app) of ${F.totalWeb} (website).`,
            `Een e-mailadres dat u ook onderweg kunt raadplegen.`,
          ],
        },
        { h2: "Wanneer aanvragen" },
        {
          p: `Het besluit volgt doorgaans binnen ${DECISION}, maar het kan langer duren. Vraag de toestemming niet pas op de dag van vertrek aan. Luchtvaartmaatschappijen controleren de status bij het inchecken.`,
        },
        {
          note: `Vul naam, paspoortnummer en geboortedatum precies zo in als ze in het paspoort staan. Afwijkingen zijn de meest voorkomende oorzaak van problemen bij het instappen.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "aankomstverklaring",
      enSlug: "traveller-declaration",
      nav: "Aankomstverklaring",
      title: "De New Zealand Traveller Declaration: verplicht, gratis, digitaal",
      description: `Naast de NZeTA moeten alle reizigers een aankomstverklaring indienen. Die is gratis en kan vanaf ${F.nztdHoursBefore} uur vóór vertrek.`,
      blocks: [
        {
          p: `De NZeTA is niet het enige document. Vóór aankomst moeten alle reizigers de New Zealand Traveller Declaration (NZTD) invullen — ook kinderen.`,
        },
        { h2: "Gratis en los van de NZeTA" },
        {
          p: `De verklaring kost niets. U kunt ze vanaf ${F.nztdHoursBefore} uur vóór vertrek indienen; ze vervangt de vroegere papieren kaart.`,
        },
        { h2: "Waarom ze belangrijk is" },
        {
          p: `In de verklaring geeft u onder meer aan welke levensmiddelen, plantaardige of dierlijke producten u bij zich heeft. Onjuiste of ontbrekende opgaven worden bestraft volgens de bioveiligheidsregels — een overtreding kost direct ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Vul de verklaring vóór de vlucht in, niet in het vliegtuig. Zonder verbinding wordt het onnodig gehaast.`,
        },
        {
          source: {
            label: "New Zealand Traveller Declaration",
            url: "https://www.travellerdeclaration.govt.nz/",
          },
        },
      ],
    },
    {
      slug: "biobeveiliging",
      enSlug: "biosecurity",
      nav: "Biobeveiliging",
      title: `Biobeveiliging in Nieuw-Zeeland: direct ${F.biosecurityInstantFine} bij een onjuiste opgave`,
      description: `Nieuw-Zeeland controleert levensmiddelen en natuurproducten streng. Een niet aangegeven meegebracht product kost ${F.biosecurityInstantFine} — ook zonder opzet.`,
      blocks: [
        {
          p: `Nieuw-Zeeland is een eilandstaat met een landbouw die afhankelijk is van het ontbreken van bepaalde plagen. De controles bij binnenkomst zijn daarom streng, en ze worden ook gehandhaafd.`,
        },
        { h2: "De boete volgt direct" },
        {
          ul: [
            `Niet aangegeven risicogoederen: ${F.biosecurityInstantFine} als directe boete.`,
            `Ernstigere gevallen: tot ${F.biosecurityMaxFine} of tot ${F.biosecurityMaxPrisonYears} jaar gevangenisstraf.`,
            `Een vergissing beschermt u niet — het gaat erom of u het heeft aangegeven.`,
          ],
        },
        { h2: "Wat regelmatig problemen geeft" },
        {
          p: `Fruit uit het vliegtuig, noten en gedroogd fruit in de handbagage, honing, vleeswaren, wandelschoenen met aarde eraan, houten souvenirs. Bij twijfel: aangeven. Aangeven kost zelf niets, en in het ergste geval wordt het artikel ingenomen.`,
        },
        {
          note: `Vóór de controle staan afvalbakken voor bioveiligheid. Iets daarin weggooien is gratis; het houden zonder het aan te geven niet.`,
        },
        {
          source: {
            label: "Ministry for Primary Industries",
            url: "https://www.mpi.govt.nz/travel-and-recreation/arriving-in-new-zealand/",
          },
        },
      ],
    },
    {
      slug: "behandeltijd",
      enSlug: "processing-time",
      nav: "Behandeltijd",
      title: `Hoe lang duurt de NZeTA? Reken op ${DECISION}`,
      description: `De meeste aanvragen worden binnen enkele minuten beoordeeld. Immigration New Zealand noemt toch ${DECISION} als richtlijn — en daar kunt u het best op plannen.`,
      blocks: [
        {
          p: `De officiële opgave luidt: tot ${DECISION}. In de praktijk wordt een groot deel van de aanvragen binnen enkele minuten automatisch goedgekeurd. Daar moet u echter niet op rekenen.`,
        },
        { h2: "Wat een besluit vertraagt" },
        {
          ul: [
            `Een opgegeven strafrechtelijke veroordeling of een eerdere uitzetting.`,
            `Gegevens die niet precies overeenkomen met het paspoort.`,
            `Een foto die niet verwerkt kan worden.`,
            `Een aanvraag vlak voor de vakantieperiode, wanneer veel mensen tegelijk aanvragen.`,
          ],
        },
        { h2: "Wanneer u moet aanvragen" },
        {
          p: `Zodra de reis vaststaat — en voordat u iets boekt dat niet terugbetaald wordt. Luchtvaartmaatschappijen controleren de toestemming bij het inchecken elektronisch. Zolang er geen besluit is, kunt u niet vliegen.`,
        },
        {
          note: `Geen enkel officieel kanaal biedt een betaalde spoedbehandeling. Aanbieders die tegen meerprijs een snellere behandeling beloven, kunnen niets aan de wachtrij veranderen.`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "geldigheid",
      enSlug: "validity",
      nav: "Geldigheid",
      title: `Hoe lang is de NZeTA geldig? ${F.validYears} jaar, meerdere binnenkomsten`,
      description: `Een goedgekeurde NZeTA is ${F.validYears} jaar geldig vanaf afgifte — of tot uw paspoort verloopt, als dat eerder is.`,
      blocks: [
        {
          p: `Een goedgekeurde NZeTA is ${F.validYears} jaar geldig vanaf de datum van afgifte, of tot het gekoppelde paspoort verloopt. Het vroegste van die twee momenten telt.`,
        },
        { h2: "Meerdere binnenkomsten" },
        {
          p: `Binnen die periode kunt u zo vaak inreizen als u wilt. Voor elk verblijf geldt de toegestane verblijfsduur, en bij elke binnenkomst beslist de grensautoriteit opnieuw.`,
        },
        { h2: "Nieuw paspoort betekent nieuwe NZeTA" },
        {
          p: `De toestemming is gekoppeld aan het paspoort waarmee u heeft aangevraagd. Verlengt u uw paspoort, wijzigt uw naam of reist u met een tweede nationaliteit, dan moet u opnieuw aanvragen. Overdracht is niet mogelijk.`,
        },
        { h2: "Cruisepassagiers" },
        {
          p: `Cruisepassagiers hebben ongeacht hun nationaliteit een NZeTA nodig, met dezelfde geldigheidsduur. Valt uw reis dicht bij de vervaldatum, controleer die dan vóór vertrek van het schip.`,
        },
        {
          note: `De vervaldatum hangt af van de afgifte, niet van uw reis. Een NZeTA die u twee jaar geleden voor een andere vakantie heeft aangevraagd, kan net verlopen zijn.`,
        },
      ],
    },
    {
      slug: "transit-auckland",
      enSlug: "transit",
      nav: "Transit in Auckland",
      title: "Heeft u een NZeTA nodig om alleen over te stappen in Auckland?",
      description:
        "Meestal wel. Bij transit wordt de toestemming het vaakst vergeten — ook al verlaat u de luchthaven nooit.",
      blocks: [
        {
          p: `In de meeste gevallen wel. Transit is precies de verplichting die over het hoofd wordt gezien, omdat overstappen in veel landen niets vereist. Nieuw-Zeeland hoort daar niet bij: de meeste passagiers die via Auckland International Airport overstappen, hebben een NZeTA nodig.`,
        },
        { h2: "Waarom dit zo vaak misgaat" },
        {
          ul: [
            `U reist het land niet in — het voelt niet als iets waarvoor u toestemming nodig heeft.`,
            `De controle gebeurt op de luchthaven van vertrek, niet bij aankomst.`,
            `Zonder toestemming weigert de luchtvaartmaatschappij u te vervoeren. De reis eindigt voordat ze begonnen is.`,
          ],
        },
        { h2: "Wat u moet doen" },
        {
          p: `Vraag de NZeTA vóór vertrek aan, net als elke andere reiziger: ${F.feeApp} in de officiële app of ${F.feeWeb} via de website, en houd rekening met de ${DECISION} die een besluit doorgaans vergt.`,
        },
        {
          note: `Wijzigt uw reisroute en wordt de overstap een langer verblijf buiten de luchthaven, dan bent u geen transitpassagier meer maar bezoeker — en gelden de voorwaarden voor een bezoekersverblijf.`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "veelgestelde-vragen",
      enSlug: "faq",
      nav: "Veelgestelde vragen",
      title: "NZeTA: veelgestelde vragen",
      description:
        "Korte antwoorden op de vragen die het vaakst worden gesteld over de reistoestemming voor Nieuw-Zeeland.",
      blocks: [
        { h2: "Heb ik met een Nederlands of Belgisch paspoort een visum nodig?" },
        {
          p: `Nee. Nederland en België staan zonder voorwaarden op de officiële lijst van visumvrije landen. U heeft een NZeTA nodig, geen visum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Kost de NZeTA echt ${F.totalApp}?` },
        {
          p: `De aanvraagkosten bedragen ${F.feeApp} in de app of ${F.feeWeb} via de browser, en de heffing van ${F.ivl} wordt tegelijk geïnd. Samen betalen de meeste reizigers ${F.totalApp} tot ${F.totalWeb}.`,
        },
        { h2: "Is de app echt goedkoper dan de website?" },
        { p: `Ja, NZ$6 — voor precies dezelfde toestemming.` },
        { h2: "Hebben kinderen een eigen NZeTA nodig?" },
        {
          p: `Ja. Iedere reiziger heeft een eigen NZeTA nodig, ook baby’s, telkens op het eigen paspoort.`,
        },
        { h2: "Heb ik een NZeTA nodig om alleen over te stappen?" },
        {
          p: `De meeste passagiers die via Auckland overstappen, hebben er een nodig — ook als ze de luchthaven niet verlaten.`,
        },
        { h2: "Ik heb een nieuw paspoort. Blijft mijn NZeTA geldig?" },
        { p: `Nee. Ze is gekoppeld aan het oude paspoort. Vraag ze opnieuw aan met het nieuwe paspoort.` },
        { h2: "Garandeert de NZeTA de toegang tot het land?" },
        {
          p: `Nee. Ze staat u toe af te reizen. Over de toelating beslist de grensautoriteit bij aankomst.`,
        },
        { h2: "Mag ik met een NZeTA in Nieuw-Zeeland werken?" },
        {
          p: `Nee. Zakelijke bezoeken zoals vergaderingen en congressen zijn toegestaan, een dienstverband bij een Nieuw-Zeelandse werkgever niet.`,
        },
        { h2: `Hoe lang mag ik blijven?` },
        {
          p: `Met een Nederlands of Belgisch paspoort maximaal ${F.stayMonths} maanden per binnenkomst, en hooguit ${F.stayMaxInTwelveMonths} maanden binnen 12 maanden. De vaak genoemde zes maanden per binnenkomst gelden alleen voor Britse paspoorten.`,
        },
      ],
    },
    {
      slug: "welke-reistoestemming",
      enSlug: "travel-authorisations-compared",
      nav: "Welke toestemming?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: welke reistoestemming heeft u waarvoor nodig?",
      description:
        "Vergelijkbare namen, sterk uiteenlopende regels. Welk systeem voor welke bestemming geldt — en welke verwarring echt geld kost.",
      blocks: [
        {
          p: `Elektronische reistoestemmingen lijken van buitenaf inwisselbaar. Dat zijn ze niet. Elk land heeft een eigen systeem, met een eigen landenlijst, een eigen prijs en een eigen opvatting over wat het document eigenlijk is — sommige zijn visa, andere uitdrukkelijk niet.`,
        },
        { h2: "Nieuw-Zeeland — NZeTA" },
        {
          p: `Met een Nederlands of Belgisch paspoort geldt: NZeTA, geen visum. ${F.totalApp} in totaal (${F.feeApp} aanvraag plus ${F.ivl} heffing), ${F.validYears} jaar geldig.`,
        },
        { h2: "Australië — eVisitor of ETA" },
        {
          p: `Australië gebruikt twee systemen, afhankelijk van het paspoort. De eVisitor (subclass 651) is een visum en is gratis. De ETA (subclass 601) is het betaalde alternatief en wordt aangevraagd in de officiële app.`,
        },
        { h2: "Zuid-Korea — K-ETA" },
        {
          p: `⚠️ Veel nationaliteiten zijn momenteel tijdelijk vrijgesteld van de K-ETA. De eerste vraag is dus niet hoe u ze aanvraagt, maar of u er überhaupt een nodig heeft. Controleer dat op de officiële K-ETA-website voordat u betaalt.`,
        },
        { h2: "Verenigd Koninkrijk — ETA" },
        {
          p: `Voor verblijven van maximaal 6 maanden in het Verenigd Koninkrijk, Jersey, Guernsey en het eiland Man. GOV.UK vermeldt een prijs van £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Verenigde Staten — ESTA, en Canada — eTA" },
        {
          p: `Beide landen hebben vergelijkbare systemen voor visumvrije reizigers. Hun tarieven vermelden wij hier niet, omdat we de actuele bedragen bij het schrijven van deze pagina niet aan de officiële bronnen konden toetsen. Raadpleeg rechtstreeks de officiële websites, en alleen die: esta.cbp.dhs.gov voor de Verenigde Staten, canada.ca voor Canada.`,
        },
        { h2: "De vergissingen die geld kosten" },
        {
          ul: [
            `Aannemen dat één toestemming een reis door meerdere landen dekt. Elke bestemming staat op zichzelf — ook een tussenstop waarbij u de luchthaven verlaat.`,
            `Aannemen dat het om een visum gaat. Sommige zijn dat, andere niet, en daarvan hangt af wat u ter plaatse mag doen.`,
            `Aannemen dat de genoemde prijs de eindprijs is. Verschillende systemen innen een aparte heffing.`,
            `Aanvragen via een betaalde tussenpersoon in de veronderstelling dat het sneller gaat. Het is hetzelfde formulier en hetzelfde besluit.`,
          ],
        },
      ],
    },
    /* Praktische pagina's na aankomst (nl-practical.ts) */
    ...NL_PRACTICAL,
  ],
};
