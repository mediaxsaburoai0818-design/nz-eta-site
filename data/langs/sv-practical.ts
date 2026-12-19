import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Svenska praktiska sidor efter ankomst (motsvarar engelska data/pages-practical.ts).
 * Läsare: innehavare av svenskt pass (viseringsfritt utan villkor → NZeTA; Sverige finns på eGate-listan).
 * Fakta = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ Lägg inte till fakta som saknas i den engelska versionen eller faktabladet.
 * ⚠️ Vistelse med svenskt pass: 3 månader per inresa (6 månader gäller bara brittiska pass).
 * ⚠️ Om ett svenskt körkort räknas som ”på engelska” är inte bekräftat → påstå det inte.
 * ⚠️ Siffror via F.
 */
/* Sidor kontrollerade mot officiella källor 2026-10-12 (visat kontrolldatum) */
const CHECKED = "12 oktober 2026";
/* Sidor kontrollerade 2026-11-15 (flygplatser-nya-zeeland / kollektivtrafik = engelska major-airports / public-transport) */
const CHECKED_NOV = "15 november 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "ankomst-till-nya-zeeland",
    enSlug: "arriving-in-new-zealand",
    nav: "Ankomst till Nya Zeeland",
    title: "Ankomst till Nya Zeeland: den praktiska guiden efter NZeTA",
    description:
      "NZeTA tar dig ombord på planet. Det som gäller sedan: eGate, biosäkerhet, pengar, bilkörning, mobil, sjukvård och helgdagar.",
    related: ["ankomstdeklaration", "biosakerhet", "egate-nya-zeeland"],
    blocks: [
      {
        p: `NZeTA avgör bara om du får gå ombord. När du väl har landat gäller andra regler — från gränskontrollen och biosäkerheten till bilkörning, pengar och sjukvård. Var och en av sidorna nedan är avstämd mot den ansvariga nyzeeländska myndigheten.`,
      },
      { h2: "Vid gränsen" },
      {
        links: [
          { href: "/sv/ankomstdeklaration/", label: "Ankomstdeklaration (NZTD)" },
          { href: "/sv/egate-nya-zeeland/", label: "eGate vid inresan" },
          { href: "/sv/biosakerhet/", label: "Biosäkerhet" },
          { href: "/sv/tullfria-mangder/", label: "Tullfria mängder" },
          { href: "/sv/lakemedel/", label: "Ta med läkemedel" },
        ],
      },
      { h2: "Under vistelsen" },
      {
        links: [
          { href: "/sv/vatskor-handbagage/", label: "Vätskor i handbagaget" },
          { href: "/sv/pengar-och-dricks/", label: "Pengar, kort och dricks" },
          { href: "/sv/ingen-gst-aterbetalning/", label: "Ingen GST-återbetalning" },
          { href: "/sv/mobil-och-simkort/", label: "Mobil och simkort" },
          { href: "/sv/eluttag-och-strom/", label: "Eluttag och ström" },
          { href: "/sv/helgdagar/", label: "Helgdagar 2026–2027" },
          { href: "/sv/nodnummer-och-sakerhet/", label: "Nödnummer och säkerhet" },
          { href: "/sv/sjukvard/", label: "Sjukvård och ACC" },
          { href: "/sv/bilkorning-i-nya-zeeland/", label: "Bilkörning i Nya Zeeland" },
          { href: "/sv/rokning-och-alkohol/", label: "Rökning, vejping och alkohol" },
          { href: "/sv/flygplatser-nya-zeeland/", label: "Internationella flygplatser" },
          { href: "/sv/kollektivtrafik/", label: "Kollektivtrafik" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nya-zeeland",
    enSlug: "egate-new-zealand",
    nav: "eGate vid inresan",
    title: `eGate i Nya Zeeland: från ${F.egateMinAge} år, även med svenskt pass`,
    description: `eGates i Auckland, Wellington, Christchurch och Queenstown: e-pass från ${F.egateCountries} länder, från ${F.egateMinAge} år. NZTD är fortfarande obligatorisk.`,
    related: ["ankomstdeklaration", "biosakerhet", "vatskor-handbagage"],
    blocks: [
      {
        p: `Den nyzeeländska tullen (New Zealand Customs) har automatiska eGates på fyra flygplatser — Auckland, Wellington, Christchurch och Queenstown — både vid inresa och utresa. Grinden läser av ditt elektroniska pass och jämför ditt ansikte biometriskt med passfotot.`,
      },
      { h2: "Vem kan använda eGate" },
      {
        ul: [
          `Du måste vara minst ${F.egateMinAge} år.`,
          `Du behöver ett e-pass (med chipsymbolen på omslaget) från något av de ${F.egateCountries} godkända länderna och territorierna.`,
          `Sverige finns på listan — liksom alla andra EU-länder, Storbritannien, Irland, USA, Kanada, Australien, Japan och Sydkorea.`,
          `Familjer med barn under 10 år hänvisas till en disk med gränstjänstemän.`,
        ],
      },
      {
        note: `NZeTA och eGate är två olika saker. NZeTA tar dig ombord på planet; eGate är bara det sätt på vilket ditt pass kontrolleras vid ankomsten. Det ena säger ingenting om det andra.`,
      },
      { h2: "Ankomstdeklarationen gäller ändå" },
      {
        p: `Alla som anländer måste fylla i New Zealand Traveller Declaration (NZTD) före passkontrollen — även den som använder eGate. Den är kostnadsfri. Deklarationen är kopplad till ditt pass och kontrolleras automatiskt när du skannar passet vid grinden, så du behöver inte skriva ut något.`,
      },
      { h2: "Vid grinden" },
      {
        ul: [
          `Ha passet redo för skanning.`,
          `Ta av hatt, halsduk eller slöja som täcker en del av ansiktet.`,
          `Glasögon får du ha på dig om du bär dem även på passfotot och bågarna är smala.`,
          `Vid utresa har du pass och boardingkort redo.`,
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
          label: "New Zealand Customs Service — elva ytterligare länder och territorier godkända för eGate (okt. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Kan resenärer med svenskt pass använda eGate?",
        a: `Ja. Sverige finns på den nyzeeländska tullens eGate-lista — förutsatt att du har ett e-pass och är minst ${F.egateMinAge} år.`,
      },
      {
        q: "Behöver jag ankomstdeklarationen även om jag använder eGate?",
        a: "Ja. Alla resenärer måste fylla i NZTD före passkontrollen. eGate kontrollerar den automatiskt när du skannar ditt pass.",
      },
      {
        q: "Kan mitt åttaåriga barn använda eGate?",
        a: `Nej. Åldersgränsen är ${F.egateMinAge} år, och familjer med barn under 10 år hänvisas till en disk med gränstjänstemän.`,
      },
    ],
  },

  /* ── Vätskor ── */
  {
    slug: "vatskor-handbagage",
    enSlug: "airport-security-liquids",
    nav: "Vätskor i handbagaget",
    title: `Vätskor i handbagaget i Nya Zeeland: ${F.liquidsContainerMl} ml, bara på utrikesflyg`,
    description: `Utrikesflyg från Nya Zeeland: vätskor i handbagaget i förpackningar på högst ${F.liquidsContainerMl} ml, en påse på ${F.liquidsBagLitres} liter. Inrikesflyg: ingen gräns.`,
    related: ["transit-auckland", "egate-nya-zeeland", "biosakerhet"],
    blocks: [
      {
        p: `Säkerhetskontrollen på nyzeeländska flygplatser sköts av Aviation Security Service (AvSec). Dess regler för pulver, vätskor, aerosoler och geler gäller handbagaget på utrikesflyg — inte inrikesflyg och inte incheckat bagage.`,
      },
      { h2: "Utrikesflyg: gränserna" },
      {
        ul: [
          `Varje förpackning får rymma högst ${F.liquidsContainerMl} ml — det är förpackningens storlek som räknas, inte hur mycket som finns kvar i den.`,
          `Alla förpackningar tillsammans måste få plats i en återförslutningsbar plastpåse på ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (ungefär ${F.liquidsBagLitres} liter).`,
          `Står både milliliter och gram på en förpackning är det millilitrarna som gäller.`,
          `Sprayflaskor måste ha lock eller spärr.`,
          `Allt som är större ska ligga i det incheckade bagaget.`,
        ],
      },
      { h2: "En egen gräns för pulver" },
      {
        p: `Nya Zeeland begränsar dessutom oorganiska pulver (till exempel vissa kosmetika eller badsalter) till ${F.powdersMl} ml respektive ${F.powdersMl} g per person — ungefär lika mycket som en dryckesburk. Pulver behöver inte ligga i plastpåsen.`,
      },
      { h2: "Undantag" },
      {
        ul: [
          `Receptbelagda läkemedel som du behöver under flygningen: i originalförpackning, utfärdade i ditt namn (som i resehandlingen), med läkarintyg om behovet inte är uppenbart.`,
          `Mat, dryck, modersmälksersättning, mjölk och barnmat för ett litet barn, i en mängd som är rimlig för flygningen.`,
          `Särskilda dietprodukter, med intyg från läkare.`,
          `Taxfreevaror som du har köpt i Nya Zeeland efter säkerhetskontrollen.`,
        ],
      },
      {
        note: `Fryst mat räknas ändå som vätska om den är flytande eller bredbar i rumstemperatur. Går din resa via fler länder rekommenderar AvSec att du kontrollerar reglerna på varje flygplats längs vägen — även för taxfreeinköp från Nya Zeeland.`,
      },
      { h2: "Inrikesflyg" },
      {
        p: `På flygningar inom Nya Zeeland finns ingen begränsning för vätskor, och läkemedel får du ta med utan inskränkning. Vissa regionala flygningar med plan som har färre än 90 platser har ingen säkerhetskontroll alls.`,
      },
      {
        p: `AvSec rekommenderar att du är på flygplatsen 90 minuter före ett inrikesflyg och tre timmar före ett utrikesflyg.`,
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
        q: "Finns det en vätskegräns på inrikesflyg i Nya Zeeland?",
        a: "Nej. AvSec:s gränser gäller bara handbagaget på utrikesflyg.",
      },
      {
        q: "Får jag ta med bröstmjölksersättning genom kontrollen?",
        a: "Ja. Modersmälksersättning, mjölk, barnmat och dryck för ett litet barn är tillåtna utöver gränserna, i en mängd som är rimlig för flygningen.",
      },
      {
        q: "Räknas en halvtom flaska på 200 ml?",
        a: `Den släpps inte igenom. Det avgörande är förpackningens storlek — varje förpackning över ${F.liquidsContainerMl} ml nekas, även om den innehåller mindre.`,
      },
    ],
  },

  /* ── Pengar ── */
  {
    slug: "pengar-och-dricks",
    enSlug: "money-and-tipping",
    nav: "Pengar, kort och dricks",
    title: "Pengar i Nya Zeeland: kontanter, kort, GST och dricks",
    description: `Du betalar i nyzeeländska dollar. Priser inkluderar ${F.gstRate} GST eller anger att den tillkommer, dricks är inte vanligt, kontanter från ${F.customsCashThreshold} ska deklareras.`,
    related: ["ingen-gst-aterbetalning", "kostnad", "ankomstdeklaration"],
    blocks: [
      {
        p: `Valutan är nyzeeländsk dollar (NZD). Visa och Mastercard accepteras oftast, och många butiker i de större städerna tar emot Apple Pay. Resecheckar accepteras inte längre.`,
      },
      { h2: "Sedlar, mynt och avrundning" },
      {
        ul: [
          `Sedlar: 5, 10, 20, 50 och 100 dollar.`,
          `Mynt: 10, 20 och 50 cent samt 1 och 2 dollar — det finns inga mynt på 1, 2 eller 5 cent.`,
          `Vid kontantbetalning avrundas beloppet: de flesta butiker avrundar belopp som slutar på 1–4 cent nedåt och belopp som slutar på 6–9 cent uppåt. Hur 5 cent hanteras bestämmer butiken.`,
        ],
      },
      { h2: `GST är ${F.gstRate}` },
      {
        p: `På varor och tjänster tillkommer ${F.gstRate} Goods and Services Tax (GST). Enligt Commerce Commission måste priser inkludera GST eller tydligt ange att den inte ingår. Priset på hyllan kan du rimligen förvänta dig även i kassan. En upplysning med finstilt text om att GST tillkommer räcker i regel inte.`,
      },
      {
        note: `Besökare kan inte få tillbaka GST vid utresan. Den som vill undvika den vid ett större köp måste ordna det redan vid köpet — se sidan om GST-återbetalning.`,
      },
      { h2: "Avgifter vid kortbetalning" },
      {
        p: `Vissa butiker tar ut en avgift för kortbetalningar. I så fall måste den anges tydligt — på en skylt vid terminalen eller i varukorgen på nätet. Företag förväntas erbjuda minst ett betalsätt utan avgift; i butik innebär det oftast att du sätter in eller drar ditt betalkort i stället för att betala kontaktlöst.`,
      },
      { h2: "Dricks" },
      {
        p: `Dricks är inte obligatoriskt i Nya Zeeland, inte heller på restauranger och barer. Hotell och restauranger lägger inte på någon serviceavgift på notan. Att lämna dricks för god service är helt ditt eget val.`,
      },
      { h2: `Kontanter från ${F.customsCashThreshold}` },
      {
        p: `Kontanter på ${F.customsCashThreshold} eller mer (eller motsvarande i utländsk valuta) måste du deklarera för tullen — både vid inresa och vid utresa. Vid utresa görs det med en Border Cash Report, på papper eller online inom 72 timmar före resan.`,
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
        q: "Lämnar man dricks i Nya Zeeland?",
        a: "Det förväntas inte. Enligt Tourism New Zealand är dricks inte obligatoriskt, inte heller på restauranger och barer, och det står ingen serviceavgift på notan.",
      },
      {
        q: "Anges priserna inklusive skatt?",
        a: `I regel ja. Priser måste inkludera ${F.gstRate} GST eller tydligt ange att den inte ingår.`,
      },
      {
        q: "Hur mycket kontanter får jag ta med till Nya Zeeland?",
        a: `Det finns ingen övre gräns, men ${F.customsCashThreshold} eller mer (eller motsvarande i utländsk valuta) måste du deklarera för tullen vid inresa och utresa.`,
      },
    ],
  },

  /* ── GST-återbetalning ── */
  {
    slug: "ingen-gst-aterbetalning",
    enSlug: "gst-refund-for-visitors",
    nav: "Ingen GST-återbetalning",
    title: "GST-återbetalning för turister i Nya Zeeland? Finns inte — så gör du i stället",
    description: `Nya Zeeland betalar inte tillbaka GST till besökare. De ${F.gstRate} kan bara undvikas vid köpet: taxfree, frakt utomlands eller upphämtning airside.`,
    related: ["pengar-och-dricks", "vatskor-handbagage", "ankomstdeklaration"],
    blocks: [
      {
        p: `Många länder betalar tillbaka momsen till besökare som reser ut. Det gör inte Nya Zeeland. Den nyzeeländska tullen säger det rakt ut: för varor som du har köpt i Nya Zeeland finns ingen GST-återbetalning. På flygplatsen finns ingen återbetalningsdisk och inte heller något formulär att skicka in i efterhand.`,
      },
      { h2: "Så handlar du utan GST" },
      {
        p: `GST kan bara undvikas om du ordnar det redan vid köpet. Tullen nämner tre möjligheter:`,
      },
      {
        ul: [
          `Handla i en taxfreebutik.`,
          `Låta handlaren skicka varan utomlands.`,
          `Låta handlaren leverera varan till säkerhetsområdet — till exempel till ett upphämtningsställe i den internationella terminalen efter tull och säkerhetskontroll —, där du hämtar den vid avresan.`,
        ],
      },
      {
        p: `Skattemyndigheten Inland Revenue behandlar sådana försäljningar som GST-fria (zero-rated): handlaren skickar varan utomlands eller till flygplatsen, där du hämtar den vid avresan. Fråga innan du betalar om butiken erbjuder det här — det gör inte alla handlare.`,
      },
      {
        note: `Varor som köps på det här sättet lämnar Nya Zeeland tillsammans med dig eller skickas utomlands. I hemlandet kan tull eller skatt då tillkomma, enligt de tullfria mängder som gäller där.`,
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
        q: "Kan jag få tillbaka GST på flygplatsen i Auckland?",
        a: "Nej. Nya Zeeland har inget system för GST-återbetalning till besökare. GST kan bara undvikas vid köpet — via taxfreebutiker, frakt genom handlaren eller leverans till säkerhetsområdet.",
      },
      {
        q: "Är priset i taxfreebutiken redan utan GST?",
        a: "Taxfreebutikers försäljning till avresande internationella resenärer är GST-fri (zero-rated) — därför säljs varorna där utan GST.",
      },
    ],
  },

  /* ── Mobil ── */
  {
    slug: "mobil-och-simkort",
    enSlug: "phones-and-sim-cards",
    nav: "Mobil och simkort",
    title: "Mobilen i Nya Zeeland: simkort, täckning och wifi",
    description: `För det lokala nätet behöver du ett nyzeeländskt simkort. God täckning i städerna, luckor på landsbygden. ${F.emergencyNumber} är gratis även utan saldo.`,
    related: ["nodnummer-och-sakerhet", "bilkorning-i-nya-zeeland", "eluttag-och-strom"],
    blocks: [
      {
        p: `Tourism New Zealands råd är enkelt: den som vill ringa och använda mobildata i det nyzeeländska nätet med en utländsk telefon köper ett simkort hos någon av de lokala operatörerna — ett kontantkort rekommenderas.`,
      },
      { h2: "Innan du köper" },
      {
        ul: [
          `Vill du i stället använda roaming med ditt svenska simkort, fråga din egen operatör om priset före resan — roamingkostnaderna bestäms av den, inte av Nya Zeeland.`,
          `Kontantkortspaket skiljer sig främst i datamängd; jämför erbjudandena direkt på operatörernas webbplatser.`,
        ],
      },
      { h2: "Täckning" },
      {
        p: `Större städer och orter har stark mobiltäckning, och 5G finns. Utanför dem varierar täckningen kraftigt. I vissa lantliga och avlägsna områden finns ingen täckning alls. Lita inte på att du kan ringa efter hjälp med mobilen i obygden.`,
      },
      { h2: "Gratis wifi" },
      {
        p: `De stora flygplatserna och vissa regionala flygplatser erbjuder gratis wifi i terminalerna, liksom folkbiblioteken i hela landet.`,
      },
      { h2: "Nödsamtal" },
      {
        p: `Samtal till ${F.emergencyNumber} är kostnadsfria och fungerar från mobilen även utan saldo. Den som ringer 112 från en mobil i Nya Zeeland kopplas också till ${F.emergencyNumber}.`,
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
        q: "Fungerar 112 i Nya Zeeland?",
        a: `Ja. Enligt den nyzeeländska polisen kopplas ett samtal till 112 från en mobil i Nya Zeeland vidare till ${F.emergencyNumber}.`,
      },
      {
        q: "Har jag täckning på vandringsleder?",
        a: "Ofta inte. I vissa lantliga och avlägsna områden finns ingen täckning. Ta med en nödsändare (Personal Locator Beacon) i obygden i stället för att lita på mobilen.",
      },
    ],
  },

  /* ── Eluttag ── */
  {
    slug: "eluttag-och-strom",
    enSlug: "power-plugs",
    nav: "Eluttag och ström",
    title: `Eluttag i Nya Zeeland: typ I, ${F.voltage} ${F.frequency} — adapter behövs`,
    description: `Nya Zeeland använder kontakter av typ I med två snedställda platta stift, nätspänning ${F.voltage}, ${F.frequency}. Svenska stickproppar behöver en adapter.`,
    related: ["mobil-och-simkort", "pengar-och-dricks", "vad-ar-nzeta"],
    blocks: [
      {
        p: `I Nya Zeeland används kontakter av typ I — samma som i Australien och på många öar i Stilla havet. Den har tre platta stift: två snedställda som ett upp och nedvänt V och ett lodrätt under dem. Nätspänningen är ${F.voltage} vid ${F.frequency}.`,
      },
      { h2: "Adapter eller spänningsomvandlare?" },
      {
        ul: [
          `En adapter anpassar bara kontaktens form. Den behöver du om inte din apparat redan har en kontakt av typ I — svenska stickproppar (typ C/F) passar inte i nyzeeländska eluttag.`,
          `En spänningsomvandlare (transformator) ändrar spänningen. Den behöver du bara om din apparat inte är gjord för den nyzeeländska spänningen.`,
          `Titta på märkskylten på apparaten eller laddaren: Tourism New Zealand rekommenderar att du kontrollerar att det tydligt står att den kan användas säkert upp till 240 volt.`,
          `Om inte — till exempel för vissa apparater avsedda för länder med lägre spänning som USA, Kanada eller Japan — behöver du även en spänningsomvandlare.`,
        ],
      },
      {
        note: `I många hotell- och motellbadrum finns ett uttag på 110 V. Det är bara avsett för elektriska rakapparater (dimensionerat för 20 watt) — anslut ingenting annat där.`,
      },
      {
        p: `Elektriska apparater som säljs i Nya Zeeland måste vara gjorda för det vanliga elnätet med ${F.voltage} ${F.frequency} och märkta därefter.`,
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
        q: "Passar svenska stickproppar i Nya Zeeland?",
        a: "Nej. Europeiska stickproppar (typ C/F) behöver en adapter för de nyzeeländska uttagen av typ I.",
      },
      {
        q: "Fungerar en australisk kontakt i Nya Zeeland?",
        a: "Ja. Båda länderna använder kontakter av typ I.",
      },
    ],
  },

  /* ── Helgdagar ── */
  {
    slug: "helgdagar",
    enSlug: "public-holidays",
    nav: "Helgdagar 2026–2027",
    title: "Helgdagar i Nya Zeeland 2026 och 2027 (och när butikerna stänger)",
    description:
      "Officiella helgdagar i Nya Zeeland 2026 och 2027, regionala Anniversary Days och de tre och en halv dagar då nästan alla butiker håller stängt.",
    related: ["vistelsens-langd", "pengar-och-dricks", "bilkorning-i-nya-zeeland"],
    blocks: [
      {
        p: `Datumen nedan är de helgdagar som Employment New Zealand har publicerat. Infaller en helgdag på en helg flyttas den ofta till måndagen därpå (”Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Nyårsdagen (New Year's Day) — torsdag 1 januari; dagen efter nyårsdagen — fredag 2 januari`,
          `Waitangi Day — fredag 6 februari`,
          `Långfredagen — 3 april; annandag påsk — 6 april`,
          `Anzac Day — lördag 25 april (för de flesta anställda måndag 27 april)`,
          `King's Birthday (kungens födelsedag) — måndag 1 juni`,
          `Matariki — fredag 10 juli`,
          `Labour Day — måndag 26 oktober`,
          `Juldagen (Christmas Day) — fredag 25 december; Boxing Day — lördag 26 december (för de flesta anställda måndag 28 december)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Nyårsdagen — fredag 1 januari; dagen efter nyårsdagen — lördag 2 januari (måndag 4 januari)`,
          `Waitangi Day — lördag 6 februari (måndag 8 februari)`,
          `Långfredagen — 26 mars; annandag påsk — 29 mars`,
          `Anzac Day — söndag 25 april (måndag 26 april)`,
          `King's Birthday — måndag 7 juni`,
          `Matariki — fredag 25 juni`,
          `Labour Day — måndag 25 oktober`,
          `Juldagen — lördag 25 december (måndag 27 december); Boxing Day — söndag 26 december (tisdag 28 december)`,
        ],
      },
      {
        note: `I Employment New Zealands tabell för 2027 står Anzac Day som ”Saturday 25 April”. Men 25 april 2027 är en söndag; den lediga måndagen 26 april påverkas inte av det.`,
      },
      { h2: "Regionala Anniversary Days" },
      {
        p: `Varje region har dessutom sin egen årsdag (Anniversary Day), oftast den måndag som ligger närmast det historiska datumet. Exempel:`,
      },
      {
        ul: [
          `Wellington — måndag 19 januari 2026 / måndag 25 januari 2027`,
          `Auckland — måndag 26 januari 2026 / måndag 1 februari 2027`,
          `Otago — måndag 23 mars 2026 / måndag 22 mars 2027`,
          `Canterbury — fredag 13 november 2026 / fredag 12 november 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand påpekar att den regionala listan kan innehålla fel och att den lokala kommunen (council) är den mest tillförlitliga källan.`,
      },
      { h2: "När nästan alla butiker håller stängt" },
      {
        ul: [
          `Juldagen`,
          `Långfredagen`,
          `Påskdagen (ingen helgdag, men med stängda butiker — vissa councils tillåter öppethållande lokalt)`,
          `Anzac Day fram till kl. 13`,
        ],
      },
      {
        p: `Vissa butiker får ändå hålla öppet dessa dagar, till exempel sådana som säljer mat och dryck eller färdiglagad mat. Vissa turistorter som Queenstown och Taupō har undantag.`,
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
        q: "När är Matariki?",
        a: "Fredag 10 juli 2026 och fredag 25 juni 2027.",
      },
      {
        q: "Har butikerna i Nya Zeeland öppet på juldagen?",
        a: "Nästan alla butiker måste hålla stängt på juldagen, långfredagen, påskdagen och förmiddagen på Anzac Day. Undantag finns till exempel för mat och dryck samt på vissa turistorter.",
      },
    ],
  },

  /* ── Nödnummer ── */
  {
    slug: "nodnummer-och-sakerhet",
    enSlug: "emergency-and-safety",
    nav: "Nödnummer och säkerhet",
    title: `Nödnummer i Nya Zeeland: ${F.emergencyNumber}, ${F.policeNonEmergency} och säkerhet i naturen`,
    description: `${F.emergencyNumber} för polis, brandkår och ambulans, ${F.policeNonEmergency} för polisen när det inte är akut. Vad du gör vid jordbävning, tsunami och före en vandring.`,
    related: ["sjukvard", "mobil-och-simkort", "bilkorning-i-nya-zeeland"],
    blocks: [
      { h2: "Viktiga nummer" },
      {
        ul: [
          `${F.emergencyNumber} — polis, brandkår eller ambulans. Kostnadsfritt, fungerar även från mobil utan saldo. 112 från mobilen kopplas också vidare till ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — polisen när det inte är akut, dygnet runt (eller anmäl online).`,
          `${F.roadIncidentMobile} — brådskande men inte livshotande händelser i trafiken, kostnadsfritt från mobil (inte från fast telefon).`,
          `Healthline ${F.healthline} — kostnadsfri sjukvårdsrådgivning dygnet runt, med tolkar.`,
        ],
      },
      {
        p: `Om du är osäker på om det verkligen är en nödsituation och är orolig råder den nyzeeländska polisen dig att ringa ${F.emergencyNumber} och fråga larmcentralen.`,
      },
      { h2: "Jordbävning: Drop, Cover, Hold" },
      {
        p: `Hela Nya Zeeland är utsatt för jordbävningar. När det skakar: gå ner på händer och knän, skydda huvud och nacke (under ett stadigt bord om ett sådant finns bara några steg bort) och håll i dig tills skalvet upphör. Spring inte ut och ställ dig inte i en dörröppning.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Alla kustavsnitt kan drabbas. Om du är nära kusten och en jordbävning varar längre än en minut eller gör det svårt att stå upp, ta dig genast till högre terräng eller så långt inåt land som möjligt — helst till fots eller på cykel. Vänta inte på en officiell varning, och gå aldrig ner för att titta på en tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Myndigheterna kan skicka varningar till mobiler i ett drabbat område. Meddelandet kommer med en hög signal; avbryt det du håller på med och följ instruktionerna. Ingen registrering behövs. De flesta mobiler som köpts efter 2017 kan ta emot varningarna.`,
      },
      { h2: "Före en vandring" },
      {
        ul: [
          `Välj en tur som passar din kondition och erfarenhet, och kontrollera vädret — i bergen slår det om snabbt.`,
          `Packa varma kläder och extra mat.`,
          `Lämna dina planer hos någon du litar på, med en tidpunkt då larm ska slås om du inte är tillbaka.`,
          `Ta med ett sätt att tillkalla hjälp. Mobiltäckningen är ojämn; en nödsändare (Personal Locator Beacon, PLB) fungerar även där mobiler inte gör det. PLB kan hyras, bland annat på flera av Department of Conservations besökscenter.`,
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
        q: "Vilket är nödnumret i Nya Zeeland?",
        a: `${F.emergencyNumber}. Det gäller polis, brandkår och ambulans, är kostnadsfritt och fungerar från mobilen även utan saldo. 112 från mobilen kopplas vidare till ${F.emergencyNumber}.`,
      },
      {
        q: "Vad gör jag om jag känner en kraftig jordbävning på stranden?",
        a: "Drop, Cover, Hold tills skalvet upphör — sedan genast till högre terräng eller inåt land. En lång eller kraftig jordbävning är i sig tsunamivarningen.",
      },
    ],
  },

  /* ── Sjukvård ── */
  {
    slug: "sjukvard",
    enSlug: "healthcare-for-visitors",
    nav: "Sjukvård och ACC",
    title: "Sjukvård i Nya Zeeland för besökare: ACC, kostnader, försäkring",
    description:
      "ACC kan täcka olycksskador hos besökare, men inte sjukdom. Avtal finns bara med Storbritannien och Australien, inte med Sverige.",
    related: ["nodnummer-och-sakerhet", "mobil-och-simkort", "vistelsens-langd"],
    blocks: [
      {
        p: `Den offentliga sjukvården i Nya Zeeland är inte kostnadsfri för de flesta besökare. Vad du betalar beror på två separata frågor: om du har skadats i en olycka, och om du har rätt till offentligt finansierad vård.`,
      },
      { h2: "Olyckor: ACC" },
      {
        p: `Nya Zeeland har en olycksfallsförsäkring utan krav på vållande, som drivs av Accident Compensation Corporation (ACC). Den kan täcka behandling av olycksskador oberoende av bosättningsstatus — alltså även för besökare. Om en ansökan ska göras avgör din läkare eller sjukhuset; du fyller i ansökningsformuläret under behandlingen, och ACC måste godkänna ansökan innan något betalas ut.`,
      },
      {
        note: `ACC gäller skador till följd av olyckor. Det är ingen sjukförsäkring: sjukdom är ingen olycka, och inte heller vid skador täcker ACC allt. Enligt regeringen kan du behöva betala en del av kostnaderna själv.`,
      },
      { h2: "Sjukdom: du betalar som regel själv" },
      {
        p: `Besökare utan rätt till offentligt finansierad vård kan ändå använda offentliga tjänster, men måste normalt betala för dem. Allmänläkarmottagningar (GP) är privata företag, sätter sina egna avgifter och tar oftast ut en högre taxa (”casual rate”) av patienter som inte är inskrivna. Bara den som har rätt till offentligt finansierad vård kan skriva in sig. Fråga om priset innan du bokar.`,
      },
      { h2: "Avtal bara med Storbritannien och Australien" },
      {
        ul: [
          `Storbritannien: brittiska medborgare med stadigvarande bosättning i Storbritannien får snabb behandling för besvär som uppstått eller förvärrats efter ankomsten, på samma villkor som nyzeeländare. Personer med permanent uppehållsrätt i Storbritannien som inte är medborgare omfattas inte.`,
          `Australien: australier på tillfälligt besök får omedelbart nödvändig behandling, inklusive sjukhusvård och subventionerade läkemedel — men inga subventionerade läkarbesök hos allmänläkare och ingen kostnadsfri ambulanstransport.`,
          `Med inget annat land finns något avtal — inte heller med Sverige.`,
        ],
      },
      {
        p: `Health New Zealand påpekar att inget av de två avtalen täcker allt, och att det från och med 1 december 2026 ändras vem som har rätt till offentligt finansierad vård.`,
      },
      { h2: "Reseförsäkring" },
      {
        p: `Den nyzeeländska regeringen rekommenderar starkt att besökare har en heltäckande reseförsäkring med fullt sjukvårdsskydd — särskilt om du inte har rätt till offentligt finansierad vård. Eftersom det inte finns något avtal med Sverige gäller det direkt för resenärer med svenskt pass.`,
      },
      { h2: "Få hjälp" },
      {
        ul: [
          `Nödsituation: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — kostnadsfri rådgivning dygnet runt, tolk finns. Där får du även hänvisning till en jourmottagning eller ett apotek.`,
          `Ambulansutryckningar är kostnadsfria i Wellingtonregionen; på andra håll tar St John betalt för vissa utryckningar.`,
          `I större orter finns apotek med jourtider.`,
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
        q: "Betalar ACC även för turister?",
        a: "ACC kan täcka behandling av olycksskador oberoende av bosättningsstatus, när ACC har godkänt ansökan. Sjukdomar täcker ACC inte, och en del av kostnaderna kan du behöva betala själv.",
      },
      {
        q: "Är vården kostnadsfri för svenska besökare?",
        a: "Nej. Nya Zeeland har sjukvårdsavtal bara med Storbritannien och Australien. Andra besökare betalar som regel själva — därför rekommenderar regeringen en reseförsäkring med fullt sjukvårdsskydd.",
      },
    ],
  },

  /* ── Bilkörning ── */
  {
    slug: "bilkorning-i-nya-zeeland",
    enSlug: "driving-in-new-zealand",
    nav: "Bilkörning i Nya Zeeland",
    title: "Köra bil i Nya Zeeland med utländskt körkort: det här behöver besökare",
    description:
      "Vänstertrafik, körkortet alltid med, om det inte är på engelska även översättning eller IDP. Promillegränser och ändringen i november 2026.",
    related: ["nodnummer-och-sakerhet", "vistelsens-langd", "rokning-och-alkohol", "mobil-och-simkort"],
    blocks: [
      {
        p: `Besökare får köra i Nya Zeeland med sitt utländska körkort, så länge det är aktuellt och giltigt och du inte har fått körkortet återkallat eller indraget i Nya Zeeland. NZeTA har ingenting med det att göra — den ersätter inget körkort och begränsar det inte heller.`,
      },
      { h2: "Hur länge ett utländskt körkort gäller" },
      {
        ul: [
          `Till och med 31 oktober 2026: med ett utländskt körkort för personbil i upp till 18 månader från den senaste inresan, med körkort för motorcykel eller lastbil i 12 månader.`,
          `Från och med 1 november 2026: för körkort för personbil sänks tiden till 12 månader från dagen för den senaste inresan.`,
          `Om du reste in mellan 1 november 2024 och 31 oktober 2026 gäller fortfarande 18-månadersgränsen för dig.`,
        ],
      },
      {
        p: `Med svenskt pass får du som besökare stanna i upp till ${F.stayMonths} månader per inresa (${F.stayUkMonths} månader gäller bara brittiska pass). De här tidsgränserna spelar alltså bara roll om du stannar betydligt längre med ett annat visum.`,
      },
      { h2: "Om ditt körkort inte är på engelska" },
      {
        p: `Då behöver du dessutom en korrekt engelsk översättning eller ett internationellt körkort (IDP) — och alltid även originalkörkortet. Översättningen måste komma från en översättningstjänst som godkänts av NZ Transport Agency (NZTA), från en ambassad, ett konsulat eller en High Commission, eller från den myndighet som utfärdade ditt körkort. Ett IDP som utfärdats enligt en FN-konvention om vägtrafik godtas som översättning; för körkort för personbil får det vara giltigt eller ha gått ut för högst sex månader sedan.`,
      },
      {
        note: `Om ett svenskt körkort räknas som ”på engelska” säger de nyzeeländska myndigheterna inte uttryckligen. Regeln lyder bara: är det inte på engelska ska en godkänd översättning eller ett IDP medföras tillsammans med originalet. Om du vill hyra bil rekommenderar NZTA att du före avtalet kontrollerar med uthyraren att ditt körkort gäller för det fordon du vill hyra. Minimiålder och övriga villkor bestämmer varje företag självt.`,
      },
      { h2: "Regler som ofta överraskar besökare" },
      {
        ul: [
          `Kör till vänster — och håll till vänster i varje korsning och när du svänger in på en väg.`,
          `Stanna helt vid stoppskylt och lämna sedan företräde åt all trafik. I rondeller kör du medurs och lämnar företräde åt trafik från höger.`,
          `På enfiliga broar visar den lilla röda pilen på skylten vilken riktning som ska vänta.`,
          `En heldragen gul linje på din sida av mittlinjen innebär omkörningsförbud.`,
          `Alla i fordonet måste ha bilbälte; barn under 7 år behöver en godkänd bilbarnstol.`,
          `Att hålla mobilen i handen under körning är förbjudet — NZ$150 i böter och 20 prickar.`,
          `Hastigheter anges i km/h och står på skyltar. Fordon över 3 500 kg eller med släp (även husvagn) får köra högst 90 km/h, även där 100 är tillåtet.`,
        ],
      },
      { h2: "Alkohol, droger och fortkörning" },
      {
        ul: [
          `Förare från 20 år: gränsvärdet är 250 mikrogram alkohol per liter utandningsluft (50 mg per 100 ml blod).`,
          `Förare under 20 år: gränsvärdet är noll.`,
          `Polisen får när som helst göra alkoholutandningsprov och salivprov för droger.`,
          `Böterna för fortkörning sträcker sig från NZ$30 (mindre än 10 km/h för fort) till NZ$630 (upp till 50 km/h för fort); vid mer än 40 km/h för fort riskerar du dessutom körförbud i 28 dagar.`,
        ],
      },
      {
        p: `Vill polisen stoppa dig kör de bakom dig med röda och blå ljus och siren. Stanna säkert vid vägkanten så snart som möjligt och vänta i bilen. Brådskande men inte livshotande händelser i trafiken rapporterar du från mobilen på ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA publicerar sin broschyr ”Driving in New Zealand” för besökare på många språk samt hela New Zealand Road Code online.`,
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
        q: "Får jag köra i Nya Zeeland med mitt svenska körkort?",
        a: "Ja, om det är aktuellt och giltigt. Är det inte på engelska ska du ha med en godkänd engelsk översättning eller ett internationellt körkort tillsammans med originalet.",
      },
      {
        q: "Vilken promillegräns gäller i Nya Zeeland?",
        a: "250 mikrogram per liter utandningsluft (50 mg per 100 ml blod) för förare från 20 år, noll för förare under 20.",
      },
      {
        q: "På vilken sida av vägen kör man?",
        a: "Till vänster. Håll till vänster i varje korsning och när du svänger in på en väg.",
      },
    ],
  },

  /* ── Rökning och alkohol ── */
  {
    slug: "rokning-och-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Rökning, vejping och alkohol",
    title: "Rökning, vejping och alkohol i Nya Zeeland: reglerna",
    description:
      "Alkohol, tobak och e-cigaretter från 18 år, för besökare gäller passet som legitimation. Rökförbud inomhus på barer, och dessutom lokala alkoholförbud.",
    related: ["bilkorning-i-nya-zeeland", "helgdagar", "ankomstdeklaration"],
    blocks: [
      { h2: "Köpa alkohol: från 18 år, med pass" },
      {
        p: `Den lagstadgade åldersgränsen för köp är 18 år. Den som ser ut att vara 25 eller yngre kan behöva visa åldersbevis. Bara pass, nyzeeländskt körkort eller Kiwi Access Card godtas. Utländska körkort finns inte med på listan — ta alltså med passet om du vill dricka något.`,
      },
      {
        ul: [
          `Barer, pubar och klubbar måste stänga senast kl. 4; mataffärer och spritbutiker säljer alkohol mellan kl. 7 och 23 (councils kan bestämma andra tider).`,
          `Berusade personer får inte serveras och inte släppas in på lokaler med tillstånd.`,
          `Den som använder ett falskt åldersbevis riskerar NZ$250 i böter.`,
          `Till personer under 18 får alkohol bara lämnas ut av föräldrar eller vårdnadshavare eller med deras uttryckliga samtycke.`,
        ],
      },
      { h2: "Zoner med alkoholförbud" },
      {
        p: `I de flesta städer finns alkoholförbud på vissa offentliga platser, till exempel i centrum eller runt arenor. Den som dricker där eller har med sig en öppnad behållare riskerar böter på NZ$250 eller att bli gripen — och en förbudszon kan även omfatta parkeringsplatser, inte bara gator och parker. Även att dricka i kollektivtrafiken, inklusive taxi, kan leda till böter.`,
      },
      {
        p: `Varje council bestämmer sina egna zoner och tider. I Hamilton är det till exempel förbjudet att dricka offentligt i centrum dygnet runt och på alla andra offentliga platser mellan kl. 22 och 6. Kontrollera på webbplatsen för councilen i den stad där du befinner dig.`,
      },
      { h2: "Rökning och vejping" },
      {
        ul: [
          `Rökning och vejping är alltid förbjudet inomhus på arbetsplatser, lokaler med tillstånd och vissa slutna offentliga utrymmen — barer, restauranger, kaféer, kasinon och klubbar är rökfria inomhus sedan 2004.`,
          `På hela området kring skolor och förskolor är båda förbjudna, både inomhus och utomhus.`,
          `Rökning och vejping i bil med barn i bilen är förbjudet.`,
          `Många councils har rökfria parker, lekplatser eller evenemang.`,
          `Tobak och vejpingprodukter får du köpa först från 18 år.`,
        ],
      },
      {
        p: `Engångsvejpar får inte längre säljas sedan 17 juni 2025. Lagen om en ”rökfri generation”, som skulle ha förbjudit tobaksförsäljning till alla som är födda från ett visst år, trädde aldrig i kraft; den upphävdes 2024, så åldersgränsen ligger kvar på 18 år.`,
      },
      { h2: "Egna medhavda varor" },
      {
        p: `Resenärer från ${F.customsAlcoholAgeMin} år får tullfritt föra in upp till ${F.customsWineBeerLitres} liter vin eller öl, ${F.customsSpiritsBottles} flaskor sprit eller likör (vardera högst 1,125 liter) och ${F.customsCigarettes} cigaretter eller 50 g tobaksvaror. Det som överstiger detta måste deklareras.`,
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
        q: "Från vilken ålder får man köpa alkohol i Nya Zeeland?",
        a: "Den lagstadgade åldersgränsen för köp är 18 år. Till personer under 18 får bara föräldrar eller vårdnadshavare lämna ut alkohol, eller andra med deras samtycke.",
      },
      {
        q: "Kan jag använda mitt svenska körkort som legitimation på en bar?",
        a: "Nej. Som åldersbevis godtas bara pass, nyzeeländskt körkort eller Kiwi Access Card.",
      },
      {
        q: "Får jag röka på restaurangens uteservering?",
        a: "Lagen förbjuder rökning och vejping inomhus. Utomhus är det tillåtet enligt lag, men verksamheten kan förbjuda det även där, och vissa councils har rökfria utomhusområden.",
      },
    ],
  },

  /* ── 2026-11-15 tillägg (engelska major-airports / public-transport, kontrolldatum 15 november 2026).
        ⚠️ Liksom i den engelska versionen anges inte Auckland Airports faciliteter, SkyBus, AirportLink-priser
           eller prisnivåer i Christchurch och Queenstown (ej bekräftade). ── */
  {
    slug: "flygplatser-nya-zeeland",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Internationella flygplatser",
    title: "Nya Zeelands internationella flygplatser: Auckland, Wellington, Christchurch och Queenstown",
    description:
      "De fyra flygplatserna med tullens eGates, vad som händer vid ankomsten och hur du tar dig in till stan med kollektivtrafik från varje flygplats.",
    related: ["kollektivtrafik", "egate-nya-zeeland", "ankomstdeklaration", "biosakerhet"],
    blocks: [
      {
        p: `New Zealand Customs har eGates på fyra flygplatser — Auckland, Wellington, Christchurch och Queenstown — för både ankommande och avresande resenärer. Av dessa fyra hanterar bara Auckland transitpassagerare.`,
      },
      { h2: "Vid ankomsten" },
      {
        ul: [
          `Fyll i New Zealand Traveller Declaration (NZTD) innan du kommer fram till passkontrollen. Enligt tullen kontrolleras den automatiskt när du skannar passet vid eGate eller när en gränstjänsteman kontrollerar ditt pass; du behöver inte skriva ut något.`,
          `Tullen påpekar att tullkontroll, bagageutlämning och biosäkerhetskontroll kan ta längre tid än vanligt och att köer är vanliga.`,
          `Alla internationella ankomster genomgår en riskbedömning av biosäkerheten.`,
        ],
      },
      { h2: "eGates byts ut fram till september 2027" },
      {
        p: `Tullen byter ut eGates i hela landet fram till september 2027 och påpekar att det kan leda till längre väntetider än vanligt. Den som reser ut från Nya Zeeland under den perioden ska enligt tullen räkna med extra tid för avgång och tullklarering.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport är den enda flygplats där du kan göra transit genom Nya Zeeland, och transitpassagerare måste stanna i transitområdet. Kollektivtrafiken mellan flygplatsen och staden drivs av Auckland Transport: den orange AirportLink-bussen avgår vid den internationella terminalen från hållplats A och vid inrikesterminalen från hållplats B. Linjer och betalning förklaras på vår sida om kollektivtrafik.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express går sju dagar i veckan mellan Wellingtons flygplats och centralstationen (Wellington Railway Station).`,
          `Resan tar beroende på trafiken cirka 25–35 minuter.`,
          `Lämna terminalen på bottenvåningen genom dörr E och följ skyltarna till Airport Express.`,
          `Enligt Wellington Airport kan du köpa Snapper-kort för NZ$10 vid Snapper-kiosken på bottenvåningen vid dörr E (nära International Arrivals) eller ladda dem där.`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Bussarna avgår från norra änden av International Arrivals bredvid Novotel (utgång genom dörr 9).`,
          `Linje 3 går från flygplatsen via Avonhead och centrum till Sumner. Christchurch Airport beskriver den som en regelbunden förbindelse var 10:e minut på vardagar och var 15:e minut på helger.`,
          `Linje 29 går från flygplatsen via Fendalton in till stan, var 30:e minut sju dagar i veckan.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Vid en internationell ankomst går du först genom passkontrollen och hämtar sedan ditt bagage.`,
          `Hållplatserna för de allmänna bussarna ligger framför terminalen och är väl skyltade; bussarna stannar ungefär var 15:e minut nära ankomst- och avgångsområdet.`,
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
    slug: "kollektivtrafik",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Kollektivtrafik",
    title: "Kollektivtrafik i Nya Zeeland: Auckland, Wellington, Christchurch och Queenstown",
    description:
      "Hur besökare betalar buss och tåg i varje stad, flygplatsförbindelser, pristak och färjan Interislander — enligt trafikföretagens egna uppgifter.",
    related: ["flygplatser-nya-zeeland", "bilkorning-i-nya-zeeland", "pengar-och-dricks", "mobil-och-simkort"],
    blocks: [
      {
        p: `Varje region driver sin egen kollektivtrafik med sitt eget kort. I flera städer kan du betala kontaktlöst med bankkort, men reglerna skiljer sig från ort till ort. Nedan står vad respektive trafikföretag uppger.`,
      },
      { h2: "Auckland: från flygplatsen in till stan" },
      {
        ul: [
          `Den orange AirportLink-bussen förbinder Aucklands flygplats med Puhinui Station och Manukau Bus Station.`,
          `Från Puhinui Station går den var 10:e minut från kl. 4.30 till 0.40, sju dagar i veckan.`,
          `Från Puhinui Station till den internationella terminalen tar det 18 till 20 minuter, till inrikesterminalen 13 till 17 minuter.`,
          `Från Puhinui går tåg på East West Line och South City Line till Karanga-a-Hape, Te Waihorotiu och Waitematā.`,
          `Alternativt går linje 38 mellan flygplatsen och Onehunga via Māngere Town Centre; från Onehunga till flygplatsen tar det 30 till 35 minuter.`,
          `Om inga tåg går på grund av banarbeten tar du en ersättningsbuss till Puhinui.`,
        ],
      },
      { h2: "Auckland: betala" },
      {
        p: `Auckland Transport tar emot AT HOP-kort, kontaktlösa betal- eller kreditkort (Visa, Mastercard, American Express, UnionPay) samt smarttelefon eller smartklocka.`,
      },
      {
        ul: [
          `Ett AT HOP-kort kostar NZ$5 om du köper det personligen (med minst NZ$1 laddat vid köpet) eller NZ$25 i automat, inklusive NZ$20 i saldo. Det säljs vid inrikes- och den internationella terminalen på Aucklands flygplats.`,
          `Kontaktlösa betalningar debiteras enligt HOP-taxan för vuxna.`,
          `Varje person måste checka in och ut med sitt eget kontaktlösa kort eller sin egen enhet; man kan inte betala för andra kontaktlöst.`,
          `Med AT HOP-kortet betalar du högst NZ$50 under 7 dagar. Vid kontaktlös betalning finns inget sådant 7-dagarstak, i stället ett dagstak på NZ$20.`,
          `Vid byte måste du checka in igen inom 30 minuter efter utcheckningen och avsluta resan inom 4 timmar.`,
          `Fullers360 till Waiheke och turistfärjor omfattas inte av kontaktlös betalning.`,
          `Pappersbiljetter finns bara för tåg och färjor, inte för bussar.`,
          `Överstiger dina kontaktlösa resor under en dag NZ$35 kan de visas som 2 dragningar på kontoutdraget.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Metlinks Airport Express (AX) går sju dagar i veckan var 10–20:e minut, med undantag för de första turerna på morgonen och kvällen.`,
          `Från Wellingtons järnvägsstation till flygplatsen tar det cirka 25–35 minuter.`,
          `Du betalar ombord med Snapper, kontanter eller kontaktlöst.`,
          `Vuxna: NZ$12,00 kontant eller kontaktlöst, NZ$9,23 med Snapper-kort. Barn: NZ$6,00 kontant eller kontaktlöst, NZ$4,62 med Snapper-kort.`,
          `Airport Express har ett eget kontaktlöst system: håll ditt kort mot terminalen längst fram i bussen en gång när du stiger på; du behöver inte checka ut.`,
          `Lågtrafikrabatter och fria byten gäller inte för Airport Express.`,
          `Med ett Snapper-kort kan upp till 5 personer checka in.`,
        ],
      },
      {
        p: `Metlink påpekar att utländska motsvarigheter till SuperGold-kortet inte ger rätt till gratis resor under lågtrafik.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Metros bussar och färjor i Christchurch, Selwyn och Waimakariri använder Motu Move för betalning och biljetter.`,
          `Du kan betala kontaktlöst med kredit- eller betalkort, även med Apple Pay och Google Pay — men bara för en person per kort eller enhet.`,
          `Om du inte är i Christchurch kan du beställa Motu Move-kort online för NZ$10 per kort, med en minsta laddning på NZ$5.`,
          `Alla betalsätt i Motu Move har pristak och upp till två fria byten inom 2 timmar.`,
        ],
      },
      {
        note: `Enligt Christchurch Airport tas Metrocard och kontanter fortfarande emot på Metros bussar, men de avskaffas den 23 november 2026. Från det datumet kan du inte längre betala Metro-resor med Metrocard eller kontanter.`,
      },
      { h2: "Queenstown: Orbus och Bee Card" },
      {
        ul: [
          `Orbus-nätet drivs av Otago Regional Council.`,
          `Ett registrerat Bee Card ger de lägsta priserna; kontanter tas också emot ombord.`,
          `För oregistrerade kort gäller vuxentaxan.`,
          `Ett Bee Card får du online, i PaperPlus-butiken i flygplatsterminalen eller under kontorstid på Otago Regional Councils kontor i Frankton.`,
          `Den som byter inom 45 minuter med samma Bee Card får ett byte gratis.`,
        ],
      },
      { h2: "Mellan öarna och med tåg" },
      {
        p: `KiwiRails Great Journeys New Zealand driver färjan Interislander över Cooksundet mellan Wellington och Picton — en överfart på 93 kilometer som tar tre och en halv timme — samt tre järnvägslinjer: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) och Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Priser, tidtabeller och ändringar publiceras av varje trafikföretag. Kontrollera respektive företags webbplats för din resdag.`,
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

export const SV_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
