import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Danske praktiske sider efter ankomsten (svarer til engelske data/pages-practical.ts).
 * Læsere: indehavere af dansk pas (visumfri uden betingelser → NZeTA; Danmark står på eGate-listen).
 * Fakta = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ Tilføj ikke fakta, der mangler i den engelske version eller faktaarket.
 * ⚠️ Ophold med dansk pas: 3 måneder pr. indrejse (6 måneder gælder kun britiske pas).
 * ⚠️ Om et dansk kørekort tæller som »på engelsk«, er ikke bekræftet → påstå det ikke.
 * ⚠️ Tal via F.
 */
/* Sider kontrolleret mod officielle kilder 2026-10-12 (vist kontroldato) */
const CHECKED = "12. oktober 2026";
/* Sider kontrolleret 2026-11-15 (lufthavne-new-zealand / offentlig-transport = engelske major-airports / public-transport) */
const CHECKED_NOV = "15. november 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "ankomst-til-new-zealand",
    enSlug: "arriving-in-new-zealand",
    nav: "Ankomst til New Zealand",
    title: "Ankomst til New Zealand: den praktiske guide efter NZeTA",
    description:
      "NZeTA får dig om bord på flyet. Bagefter handler det om eGate, biosikkerhed, penge, bilkørsel, mobil, sundhed og helligdage.",
    related: ["ankomsterklaering", "biosikkerhed", "egate-new-zealand"],
    blocks: [
      {
        p: `NZeTA afgør kun, om du må gå om bord på flyet. Når du er landet, gælder andre regler — fra grænsekontrol og biosikkerhed til bilkørsel, penge og sundhedsydelser. Hver af de følgende sider er afstemt med den ansvarlige newzealandske myndighed.`,
      },
      { h2: "Ved grænsen" },
      {
        links: [
          { href: "/da/ankomsterklaering/", label: "Ankomsterklæring (NZTD)" },
          { href: "/da/egate-new-zealand/", label: "eGate ved indrejse" },
          { href: "/da/biosikkerhed/", label: "Biosikkerhed" },
          { href: "/da/toldfrie-maengder/", label: "Toldfrie mængder" },
          { href: "/da/medicin/", label: "Medbringe medicin" },
        ],
      },
      { h2: "Under opholdet" },
      {
        links: [
          { href: "/da/vaesker-handbagage/", label: "Væsker i håndbagagen" },
          { href: "/da/penge-og-drikkepenge/", label: "Penge, kort og drikkepenge" },
          { href: "/da/ingen-gst-refusion/", label: "Ingen GST-refusion" },
          { href: "/da/mobil-og-simkort/", label: "Mobil og SIM-kort" },
          { href: "/da/stikkontakter-og-strom/", label: "Stikkontakter og strøm" },
          { href: "/da/helligdage/", label: "Helligdage 2026–2027" },
          { href: "/da/alarmnumre-og-sikkerhed/", label: "Alarmnumre og sikkerhed" },
          { href: "/da/sundhedspleje/", label: "Sundhed og ACC" },
          { href: "/da/bilkorsel-i-new-zealand/", label: "Bilkørsel i New Zealand" },
          { href: "/da/rygning-og-alkohol/", label: "Rygning, vaping og alkohol" },
          { href: "/da/lufthavne-new-zealand/", label: "Internationale lufthavne" },
          { href: "/da/offentlig-transport/", label: "Offentlig transport" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-new-zealand",
    enSlug: "egate-new-zealand",
    nav: "eGate ved indrejse",
    title: `eGate i New Zealand: fra ${F.egateMinAge} år, også med dansk pas`,
    description: `eGates i Auckland, Wellington, Christchurch og Queenstown: e-pas fra ${F.egateCountries} lande, fra ${F.egateMinAge} år. NZTD er stadig påkrævet.`,
    related: ["ankomsterklaering", "biosikkerhed", "vaesker-handbagage"],
    blocks: [
      {
        p: `Den newzealandske toldmyndighed (New Zealand Customs) har automatiske eGates i fire lufthavne — Auckland, Wellington, Christchurch og Queenstown — både ved indrejse og udrejse. Gaten læser dit elektroniske pas og sammenligner biometrisk dit ansigt med pasfotoet.`,
      },
      { h2: "Hvem kan bruge eGate" },
      {
        ul: [
          `Du skal være mindst ${F.egateMinAge} år.`,
          `Du skal have et e-pas (med chipsymbolet på omslaget) fra et af de ${F.egateCountries} godkendte lande og territorier.`,
          `Danmark står på listen — ligesom alle andre EU-lande, Storbritannien, Irland, USA, Canada, Australien, Japan og Sydkorea.`,
          `Familier med børn under 10 år henvises til en skranke med grænsebetjente.`,
        ],
      },
      {
        note: `NZeTA og eGate er to forskellige ting. NZeTA får dig om bord på flyet; eGate er blot den måde, dit pas bliver kontrolleret på ved ankomsten. Det ene siger intet om det andet.`,
      },
      { h2: "Ankomsterklæringen gælder stadig" },
      {
        p: `Alle ankommende skal udfylde New Zealand Traveller Declaration (NZTD) før paskontrollen — også dem, der bruger eGate. Den er gratis. Erklæringen er knyttet til dit pas og kontrolleres automatisk, når du scanner passet ved gaten, så du behøver ikke at printe noget.`,
      },
      { h2: "Ved gaten" },
      {
        ul: [
          `Hav dit pas klar til scanning.`,
          `Tag hat, tørklæde eller slør af, hvis det dækker en del af ansigtet.`,
          `Du må beholde brillerne på, hvis du også har dem på pasfotoet, og stellet er smalt.`,
          `Ved udrejse skal du have pas og boardingkort klar.`,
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
          label: "New Zealand Customs Service — elleve flere lande og territorier godkendt til eGate (okt. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Kan rejsende med dansk pas bruge eGate?",
        a: `Ja. Danmark står på den newzealandske toldmyndigheds eGate-liste — forudsat at du har et e-pas og er mindst ${F.egateMinAge} år.`,
      },
      {
        q: "Skal jeg også udfylde ankomsterklæringen, hvis jeg bruger eGate?",
        a: "Ja. Alle rejsende skal udfylde NZTD før paskontrollen. eGate kontrollerer den automatisk, når du scanner dit pas.",
      },
      {
        q: "Kan mit barn på otte år bruge eGate?",
        a: `Nej. Minimumsalderen er ${F.egateMinAge} år, og familier med børn under 10 år henvises til en skranke med grænsebetjente.`,
      },
    ],
  },

  /* ── Væsker ── */
  {
    slug: "vaesker-handbagage",
    enSlug: "airport-security-liquids",
    nav: "Væsker i håndbagagen",
    title: `Væsker i håndbagagen i New Zealand: ${F.liquidsContainerMl} ml, kun på udenrigsflyvninger`,
    description: `Udenrigsflyvninger fra New Zealand: væsker i håndbagagen i beholdere på højst ${F.liquidsContainerMl} ml, én pose på ${F.liquidsBagLitres} liter. Indenrigsflyvninger: ingen grænse.`,
    related: ["transit-auckland", "egate-new-zealand", "biosikkerhed"],
    blocks: [
      {
        p: `Sikkerhedskontrollen i de newzealandske lufthavne varetages af Aviation Security Service (AvSec). Reglerne for pulver, væsker, aerosoler og geler gælder for håndbagagen på internationale flyvninger — ikke for indenrigsflyvninger og ikke for indchecket bagage.`,
      },
      { h2: "Internationale flyvninger: grænserne" },
      {
        ul: [
          `Hver beholder må rumme højst ${F.liquidsContainerMl} ml — det er beholderens størrelse, der tæller, ikke hvor meget der er tilbage i den.`,
          `Alle beholdere skal tilsammen kunne være i én genlukkelig plastpose på ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (ca. ${F.liquidsBagLitres} liter).`,
          `Står der både milliliter og gram på en beholder, er det millilitrene, der tæller.`,
          `Spraydåser skal have låg eller lås på.`,
          `Alt, der er større, skal i den indcheckede bagage.`,
        ],
      },
      { h2: "Særlig grænse for pulver" },
      {
        p: `New Zealand begrænser desuden uorganiske pulvere (f.eks. visse kosmetikprodukter eller badesalte) til ${F.powdersMl} ml eller ${F.powdersMl} g pr. person — omtrent så meget som en sodavandsdåse. Pulver skal ikke i plastposen.`,
      },
      { h2: "Undtagelser" },
      {
        ul: [
          `Receptpligtig medicin, som du har brug for under flyvningen: i originalemballage, udstedt i dit navn (som i rejsedokumentet) og med lægelig dokumentation, hvis behovet ikke er åbenlyst.`,
          `Mad, drikke, modermælkserstatning, mælk og babymos til et lille barn i en mængde, der passer til flyvningen.`,
          `Særlige diætprodukter med dokumentation fra en læge.`,
          `Toldfrie varer, som du har købt i New Zealand efter sikkerhedskontrollen.`,
        ],
      },
      {
        note: `Frosne fødevarer regnes stadig som væske, hvis de er flydende eller smørbare ved stuetemperatur. Går rejsen via andre lande, anbefaler AvSec, at du tjekker reglerne i hver lufthavn på ruten — også for toldfrie køb fra New Zealand.`,
      },
      { h2: "Indenrigsflyvninger" },
      {
        p: `På flyvninger inden for New Zealand er der ingen begrænsning for væsker, og du må medbringe medicin uden begrænsning. Nogle regionale flyvninger med fly under 90 sæder har slet ingen sikkerhedskontrol.`,
      },
      {
        p: `AvSec anbefaler, at du er i lufthavnen 90 minutter før en indenrigsflyvning og tre timer før en international flyvning.`,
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
        q: "Er der en væskegrænse på indenrigsflyvninger i New Zealand?",
        a: "Nej. AvSecs grænser gælder kun for håndbagagen på internationale flyvninger.",
      },
      {
        q: "Må jeg tage babymælk med gennem kontrollen?",
        a: "Ja. Modermælkserstatning, mælk, babymos og drikke til et lille barn er tilladt ud over grænserne i en mængde, der passer til flyvningen.",
      },
      {
        q: "Tæller en halvtom flaske på 200 ml?",
        a: `Den bliver ikke lukket igennem. Det er beholderens størrelse, der afgør det — enhver beholder over ${F.liquidsContainerMl} ml bliver afvist, også selvom der er mindre i den.`,
      },
    ],
  },

  /* ── Penge ── */
  {
    slug: "penge-og-drikkepenge",
    enSlug: "money-and-tipping",
    nav: "Penge, kort og drikkepenge",
    title: "Penge i New Zealand: kontanter, kort, GST og drikkepenge",
    description: `Der betales i newzealandske dollar. Priser er inklusive ${F.gstRate} GST eller oplyser andet, drikkepenge er ikke almindelige, og kontanter fra ${F.customsCashThreshold} skal angives.`,
    related: ["ingen-gst-refusion", "pris", "ankomsterklaering"],
    blocks: [
      {
        p: `Valutaen er newzealandske dollar (NZD). Visa og Mastercard er de mest udbredte kort, og mange butikker i de større byer tager imod Apple Pay. Rejsechecks modtages ikke længere.`,
      },
      { h2: "Sedler, mønter og afrunding" },
      {
        ul: [
          `Sedler: 5, 10, 20, 50 og 100 dollar.`,
          `Mønter: 10, 20 og 50 cent samt 1 og 2 dollar — der findes ingen mønter på 1, 2 eller 5 cent.`,
          `Ved kontant betaling afrundes beløbet: De fleste butikker runder beløb, der ender på 1–4 cent, ned og beløb, der ender på 6–9 cent, op. Hvordan 5 cent håndteres, bestemmer butikken.`,
        ],
      },
      { h2: `GST er ${F.gstRate}` },
      {
        p: `Der lægges ${F.gstRate} Goods and Services Tax (GST) på varer og tjenesteydelser. Ifølge Commerce Commission skal priser være inklusive GST eller tydeligt oplyse, at den ikke er inkluderet. Prisen på hylden kan du med rimelighed forvente også at betale ved kassen. En bemærkning med småt om, at GST kommer oveni, er normalt ikke nok.`,
      },
      {
        note: `Besøgende kan ikke få GST tilbage ved udrejsen. Vil du undgå den ved et større køb, skal det ordnes ved købet — se siden om GST-refusion.`,
      },
      { h2: "Gebyrer ved kortbetaling" },
      {
        p: `Nogle butikker opkræver et gebyr for kortbetaling. I så fald skal det vises tydeligt — på et skilt ved terminalen eller i den digitale indkøbskurv. Virksomheder forventes at tilbyde mindst én betalingsform uden gebyr; i en fysisk butik betyder det som regel, at du sætter dit debetkort i eller trækker det, i stedet for at betale kontaktløst.`,
      },
      { h2: "Drikkepenge" },
      {
        p: `Drikkepenge er ikke obligatoriske i New Zealand, heller ikke på restauranter og barer. Hoteller og restauranter lægger ikke et servicegebyr på regningen. Om du vil give drikkepenge for god service, er helt op til dig.`,
      },
      { h2: `Kontanter fra ${F.customsCashThreshold}` },
      {
        p: `Kontanter på ${F.customsCashThreshold} eller mere (eller tilsvarende i udenlandsk valuta) skal angives over for tolden — både ved indrejse og udrejse. Ved udrejse sker det med en Border Cash Report, på papir eller online inden for 72 timer før rejsen.`,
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
        q: "Giver man drikkepenge i New Zealand?",
        a: "Det forventes ikke. Ifølge Tourism New Zealand er drikkepenge heller ikke obligatoriske på restauranter og barer, og der står intet servicegebyr på regningen.",
      },
      {
        q: "Er priserne inklusive moms?",
        a: `Som regel ja. Priser skal være inklusive ${F.gstRate} GST eller tydeligt oplyse, at den ikke er inkluderet.`,
      },
      {
        q: "Hvor mange kontanter må jeg tage med til New Zealand?",
        a: `Der er ingen øvre grænse, men beløb på ${F.customsCashThreshold} eller mere (eller tilsvarende i udenlandsk valuta) skal angives over for tolden ved indrejse og udrejse.`,
      },
    ],
  },

  /* ── GST-refusion ── */
  {
    slug: "ingen-gst-refusion",
    enSlug: "gst-refund-for-visitors",
    nav: "Ingen GST-refusion",
    title: "GST-refusion for turister i New Zealand? Den findes ikke — det kan du gøre i stedet",
    description: `New Zealand tilbagebetaler ikke GST til besøgende. De ${F.gstRate} kan kun undgås ved købet: toldfrit, forsendelse til udlandet eller afhentning airside.`,
    related: ["penge-og-drikkepenge", "vaesker-handbagage", "ankomsterklaering"],
    blocks: [
      {
        p: `Mange lande tilbagebetaler moms til afrejsende besøgende. Det gør New Zealand ikke. Den newzealandske toldmyndighed siger det klart: Der er ingen GST-refusion for varer, du har købt i New Zealand. I lufthavnen er der ingen refusionsskranke og heller ingen blanket til senere brug.`,
      },
      { h2: "Sådan køber du uden GST" },
      {
        p: `GST kan kun undgås, hvis du ordner det allerede ved købet. Tolden nævner tre muligheder:`,
      },
      {
        ul: [
          `Køb i en toldfri butik.`,
          `Lad forhandleren sende varen til udlandet.`,
          `Lad forhandleren levere varen til sikkerhedsområdet — f.eks. til et afhentningssted i den internationale terminal efter told- og sikkerhedskontrol — hvor du henter den ved afrejsen.`,
        ],
      },
      {
        p: `Skattemyndigheden Inland Revenue behandler sådanne salg som GST-fri (zero-rated): Forhandleren sender varen til udlandet eller til lufthavnen, hvor du henter den ved afrejsen. Spørg, før du betaler, om butikken tilbyder den løsning — det gør ikke alle forhandlere.`,
      },
      {
        note: `Varer købt på denne måde forlader New Zealand sammen med dig eller sendes til udlandet. I dit hjemland kan der så komme told eller afgifter efter de regler for toldfrie mængder, der gælder dér.`,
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
        q: "Kan jeg få GST tilbage i Auckland Lufthavn?",
        a: "Nej. New Zealand har ingen GST-refusionsordning for besøgende. GST kan kun undgås ved købet — via toldfrie butikker, forsendelse fra forhandleren eller levering til sikkerhedsområdet.",
      },
      {
        q: "Er prisen i den toldfri butik allerede uden GST?",
        a: "Salg fra toldfrie butikker til afrejsende internationale rejsende er GST-fri (zero-rated) — derfor sælges der uden GST dér.",
      },
    ],
  },

  /* ── Mobil ── */
  {
    slug: "mobil-og-simkort",
    enSlug: "phones-and-sim-cards",
    nav: "Mobil og SIM-kort",
    title: "Mobil i New Zealand: SIM-kort, dækning og wi-fi",
    description: `Til det lokale net skal du bruge et newzealandsk SIM-kort. God dækning i byerne, huller på landet. ${F.emergencyNumber} er gratis, også uden taletid.`,
    related: ["alarmnumre-og-sikkerhed", "bilkorsel-i-new-zealand", "stikkontakter-og-strom"],
    blocks: [
      {
        p: `Rådet fra Tourism New Zealand er enkelt: Vil du bruge telefon og mobildata på det newzealandske net med en udenlandsk mobil, så køb et SIM-kort hos et af de lokale selskaber — et taletidskort (prepaid) anbefales.`,
      },
      { h2: "Før du køber" },
      {
        ul: [
          `Vil du i stedet bruge roaming med dit danske SIM-kort, så spørg dit eget teleselskab om prisen før rejsen — roamingpriserne fastsættes af selskabet, ikke af New Zealand.`,
          `Taletidspakker adskiller sig især på datamængden; sammenlign tilbuddene direkte på selskabernes hjemmesider.`,
        ],
      },
      { h2: "Dækning" },
      {
        p: `Større byer har god mobildækning, og 5G er tilgængeligt. Uden for byerne svinger dækningen meget. I nogle landområder og afsidesliggende egne er der slet ingen dækning. Regn ikke med, at du kan tilkalde hjælp med mobilen i ødemarken.`,
      },
      { h2: "Gratis wi-fi" },
      {
        p: `De store lufthavne og nogle regionale lufthavne tilbyder gratis wi-fi i terminalerne, og det samme gør de offentlige biblioteker i hele landet.`,
      },
      { h2: "Nødopkald" },
      {
        p: `Opkald til ${F.emergencyNumber} er gratis og virker på mobilen også uden taletid. Ringer du 112 fra en mobil i New Zealand, bliver du ligeledes stillet om til ${F.emergencyNumber}.`,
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
        q: "Virker 112 i New Zealand?",
        a: `Ja. Ifølge det newzealandske politi bliver et 112-opkald fra en mobil i New Zealand stillet om til ${F.emergencyNumber}.`,
      },
      {
        q: "Har jeg dækning på vandrestierne?",
        a: "Ofte ikke. I nogle landområder og afsidesliggende egne er der ingen mobildækning. Tag en nødsender (Personal Locator Beacon) med i ødemarken i stedet for at stole på mobilen.",
      },
    ],
  },

  /* ── Stikkontakter ── */
  {
    slug: "stikkontakter-og-strom",
    enSlug: "power-plugs",
    nav: "Stikkontakter og strøm",
    title: `Stikkontakter i New Zealand: type I, ${F.voltage} ${F.frequency} — adapter nødvendig`,
    description: `New Zealand bruger stik af type I med to skrå flade ben, og nettet er ${F.voltage}, ${F.frequency}. Danske stik kræver en adapter.`,
    related: ["mobil-og-simkort", "penge-og-drikkepenge", "hvad-er-nzeta"],
    blocks: [
      {
        p: `I New Zealand bruges stik af type I — det samme som i Australien og på mange stillehavsøer. Det har tre flade ben: to skråtstillede som et omvendt V og et lodret under dem. Netspændingen er ${F.voltage} ved ${F.frequency}.`,
      },
      { h2: "Adapter eller spændingsomformer?" },
      {
        ul: [
          `En adapter ændrer kun stikkets form. Den skal du bruge, medmindre dit apparat allerede har et type I-stik — danske og andre europæiske stik passer ikke i newzealandske stikkontakter.`,
          `En spændingsomformer (transformer) ændrer spændingen. Den skal du kun bruge, hvis dit apparat ikke er beregnet til den newzealandske spænding.`,
          `Se på mærkepladen på apparatet eller opladeren: Tourism New Zealand råder dig til at tjekke, om der tydeligt står, at det sikkert kan bruges op til 240 volt.`,
          `Hvis ikke — f.eks. ved visse apparater til lande med lavere spænding som USA, Canada eller Japan — skal du også bruge en spændingsomformer.`,
        ],
      },
      {
        note: `I mange hotel- og motelbadeværelser er der en 110 V-stikkontakt. Den er kun beregnet til elektriske barbermaskiner (dimensioneret til 20 watt) — tilslut ikke andet dér.`,
      },
      {
        p: `Elektriske apparater, der sælges i New Zealand, skal være beregnet til det almindelige net på ${F.voltage} ${F.frequency} og mærket derefter.`,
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
        q: "Passer danske stik i New Zealand?",
        a: "Nej. Danske og andre europæiske stik kræver en adapter til de newzealandske type I-stikkontakter.",
      },
      {
        q: "Virker et australsk stik i New Zealand?",
        a: "Ja. Begge lande bruger stik af type I.",
      },
    ],
  },

  /* ── Helligdage ── */
  {
    slug: "helligdage",
    enSlug: "public-holidays",
    nav: "Helligdage 2026–2027",
    title: "Helligdage i New Zealand 2026 og 2027 (og hvornår butikkerne lukker)",
    description:
      "Officielle helligdage i New Zealand 2026 og 2027, regionale Anniversary Days og de tre en halv dag, hvor næsten alle butikker holder lukket.",
    related: ["opholdets-laengde", "penge-og-drikkepenge", "bilkorsel-i-new-zealand"],
    blocks: [
      {
        p: `Datoerne nedenfor er de helligdage, som Employment New Zealand har offentliggjort. Falder en helligdag i en weekend, flyttes den ofte til den følgende mandag (»Mondayisation«).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Nytårsdag (New Year's Day) — torsdag 1. januar; dagen efter nytårsdag — fredag 2. januar`,
          `Waitangi Day — fredag 6. februar`,
          `Langfredag — 3. april; 2. påskedag — 6. april`,
          `Anzac Day — lørdag 25. april (for de fleste ansatte mandag 27. april)`,
          `King's Birthday (kongens fødselsdag) — mandag 1. juni`,
          `Matariki — fredag 10. juli`,
          `Labour Day — mandag 26. oktober`,
          `Juledag (Christmas Day) — fredag 25. december; Boxing Day — lørdag 26. december (for de fleste ansatte mandag 28. december)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Nytårsdag — fredag 1. januar; dagen efter nytårsdag — lørdag 2. januar (mandag 4. januar)`,
          `Waitangi Day — lørdag 6. februar (mandag 8. februar)`,
          `Langfredag — 26. marts; 2. påskedag — 29. marts`,
          `Anzac Day — søndag 25. april (mandag 26. april)`,
          `King's Birthday — mandag 7. juni`,
          `Matariki — fredag 25. juni`,
          `Labour Day — mandag 25. oktober`,
          `Juledag — lørdag 25. december (mandag 27. december); Boxing Day — søndag 26. december (tirsdag 28. december)`,
        ],
      },
      {
        note: `I Employment New Zealands oversigt for 2027 står Anzac Day som »Saturday 25 April«. 25. april 2027 er dog en søndag; den arbejdsfri mandag 26. april påvirkes ikke af det.`,
      },
      { h2: "Regionale Anniversary Days" },
      {
        p: `Hver region har desuden sin egen jubilæumsdag (Anniversary Day), som regel den mandag, der ligger nærmest den historiske dato. Eksempler:`,
      },
      {
        ul: [
          `Wellington — mandag 19. januar 2026 / mandag 25. januar 2027`,
          `Auckland — mandag 26. januar 2026 / mandag 1. februar 2027`,
          `Otago — mandag 23. marts 2026 / mandag 22. marts 2027`,
          `Canterbury — fredag 13. november 2026 / fredag 12. november 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand gør opmærksom på, at den regionale liste kan indeholde fejl, og at den lokale kommune (council) er den mest pålidelige kilde.`,
      },
      { h2: "Hvornår næsten alle butikker holder lukket" },
      {
        ul: [
          `Juledag`,
          `Langfredag`,
          `Påskedag (ikke en helligdag, men med lukkede butikker — nogle councils tillader lokalt åbent)`,
          `Anzac Day indtil kl. 13`,
        ],
      },
      {
        p: `På disse dage må visse butikker alligevel holde åbent, f.eks. butikker med dagligvarer og drikkevarer eller med færdigretter. Visse turistbyer som Queenstown og Taupō har undtagelser.`,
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
        q: "Hvornår er Matariki?",
        a: "Fredag 10. juli 2026 og fredag 25. juni 2027.",
      },
      {
        q: "Har butikkerne i New Zealand åbent i julen?",
        a: "Næsten alle butikker skal holde lukket juledag, langfredag, påskedag og om formiddagen på Anzac Day. Der er undtagelser, f.eks. for dagligvarer og drikkevarer samt i nogle turistbyer.",
      },
    ],
  },

  /* ── Alarmnumre ── */
  {
    slug: "alarmnumre-og-sikkerhed",
    enSlug: "emergency-and-safety",
    nav: "Alarmnumre og sikkerhed",
    title: `Alarmnumre i New Zealand: ${F.emergencyNumber}, ${F.policeNonEmergency} og sikkerhed i naturen`,
    description: `${F.emergencyNumber} til politi, brandvæsen og ambulance, ${F.policeNonEmergency} til politiet, når det ikke haster. Hvad du gør ved jordskælv og tsunami og før en vandretur.`,
    related: ["sundhedspleje", "mobil-og-simkort", "bilkorsel-i-new-zealand"],
    blocks: [
      { h2: "Vigtige numre" },
      {
        ul: [
          `${F.emergencyNumber} — politi, brandvæsen eller ambulance. Gratis og virker også på mobilen uden taletid. 112 fra en mobil bliver ligeledes stillet om til ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — politiet, når det ikke er en nødsituation, døgnet rundt (eller anmeld online).`,
          `${F.roadIncidentMobile} — hastende, men ikke livstruende hændelser i trafikken, gratis fra mobil (ikke fra fastnet).`,
          `Healthline ${F.healthline} — gratis sundhedsrådgivning døgnet rundt, med tolke.`,
        ],
      },
      {
        p: `Er du i tvivl om, hvorvidt det er en reel nødsituation, og er du bekymret, råder det newzealandske politi dig til at ringe ${F.emergencyNumber} og spørge vagtcentralen.`,
      },
      { h2: "Jordskælv: Drop, Cover, Hold" },
      {
        p: `Hele New Zealand er udsat for jordskælv. Når jorden ryster: gå ned på hænder og knæ, beskyt hoved og nakke (under et solidt bord, hvis der er et få skridt væk), og hold fast, til rystelserne stopper. Løb ikke udenfor, og stil dig ikke i en døråbning.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Enhver kyststrækning kan blive ramt. Er du tæt på kysten, og varer et jordskælv mere end et minut eller gør det svært at blive stående, så gå straks til højere terræn eller så langt ind i landet som muligt — helst til fods eller på cykel. Vent ikke på en officiel advarsel, og gå aldrig ned for at se en tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Myndighederne kan sende advarsler til mobiler i et berørt område. Beskeden kommer med et højt signal; afbryd det, du er i gang med, og følg anvisningerne. Du behøver ikke at tilmelde dig. De fleste mobiler købt efter 2017 kan modtage advarslerne.`,
      },
      { h2: "Før en vandretur" },
      {
        ul: [
          `Vælg en tur, der passer til din form og erfaring, og tjek vejret — i bjergene skifter det hurtigt.`,
          `Pak varmt tøj og ekstra mad.`,
          `Efterlad dine planer hos en person, du stoler på, med et tidspunkt for, hvornår der skal slås alarm, hvis du ikke er tilbage.`,
          `Medbring en mulighed for at tilkalde hjælp. Mobildækningen er hullet; en nødsender (Personal Locator Beacon, PLB) virker også dér, hvor mobilen ikke gør. PLB'er kan lejes, bl.a. i flere af Department of Conservations besøgscentre.`,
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
        q: "Hvad er alarmnummeret i New Zealand?",
        a: `${F.emergencyNumber}. Det gælder politi, brandvæsen og ambulance, er gratis og virker på mobilen også uden taletid. 112 fra en mobil bliver stillet om til ${F.emergencyNumber}.`,
      },
      {
        q: "Hvad gør jeg, hvis jeg mærker et kraftigt jordskælv på stranden?",
        a: "Drop, Cover, Hold, til rystelserne stopper — og derefter straks til højere terræn eller ind i landet. Et langt eller kraftigt jordskælv er i sig selv tsunamivarslet.",
      },
    ],
  },

  /* ── Sundhed ── */
  {
    slug: "sundhedspleje",
    enSlug: "healthcare-for-visitors",
    nav: "Sundhed og ACC",
    title: "Sundhedsydelser i New Zealand for besøgende: ACC, udgifter, forsikring",
    description:
      "ACC kan dække ulykkesskader hos besøgende, men ikke sygdom. Der findes kun aftaler med Storbritannien og Australien, ikke med Danmark.",
    related: ["alarmnumre-og-sikkerhed", "mobil-og-simkort", "opholdets-laengde"],
    blocks: [
      {
        p: `Det offentlige sundhedsvæsen i New Zealand er ikke gratis for de fleste besøgende. Hvad du skal betale, afhænger af to separate spørgsmål: om du er kommet til skade ved en ulykke, og om du har ret til offentligt finansieret behandling.`,
      },
      { h2: "Ulykker: ACC" },
      {
        p: `New Zealand har en ulykkesforsikring uden skyldsspørgsmål, som drives af Accident Compensation Corporation (ACC). Den kan dække behandling af ulykkesskader uanset bopælsstatus — altså også for besøgende. Det er din læge eller hospitalet, der afgør, om der indgives en anmodning; du udfylder ansøgningsskemaet under behandlingen, og ACC skal godkende anmodningen, før der udbetales noget.`,
      },
      {
        note: `ACC gælder for skader ved ulykker. Det er ikke en sygeforsikring: Sygdom er ikke en ulykke, og selv ved skader dækker ACC ikke alt. Ifølge regeringen kan du komme til at betale en del af udgifterne selv.`,
      },
      { h2: "Sygdom: Du betaler som regel selv" },
      {
        p: `Besøgende uden ret til offentligt finansieret behandling kan stadig bruge de offentlige tilbud, men skal normalt betale for dem. Praktiserende læger (GPs) er private virksomheder, fastsætter selv deres priser og opkræver som regel en højere takst (»casual rate«) af patienter, der ikke er tilmeldt. Kun personer med ret til offentligt finansieret behandling kan tilmelde sig. Spørg om prisen, før du bestiller tid.`,
      },
      { h2: "Aftaler kun med Storbritannien og Australien" },
      {
        ul: [
          `Storbritannien: Britiske statsborgere med sædvanlig bopæl i Storbritannien får rettidig behandling for lidelser, der er opstået eller forværret efter ankomsten, på samme vilkår som newzealændere. Personer med permanent opholdstilladelse i Storbritannien uden statsborgerskab er ikke omfattet.`,
          `Australien: Australiere på midlertidigt besøg får behandling, der er umiddelbart nødvendig, herunder hospital og tilskudsberettiget medicin — men ikke tilskud til lægebesøg og ikke gratis ambulancetransport.`,
          `Der er ingen aftale med noget andet land — heller ikke med Danmark.`,
        ],
      },
      {
        p: `Health New Zealand gør opmærksom på, at ingen af de to aftaler dækker alt, og at det fra 1. december 2026 ændres, hvem der har ret til offentligt finansierede sundhedsydelser.`,
      },
      { h2: "Rejseforsikring" },
      {
        p: `Den newzealandske regering anbefaler kraftigt, at besøgende har en omfattende rejseforsikring med fuld sygedækning — især hvis du ikke har ret til offentligt finansieret behandling. Da der ikke er nogen aftale med Danmark, gælder det direkte for rejsende med dansk pas.`,
      },
      { h2: "Sådan får du hjælp" },
      {
        ul: [
          `Nødsituation: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — gratis rådgivning døgnet rundt, tolke til rådighed. Healthline kan også henvise dig til en lægevagt eller et apotek.`,
          `Ambulanceudrykninger er gratis i Wellington-regionen; andre steder opkræver St John betaling for visse udrykninger.`,
          `I større byer findes der apoteker med åbent uden for normal åbningstid.`,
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
        q: "Betaler ACC også for turister?",
        a: "ACC kan dække behandling af ulykkesskader uanset bopælsstatus, når ACC godkender anmodningen. Sygdom dækker ACC ikke, og en del af udgifterne kan du komme til at betale selv.",
      },
      {
        q: "Er behandling gratis for danske besøgende?",
        a: "Nej. New Zealand har kun sundhedsaftaler med Storbritannien og Australien. Andre besøgende betaler som regel selv — derfor anbefaler regeringen en rejseforsikring med fuld sygedækning.",
      },
    ],
  },

  /* ── Bilkørsel ── */
  {
    slug: "bilkorsel-i-new-zealand",
    enSlug: "driving-in-new-zealand",
    nav: "Bilkørsel i New Zealand",
    title: "Bilkørsel i New Zealand med udenlandsk kørekort: det skal besøgende vide",
    description:
      "Venstrekørsel, kørekortet altid med, uden engelsk desuden oversættelse eller IDP. Promillegrænser og ændringen i november 2026.",
    related: ["alarmnumre-og-sikkerhed", "opholdets-laengde", "rygning-og-alkohol", "mobil-og-simkort"],
    blocks: [
      {
        p: `Besøgende må køre i New Zealand på deres udenlandske kørekort, så længe det er aktuelt og gyldigt, og du ikke har fået frakendt eller suspenderet førerretten i New Zealand. NZeTA har intet med det at gøre — den erstatter ikke et kørekort og begrænser det heller ikke.`,
      },
      { h2: "Hvor længe et udenlandsk kørekort gælder" },
      {
        ul: [
          `Til og med 31. oktober 2026: med et udenlandsk kørekort til personbil op til 18 måneder fra seneste indrejse, med kørekort til motorcykel eller lastbil 12 måneder.`,
          `Fra 1. november 2026: For kørekort til personbil nedsættes fristen til 12 måneder fra datoen for seneste indrejse.`,
          `Er du rejst ind mellem 1. november 2024 og 31. oktober 2026, gælder fristen på 18 måneder fortsat for dig.`,
        ],
      },
      {
        p: `Med dansk pas må du som besøgende blive i op til ${F.stayMonths} måneder pr. indrejse (de ${F.stayUkMonths} måneder gælder kun britiske pas). Disse frister har altså kun betydning, hvis du bliver væsentligt længere på et andet visum.`,
      },
      { h2: "Hvis dit kørekort ikke er på engelsk" },
      {
        p: `Så skal du desuden have en nøjagtig engelsk oversættelse eller et internationalt kørekort (IDP) — og altid også det originale kørekort. Oversættelsen skal komme fra en oversættelsestjeneste godkendt af NZ Transport Agency (NZTA), fra en ambassade, et konsulat eller en High Commission eller fra den myndighed, der har udstedt dit kørekort. Et IDP udstedt efter en FN-konvention om vejtrafik anerkendes som oversættelse; for kørekort til personbil må det være gyldigt eller udløbet for højst seks måneder siden.`,
      },
      {
        note: `Om et dansk kørekort tæller som »på engelsk«, siger de newzealandske myndigheder ikke udtrykkeligt. Reglen lyder blot: Er det ikke på engelsk, skal en godkendt oversættelse eller et IDP medbringes sammen med originalen. Vil du leje bil, anbefaler NZTA, at du før aftalen afklarer med udlejeren, om dit kørekort dækker det ønskede køretøj. Minimumsalder og øvrige betingelser fastsætter hvert firma selv.`,
      },
      { h2: "Regler, der ofte overrasker besøgende" },
      {
        ul: [
          `Kør i venstre side — og hold til venstre i hvert kryds, og når du kører ind på en vej.`,
          `Stop helt ved stopskiltet, og lad derefter al trafik passere. Kør med uret i rundkørsler, og giv trafik fra højre forkørselsret.`,
          `På ensporede broer viser den lille røde pil på skiltet, hvilken retning der skal vente.`,
          `En fuldt optrukket gul linje på din side af midterlinjen betyder overhalingsforbud.`,
          `Alle i bilen skal bruge sikkerhedssele; børn under 7 år skal sidde i en godkendt autostol.`,
          `Det er forbudt at bruge mobilen i hånden under kørslen — NZ$150 i bøde og 20 strafpoint.`,
          `Hastigheder angives i km/t og står på skilte. Køretøjer over 3.500 kg eller med påhængsvogn (også campingvogn) må højst køre 90 km/t, selv hvor 100 er tilladt.`,
        ],
      },
      { h2: "Alkohol, stoffer og for høj fart" },
      {
        ul: [
          `Førere på 20 år og derover: grænse på 250 mikrogram alkohol pr. liter udåndingsluft (50 mg pr. 100 ml blod).`,
          `Førere under 20 år: Grænsen er nul.`,
          `Politiet må til enhver tid foretage udåndingsprøver og spytprøver for stoffer.`,
          `Bøder for for høj fart går fra NZ$30 (under 10 km/t for hurtigt) til NZ$630 (op til 50 km/t for hurtigt); ved mere end 40 km/t for hurtigt risikerer du desuden 28 dages kørselsforbud.`,
        ],
      },
      {
        p: `Vil politiet standse dig, kører de bag dig med røde og blå lys og sirene. Hold ind til siden så hurtigt, det kan gøres sikkert, og vent i bilen. Hastende, men ikke livstruende hændelser i trafikken anmelder du fra mobilen på ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA udgiver brochuren »Driving in New Zealand« for besøgende på mange sprog samt den fulde New Zealand Road Code online.`,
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
        q: "Må jeg køre i New Zealand på mit danske kørekort?",
        a: "Ja, hvis det er aktuelt og gyldigt. Er det ikke på engelsk, skal du have en anerkendt engelsk oversættelse eller et internationalt kørekort med sammen med originalen.",
      },
      {
        q: "Hvilken promillegrænse gælder i New Zealand?",
        a: "250 mikrogram pr. liter udåndingsluft (50 mg pr. 100 ml blod) for førere på 20 år og derover, nul for førere under 20.",
      },
      {
        q: "I hvilken side af vejen kører man?",
        a: "I venstre side. Hold til venstre i hvert kryds, og når du kører ind på en vej.",
      },
    ],
  },

  /* ── Rygning og alkohol ── */
  {
    slug: "rygning-og-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Rygning, vaping og alkohol",
    title: "Rygning, vaping og alkohol i New Zealand: reglerne",
    description:
      "Alkohol, tobak og vapes fra 18 år, og for besøgende gælder passet som legitimation. Rygeforbud indendørs på barer og lokale alkoholforbud.",
    related: ["bilkorsel-i-new-zealand", "helligdage", "ankomsterklaering"],
    blocks: [
      { h2: "Køb af alkohol: fra 18 år, med pas" },
      {
        p: `Aldersgrænsen for køb er 18 år. Ser du ud til at være 25 eller yngre, kan du blive bedt om at dokumentere din alder. Kun et pas, et newzealandsk kørekort eller et Kiwi Access Card godkendes. Et udenlandsk kørekort står ikke på listen — tag derfor passet med, hvis du vil have noget at drikke.`,
      },
      {
        ul: [
          `Barer, pubber og klubber skal lukke senest kl. 4; supermarkeder og vinhandlere sælger alkohol mellem kl. 7 og 23 (councils kan fastsætte andre tider).`,
          `Berusede personer må ikke serveres for og ikke lukkes ind på steder med bevilling.`,
          `Bruger du falsk aldersdokumentation, risikerer du en bøde på NZ$250.`,
          `Alkohol må kun gives til personer under 18 år af forældre eller værger eller med deres udtrykkelige samtykke.`,
        ],
      },
      { h2: "Alkoholforbudszoner" },
      {
        p: `I de fleste byer er der alkoholforbud på bestemte offentlige steder, f.eks. i bymidten eller omkring stadioner. Drikker du dér eller har en åben beholder på dig, risikerer du en bøde på NZ$250 eller anholdelse — og en forbudszone kan også omfatte parkeringspladser, ikke kun gader og parker. Også at drikke i offentlige transportmidler, herunder taxaer, kan udløse en bøde.`,
      },
      {
        p: `Hvert council fastsætter selv sine zoner og tidspunkter. I Hamilton er det for eksempel forbudt at drikke offentligt i bymidten døgnet rundt og på alle andre offentlige steder fra kl. 22 til 6. Se på hjemmesiden for councilet i den by, du opholder dig i.`,
      },
      { h2: "Rygning og vaping" },
      {
        ul: [
          `Rygning og vaping er altid forbudt indendørs på arbejdspladser, steder med bevilling og visse lukkede offentlige områder — barer, restauranter, caféer, kasinoer og klubber har været røgfri indendørs siden 2004.`,
          `På hele området ved skoler og børneinstitutioner er begge dele forbudt, både inde og ude.`,
          `Det er forbudt at ryge og vape i bilen, når der er børn med.`,
          `Mange councils har røgfri parker, legepladser eller arrangementer.`,
          `Tobak og vapeprodukter må du først købe fra 18 år.`,
        ],
      },
      {
        p: `Engangsvapes må ikke længere sælges siden 17. juni 2025. Loven om en »røgfri generation«, som ville have forbudt salg af tobak til alle fra en bestemt årgang, trådte aldrig i kraft; den blev ophævet i 2024, så aldersgrænsen forbliver 18 år.`,
      },
      { h2: "Egne medbragte varer" },
      {
        p: `Rejsende på ${F.customsAlcoholAgeMin} år og derover må toldfrit indføre op til ${F.customsWineBeerLitres} liter vin eller øl, ${F.customsSpiritsBottles} flasker spiritus eller likør (hver højst 1,125 liter) og ${F.customsCigarettes} cigaretter eller 50 g tobaksvarer. Det, der ligger ud over, skal angives.`,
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
        q: "Hvor gammel skal man være for at købe alkohol i New Zealand?",
        a: "Aldersgrænsen for køb er 18 år. Til personer under 18 må kun forældre eller værger give alkohol, eller andre med deres samtykke.",
      },
      {
        q: "Kan jeg bruge mit danske kørekort som legitimation på en bar?",
        a: "Nej. Som aldersdokumentation godkendes kun et pas, et newzealandsk kørekort eller et Kiwi Access Card.",
      },
      {
        q: "Må jeg ryge på restaurantens terrasse?",
        a: "Loven forbyder rygning og vaping indendørs. Udendørs er det lovligt, men stedet kan også forbyde det dér, og nogle councils har røgfri udendørsområder.",
      },
    ],
  },

  /* ── 2026-11-15 tilføjet (engelske major-airports / public-transport, kontroldato 15. november 2026).
        ⚠️ Som i den engelske version: Auckland Lufthavns faciliteter, SkyBus, AirportLink-priser
           og priser i Christchurch og Queenstown skrives ikke (ikke bekræftet). ── */
  {
    slug: "lufthavne-new-zealand",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Internationale lufthavne",
    title: "New Zealands internationale lufthavne: Auckland, Wellington, Christchurch og Queenstown",
    description:
      "De fire lufthavne med toldens eGates, hvad der sker ved ankomsten, og hvordan du kommer fra hver lufthavn ind til byen med offentlig transport.",
    related: ["offentlig-transport", "egate-new-zealand", "ankomsterklaering", "biosikkerhed"],
    blocks: [
      {
        p: `New Zealand Customs har eGates i fire lufthavne — Auckland, Wellington, Christchurch og Queenstown — både for ankommende og afrejsende. Af de fire håndterer kun Auckland transitpassagerer.`,
      },
      { h2: "Ved ankomsten" },
      {
        ul: [
          `Udfyld New Zealand Traveller Declaration (NZTD), før du når paskontrollen. Ifølge tolden kontrolleres den automatisk, når du scanner dit pas ved eGate, eller når en grænsebetjent kontrollerer dit pas; du behøver ikke at printe noget.`,
          `Tolden gør opmærksom på, at toldkontrol, bagageudlevering og biosikkerhedskontrol kan tage længere tid end normalt, og at der ofte er kø.`,
          `Alle internationale ankomster gennemgår en risikovurdering af biosikkerheden.`,
        ],
      },
      { h2: "eGates udskiftes frem til september 2027" },
      {
        p: `Tolden udskifter eGates i hele landet frem til september 2027 og gør opmærksom på, at det kan give længere ventetid end normalt. Rejser du ud af New Zealand i den periode, bør du ifølge tolden afsætte ekstra tid til afgang og toldbehandling.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport er den eneste lufthavn, hvor du kan rejse i transit gennem New Zealand, og transitpassagerer skal blive i transitområdet. Den offentlige transport mellem lufthavnen og byen drives af Auckland Transport: Den orange AirportLink-bus afgår fra stoppested A ved den internationale terminal og fra stoppested B ved indenrigsterminalen. Ruter og betaling er beskrevet på vores side om offentlig transport.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express kører alle ugens dage mellem Wellington Lufthavn og hovedbanegården (Wellington Railway Station).`,
          `Turen tager ca. 25–35 minutter afhængigt af trafikken.`,
          `Forlad terminalen i stueetagen gennem dør E, og følg skiltene til Airport Express.`,
          `Ifølge Wellington Airport kan du købe Snapper-kort til NZ$10 i Snapper-kiosken i stueetagen ved dør E (nær International Arrivals) eller fylde dem op dér.`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Busserne afgår i den nordlige ende af International Arrivals ved siden af Novotel (udgang gennem dør 9).`,
          `Linje 3 kører fra lufthavnen via Avonhead og bymidten til Sumner. Christchurch Airport beskriver den som en fast forbindelse hvert 10. minut på hverdage og hvert 15. minut i weekenden.`,
          `Linje 29 kører fra lufthavnen via Fendalton ind til byen hvert 30. minut alle ugens dage.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Ved en international ankomst går du først gennem paskontrollen og henter derefter din bagage.`,
          `Stoppestederne for de offentlige busser ligger foran terminalen og er godt skiltede; busserne holder ca. hvert 15. minut nær ankomst- og afgangsområdet.`,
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
    slug: "offentlig-transport",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Offentlig transport",
    title: "Offentlig transport i New Zealand: Auckland, Wellington, Christchurch og Queenstown",
    description:
      "Sådan betaler besøgende for bus og tog i hver by, lufthavnsforbindelser, prislofter og Interislander-færgen — ifølge trafikselskaberne.",
    related: ["lufthavne-new-zealand", "bilkorsel-i-new-zealand", "penge-og-drikkepenge", "mobil-og-simkort"],
    blocks: [
      {
        p: `Hver region driver sin egen offentlige transport med sit eget kort. I flere byer kan du betale kontaktløst med dit betalingskort, men reglerne varierer fra sted til sted. Nedenfor står, hvad de enkelte selskaber oplyser.`,
      },
      { h2: "Auckland: fra lufthavnen til byen" },
      {
        ul: [
          `Den orange AirportLink-bus forbinder Auckland Lufthavn med Puhinui Station og Manukau Bus Station.`,
          `Fra Puhinui Station kører den hvert 10. minut fra kl. 4.30 til 0.40, alle ugens dage.`,
          `Fra Puhinui Station til den internationale terminal tager det 18 til 20 minutter, til indenrigsterminalen 13 til 17 minutter.`,
          `I Puhinui kører tog på East West Line og South City Line til Karanga-a-Hape, Te Waihorotiu og Waitematā.`,
          `Alternativt kører linje 38 mellem lufthavnen og Onehunga via Māngere Town Centre; fra Onehunga til lufthavnen tager det 30 til 35 minutter.`,
          `Kører der ingen tog på grund af anlægsarbejde, så tag en togbus til Puhinui.`,
        ],
      },
      { h2: "Auckland: betaling" },
      {
        p: `Auckland Transport tager imod AT HOP-kortet, kontaktløse debet- eller kreditkort (Visa, Mastercard, American Express, UnionPay) eller en smartphone eller et smartwatch.`,
      },
      {
        ul: [
          `Et AT HOP-kort koster NZ$5, når du køber det personligt (med en optankning på mindst NZ$1 ved købet), eller NZ$25 i automaten inklusive NZ$20 i saldo. Det sælges i både indenrigs- og den internationale terminal i Auckland Lufthavn.`,
          `Kontaktløse betalinger afregnes til HOP-taksten for voksne.`,
          `Hver person skal tjekke ind og ud med sit eget kontaktløse kort eller sin egen enhed; man kan ikke betale for andre kontaktløst.`,
          `Med AT HOP-kortet betaler du højst NZ$50 inden for 7 dage. Ved kontaktløs betaling findes dette 7-dages loft ikke, men i stedet et dagsloft på NZ$20.`,
          `Ved skift skal du tjekke ind igen inden for 30 minutter efter udtjekning og afslutte rejsen inden for 4 timer.`,
          `Fullers360 til Waiheke og turistfærger er undtaget fra kontaktløs betaling.`,
          `Papirbilletter findes kun til tog og færger, ikke til busser.`,
          `Overstiger dine kontaktløse rejser NZ$35 på én dag, kan de stå som 2 posteringer på kontoudtoget.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Metlinks Airport Express (AX) kører alle ugens dage hvert 10.–20. minut, bortset fra de første afgange morgen og aften.`,
          `Fra Wellington Station til lufthavnen tager det ca. 25–35 minutter.`,
          `Der betales om bord med Snapper, kontant eller kontaktløst.`,
          `Voksne: NZ$12,00 kontant eller kontaktløst, NZ$9,23 med Snapper-kort. Børn: NZ$6,00 kontant eller kontaktløst, NZ$4,62 med Snapper-kort.`,
          `Airport Express har sit eget kontaktløse system: Hold dit kort én gang mod terminalen forrest i bussen, når du stiger på; du skal ikke tjekke ud.`,
          `Rabat uden for myldretiden og gratis skift gælder ikke for Airport Express.`,
          `Med ét Snapper-kort kan op til 5 personer tjekke ind.`,
        ],
      },
      {
        p: `Metlink gør opmærksom på, at udenlandske kort svarende til SuperGold-kortet ikke giver ret til gratis rejser uden for myldretiden.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Metro-busser og -færger i Christchurch, Selwyn og Waimakariri bruger Motu Move til betaling og billetter.`,
          `Du kan betale kontaktløst med kredit- eller debetkort, også med Apple Pay og Google Pay — men kun for én person pr. kort eller enhed.`,
          `Er du ikke i Christchurch, kan du bestille Motu Move-kort online for NZ$10 pr. kort med en minimumsoptankning på NZ$5.`,
          `Alle Motu Moves betalingsformer understøtter prislofter og op til to gratis skift inden for 2 timer.`,
        ],
      },
      {
        note: `Ifølge Christchurch Airport tages Metrocards og kontanter stadig imod i Metro-busserne, men de afskaffes 23. november 2026. Fra den dato kan du ikke længere betale for Metro-rejser med Metrocard eller kontant.`,
      },
      { h2: "Queenstown: Orbus og Bee Card" },
      {
        ul: [
          `Orbus-nettet drives af Otago Regional Council.`,
          `Et registreret Bee Card giver de billigste takster; om bord tages der også imod kontanter.`,
          `For ikke-registrerede kort gælder voksentaksten.`,
          `Et Bee Card kan du få online, i PaperPlus-butikken i lufthavnsterminalen eller i åbningstiden på Otago Regional Councils kontor i Frankton.`,
          `Skifter du inden for 45 minutter med samme Bee Card, er ét skift gratis.`,
        ],
      },
      { h2: "Mellem øerne og med tog" },
      {
        p: `Great Journeys New Zealand fra KiwiRail driver Interislander-færgen over Cookstrædet mellem Wellington og Picton — en overfart på 93 kilometer, der tager tre en halv time — samt tre togstrækninger: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) og Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Billetpriser, køreplaner og ændringer offentliggør hvert selskab selv. Tjek det pågældende selskabs side for din rejsedag.`,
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

export const DA_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
