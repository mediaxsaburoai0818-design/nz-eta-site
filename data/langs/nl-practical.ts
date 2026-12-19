import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Nederlandstalige praktische pagina's na aankomst (komt overeen met data/pages-practical.ts).
 * Lezers: houders van een Nederlands of Belgisch paspoort (visumvrij zonder voorwaarde → NZeTA; beide op de eGate-lijst).
 * Feiten = ~/projects/nz-entry-facts-2026-10-12.md en nzeta-eligibility.md
 *
 * ⚠️ Geen feiten toevoegen die niet in de Engelse versie of het feitenblad staan.
 * ⚠️ Verblijf met Nederlands/Belgisch paspoort: 3 maanden per binnenkomst (6 maanden alleen voor Britse paspoorten).
 * ⚠️ Of een Nederlands/Belgisch rijbewijs als ‘in het Engels’ geldt, is niet bevestigd → niet stellen.
 * ⚠️ Getallen via F.
 */
/* Pagina's die op 2026-10-12 bij de officiële bronnen zijn gecontroleerd (getoonde controledatum) */
const CHECKED = "12 oktober 2026";
/* Pagina's die op 2026-11-15 zijn gecontroleerd (luchthavens-nieuw-zeeland / openbaar-vervoer = Engels major-airports / public-transport) */
const CHECKED_NOV = "15 november 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "aankomst-in-nieuw-zeeland",
    enSlug: "arriving-in-new-zealand",
    nav: "Aankomst in Nieuw-Zeeland",
    title: "Aankomst in Nieuw-Zeeland: de praktische gids na de NZeTA",
    description:
      "Met de NZeTA mag u aan boord. Wat daarna telt: eGate, biobeveiliging, geld, autorijden, telefoon, gezondheid en feestdagen.",
    related: ["aankomstverklaring", "biobeveiliging", "egate-nieuw-zeeland"],
    blocks: [
      {
        p: `De NZeTA bepaalt alleen of u aan boord mag. Zodra u bent geland, gelden andere regels — van de grenscontrole en de biobeveiliging tot autorijden, geld en medische zorg. Elke pagina hieronder is afgestemd op de informatie van de bevoegde Nieuw-Zeelandse instantie.`,
      },
      { h2: "Aan de grens" },
      {
        links: [
          { href: "/nl/aankomstverklaring/", label: "Aankomstverklaring (NZTD)" },
          { href: "/nl/egate-nieuw-zeeland/", label: "eGate bij aankomst" },
          { href: "/nl/biobeveiliging/", label: "Biobeveiliging" },
          { href: "/nl/douanevrijstellingen/", label: "Douanevrijstellingen" },
          { href: "/nl/medicijnen/", label: "Medicijnen meenemen" },
        ],
      },
      { h2: "Tijdens uw verblijf" },
      {
        links: [
          { href: "/nl/vloeistoffen-handbagage/", label: "Vloeistoffen in de handbagage" },
          { href: "/nl/geld-en-fooien/", label: "Geld, betaalkaarten en fooien" },
          { href: "/nl/geen-gst-teruggave/", label: "Geen GST-teruggave" },
          { href: "/nl/telefoon-en-simkaart/", label: "Telefoon en simkaart" },
          { href: "/nl/stopcontacten-en-stroom/", label: "Stopcontacten en stroom" },
          { href: "/nl/feestdagen/", label: "Feestdagen 2026–2027" },
          { href: "/nl/noodgevallen-en-veiligheid/", label: "Noodnummers en veiligheid" },
          { href: "/nl/medische-zorg/", label: "Medische zorg en ACC" },
          { href: "/nl/autorijden-in-nieuw-zeeland/", label: "Autorijden in Nieuw-Zeeland" },
          { href: "/nl/roken-en-alcohol/", label: "Roken, vapen en alcohol" },
          { href: "/nl/luchthavens-nieuw-zeeland/", label: "Internationale luchthavens" },
          { href: "/nl/openbaar-vervoer/", label: "Openbaar vervoer" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nieuw-zeeland",
    enSlug: "egate-new-zealand",
    nav: "eGate bij aankomst",
    title: `eGate in Nieuw-Zeeland: vanaf ${F.egateMinAge} jaar, ook met een Nederlands of Belgisch paspoort`,
    description: `eGates in Auckland, Wellington, Christchurch en Queenstown: e-paspoorten uit ${F.egateCountries} landen, vanaf ${F.egateMinAge} jaar. De NZTD blijft verplicht.`,
    related: ["aankomstverklaring", "biobeveiliging", "vloeistoffen-handbagage"],
    blocks: [
      {
        p: `De Nieuw-Zeelandse douane (New Zealand Customs) heeft op vier luchthavens automatische eGates — Auckland, Wellington, Christchurch en Queenstown —, zowel bij aankomst als bij vertrek. De poort leest uw elektronische paspoort uit en vergelijkt uw gezicht biometrisch met de pasfoto.`,
      },
      { h2: "Wie de eGate kan gebruiken" },
      {
        ul: [
          `U moet ten minste ${F.egateMinAge} jaar oud zijn.`,
          `U hebt een e-paspoort nodig (met het chipsymbool op de omslag) uit een van de ${F.egateCountries} toegelaten landen en gebieden.`,
          `Nederland en België staan op de lijst — net als alle andere EU-lidstaten, het Verenigd Koninkrijk, Ierland, de Verenigde Staten, Canada, Australië, Japan en Zuid-Korea.`,
          `Gezinnen met kinderen jonger dan 10 jaar worden naar een balie met grensbeambten verwezen.`,
        ],
      },
      {
        note: `De NZeTA en de eGate zijn twee verschillende dingen. Met de NZeTA mag u aan boord; de eGate is alleen de manier waarop uw paspoort bij aankomst wordt gecontroleerd. Het een zegt niets over het ander.`,
      },
      { h2: "De aankomstverklaring blijft verplicht" },
      {
        p: `Iedereen die aankomt, moet vóór de paspoortcontrole de New Zealand Traveller Declaration (NZTD) invullen — ook wie de eGate gebruikt. Dat is kosteloos. De verklaring is aan uw paspoort gekoppeld en wordt bij het scannen aan de poort automatisch gecontroleerd; u hoeft dus niets af te drukken.`,
      },
      { h2: "Bij de poort" },
      {
        ul: [
          `Houd uw paspoort gereed om te scannen.`,
          `Zet hoeden af en doe sjaals of sluiers af die een deel van uw gezicht bedekken.`,
          `Een bril mag u ophouden als u die ook op de pasfoto draagt en het montuur smal is.`,
          `Houd bij vertrek uw paspoort en instapkaart gereed.`,
        ],
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — elf extra landen en gebieden toegelaten tot de eGates (okt. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Kunnen reizigers met een Nederlands of Belgisch paspoort de eGate gebruiken?",
        a: `Ja. Nederland en België staan op de eGate-lijst van de Nieuw-Zeelandse douane — op voorwaarde dat u een e-paspoort hebt en ten minste ${F.egateMinAge} jaar oud bent.`,
      },
      {
        q: "Heb ik de aankomstverklaring ook nodig als ik de eGate gebruik?",
        a: "Ja. Alle reizigers moeten de NZTD vóór de paspoortcontrole invullen. De eGate controleert die automatisch wanneer u uw paspoort scant.",
      },
      {
        q: "Mag mijn kind van acht de eGate gebruiken?",
        a: `Nee. De minimumleeftijd is ${F.egateMinAge} jaar, en gezinnen met kinderen jonger dan 10 jaar worden naar een balie met grensbeambten verwezen.`,
      },
    ],
  },

  /* ── Vloeistoffen ── */
  {
    slug: "vloeistoffen-handbagage",
    enSlug: "airport-security-liquids",
    nav: "Vloeistoffen in de handbagage",
    title: `Vloeistoffen in de handbagage in Nieuw-Zeeland: ${F.liquidsContainerMl} ml, alleen op internationale vluchten`,
    description: `Internationale vluchten vanuit Nieuw-Zeeland: vloeistoffen in de handbagage in verpakkingen tot ${F.liquidsContainerMl} ml, in één zakje van ${F.liquidsBagLitres} liter. Binnenlandse vluchten: geen limiet.`,
    related: ["transit-auckland", "egate-nieuw-zeeland", "biobeveiliging"],
    blocks: [
      {
        p: `De beveiligingscontrole op Nieuw-Zeelandse luchthavens wordt uitgevoerd door de Aviation Security Service (AvSec). De regels voor poeders, vloeistoffen, spuitbussen en gels gelden voor de handbagage op internationale vluchten — niet voor binnenlandse vluchten en niet voor ingecheckte bagage.`,
      },
      { h2: "Internationale vluchten: de limieten" },
      {
        ul: [
          `Elke verpakking mag ten hoogste ${F.liquidsContainerMl} ml bevatten — het gaat om de grootte van de verpakking, niet om hoeveel er nog in zit.`,
          `Alle verpakkingen samen moeten in één hersluitbaar plastic zakje van ${F.liquidsBagCm} × ${F.liquidsBagCm} cm passen (ongeveer ${F.liquidsBagLitres} liter).`,
          `Staan er op een verpakking zowel milliliters als grammen, dan tellen de milliliters.`,
          `Spuitbussen moeten een dop of een vergrendeling hebben.`,
          `Alles wat groter is, hoort in de ingecheckte bagage.`,
        ],
      },
      { h2: "Aparte limiet voor poeders" },
      {
        p: `Nieuw-Zeeland beperkt daarnaast anorganische poeders (zoals sommige cosmetica of badzout) tot ${F.powdersMl} ml of ${F.powdersMl} g per persoon — ongeveer de inhoud van een blikje frisdrank. Poeders hoeven niet in het plastic zakje.`,
      },
      { h2: "Uitzonderingen" },
      {
        ul: [
          `Geneesmiddelen op recept die u tijdens de vlucht nodig hebt: in de originele verpakking, op uw naam (zoals in uw reisdocument), met een medische verklaring als de noodzaak niet vanzelfsprekend is.`,
          `Eten, drinken, zuigelingenvoeding, melk en babyvoeding voor een jong kind, in een hoeveelheid die redelijk is voor de vlucht.`,
          `Speciale dieetproducten, met een verklaring van een arts.`,
          `Taxfree-artikelen die u in Nieuw-Zeeland na de beveiligingscontrole hebt gekocht.`,
        ],
      },
      {
        note: `Bevroren voedsel geldt toch als vloeistof als het bij kamertemperatuur vloeibaar of smeerbaar is. Gaat uw reis via andere landen, dan raadt AvSec aan de regels van elke luchthaven op de route na te gaan — ook voor taxfree-aankopen uit Nieuw-Zeeland.`,
      },
      { h2: "Binnenlandse vluchten" },
      {
        p: `Op vluchten binnen Nieuw-Zeeland geldt geen beperking voor vloeistoffen, en medicijnen mag u zonder beperking meenemen. Op sommige regionale vluchten met toestellen van minder dan 90 stoelen is er helemaal geen beveiligingscontrole.`,
      },
      {
        p: `AvSec raadt aan 90 minuten vóór een binnenlandse vlucht en drie uur vóór een internationale vlucht op de luchthaven te zijn.`,
      },
      {
        source: {
          label: "Aviation Security Service — Powders, liquids, aerosols and gels (PLAGs)",
          url: "https://www.aviation.govt.nz/passenger-information/powders-liquids-aerosols-and-gels-plags/",
        },
      },
      {
        source: {
          label: "Aviation Security Service — What to expect at the airport",
          url: "https://www.aviation.govt.nz/passenger-information/what-to-expect-at-the-airport/",
        },
      },
    ],
    faq: [
      {
        q: "Geldt er op binnenlandse vluchten in Nieuw-Zeeland een limiet voor vloeistoffen?",
        a: "Nee. De limieten van AvSec gelden alleen voor de handbagage op internationale vluchten.",
      },
      {
        q: "Mag ik babymelk meenemen door de controle?",
        a: "Ja. Zuigelingenvoeding, melk, babyvoeding en drinken voor een jong kind zijn boven de limieten toegestaan, in een hoeveelheid die redelijk is voor de vlucht.",
      },
      {
        q: "Telt een halfvolle fles van 200 ml?",
        a: `Die wordt niet doorgelaten. Bepalend is de grootte van de verpakking — elke verpakking boven ${F.liquidsContainerMl} ml wordt geweigerd, ook als er minder in zit.`,
      },
    ],
  },

  /* ── Geld ── */
  {
    slug: "geld-en-fooien",
    enSlug: "money-and-tipping",
    nav: "Geld, betaalkaarten en fooien",
    title: "Geld in Nieuw-Zeeland: contant geld, betaalkaarten, GST en fooien",
    description: `U betaalt in Nieuw-Zeelandse dollar. Prijzen zijn inclusief ${F.gstRate} GST of vermelden dat uitdrukkelijk, fooien zijn niet gebruikelijk, contant geld vanaf ${F.customsCashThreshold} aangeven.`,
    related: ["geen-gst-teruggave", "kosten", "aankomstverklaring"],
    blocks: [
      {
        p: `De munteenheid is de Nieuw-Zeelandse dollar (NZD). Visa en Mastercard worden het meest geaccepteerd, en veel winkels in de grotere steden accepteren Apple Pay. Reischeques worden niet meer aangenomen.`,
      },
      { h2: "Biljetten, munten en afronding" },
      {
        ul: [
          `Biljetten: 5, 10, 20, 50 en 100 dollar.`,
          `Munten: 10, 20 en 50 cent, 1 en 2 dollar — er zijn geen munten van 1, 2 of 5 cent.`,
          `Bij contante betaling wordt afgerond: de meeste winkels ronden bedragen die op 1–4 cent eindigen naar beneden af en bedragen die op 6–9 cent eindigen naar boven. Hoe er met 5 cent wordt omgegaan, bepaalt de winkel.`,
        ],
      },
      { h2: `De GST bedraagt ${F.gstRate}` },
      {
        p: `Op goederen en diensten wordt ${F.gstRate} Goods and Services Tax (GST) geheven. Volgens de Commerce Commission moeten prijzen inclusief GST zijn of duidelijk vermelden dat de GST niet is inbegrepen. De prijs in het schap mag u redelijkerwijs ook aan de kassa verwachten. Een vermelding in de kleine lettertjes dat er nog GST bij komt, is doorgaans niet voldoende.`,
      },
      {
        note: `Bezoekers kunnen de GST bij vertrek niet terugvragen. Wie die bij een grotere aankoop wil vermijden, moet dat bij de aankoop zelf regelen — zie de pagina over GST-teruggave.`,
      },
      { h2: "Toeslagen bij kaartbetaling" },
      {
        p: `Sommige winkels rekenen een toeslag voor kaartbetalingen. In dat geval moet die duidelijk worden vermeld — op een bordje bij de betaalautomaat of in het online winkelmandje. Van bedrijven wordt verwacht dat ze ten minste één betaalwijze zonder toeslag aanbieden; ter plaatse betekent dat meestal dat u uw debetkaart insteekt of doorhaalt in plaats van contactloos te betalen.`,
      },
      { h2: "Fooien" },
      {
        p: `Fooi geven is in Nieuw-Zeeland niet verplicht, ook niet in restaurants en bars. Hotels en restaurants zetten geen servicekosten op de rekening. Een fooi voor goede service is geheel uw eigen keuze.`,
      },
      { h2: `Contant geld vanaf ${F.customsCashThreshold}` },
      {
        p: `Contant geld van ${F.customsCashThreshold} of meer (of de tegenwaarde in vreemde valuta) moet u bij de douane aangeven — zowel bij aankomst als bij vertrek. Bij vertrek doet u dat met een Border Cash Report, op papier of online binnen 72 uur vóór de reis.`,
      },
      {
        source: {
          label: "Commerce Commission — Pricing",
          url: "https://www.comcom.govt.nz/consumers/dealing-with-typical-situations/buying-goods-and-services/pricing/",
        },
      },
      {
        source: {
          label: "Consumer Protection (MBIE) — Card payment surcharges",
          url: "https://www.consumerprotection.govt.nz/general-help/ways-to-buy-and-pay/card-payment-surcharges",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Leaving New Zealand",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/leaving-new-zealand",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — New Zealand currency",
          url: "https://www.newzealand.com/int/feature/new-zealand-currency/",
        },
      },
    ],
    faq: [
      {
        q: "Geeft men in Nieuw-Zeeland fooi?",
        a: "Dat wordt niet verwacht. Volgens Tourism New Zealand is fooi geven ook in restaurants en bars niet verplicht, en er staan geen servicekosten op de rekening.",
      },
      {
        q: "Zijn de prijzen inclusief belasting?",
        a: `Doorgaans wel. Prijzen moeten inclusief ${F.gstRate} GST zijn of duidelijk vermelden dat de GST niet is inbegrepen.`,
      },
      {
        q: "Hoeveel contant geld mag ik meenemen naar Nieuw-Zeeland?",
        a: `Er is geen maximum, maar ${F.customsCashThreshold} of meer (of de tegenwaarde in vreemde valuta) moet u bij aankomst en vertrek bij de douane aangeven.`,
      },
    ],
  },

  /* ── GST-teruggave ── */
  {
    slug: "geen-gst-teruggave",
    enSlug: "gst-refund-for-visitors",
    nav: "Geen GST-teruggave",
    title: "GST terugvragen als toerist in Nieuw-Zeeland? Dat kan niet — dit kan wel",
    description: `Nieuw-Zeeland betaalt bezoekers geen GST terug. De ${F.gstRate} is alleen bij de aankoop te vermijden: taxfree, verzending naar het buitenland of afhalen airside.`,
    related: ["geld-en-fooien", "vloeistoffen-handbagage", "aankomstverklaring"],
    blocks: [
      {
        p: `Veel landen betalen vertrekkende bezoekers de omzetbelasting terug. Nieuw-Zeeland niet. De Nieuw-Zeelandse douane zegt het ondubbelzinnig: voor goederen die u in Nieuw-Zeeland hebt gekocht, is er geen GST-teruggave. Op de luchthaven is er geen teruggaveloket en ook geen formulier om achteraf in te dienen.`,
      },
      { h2: "Zo koopt u zonder GST" },
      {
        p: `De GST valt alleen te vermijden als u dat al bij de aankoop regelt. De douane noemt drie mogelijkheden:`,
      },
      {
        ul: [
          `Kopen in een taxfreewinkel.`,
          `De winkelier de goederen naar het buitenland laten verzenden.`,
          `De winkelier de goederen in het beveiligde gebied laten afleveren — bijvoorbeeld bij een afhaalpunt in de internationale terminal na douane en beveiliging —, waar u ze bij vertrek ophaalt.`,
        ],
      },
      {
        p: `De belastingdienst Inland Revenue behandelt zulke verkopen als vrijgesteld van GST (zero-rated): de winkelier verzendt de goederen naar het buitenland of stuurt ze naar de luchthaven, waar u ze bij vertrek ophaalt. Vraag vóór het betalen of de winkel deze mogelijkheid biedt — niet elke winkelier doet dat.`,
      },
      {
        note: `Goederen die u zo koopt, verlaten Nieuw-Zeeland samen met u of worden naar het buitenland verzonden. In uw eigen land kunnen dan douanerechten of belastingen verschuldigd zijn, volgens de vrijstellingen die daar gelden.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Leaving New Zealand",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/leaving-new-zealand",
        },
      },
      {
        source: {
          label: "Inland Revenue — Zero-rated supplies",
          url: "https://www.ird.govt.nz/gst/charging-gst/zero-rated-supplies",
        },
      },
    ],
    faq: [
      {
        q: "Kan ik de GST op de luchthaven van Auckland terugkrijgen?",
        a: "Nee. Nieuw-Zeeland heeft geen GST-teruggaveregeling voor bezoekers. De GST valt alleen bij de aankoop te vermijden — via taxfreewinkels, verzending door de winkelier of aflevering in het beveiligde gebied.",
      },
      {
        q: "Is de prijs in de taxfreewinkel al zonder GST?",
        a: "Verkopen van taxfreewinkels aan vertrekkende internationale reizigers zijn vrijgesteld van GST (zero-rated) — daarom wordt daar zonder GST verkocht.",
      },
    ],
  },

  /* ── Telefoon ── */
  {
    slug: "telefoon-en-simkaart",
    enSlug: "phones-and-sim-cards",
    nav: "Telefoon en simkaart",
    title: "Mobiel bellen in Nieuw-Zeeland: simkaart, netwerkdekking en wifi",
    description: `Voor het lokale netwerk hebt u een Nieuw-Zeelandse simkaart nodig. Goede dekking in de steden, gaten op het platteland. ${F.emergencyNumber} is ook zonder beltegoed gratis.`,
    related: ["noodgevallen-en-veiligheid", "autorijden-in-nieuw-zeeland", "stopcontacten-en-stroom"],
    blocks: [
      {
        p: `Het advies van Tourism New Zealand is eenvoudig: wie met een buitenlandse telefoon wil bellen en mobiele data wil gebruiken op het Nieuw-Zeelandse netwerk, koopt een simkaart bij een van de lokale aanbieders — aanbevolen wordt een prepaidabonnement.`,
      },
      { h2: "Voordat u koopt" },
      {
        ul: [
          `Wilt u in plaats daarvan met uw eigen simkaart roamen, vraag dan vóór vertrek bij uw eigen provider naar de tarieven — de roamingkosten worden door uw provider bepaald, niet door Nieuw-Zeeland.`,
          `Prepaidbundels verschillen vooral in de hoeveelheid data; vergelijk de aanbiedingen rechtstreeks op de websites van de aanbieders.`,
        ],
      },
      { h2: "Netwerkdekking" },
      {
        p: `Grotere steden en plaatsen hebben een sterke mobiele dekking, en 5G is beschikbaar. Daarbuiten wisselt de dekking sterk. In sommige landelijke en afgelegen gebieden is er helemaal geen bereik. Reken er in de wildernis niet op dat u met uw telefoon hulp kunt inroepen.`,
      },
      { h2: "Gratis wifi" },
      {
        p: `De grote luchthavens en enkele regionale luchthavens bieden gratis wifi in hun terminals, net als de openbare bibliotheken in het hele land.`,
      },
      { h2: "Noodoproepen" },
      {
        p: `Bellen naar ${F.emergencyNumber} is gratis en werkt op een mobiele telefoon ook zonder beltegoed. Wie in Nieuw-Zeeland met een mobiele telefoon 112 belt, wordt eveneens met ${F.emergencyNumber} doorverbonden.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Using mobile phones, internet, TV and radio",
          url: "https://www.immigration.govt.nz/live/setting-up-your-life-in-new-zealand/getting-services-in-new-zealand/using-mobile-phones-internet-tv-and-radio/",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — Internet and power points in New Zealand",
          url: "https://www.newzealand.com/us/feature/internet-and-wifi-access-in-new-zealand/",
        },
      },
      {
        source: { label: "New Zealand Police — Call 111", url: "https://www.police.govt.nz/call-111" },
      },
    ],
    faq: [
      {
        q: "Werkt 112 in Nieuw-Zeeland?",
        a: `Ja. Volgens de Nieuw-Zeelandse politie wordt een oproep naar 112 vanaf een mobiele telefoon in Nieuw-Zeeland doorgeschakeld naar ${F.emergencyNumber}.`,
      },
      {
        q: "Heb ik bereik op wandelroutes?",
        a: "Vaak niet. In sommige landelijke en afgelegen gebieden is er geen netwerkdekking. Neem in de wildernis een noodbaken (Personal Locator Beacon) mee in plaats van op uw telefoon te vertrouwen.",
      },
    ],
  },

  /* ── Stopcontacten ── */
  {
    slug: "stopcontacten-en-stroom",
    enSlug: "power-plugs",
    nav: "Stopcontacten en stroom",
    title: `Stopcontacten in Nieuw-Zeeland: type I, ${F.voltage} ${F.frequency} — verloopstekker nodig`,
    description: `Nieuw-Zeeland gebruikt stekkers van type I met twee schuine platte pennen, netspanning ${F.voltage}, ${F.frequency}. Europese stekkers hebben een verloopstekker nodig.`,
    related: ["telefoon-en-simkaart", "geld-en-fooien", "wat-is-de-nzeta"],
    blocks: [
      {
        p: `In Nieuw-Zeeland wordt de stekker van type I gebruikt — dezelfde als in Australië en op veel eilanden in de Stille Oceaan. Die heeft drie platte pennen: twee schuin geplaatst als een omgekeerde V en één verticale eronder. De netspanning bedraagt ${F.voltage} bij ${F.frequency}.`,
      },
      { h2: "Verloopstekker of spanningsomvormer?" },
      {
        ul: [
          `Een verloopstekker past alleen de vorm van de stekker aan. Die hebt u nodig, tenzij uw apparaat al een stekker van type I heeft — de stekkers die op het Europese vasteland worden gebruikt (bijvoorbeeld type C/F) passen niet in Nieuw-Zeelandse stopcontacten.`,
          `Een spanningsomvormer (transformator) verandert de spanning. Die hebt u alleen nodig als uw apparaat niet geschikt is voor de Nieuw-Zeelandse netspanning.`,
          `Kijk op het typeplaatje van het apparaat of de oplader: Tourism New Zealand raadt aan na te gaan of daar duidelijk staat dat het veilig tot 240 volt kan worden gebruikt.`,
          `Is dat niet zo — bijvoorbeeld bij sommige apparaten voor landen met een lagere netspanning zoals de VS, Canada of Japan —, dan hebt u daarnaast een spanningsomvormer nodig.`,
        ],
      },
      {
        note: `In veel badkamers van hotels en motels zit een stopcontact van 110 V. Dat is alleen bedoeld voor elektrische scheerapparaten (ontworpen voor 20 watt) — sluit daar niets anders op aan.`,
      },
      {
        p: `Elektrische apparaten die in Nieuw-Zeeland worden verkocht, moeten geschikt zijn voor het gangbare net van ${F.voltage} ${F.frequency} en dienovereenkomstig gemarkeerd zijn.`,
      },
      {
        source: {
          label: "WorkSafe (Energy Safety) — electricity supply in New Zealand",
          url: "https://www.worksafe.govt.nz/topic-and-industry/electricity/electrical-safety-for-low-voltage-electrical-installations-in-imported-buildings/",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — Internet and power points in New Zealand",
          url: "https://www.newzealand.com/us/feature/internet-and-wifi-access-in-new-zealand/",
        },
      },
    ],
    faq: [
      {
        q: "Passen Nederlandse en Belgische stekkers in Nieuw-Zeeland?",
        a: "Nee. Europese stekkers (bijvoorbeeld type C/F) hebben een verloopstekker nodig voor de Nieuw-Zeelandse stopcontacten van type I.",
      },
      {
        q: "Werkt een Australische stekker in Nieuw-Zeeland?",
        a: "Ja. Beide landen gebruiken de stekker van type I.",
      },
    ],
  },

  /* ── Feestdagen ── */
  {
    slug: "feestdagen",
    enSlug: "public-holidays",
    nav: "Feestdagen 2026–2027",
    title: "Feestdagen in Nieuw-Zeeland in 2026 en 2027 (en wanneer winkels dicht zijn)",
    description:
      "Officiële feestdagen in Nieuw-Zeeland in 2026 en 2027, regionale Anniversary Days en de drieënhalve dag waarop bijna alle winkels dicht zijn.",
    related: ["verblijfsduur", "geld-en-fooien", "autorijden-in-nieuw-zeeland"],
    blocks: [
      {
        p: `De onderstaande data zijn de feestdagen zoals gepubliceerd door Employment New Zealand. Valt een feestdag in het weekend, dan wordt die vaak naar de maandag erna verschoven (‘Mondayisation’).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Nieuwjaarsdag (New Year's Day) — donderdag 1 januari; dag na Nieuwjaar — vrijdag 2 januari`,
          `Waitangi Day — vrijdag 6 februari`,
          `Goede Vrijdag — 3 april; Tweede Paasdag — 6 april`,
          `Anzac Day — zaterdag 25 april (voor de meeste werknemers maandag 27 april)`,
          `King's Birthday (verjaardag van de koning) — maandag 1 juni`,
          `Matariki — vrijdag 10 juli`,
          `Labour Day — maandag 26 oktober`,
          `Eerste Kerstdag (Christmas Day) — vrijdag 25 december; Boxing Day — zaterdag 26 december (voor de meeste werknemers maandag 28 december)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Nieuwjaarsdag — vrijdag 1 januari; dag na Nieuwjaar — zaterdag 2 januari (maandag 4 januari)`,
          `Waitangi Day — zaterdag 6 februari (maandag 8 februari)`,
          `Goede Vrijdag — 26 maart; Tweede Paasdag — 29 maart`,
          `Anzac Day — zondag 25 april (maandag 26 april)`,
          `King's Birthday — maandag 7 juni`,
          `Matariki — vrijdag 25 juni`,
          `Labour Day — maandag 25 oktober`,
          `Eerste Kerstdag — zaterdag 25 december (maandag 27 december); Boxing Day — zondag 26 december (dinsdag 28 december)`,
        ],
      },
      {
        note: `In de tabel van Employment New Zealand voor 2027 staat Anzac Day vermeld als ‘Saturday 25 April’. 25 april 2027 valt echter op een zondag; de vrije maandag 26 april verandert daardoor niet.`,
      },
      { h2: "Regionale Anniversary Days" },
      {
        p: `Elke regio heeft daarnaast een eigen jubileumdag (Anniversary Day), meestal op de maandag die het dichtst bij de historische datum ligt. Voorbeelden:`,
      },
      {
        ul: [
          `Wellington — maandag 19 januari 2026 / maandag 25 januari 2027`,
          `Auckland — maandag 26 januari 2026 / maandag 1 februari 2027`,
          `Otago — maandag 23 maart 2026 / maandag 22 maart 2027`,
          `Canterbury — vrijdag 13 november 2026 / vrijdag 12 november 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand wijst erop dat de regionale lijst fouten kan bevatten en dat de plaatselijke gemeente (council) de betrouwbaarste bron is.`,
      },
      { h2: "Wanneer bijna alle winkels dicht zijn" },
      {
        ul: [
          `Eerste Kerstdag`,
          `Goede Vrijdag`,
          `Eerste Paasdag (geen officiële feestdag, maar wel een sluitingsdag voor winkels — sommige councils staan plaatselijk openstelling toe)`,
          `Anzac Day tot 13.00 uur`,
        ],
      },
      {
        p: `Op deze dagen mogen sommige winkels toch open zijn, bijvoorbeeld zaken die eten en drinken of kant-en-klare maaltijden verkopen. Bepaalde toeristische plaatsen, zoals Queenstown en Taupō, hebben uitzonderingsregels.`,
      },
      {
        source: {
          label: "Employment New Zealand — Public holidays and anniversary dates",
          url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates",
        },
      },
      {
        source: {
          label: "Employment New Zealand — Restricted trading days for shops",
          url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/restricted-trading-days-for-shops",
        },
      },
    ],
    faq: [
      {
        q: "Wanneer is Matariki?",
        a: "Op vrijdag 10 juli 2026 en op vrijdag 25 juni 2027.",
      },
      {
        q: "Zijn winkels in Nieuw-Zeeland met Kerstmis open?",
        a: "Bijna alle winkels moeten op Eerste Kerstdag, Goede Vrijdag, Eerste Paasdag en in de ochtend van Anzac Day dicht. Er zijn uitzonderingen, bijvoorbeeld voor eten en drinken en in enkele toeristische plaatsen.",
      },
    ],
  },

  /* ── Noodnummers ── */
  {
    slug: "noodgevallen-en-veiligheid",
    enSlug: "emergency-and-safety",
    nav: "Noodnummers en veiligheid",
    title: `Noodnummers in Nieuw-Zeeland: ${F.emergencyNumber}, ${F.policeNonEmergency} en veiligheid in de natuur`,
    description: `${F.emergencyNumber} voor politie, brandweer en ambulance, ${F.policeNonEmergency} voor de politie zonder spoed. Wat u doet bij een aardbeving, een tsunami en vóór een wandeltocht.`,
    related: ["medische-zorg", "telefoon-en-simkaart", "autorijden-in-nieuw-zeeland"],
    blocks: [
      { h2: "Belangrijke nummers" },
      {
        ul: [
          `${F.emergencyNumber} — politie, brandweer of ambulance. Gratis, werkt ook op een mobiele telefoon zonder beltegoed. Een oproep naar 112 vanaf een mobiele telefoon wordt eveneens naar ${F.emergencyNumber} doorgeschakeld.`,
          `${F.policeNonEmergency} — politie wanneer er geen spoed is, dag en nacht bereikbaar (of online melden).`,
          `${F.roadIncidentMobile} — dringende, maar niet levensbedreigende verkeersincidenten, gratis vanaf een mobiele telefoon (niet vanaf een vaste lijn).`,
          `Healthline ${F.healthline} — gratis medisch advies, dag en nacht, met tolken.`,
        ],
      },
      {
        p: `Twijfelt u of het echt om een noodgeval gaat en maakt u zich zorgen, dan adviseert de Nieuw-Zeelandse politie: bel ${F.emergencyNumber} en vraag het na bij de meldkamer.`,
      },
      { h2: "Aardbeving: Drop, Cover, Hold" },
      {
        p: `Heel Nieuw-Zeeland loopt risico op aardbevingen. Als de grond beeft: ga op handen en knieën zitten, bescherm uw hoofd en nek (onder een stevige tafel, als die maar een paar stappen verderop staat) en houd u vast tot de beving stopt. Ren niet naar buiten en ga niet in een deuropening staan.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Elk deel van de kust kan getroffen worden. Bent u in de buurt van de kust en duurt een aardbeving langer dan een minuut of is het moeilijk om te blijven staan, ga dan direct naar hoger gelegen terrein of zo ver mogelijk landinwaarts — bij voorkeur te voet of met de fiets. Wacht niet op een officiële waarschuwing, en ga nooit kijken naar een tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `De autoriteiten kunnen waarschuwingen sturen naar mobiele telefoons in een getroffen gebied. Het bericht komt binnen met een luid signaal; onderbreek waar u mee bezig bent en volg de instructies. Aanmelden is niet nodig. De meeste telefoons die na 2017 zijn gekocht, kunnen de waarschuwingen ontvangen.`,
      },
      { h2: "Vóór een wandeltocht" },
      {
        ul: [
          `Kies een tocht die past bij uw conditie en ervaring, en controleer het weer — in de bergen slaat het snel om.`,
          `Neem warme kleding en extra eten mee.`,
          `Laat uw plannen achter bij iemand die u vertrouwt, met een tijdstip waarop alarm moet worden geslagen als u niet terug bent.`,
          `Zorg dat u hulp kunt inroepen. Het mobiele bereik is onvolledig; een noodbaken (Personal Locator Beacon, PLB) werkt ook waar telefoons het laten afweten. Een PLB kunt u huren, onder meer bij verschillende bezoekerscentra van het Department of Conservation.`,
        ],
      },
      { source: { label: "New Zealand Police — Call 111", url: "https://www.police.govt.nz/call-111" } },
      { source: { label: "New Zealand Police — Use 105", url: "https://www.police.govt.nz/use-105" } },
      {
        source: {
          label: "NEMA — Drop, Cover and Hold (factsheet)",
          url: "https://ja.getready.govt.nz/assets/Uploads/documents/earthquake/drop-cover-hold/drop-cover-earthquake-happens-fact-en-dec16.pdf",
        },
      },
      {
        source: {
          label: "NEMA — Long or Strong, Get Gone (factsheet)",
          url: "https://getready.govt.nz/assets/Uploads/documents/alternate-formats/large-print/pdf/09-long-strong-factsheet-lp-en-sep22.pdf",
        },
      },
      {
        source: {
          label: "Department of Conservation — Land Safety Code",
          url: "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/land-safety-code/",
        },
      },
    ],
    faq: [
      {
        q: "Wat is het alarmnummer in Nieuw-Zeeland?",
        a: `${F.emergencyNumber}. Dat geldt voor politie, brandweer en ambulance, is gratis en werkt op een mobiele telefoon ook zonder beltegoed. Een oproep naar 112 vanaf een mobiele telefoon wordt naar ${F.emergencyNumber} doorgeschakeld.`,
      },
      {
        q: "Wat doe ik als ik op het strand een zware aardbeving voel?",
        a: "Drop, Cover, Hold tot de beving stopt — en daarna direct naar hoger gelegen terrein of landinwaarts. Een lange of zware aardbeving is zelf al de tsunamiwaarschuwing.",
      },
    ],
  },

  /* ── Medische zorg ── */
  {
    slug: "medische-zorg",
    enSlug: "healthcare-for-visitors",
    nav: "Medische zorg en ACC",
    title: "Medische zorg in Nieuw-Zeeland voor bezoekers: ACC, kosten, verzekering",
    description:
      "ACC kan letsel door ongevallen bij bezoekers dekken, maar geen ziekte. Verdragen zijn er alleen met het VK en Australië, niet met Nederland of België.",
    related: ["noodgevallen-en-veiligheid", "telefoon-en-simkaart", "verblijfsduur"],
    blocks: [
      {
        p: `Het openbare gezondheidsstelsel in Nieuw-Zeeland is voor de meeste bezoekers niet gratis. Wat u betaalt, hangt af van twee afzonderlijke vragen: of u door een ongeval gewond bent geraakt, en of u recht hebt op publiek gefinancierde zorg.`,
      },
      { h2: "Ongevallen: ACC" },
      {
        p: `Nieuw-Zeeland heeft een schuldonafhankelijke ongevallenverzekering, uitgevoerd door de Accident Compensation Corporation (ACC). Die kan de behandeling van letsel door ongevallen vergoeden, ongeacht uw verblijfsstatus — dus ook bij bezoekers. Of er een aanvraag wordt ingediend, bepaalt uw arts of het ziekenhuis; u vult het aanvraagformulier tijdens de behandeling in, en ACC moet de aanvraag accepteren voordat er wordt betaald.`,
      },
      {
        note: `ACC geldt voor letsel door ongevallen. Het is geen ziektekostenverzekering: ziekte is geen ongeval, en ook bij letsel dekt ACC niet alles. Volgens de overheid moet u mogelijk een deel van de kosten zelf betalen.`,
      },
      { h2: "Ziekte: u betaalt doorgaans zelf" },
      {
        p: `Bezoekers zonder recht op publiek gefinancierde zorg kunnen openbare voorzieningen wel gebruiken, maar moeten daar normaal gesproken voor betalen. Huisartsenpraktijken (GP's) zijn particuliere ondernemingen, bepalen hun eigen tarieven en rekenen niet-ingeschreven patiënten meestal een hoger tarief (‘casual rate’). Inschrijven kunnen alleen mensen met recht op publiek gefinancierde zorg. Vraag vóór de afspraak naar de prijs.`,
      },
      { h2: "Verdragen alleen met het Verenigd Koninkrijk en Australië" },
      {
        ul: [
          `Verenigd Koninkrijk: Britse staatsburgers met hun gewone verblijfplaats in het VK krijgen tijdige behandeling voor klachten die na aankomst zijn ontstaan of verergerd, onder dezelfde voorwaarden als Nieuw-Zeelanders. Permanente ingezetenen van het VK zonder Brits staatsburgerschap vallen er niet onder.`,
          `Australië: Australiërs op tijdelijk bezoek krijgen direct noodzakelijke behandeling, inclusief ziekenhuiszorg en gesubsidieerde geneesmiddelen — maar geen gesubsidieerde huisartsbezoeken en geen gratis ambulancevervoer.`,
          `Met geen enkel ander land bestaat een verdrag — ook niet met Nederland of België.`,
        ],
      },
      {
        p: `Health New Zealand wijst erop dat geen van beide verdragen alles dekt en dat per 1 december 2026 verandert wie recht heeft op publiek gefinancierde gezondheidszorg.`,
      },
      { h2: "Reisverzekering" },
      {
        p: `De Nieuw-Zeelandse overheid raadt bezoekers met nadruk een uitgebreide reisverzekering met volledige medische dekking aan — vooral als u geen recht hebt op publiek gefinancierde zorg. Omdat er geen verdrag is met Nederland of België, geldt dat rechtstreeks voor reizigers met een Nederlands of Belgisch paspoort.`,
      },
      { h2: "Hulp krijgen" },
      {
        ul: [
          `Noodgeval: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — gratis advies, dag en nacht, tolken beschikbaar. Healthline verwijst u ook naar een huisartsenpost of een apotheek.`,
          `Ambulance-inzetten zijn in de regio Wellington gratis; elders rekent St John voor sommige inzetten kosten.`,
          `In grotere plaatsen zijn er apotheken met nachtdienst.`,
        ],
      },
      {
        source: {
          label: "Health New Zealand — Publicly funded healthcare",
          url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-healthcare",
        },
      },
      {
        source: {
          label: "Health New Zealand — Reciprocal health agreements",
          url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements",
        },
      },
      {
        source: {
          label: "govt.nz — Get publicly funded health services",
          url: "https://www.govt.nz/browse/health/public-health-services/get-publicly-funded-health-services/",
        },
      },
      {
        source: { label: "Health New Zealand — Healthline", url: "https://www.healthnz.govt.nz/online-phone-healthcare/healthline" },
      },
    ],
    faq: [
      {
        q: "Betaalt ACC ook voor toeristen?",
        a: "ACC kan de behandeling van letsel door ongevallen vergoeden, ongeacht uw verblijfsstatus, zodra ACC de aanvraag accepteert. Ziekte dekt ACC niet, en een deel van de kosten moet u mogelijk zelf betalen.",
      },
      {
        q: "Is de behandeling gratis voor Nederlandse en Belgische bezoekers?",
        a: "Nee. Nieuw-Zeeland heeft alleen gezondheidsverdragen met het Verenigd Koninkrijk en Australië. Andere bezoekers betalen doorgaans zelf — daarom raadt de overheid een reisverzekering met volledige medische dekking aan.",
      },
    ],
  },

  /* ── Autorijden ── */
  {
    slug: "autorijden-in-nieuw-zeeland",
    enSlug: "driving-in-new-zealand",
    nav: "Autorijden in Nieuw-Zeeland",
    title: "Autorijden in Nieuw-Zeeland met een buitenlands rijbewijs: wat bezoekers nodig hebben",
    description:
      "Links rijden, rijbewijs altijd bij u, niet in het Engels dan ook een vertaling of IDP. Alcohollimieten en de wijziging van november 2026.",
    related: ["noodgevallen-en-veiligheid", "verblijfsduur", "roken-en-alcohol", "telefoon-en-simkaart"],
    blocks: [
      {
        p: `Bezoekers mogen in Nieuw-Zeeland rijden met hun buitenlandse rijbewijs, zolang dat actueel en geldig is en u in Nieuw-Zeeland niet de rijbevoegdheid is ontzegd of geschorst. Met de NZeTA heeft dat niets te maken — die vervangt geen rijbewijs en beperkt het ook niet.`,
      },
      { h2: "Hoe lang een buitenlands rijbewijs geldig is" },
      {
        ul: [
          `Tot en met 31 oktober 2026: met een buitenlands rijbewijs voor personenauto's tot 18 maanden na de laatste binnenkomst, met een rijbewijs voor motor of vrachtwagen 12 maanden.`,
          `Vanaf 1 november 2026: voor rijbewijzen voor personenauto's wordt de termijn 12 maanden vanaf de dag van de laatste binnenkomst.`,
          `Bent u tussen 1 november 2024 en 31 oktober 2026 binnengekomen, dan blijft voor u de termijn van 18 maanden gelden.`,
        ],
      },
      {
        p: `Met een Nederlands of Belgisch paspoort mag u als bezoeker tot ${F.stayMonths} maanden per binnenkomst blijven (de ${F.stayUkMonths} maanden gelden alleen voor Britse paspoorten). Deze termijnen spelen dus alleen een rol als u met een ander visum aanzienlijk langer blijft.`,
      },
      { h2: "Als uw rijbewijs niet in het Engels is" },
      {
        p: `Dan hebt u daarnaast een nauwkeurige Engelse vertaling of een internationaal rijbewijs (IDP) nodig — en altijd ook het originele rijbewijs. De vertaling moet afkomstig zijn van een door de NZ Transport Agency (NZTA) erkende vertaaldienst, van een ambassade, consulaat of High Commission, of van de instantie die uw rijbewijs heeft afgegeven. Een IDP dat is afgegeven op grond van een VN-verdrag over het wegverkeer wordt als vertaling erkend; voor rijbewijzen voor personenauto's mag het geldig zijn of ten hoogste zes maanden verlopen.`,
      },
      {
        note: `Of een Nederlands of Belgisch rijbewijs als ‘in het Engels’ geldt, zeggen de Nieuw-Zeelandse autoriteiten niet uitdrukkelijk. De regel luidt alleen: is het niet in het Engels, dan horen een erkende vertaling of een IDP en het origineel erbij. Wilt u een huurauto nemen, dan raadt de NZTA aan vóór het afsluiten van het contract bij het verhuurbedrijf na te gaan of uw rijbewijs geschikt is voor het gewenste voertuig. De minimumleeftijd en andere voorwaarden bepaalt elk bedrijf zelf.`,
      },
      { h2: "Regels die bezoekers vaak verrassen" },
      {
        ul: [
          `Links rijden — en op elk kruispunt en bij het inslaan van een weg links aanhouden.`,
          `Bij een stopbord volledig stoppen en daarna al het verkeer voorlaten. Op een rotonde met de klok mee rijden en voorrang geven aan verkeer van rechts.`,
          `Op eenstrooksbruggen geeft de kleine rode pijl op het bord aan welke richting moet wachten.`,
          `Een doorgetrokken gele streep aan uw kant van de middenstreep betekent een inhaalverbod.`,
          `Iedereen in het voertuig moet de gordel dragen; kinderen jonger dan 7 jaar hebben een goedgekeurd kinderzitje nodig.`,
          `Uw telefoon tijdens het rijden in de hand gebruiken is verboden — NZ$150 boete en 20 strafpunten.`,
          `Snelheden worden in km/u aangegeven en staan op borden. Voertuigen zwaarder dan 3.500 kg of met een aanhanger (ook een caravan) mogen ten hoogste 90 km/u rijden, ook waar 100 is toegestaan.`,
        ],
      },
      { h2: "Alcohol, drugs en te hard rijden" },
      {
        ul: [
          `Bestuurders van 20 jaar en ouder: limiet van 250 microgram alcohol per liter uitgeademde lucht (50 mg per 100 ml bloed).`,
          `Bestuurders jonger dan 20 jaar: de limiet is nul.`,
          `De politie mag op elk moment adem- en speekseltests op alcohol en drugs afnemen.`,
          `Boetes voor te hard rijden lopen van NZ$30 (minder dan 10 km/u te hard) tot NZ$630 (tot 50 km/u te hard); bij meer dan 40 km/u te hard volgt bovendien mogelijk een rijverbod van 28 dagen.`,
        ],
      },
      {
        p: `Wil de politie u aanhouden, dan rijdt die achter u met rode en blauwe zwaailichten en sirene. Stop zo snel mogelijk veilig langs de kant van de weg en blijf in de auto wachten. Dringende, maar niet levensbedreigende verkeersincidenten meldt u vanaf een mobiele telefoon via ${F.roadIncidentMobile}.`,
      },
      {
        note: `De NZTA publiceert de brochure ‘Driving in New Zealand’ voor bezoekers in veel talen, en daarnaast de volledige New Zealand Road Code online.`,
      },
      {
        source: {
          label: "NZ Transport Agency — Driving on NZ roads (visitors)",
          url: "https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/driving-on-nz-roads",
        },
      },
      {
        source: {
          label: "NZ Transport Agency — Driving in New Zealand booklet",
          url: "https://www.nzta.govt.nz/resources/driving-in-new-zealand-booklet",
        },
      },
      {
        source: {
          label: "New Zealand Police — Road rules and reasons",
          url: "https://www.police.govt.nz/advice-services/driving-and-road-safety/being-safe-road-rules-and-reasons",
        },
      },
      {
        source: { label: "New Zealand Police — Speeding fines", url: "https://www.police.govt.nz/faq/what-are-the-fines-for-speeding" },
      },
    ],
    faq: [
      {
        q: "Mag ik in Nieuw-Zeeland rijden met mijn Nederlandse of Belgische rijbewijs?",
        a: "Ja, als het actueel en geldig is. Is het niet in het Engels, neem dan een erkende Engelse vertaling of een internationaal rijbewijs mee, samen met het origineel.",
      },
      {
        q: "Welke alcohollimiet geldt in Nieuw-Zeeland?",
        a: "250 microgram per liter uitgeademde lucht (50 mg per 100 ml bloed) voor bestuurders van 20 jaar en ouder, nul voor bestuurders jonger dan 20.",
      },
      {
        q: "Aan welke kant van de weg wordt gereden?",
        a: "Links. Houd op elk kruispunt en bij het inslaan van een weg links aan.",
      },
    ],
  },

  /* ── Roken en alcohol ── */
  {
    slug: "roken-en-alcohol",
    enSlug: "smoking-and-alcohol",
    nav: "Roken, vapen en alcohol",
    title: "Roken, vapen en alcohol in Nieuw-Zeeland: de regels",
    description:
      "Alcohol, tabak en vapes vanaf 18 jaar; voor bezoekers geldt het paspoort als legitimatie. Binnen in bars rookverbod, plus plaatselijke alcoholverboden.",
    related: ["autorijden-in-nieuw-zeeland", "feestdagen", "aankomstverklaring"],
    blocks: [
      { h2: "Alcohol kopen: vanaf 18, met paspoort" },
      {
        p: `De wettelijke minimumleeftijd voor de aankoop is 18 jaar. Wie er 25 of jonger uitziet, moet mogelijk een leeftijdsbewijs tonen. Erkend worden alleen een paspoort, een Nieuw-Zeelands rijbewijs of een Kiwi Access Card. Een buitenlands rijbewijs staat niet op de lijst — neem dus uw paspoort mee als u iets wilt drinken.`,
      },
      {
        ul: [
          `Bars, pubs en clubs moeten uiterlijk om 4.00 uur sluiten; supermarkten en slijterijen verkopen alcohol tussen 7.00 en 23.00 uur (councils kunnen andere tijden vaststellen).`,
          `Dronken personen mogen niet worden bediend en niet worden toegelaten in horecazaken met een vergunning.`,
          `Wie een vals leeftijdsbewijs gebruikt, riskeert een boete van NZ$250.`,
          `Aan personen jonger dan 18 mag alleen alcohol worden verstrekt door ouders of voogden, of met hun uitdrukkelijke toestemming.`,
        ],
      },
      { h2: "Alcoholverbodszones" },
      {
        p: `In de meeste steden geldt een alcoholverbod op bepaalde openbare plaatsen, zoals in het centrum of rond stadions. Wie daar drinkt of een geopende verpakking bij zich heeft, riskeert een boete van NZ$250 of een arrestatie — en een verbodszone kan ook parkeerterreinen omvatten, niet alleen straten en parken. Ook drinken in het openbaar vervoer, taxi's inbegrepen, kan een boete opleveren.`,
      },
      {
        p: `Elke council stelt zijn eigen zones en tijden vast. In Hamilton bijvoorbeeld is drinken in het openbaar in het centrum de klok rond verboden, en op alle andere openbare plaatsen van 22.00 tot 6.00 uur. Raadpleeg de website van de council van de stad waar u bent.`,
      },
      { h2: "Roken en vapen" },
      {
        ul: [
          `Roken en vapen zijn binnen op werkplekken, in horecazaken met een vergunning en in sommige besloten openbare ruimten altijd verboden — bars, restaurants, cafés, casino's en clubs zijn sinds 2004 binnen rookvrij.`,
          `Op het hele terrein van scholen en kinderdagverblijven zijn beide verboden, binnen en buiten.`,
          `Roken en vapen in de auto met kinderen aan boord is verboden.`,
          `Veel councils hebben rookvrije parken, speeltuinen of evenementen.`,
          `Tabak en vapeproducten mag u pas vanaf 18 jaar kopen.`,
        ],
      },
      {
        p: `Wegwerpvapes mogen sinds 17 juni 2025 niet meer worden verkocht. De wet voor een ‘rookvrije generatie’, die de verkoop van tabak aan iedereen vanaf een bepaald geboortejaar zou hebben verboden, is nooit in werking getreden; die werd in 2024 ingetrokken, zodat de minimumleeftijd 18 jaar blijft.`,
      },
      { h2: "Zelf meegebrachte drank en tabak" },
      {
        p: `Reizigers van ${F.customsAlcoholAgeMin} jaar en ouder mogen belastingvrij tot ${F.customsWineBeerLitres} liter wijn of bier, ${F.customsSpiritsBottles} flessen sterke drank of likeur (elk tot 1,125 liter) en ${F.customsCigarettes} sigaretten of 50 g tabaksproducten invoeren. Wat daarboven gaat, moet worden aangegeven.`,
      },
      {
        source: {
          label: "New Zealand Police — Visitors' safety guide",
          url: "https://www.police.govt.nz/advice/personal-community/keeping-safe/visitors-safety-guide",
        },
      },
      {
        source: {
          label: "Ministry of Justice — Sale and supply of alcohol: key points for the public",
          url: "https://www.justice.govt.nz/justice-sector-policy/key-initiatives/key-initiatives-archive/sale-and-supply-of-alcohol/key-points-for-the-public/",
        },
      },
      {
        source: {
          label: "Ministry of Health — About the Smokefree Act",
          url: "https://www.health.govt.nz/regulation-legislation/vaping-herbal-smoking-and-smokeless-tobacco/about-the-smokefree-act",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Duty-free shopping",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/duty-free-shopping",
        },
      },
    ],
    faq: [
      {
        q: "Vanaf welke leeftijd mag je in Nieuw-Zeeland alcohol kopen?",
        a: "De wettelijke minimumleeftijd voor de aankoop is 18. Aan personen jonger dan 18 mogen alleen ouders of voogden alcohol verstrekken, of anderen met hun toestemming.",
      },
      {
        q: "Kan ik mijn Nederlandse of Belgische rijbewijs in een bar als legitimatie gebruiken?",
        a: "Nee. Als leeftijdsbewijs gelden alleen een paspoort, een Nieuw-Zeelands rijbewijs of een Kiwi Access Card.",
      },
      {
        q: "Mag ik op het terras van een restaurant roken?",
        a: "De wet verbiedt roken en vapen binnen. Buiten is het wettelijk toegestaan, maar de zaak kan het ook daar verbieden, en sommige councils hebben rookvrije buitenruimten.",
      },
    ],
  },

  /* ── Toegevoegd 2026-11-15 (Engels major-airports / public-transport, gecontroleerd 15 november 2026).
        ⚠️ Net als in de Engelse versie geen voorzieningen/SkyBus van Auckland Airport, geen AirportLink-tarieven
           en geen tariefbedragen voor Christchurch en Queenstown (niet bevestigd). ── */
  {
    slug: "luchthavens-nieuw-zeeland",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Internationale luchthavens",
    title: "De internationale luchthavens van Nieuw-Zeeland: Auckland, Wellington, Christchurch en Queenstown",
    description:
      "De vier luchthavens met eGates van de douane, wat er bij aankomst gebeurt en hoe u vanaf elke luchthaven met het openbaar vervoer de stad in komt.",
    related: ["openbaar-vervoer", "egate-nieuw-zeeland", "aankomstverklaring", "biobeveiliging"],
    blocks: [
      {
        p: `New Zealand Customs heeft op vier luchthavens eGates — Auckland, Wellington, Christchurch en Queenstown —, zowel voor aankomende als voor vertrekkende reizigers. Van deze vier verwerkt alleen Auckland transitpassagiers.`,
      },
      { h2: "Bij aankomst" },
      {
        ul: [
          `Vul de New Zealand Traveller Declaration (NZTD) in voordat u bij de paspoortcontrole komt. Volgens de douane wordt die automatisch gecontroleerd wanneer u uw paspoort bij de eGate scant of een grensbeambte uw paspoort controleert; u hoeft niets af te drukken.`,
          `De douane wijst erop dat de douanecontrole, de bagageafhandeling en de biobeveiligingscontrole langer dan normaal kunnen duren en dat er vaak wachtrijen zijn.`,
          `Alle internationale aankomsten ondergaan een risicobeoordeling op het gebied van biobeveiliging.`,
        ],
      },
      { h2: "De eGates worden tot september 2027 vervangen" },
      {
        p: `De douane vervangt tot september 2027 in het hele land de eGates en wijst erop dat dit tot langere wachttijden dan normaal kan leiden. Wie in deze periode uit Nieuw-Zeeland vertrekt, moet volgens de douane beslist extra tijd inplannen voor het vertrek en de douaneafhandeling.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport is de enige luchthaven waarlangs u via Nieuw-Zeeland kunt reizen in transit, en transitpassagiers moeten in de transitzone blijven. Het openbaar vervoer tussen de luchthaven en de stad wordt verzorgd door Auckland Transport: de oranje AirportLink-bus vertrekt bij de internationale terminal vanaf halte A en bij de binnenlandse terminal vanaf halte B. Routes en betalen staan op onze pagina over het openbaar vervoer.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `De Airport Express rijdt zeven dagen per week tussen de luchthaven van Wellington en het centraal station (Wellington Railway Station).`,
          `De rit duurt afhankelijk van het verkeer ongeveer 25–35 minuten.`,
          `Verlaat de terminal op de begane grond via deur E en volg de bewegwijzering naar de Airport Express.`,
          `Volgens Wellington Airport kunt u bij de Snapper-kiosk op de begane grond bij deur E (vlak bij International Arrivals) Snapper-kaarten kopen voor NZ$10 of opwaarderen.`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `De bussen vertrekken aan de noordkant van International Arrivals naast het Novotel (uitgang via deur 9).`,
          `Lijn 3 rijdt van de luchthaven via Avonhead en het stadscentrum naar Sumner. Christchurch Airport beschrijft deze als een regelmatige verbinding, elke 10 minuten op doordeweekse dagen en elke 15 minuten in het weekend.`,
          `Lijn 29 rijdt van de luchthaven via Fendalton naar de stad, elke 30 minuten, zeven dagen per week.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Bij een internationale aankomst gaat u eerst door de paspoortcontrole en haalt u daarna uw bagage op.`,
          `De haltes van de openbare bussen liggen vóór de terminal en zijn goed aangegeven; de bussen stoppen ongeveer elke 15 minuten vlak bij de aankomst- en vertrekhal.`,
        ],
      },
      { source: { label: "New Zealand Customs Service — eGate", url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate" } },
      { source: { label: "New Zealand Customs Service — Travel by air", url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air" } },
      { source: { label: "Auckland Transport — Airport services", url: "https://at.govt.nz/bus-train-ferry/bus-services/airport-services" } },
      { source: { label: "Wellington Airport — Airport Express bus", url: "https://www.wellingtonairport.co.nz/transport/airport-express-bus/" } },
      { source: { label: "Christchurch Airport — Public transport", url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/" } },
      { source: { label: "Queenstown Airport — Arrivals guide", url: "https://www.queenstownairport.co.nz/at-the-airport/arrivals-guide/" } },
      { source: { label: "Queenstown Airport — Public bus transport", url: "https://www.queenstownairport.co.nz/parking-transport/transport-options/public-bus-transport/" } },
    ],
  },

  {
    slug: "openbaar-vervoer",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Openbaar vervoer",
    title: "Openbaar vervoer in Nieuw-Zeeland: Auckland, Wellington, Christchurch en Queenstown",
    description:
      "Hoe bezoekers in elke stad bus en trein betalen, luchthavenverbindingen, tariefplafonds en de Interislander-veerboot — volgens de vervoerders zelf.",
    related: ["luchthavens-nieuw-zeeland", "autorijden-in-nieuw-zeeland", "geld-en-fooien", "telefoon-en-simkaart"],
    blocks: [
      {
        p: `Elke regio heeft zijn eigen openbaar vervoer met een eigen kaart. In verschillende steden kunt u contactloos met uw bankpas betalen, maar de regels verschillen per plaats. Hieronder staat wat de betreffende vervoerders zelf vermelden.`,
      },
      { h2: "Auckland: van de luchthaven naar de stad" },
      {
        ul: [
          `De oranje AirportLink-bus verbindt de luchthaven van Auckland met Puhinui Station en Manukau Bus Station.`,
          `Vanaf Puhinui Station rijdt hij elke 10 minuten van 4.30 tot 0.40 uur, zeven dagen per week.`,
          `Van Puhinui Station naar de internationale terminal duurt het 18 tot 20 minuten, naar de binnenlandse terminal 13 tot 17 minuten.`,
          `In Puhinui rijden treinen van de East West Line en de South City Line naar Karanga-a-Hape, Te Waihorotiu en Waitematā.`,
          `Als alternatief rijdt lijn 38 tussen de luchthaven en Onehunga via het Māngere Town Centre; van Onehunga naar de luchthaven duurt het 30 tot 35 minuten.`,
          `Rijden er wegens werkzaamheden geen treinen, neem dan een vervangende bus naar Puhinui.`,
        ],
      },
      { h2: "Auckland: betalen" },
      {
        p: `Auckland Transport accepteert de AT HOP-kaart, contactloze debet- of creditcards (Visa, Mastercard, American Express, UnionPay) of een smartphone of smartwatch.`,
      },
      {
        ul: [
          `Een AT HOP-kaart kost bij persoonlijke aankoop NZ$5 (met ten minste NZ$1 opwaardering bij aankoop) of bij een automaat NZ$25 inclusief NZ$20 tegoed. De kaart is te koop in de binnenlandse en de internationale terminal van de luchthaven van Auckland.`,
          `Contactloze betalingen worden afgerekend tegen het HOP-tarief voor volwassenen.`,
          `Iedereen moet met zijn eigen contactloze kaart of eigen apparaat in- en uitchecken; contactloos kunt u niet voor anderen meebetalen.`,
          `Met de AT HOP-kaart betaalt u binnen 7 dagen ten hoogste NZ$50. Bij contactloos betalen geldt dit 7-dagenplafond niet, maar wel een dagplafond van NZ$20.`,
          `Bij overstappen moet u binnen 30 minuten na het uitchecken opnieuw inchecken en de reis binnen 4 uur afronden.`,
          `Fullers360 naar Waiheke en toeristische veerboten zijn uitgezonderd van contactloos betalen.`,
          `Papieren kaartjes zijn er alleen voor treinen en veerboten, niet voor bussen.`,
          `Komen uw contactloze ritten op één dag boven NZ$35, dan kunnen ze op uw rekeningafschrift als 2 afschrijvingen verschijnen.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `De Airport Express (AX) van Metlink rijdt zeven dagen per week elke 10–20 minuten, behalve de eerste ritten in de ochtend en de avond.`,
          `Van het station van Wellington naar de luchthaven duurt het ongeveer 25–35 minuten.`,
          `U betaalt aan boord met Snapper, contant of contactloos.`,
          `Volwassenen: NZ$12,00 contant of contactloos, NZ$9,23 met een Snapper-kaart. Kinderen: NZ$6,00 contant of contactloos, NZ$4,62 met een Snapper-kaart.`,
          `De Airport Express heeft een eigen contactloos systeem: houd bij het instappen uw kaart één keer tegen de terminal voor in de bus; uitchecken is niet nodig.`,
          `Kortingen buiten de spits en gratis overstappen gelden niet voor de Airport Express.`,
          `Met één Snapper-kaart kunnen tot 5 personen inchecken.`,
        ],
      },
      {
        p: `Metlink wijst erop dat buitenlandse tegenhangers van de SuperGold-kaart geen recht geven op gratis reizen buiten de spits.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `De Metro-bussen en -veerboten in Christchurch, Selwyn en Waimakariri gebruiken Motu Move voor betaling en vervoersbewijzen.`,
          `U kunt contactloos betalen met een credit- of debetkaart, ook met Apple Pay en Google Pay — maar slechts voor één persoon per kaart of apparaat.`,
          `Bent u niet in Christchurch, dan kunt u Motu Move-kaarten online bestellen voor NZ$10 per kaart, met een minimale opwaardering van NZ$5.`,
          `Alle betaalwijzen van Motu Move ondersteunen tariefplafonds en tot twee gratis overstappen binnen 2 uur.`,
        ],
      },
      {
        note: `Volgens Christchurch Airport worden Metrocards en contant geld in de Metro-bussen nog geaccepteerd, maar die worden op 23 november 2026 afgeschaft. Vanaf die datum kunt u Metro-ritten niet meer met een Metrocard of contant betalen.`,
      },
      { h2: "Queenstown: Orbus en de Bee Card" },
      {
        ul: [
          `Het Orbus-netwerk wordt geëxploiteerd door de Otago Regional Council.`,
          `Een geregistreerde Bee Card biedt de laagste tarieven; aan boord wordt ook contant geld aangenomen.`,
          `Voor niet-geregistreerde kaarten geldt het volwassenentarief.`,
          `Een Bee Card krijgt u online, in de PaperPlus-winkel in de luchthaventerminal of tijdens kantooruren op het kantoor van de Otago Regional Council in Frankton.`,
          `Wie binnen 45 minuten met dezelfde Bee Card overstapt, krijgt één gratis overstap.`,
        ],
      },
      { h2: "Tussen de eilanden en met de trein" },
      {
        p: `Great Journeys New Zealand van KiwiRail exploiteert de Interislander-veerboot over de Cookstraat tussen Wellington en Picton — een overtocht van 93 kilometer die drieënhalf uur duurt — en drie spoorlijnen: de Northern Explorer (Auckland–Wellington), de TranzAlpine (Christchurch–Greymouth) en de Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Tarieven, dienstregelingen en wijzigingen worden door elke vervoerder zelf gepubliceerd. Controleer voor uw reisdag de website van de betreffende vervoerder.`,
      },
      { source: { label: "Auckland Transport — Airport services", url: "https://at.govt.nz/bus-train-ferry/bus-services/airport-services" } },
      { source: { label: "Auckland Transport — Buy an AT HOP card", url: "https://at.govt.nz/bus-train-ferry/at-hop-card/buy-at-hop-card" } },
      { source: { label: "Auckland Transport — Using contactless payments", url: "https://at.govt.nz/bus-train-ferry/contactless-payments/using-contactless-payments-on-auckland-public-transport" } },
      { source: { label: "Auckland Transport — 7-day fare cap", url: "https://at.govt.nz/bus-train-ferry/at-hop-card/7-day-fare-cap-for-auckland-public-transport" } },
      { source: { label: "Auckland Transport — Visitors' guide to public transport", url: "https://at.govt.nz/bus-train-ferry/visitors-guide-to-public-transport-in-auckland" } },
      { source: { label: "Metlink — Airport Express", url: "https://www.metlink.org.nz/getting-started/airport-express" } },
      { source: { label: "Christchurch Airport — Public transport", url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/" } },
      { source: { label: "Queenstown Airport — Public bus transport", url: "https://www.queenstownairport.co.nz/parking-transport/transport-options/public-bus-transport/" } },
      { source: { label: "Great Journeys New Zealand — Interislander Cook Strait crossing", url: "https://www.greatjourneysnz.com/routes/interislander-cook-strait-crossing/" } },
      { source: { label: "Great Journeys New Zealand", url: "https://www.greatjourneysnz.com/" } },
    ],
  },
];

export const NL_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
