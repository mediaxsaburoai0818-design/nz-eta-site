import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Norske praktiske sider etter ankomst (tilsvarer engelske data/pages-practical.ts).
 * Lesere: innehavere av norsk pass (visumfrie uten vilkår → NZeTA; Norge står på eGate-listen).
 * Norge er ikke medlem av EU — omtal ikke norske borgere som EU-borgere.
 * Fakta = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ Ikke legg til fakta som mangler i den engelske versjonen eller faktaarket.
 * ⚠️ Opphold med norsk pass: 3 måneder per innreise (6 måneder gjelder kun britiske pass).
 * ⚠️ Om et norsk førerkort regnes som «på engelsk», er ikke bekreftet → ikke påstå det.
 * ⚠️ Tall via F.
 */
/* Sider kontrollert mot offisielle kilder 2026-10-12 (vist kontrolldato) */
const CHECKED = "12. oktober 2026";
/* Sider kontrollert 2026-11-15 (flyplasser-new-zealand / kollektivtransport = engelske major-airports / public-transport) */
const CHECKED_NOV = "15. november 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "ankomst-til-new-zealand",
    enSlug: "arriving-in-new-zealand",
    nav: "Ankomst til New Zealand",
    title: "Ankomst til New Zealand: den praktiske guiden etter NZeTA",
    description:
      "NZeTA får deg om bord på flyet. Deretter handler det om eGate, biosikkerhet, penger, bilkjøring, mobil, helse og helligdager.",
    related: ["ankomsterklaering", "biosikkerhet", "egate-new-zealand"],
    blocks: [
      {
        p: `NZeTA avgjør bare om du får gå om bord på flyet. Når du har landet, gjelder andre regler — fra grensekontroll og biosikkerhet til bilkjøring, penger og helsetjenester. Hver av sidene nedenfor er avstemt mot den ansvarlige myndigheten i New Zealand.`,
      },
      { h2: "Ved grensen" },
      {
        links: [
          { href: "/no/ankomsterklaering/", label: "Ankomsterklæring (NZTD)" },
          { href: "/no/egate-new-zealand/", label: "eGate ved innreise" },
          { href: "/no/biosikkerhet/", label: "Biosikkerhet" },
          { href: "/no/tollfrie-kvoter/", label: "Tollfrie kvoter" },
          { href: "/no/medisiner/", label: "Ta med medisiner" },
        ],
      },
      { h2: "Under oppholdet" },
      {
        links: [
          { href: "/no/vaesker-handbagasje/", label: "Væsker i håndbagasjen" },
          { href: "/no/penger-og-tips/", label: "Penger, kort og tips" },
          { href: "/no/ingen-gst-refusjon/", label: "Ingen GST-refusjon" },
          { href: "/no/mobil-og-simkort/", label: "Mobil og SIM-kort" },
          { href: "/no/stikkontakter-og-strom/", label: "Stikkontakter og strøm" },
          { href: "/no/helligdager/", label: "Helligdager 2026–2027" },
          { href: "/no/nodnumre-og-sikkerhet/", label: "Nødnumre og sikkerhet" },
          { href: "/no/helsehjelp/", label: "Helse og ACC" },
          { href: "/no/bilkjoring-i-new-zealand/", label: "Bilkjøring i New Zealand" },
          { href: "/no/royking-og-alkohol/", label: "Røyking, vaping og alkohol" },
          { href: "/no/flyplasser-new-zealand/", label: "Internasjonale flyplasser" },
          { href: "/no/kollektivtransport/", label: "Kollektivtransport" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-new-zealand",
    enSlug: "egate-new-zealand",
    nav: "eGate ved innreise",
    title: `eGate i New Zealand: fra ${F.egateMinAge} år, også med norsk pass`,
    description: `eGate i Auckland, Wellington, Christchurch og Queenstown: e-pass fra ${F.egateCountries} land, fra ${F.egateMinAge} år. NZTD kreves fortsatt.`,
    related: ["ankomsterklaering", "biosikkerhet", "vaesker-handbagasje"],
    blocks: [
      {
        p: `Tollvesenet i New Zealand (New Zealand Customs) har automatiske eGates på fire flyplasser — Auckland, Wellington, Christchurch og Queenstown — både ved innreise og utreise. Porten leser det elektroniske passet ditt og sammenligner ansiktet ditt biometrisk med passbildet.`,
      },
      { h2: "Hvem kan bruke eGate" },
      {
        ul: [
          `Du må være minst ${F.egateMinAge} år.`,
          `Du må ha et e-pass (med chipsymbolet på omslaget) fra ett av de ${F.egateCountries} godkjente landene og territoriene.`,
          `Norge står på listen — i likhet med blant annet EU-landene, Storbritannia, Irland, USA, Canada, Australia, Japan og Sør-Korea.`,
          `Familier med barn under 10 år henvises til en skranke med grensekontrollører.`,
        ],
      },
      {
        note: `NZeTA og eGate er to forskjellige ting. NZeTA får deg om bord på flyet; eGate er bare måten passet ditt kontrolleres på ved ankomst. Det ene sier ingenting om det andre.`,
      },
      { h2: "Ankomsterklæringen gjelder fortsatt" },
      {
        p: `Alle som ankommer, må fylle ut New Zealand Traveller Declaration (NZTD) før passkontrollen — også de som bruker eGate. Den er gratis. Erklæringen er knyttet til passet ditt og kontrolleres automatisk når du skanner passet ved porten, så du trenger ikke å skrive ut noe.`,
      },
      { h2: "Ved porten" },
      {
        ul: [
          `Ha passet klart til skanning.`,
          `Ta av deg hatt, skjerf eller slør hvis det dekker deler av ansiktet.`,
          `Du kan beholde brillene på hvis du også har dem på passbildet og innfatningen er smal.`,
          `Ved utreise må du ha pass og boardingkort klart.`,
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
          label: "New Zealand Customs Service — elleve nye land og territorier godkjent for eGate (okt. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Kan reisende med norsk pass bruke eGate?",
        a: `Ja. Norge står på eGate-listen til tollvesenet i New Zealand — forutsatt at du har et e-pass og er minst ${F.egateMinAge} år.`,
      },
      {
        q: "Må jeg også fylle ut ankomsterklæringen hvis jeg bruker eGate?",
        a: "Ja. Alle reisende må fylle ut NZTD før passkontrollen. eGate kontrollerer den automatisk når du skanner passet.",
      },
      {
        q: "Kan barnet mitt på åtte år bruke eGate?",
        a: `Nei. Minstealderen er ${F.egateMinAge} år, og familier med barn under 10 år henvises til en skranke med grensekontrollører.`,
      },
    ],
  },

  /* ── Væsker ── */
  {
    slug: "vaesker-handbagasje",
    enSlug: "airport-security-liquids",
    nav: "Væsker i håndbagasjen",
    title: `Væsker i håndbagasjen i New Zealand: ${F.liquidsContainerMl} ml, bare på utenlandsflyvninger`,
    description: `Utenlandsflyvninger fra New Zealand: væsker i håndbagasjen i beholdere på høyst ${F.liquidsContainerMl} ml, én pose på ${F.liquidsBagLitres} liter. Innenlandsflyvninger: ingen grense.`,
    related: ["transitt-auckland", "egate-new-zealand", "biosikkerhet"],
    blocks: [
      {
        p: `Sikkerhetskontrollen på flyplassene i New Zealand utføres av Aviation Security Service (AvSec). Reglene for pulver, væsker, aerosoler og geléer gjelder håndbagasjen på internasjonale flyvninger — ikke innenlandsflyvninger og ikke innsjekket bagasje.`,
      },
      { h2: "Internasjonale flyvninger: grensene" },
      {
        ul: [
          `Hver beholder kan romme høyst ${F.liquidsContainerMl} ml — det er størrelsen på beholderen som teller, ikke hvor mye som er igjen i den.`,
          `Alle beholderne må til sammen få plass i én gjenlukkbar plastpose på ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (ca. ${F.liquidsBagLitres} liter).`,
          `Står det både milliliter og gram på en beholder, er det millilitrene som gjelder.`,
          `Sprayboksene må ha lokk eller lås.`,
          `Alt som er større, må i den innsjekkede bagasjen.`,
        ],
      },
      { h2: "Egen grense for pulver" },
      {
        p: `New Zealand begrenser i tillegg uorganisk pulver (for eksempel enkelte kosmetikkprodukter eller badesalt) til ${F.powdersMl} ml eller ${F.powdersMl} g per person — omtrent like mye som en brusboks. Pulver skal ikke i plastposen.`,
      },
      { h2: "Unntak" },
      {
        ul: [
          `Reseptbelagte medisiner du trenger under flyvningen: i originalemballasje, utstedt i ditt navn (som i reisedokumentet) og med legedokumentasjon hvis behovet ikke er åpenbart.`,
          `Mat, drikke, morsmelkerstatning, melk og barnemat til et lite barn i en mengde som passer til flyvningen.`,
          `Spesielle diettprodukter med dokumentasjon fra lege.`,
          `Taxfree-varer du har kjøpt i New Zealand etter sikkerhetskontrollen.`,
        ],
      },
      {
        note: `Frossen mat regnes fortsatt som væske hvis den er flytende eller smørbar ved romtemperatur. Går reisen via andre land, anbefaler AvSec at du sjekker reglene på hver flyplass underveis — også for taxfree-kjøp fra New Zealand.`,
      },
      { h2: "Innenlandsflyvninger" },
      {
        p: `På flyvninger innenfor New Zealand er det ingen begrensning på væsker, og du kan ta med medisiner uten begrensning. Noen regionale flyvninger med fly under 90 seter har ingen sikkerhetskontroll i det hele tatt.`,
      },
      {
        p: `AvSec anbefaler at du er på flyplassen 90 minutter før en innenlandsflyvning og tre timer før en internasjonal flyvning.`,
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
        q: "Er det en væskegrense på innenlandsflyvninger i New Zealand?",
        a: "Nei. AvSecs grenser gjelder bare håndbagasjen på internasjonale flyvninger.",
      },
      {
        q: "Kan jeg ta med babymelk gjennom kontrollen?",
        a: "Ja. Morsmelkerstatning, melk, barnemat og drikke til et lite barn er tillatt utover grensene, i en mengde som passer til flyvningen.",
      },
      {
        q: "Godtas en halvtom flaske på 200 ml?",
        a: `Nei, den slipper ikke gjennom. Det er størrelsen på beholderen som avgjør — enhver beholder over ${F.liquidsContainerMl} ml blir avvist, selv om det er mindre i den.`,
      },
    ],
  },

  /* ── Penger ── */
  {
    slug: "penger-og-tips",
    enSlug: "money-and-tipping",
    nav: "Penger, kort og tips",
    title: "Penger i New Zealand: kontanter, kort, GST og tips",
    description: `Det betales i newzealandske dollar. Prisene er inkludert ${F.gstRate} GST eller opplyser noe annet, tips er ikke vanlig, og kontanter fra ${F.customsCashThreshold} må deklareres.`,
    related: ["ingen-gst-refusjon", "pris", "ankomsterklaering"],
    blocks: [
      {
        p: `Valutaen er newzealandske dollar (NZD). Visa og Mastercard er de mest utbredte kortene, og mange butikker i de større byene tar imot Apple Pay. Reisesjekker tas ikke lenger imot.`,
      },
      { h2: "Sedler, mynter og avrunding" },
      {
        ul: [
          `Sedler: 5, 10, 20, 50 og 100 dollar.`,
          `Mynter: 10, 20 og 50 cent samt 1 og 2 dollar — det finnes ingen mynter på 1, 2 eller 5 cent.`,
          `Ved kontantbetaling rundes beløpet av: De fleste butikker runder beløp som slutter på 1–4 cent ned og beløp som slutter på 6–9 cent opp. Hvordan 5 cent håndteres, bestemmer butikken.`,
        ],
      },
      { h2: `GST er ${F.gstRate}` },
      {
        p: `Det legges ${F.gstRate} Goods and Services Tax (GST) på varer og tjenester. Ifølge Commerce Commission skal prisene være inkludert GST eller tydelig opplyse at den ikke er inkludert. Prisen på hyllen kan du med rimelighet forvente å betale også i kassen. En merknad med liten skrift om at GST kommer i tillegg, er normalt ikke nok.`,
      },
      {
        note: `Besøkende kan ikke få GST tilbake ved utreise. Vil du unngå den ved et større kjøp, må det ordnes ved kjøpet — se siden om GST-refusjon.`,
      },
      { h2: "Gebyr ved kortbetaling" },
      {
        p: `Noen butikker tar et gebyr for kortbetaling. I så fall skal det vises tydelig — på et skilt ved terminalen eller i den digitale handlekurven. Virksomheter forventes å tilby minst én betalingsmåte uten gebyr; i en fysisk butikk betyr det som regel at du setter inn eller drar debetkortet i stedet for å betale kontaktløst.`,
      },
      { h2: "Tips" },
      {
        p: `Tips er ikke obligatorisk i New Zealand, heller ikke på restauranter og barer. Hoteller og restauranter legger ikke serviceavgift på regningen. Om du vil gi tips for god service, er helt opp til deg.`,
      },
      { h2: `Kontanter fra ${F.customsCashThreshold}` },
      {
        p: `Kontanter på ${F.customsCashThreshold} eller mer (eller tilsvarende i utenlandsk valuta) må deklareres for tollvesenet — både ved innreise og utreise. Ved utreise skjer det med en Border Cash Report, på papir eller på nett innen 72 timer før reisen.`,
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
        q: "Gir man tips i New Zealand?",
        a: "Det forventes ikke. Ifølge Tourism New Zealand er tips heller ikke obligatorisk på restauranter og barer, og det står ingen serviceavgift på regningen.",
      },
      {
        q: "Er prisene inkludert merverdiavgift?",
        a: `Som regel ja. Prisene skal være inkludert ${F.gstRate} GST eller tydelig opplyse at den ikke er inkludert.`,
      },
      {
        q: "Hvor mye kontanter kan jeg ta med til New Zealand?",
        a: `Det er ingen øvre grense, men beløp på ${F.customsCashThreshold} eller mer (eller tilsvarende i utenlandsk valuta) må deklareres for tollvesenet ved innreise og utreise.`,
      },
    ],
  },

  /* ── GST-refusjon ── */
  {
    slug: "ingen-gst-refusjon",
    enSlug: "gst-refund-for-visitors",
    nav: "Ingen GST-refusjon",
    title: "GST-refusjon for turister i New Zealand? Den finnes ikke — dette kan du gjøre i stedet",
    description: `New Zealand betaler ikke tilbake GST til besøkende. De ${F.gstRate} kan bare unngås ved kjøpet: taxfree, forsendelse til utlandet eller henting på airside.`,
    related: ["penger-og-tips", "vaesker-handbagasje", "ankomsterklaering"],
    blocks: [
      {
        p: `Mange land betaler tilbake merverdiavgift til besøkende som reiser hjem. Det gjør ikke New Zealand. Tollvesenet i New Zealand sier det klart: Det gis ingen GST-refusjon for varer du har kjøpt i New Zealand. På flyplassen finnes det ingen refusjonsskranke og heller ikke noe skjema til senere bruk.`,
      },
      { h2: "Slik handler du uten GST" },
      {
        p: `GST kan bare unngås hvis du ordner det allerede ved kjøpet. Tollvesenet nevner tre muligheter:`,
      },
      {
        ul: [
          `Handle i en taxfree-butikk.`,
          `La forhandleren sende varen til utlandet.`,
          `La forhandleren levere varen til sikkerhetsområdet — for eksempel til et hentested i den internasjonale terminalen etter toll- og sikkerhetskontroll — der du henter den ved avreise.`,
        ],
      },
      {
        p: `Skattemyndigheten Inland Revenue behandler slike salg som GST-frie (zero-rated): Forhandleren sender varen til utlandet eller til flyplassen, der du henter den ved avreise. Spør før du betaler om butikken tilbyr en slik løsning — ikke alle forhandlere gjør det.`,
      },
      {
        note: `Varer kjøpt på denne måten forlater New Zealand sammen med deg eller sendes til utlandet. I hjemlandet ditt kan det da påløpe toll eller avgifter etter de reglene for tollfrie kvoter som gjelder der.`,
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
        q: "Kan jeg få GST tilbake på Auckland lufthavn?",
        a: "Nei. New Zealand har ingen ordning for GST-refusjon til besøkende. GST kan bare unngås ved kjøpet — via taxfree-butikker, forsendelse fra forhandleren eller levering til sikkerhetsområdet.",
      },
      {
        q: "Er prisen i taxfree-butikken allerede uten GST?",
        a: "Salg fra taxfree-butikker til internasjonale reisende som skal reise ut, er GST-fritt (zero-rated) — derfor selges varene der uten GST.",
      },
    ],
  },

  /* ── Mobil ── */
  {
    slug: "mobil-og-simkort",
    enSlug: "phones-and-sim-cards",
    nav: "Mobil og SIM-kort",
    title: "Mobil i New Zealand: SIM-kort, dekning og wifi",
    description: `For det lokale nettet trenger du et newzealandsk SIM-kort. God dekning i byene, hull på landsbygda. ${F.emergencyNumber} er gratis, også uten ringetid.`,
    related: ["nodnumre-og-sikkerhet", "bilkjoring-i-new-zealand", "stikkontakter-og-strom"],
    blocks: [
      {
        p: `Rådet fra Tourism New Zealand er enkelt: Vil du bruke telefon og mobildata på det newzealandske nettet med en utenlandsk mobil, kjøp et SIM-kort hos et av de lokale selskapene — et kontantkort (prepaid) anbefales.`,
      },
      { h2: "Før du kjøper" },
      {
        ul: [
          `Vil du heller bruke roaming med det norske SIM-kortet ditt, spør ditt eget mobilselskap om prisen før reisen — roamingprisene fastsettes av selskapet, ikke av New Zealand.`,
          `Kontantkortpakkene skiller seg særlig på datamengden; sammenlign tilbudene direkte på selskapenes nettsider.`,
        ],
      },
      { h2: "Dekning" },
      {
        p: `Større byer har god mobildekning, og 5G er tilgjengelig. Utenfor byene varierer dekningen mye. I enkelte landområder og avsidesliggende strøk er det ingen dekning i det hele tatt. Regn ikke med at du kan tilkalle hjelp med mobilen i villmarken.`,
      },
      { h2: "Gratis wifi" },
      {
        p: `De store flyplassene og noen regionale flyplasser tilbyr gratis wifi i terminalene, og det samme gjør de offentlige bibliotekene over hele landet.`,
      },
      { h2: "Nødanrop" },
      {
        p: `Anrop til ${F.emergencyNumber} er gratis og fungerer på mobilen også uten ringetid. Ringer du 112 fra en mobil i New Zealand, blir du også satt over til ${F.emergencyNumber}.`,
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
        q: "Fungerer 112 i New Zealand?",
        a: `Ja. Ifølge politiet i New Zealand blir et 112-anrop fra en mobil i New Zealand satt over til ${F.emergencyNumber}.`,
      },
      {
        q: "Har jeg dekning på turstiene?",
        a: "Ofte ikke. I enkelte landområder og avsidesliggende strøk er det ingen mobildekning. Ta med en nødpeilesender (Personal Locator Beacon) i villmarken i stedet for å stole på mobilen.",
      },
    ],
  },

  /* ── Stikkontakter ── */
  {
    slug: "stikkontakter-og-strom",
    enSlug: "power-plugs",
    nav: "Stikkontakter og strøm",
    title: `Stikkontakter i New Zealand: type I, ${F.voltage} ${F.frequency} — adapter nødvendig`,
    description: `New Zealand bruker støpsler av type I med to skrå flate pinner, og nettet er ${F.voltage}, ${F.frequency}. Norske støpsler krever adapter.`,
    related: ["mobil-og-simkort", "penger-og-tips", "hva-er-nzeta"],
    blocks: [
      {
        p: `I New Zealand brukes støpsler av type I — det samme som i Australia og på mange stillehavsøyer. Det har tre flate pinner: to skråstilte som en omvendt V og én loddrett under dem. Nettspenningen er ${F.voltage} ved ${F.frequency}.`,
      },
      { h2: "Adapter eller spenningsomformer?" },
      {
        ul: [
          `En adapter endrer bare formen på støpselet. Den trenger du, med mindre apparatet ditt allerede har et type I-støpsel — norske og andre europeiske støpsler passer ikke i newzealandske stikkontakter.`,
          `En spenningsomformer (transformator) endrer spenningen. Den trenger du bare hvis apparatet ditt ikke er beregnet for den newzealandske spenningen.`,
          `Se på merkeskiltet på apparatet eller laderen: Tourism New Zealand råder deg til å sjekke om det står tydelig at det trygt kan brukes opptil 240 volt.`,
          `Hvis ikke — for eksempel for enkelte apparater laget for land med lavere spenning, som USA, Canada eller Japan — trenger du også en spenningsomformer.`,
        ],
      },
      {
        note: `På mange hotell- og motellbad finnes det en 110 V-kontakt. Den er bare beregnet for elektriske barbermaskiner (dimensjonert for 20 watt) — ikke koble noe annet til den.`,
      },
      {
        p: `Elektriske apparater som selges i New Zealand, må være beregnet for det vanlige nettet på ${F.voltage} ${F.frequency} og merket deretter.`,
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
        q: "Passer norske støpsler i New Zealand?",
        a: "Nei. Norske og andre europeiske støpsler krever en adapter til de newzealandske stikkontaktene av type I.",
      },
      {
        q: "Fungerer et australsk støpsel i New Zealand?",
        a: "Ja. Begge land bruker støpsler av type I.",
      },
    ],
  },

  /* ── Helligdager ── */
  {
    slug: "helligdager",
    enSlug: "public-holidays",
    nav: "Helligdager 2026–2027",
    title: "Helligdager i New Zealand 2026 og 2027 (og når butikkene stenger)",
    description:
      "Offisielle helligdager i New Zealand 2026 og 2027, regionale Anniversary Days og de tre og en halv dagene da nesten alle butikker holder stengt.",
    related: ["oppholdets-lengde", "penger-og-tips", "bilkjoring-i-new-zealand"],
    blocks: [
      {
        p: `Datoene nedenfor er helligdagene som Employment New Zealand har publisert. Faller en helligdag på en helg, flyttes den ofte til påfølgende mandag («Mondayisation»).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Første nyttårsdag (New Year's Day) — torsdag 1. januar; dagen etter nyttårsdag — fredag 2. januar`,
          `Waitangi Day — fredag 6. februar`,
          `Langfredag — 3. april; andre påskedag — 6. april`,
          `Anzac Day — lørdag 25. april (for de fleste arbeidstakere mandag 27. april)`,
          `King's Birthday (kongens fødselsdag) — mandag 1. juni`,
          `Matariki — fredag 10. juli`,
          `Labour Day — mandag 26. oktober`,
          `Første juledag (Christmas Day) — fredag 25. desember; Boxing Day — lørdag 26. desember (for de fleste arbeidstakere mandag 28. desember)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Første nyttårsdag — fredag 1. januar; dagen etter nyttårsdag — lørdag 2. januar (mandag 4. januar)`,
          `Waitangi Day — lørdag 6. februar (mandag 8. februar)`,
          `Langfredag — 26. mars; andre påskedag — 29. mars`,
          `Anzac Day — søndag 25. april (mandag 26. april)`,
          `King's Birthday — mandag 7. juni`,
          `Matariki — fredag 25. juni`,
          `Labour Day — mandag 25. oktober`,
          `Første juledag — lørdag 25. desember (mandag 27. desember); Boxing Day — søndag 26. desember (tirsdag 28. desember)`,
        ],
      },
      {
        note: `I Employment New Zealands oversikt for 2027 står Anzac Day oppført som «Saturday 25 April». 25. april 2027 er imidlertid en søndag; den arbeidsfrie mandagen 26. april påvirkes ikke av dette.`,
      },
      { h2: "Regionale Anniversary Days" },
      {
        p: `Hver region har i tillegg sin egen jubileumsdag (Anniversary Day), som regel den mandagen som ligger nærmest den historiske datoen. Eksempler:`,
      },
      {
        ul: [
          `Wellington — mandag 19. januar 2026 / mandag 25. januar 2027`,
          `Auckland — mandag 26. januar 2026 / mandag 1. februar 2027`,
          `Otago — mandag 23. mars 2026 / mandag 22. mars 2027`,
          `Canterbury — fredag 13. november 2026 / fredag 12. november 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand gjør oppmerksom på at den regionale listen kan inneholde feil, og at den lokale kommunen (council) er den mest pålitelige kilden.`,
      },
      { h2: "Når nesten alle butikker holder stengt" },
      {
        ul: [
          `Første juledag`,
          `Langfredag`,
          `Første påskedag (ikke en helligdag, men med stengte butikker — noen councils tillater lokalt åpent)`,
          `Anzac Day frem til kl. 13`,
        ],
      },
      {
        p: `På disse dagene kan enkelte butikker likevel holde åpent, for eksempel butikker med dagligvarer og drikkevarer eller med ferdigmat. Enkelte turiststeder som Queenstown og Taupō har unntak.`,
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
        q: "Når er Matariki?",
        a: "Fredag 10. juli 2026 og fredag 25. juni 2027.",
      },
      {
        q: "Har butikkene i New Zealand åpent i julen?",
        a: "Nesten alle butikker må holde stengt første juledag, langfredag, første påskedag og formiddagen på Anzac Day. Det finnes unntak, for eksempel for dagligvarer og drikkevarer samt i enkelte turiststeder.",
      },
    ],
  },

  /* ── Nødnumre ── */
  {
    slug: "nodnumre-og-sikkerhet",
    enSlug: "emergency-and-safety",
    nav: "Nødnumre og sikkerhet",
    title: `Nødnumre i New Zealand: ${F.emergencyNumber}, ${F.policeNonEmergency} og sikkerhet i naturen`,
    description: `${F.emergencyNumber} til politi, brannvesen og ambulanse, ${F.policeNonEmergency} til politiet når det ikke haster. Hva du gjør ved jordskjelv og tsunami og før en fjelltur.`,
    related: ["helsehjelp", "mobil-og-simkort", "bilkjoring-i-new-zealand"],
    blocks: [
      { h2: "Viktige numre" },
      {
        ul: [
          `${F.emergencyNumber} — politi, brannvesen eller ambulanse. Gratis og fungerer også på mobil uten ringetid. 112 fra en mobil blir også satt over til ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — politiet når det ikke er en nødsituasjon, døgnet rundt (eller meld fra på nett).`,
          `${F.roadIncidentMobile} — hastende, men ikke livstruende hendelser i trafikken, gratis fra mobil (ikke fra fasttelefon).`,
          `Healthline ${F.healthline} — gratis helseråd døgnet rundt, med tolk.`,
        ],
      },
      {
        p: `Er du usikker på om det er en reell nødsituasjon og er bekymret, råder politiet i New Zealand deg til å ringe ${F.emergencyNumber} og spørre operatøren.`,
      },
      { h2: "Jordskjelv: Drop, Cover, Hold" },
      {
        p: `Hele New Zealand er utsatt for jordskjelv. Når bakken rister: gå ned på hender og knær, beskytt hode og nakke (under et solid bord hvis det er et noen få skritt unna), og hold deg fast til ristingen stopper. Ikke løp ut, og ikke still deg i en døråpning.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Enhver kyststrekning kan bli rammet. Er du nær kysten og et jordskjelv varer mer enn ett minutt eller gjør det vanskelig å stå oppreist, gå straks til høyere terreng eller så langt inn i landet som mulig — helst til fots eller på sykkel. Ikke vent på et offisielt varsel, og gå aldri ned for å se på en tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Myndighetene kan sende varsler til mobiler i et berørt område. Meldingen kommer med et høyt lydsignal; avbryt det du holder på med, og følg instruksjonene. Du trenger ikke å melde deg på. De fleste mobiler kjøpt etter 2017 kan motta varslene.`,
      },
      { h2: "Før en fjelltur" },
      {
        ul: [
          `Velg en tur som passer formen og erfaringen din, og sjekk været — i fjellet skifter det raskt.`,
          `Pakk varme klær og ekstra mat.`,
          `Legg igjen turplanen hos en du stoler på, med et tidspunkt for når det skal slås alarm hvis du ikke er tilbake.`,
          `Ta med en mulighet til å tilkalle hjelp. Mobildekningen er ujevn; en nødpeilesender (Personal Locator Beacon, PLB) fungerer også der mobilen ikke gjør det. PLB-er kan leies, blant annet ved flere av Department of Conservations besøkssentre.`,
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
        q: "Hva er nødnummeret i New Zealand?",
        a: `${F.emergencyNumber}. Det gjelder politi, brannvesen og ambulanse, er gratis og fungerer på mobil også uten ringetid. 112 fra en mobil blir satt over til ${F.emergencyNumber}.`,
      },
      {
        q: "Hva gjør jeg hvis jeg kjenner et kraftig jordskjelv på stranden?",
        a: "Drop, Cover, Hold til ristingen stopper — og deretter straks til høyere terreng eller innover i landet. Et langt eller kraftig jordskjelv er i seg selv tsunamivarselet.",
      },
    ],
  },

  /* ── Helse ── */
  {
    slug: "helsehjelp",
    enSlug: "healthcare-for-visitors",
    nav: "Helse og ACC",
    title: "Helsehjelp i New Zealand for besøkende: ACC, utgifter, forsikring",
    description:
      "ACC kan dekke ulykkesskader hos besøkende, men ikke sykdom. Det finnes bare avtaler med Storbritannia og Australia, ikke med Norge.",
    related: ["nodnumre-og-sikkerhet", "mobil-og-simkort", "oppholdets-lengde"],
    blocks: [
      {
        p: `Det offentlige helsevesenet i New Zealand er ikke gratis for de fleste besøkende. Hva du må betale, avhenger av to separate spørsmål: om du er skadet i en ulykke, og om du har rett til offentlig finansiert behandling.`,
      },
      { h2: "Ulykker: ACC" },
      {
        p: `New Zealand har en ulykkesforsikring uten skyldspørsmål, som drives av Accident Compensation Corporation (ACC). Den kan dekke behandling av ulykkesskader uansett bostedsstatus — altså også for besøkende. Det er legen din eller sykehuset som avgjør om det sendes inn en søknad; du fyller ut søknadsskjemaet under behandlingen, og ACC må godkjenne søknaden før noe utbetales.`,
      },
      {
        note: `ACC gjelder skader ved ulykker. Det er ikke en sykeforsikring: Sykdom er ikke en ulykke, og selv ved skader dekker ACC ikke alt. Ifølge myndighetene kan du måtte betale en del av utgiftene selv.`,
      },
      { h2: "Sykdom: Du betaler som regel selv" },
      {
        p: `Besøkende uten rett til offentlig finansiert behandling kan likevel bruke de offentlige tjenestene, men må normalt betale for dem. Allmennleger (GPs) er private virksomheter, fastsetter prisene selv og tar som regel en høyere takst («casual rate») av pasienter som ikke er registrert hos dem. Bare personer med rett til offentlig finansiert behandling kan registrere seg. Spør om prisen før du bestiller time.`,
      },
      { h2: "Avtaler bare med Storbritannia og Australia" },
      {
        ul: [
          `Storbritannia: Britiske statsborgere med vanlig bosted i Storbritannia får nødvendig behandling for tilstander som har oppstått eller forverret seg etter ankomst, på samme vilkår som newzealendere. Personer med permanent oppholdstillatelse i Storbritannia uten statsborgerskap er ikke omfattet.`,
          `Australia: Australiere på midlertidig besøk får behandling som er umiddelbart nødvendig, inkludert sykehus og subsidierte legemidler — men ikke tilskudd til legebesøk og ikke gratis ambulansetransport.`,
          `Det finnes ingen avtale med noe annet land — heller ikke med Norge.`,
        ],
      },
      {
        p: `Health New Zealand gjør oppmerksom på at ingen av de to avtalene dekker alt, og at det fra 1. desember 2026 endres hvem som har rett til offentlig finansierte helsetjenester.`,
      },
      { h2: "Reiseforsikring" },
      {
        p: `Myndighetene i New Zealand anbefaler sterkt at besøkende har en omfattende reiseforsikring med full dekning av sykdom — særlig hvis du ikke har rett til offentlig finansiert behandling. Siden det ikke finnes noen avtale med Norge, gjelder dette direkte for reisende med norsk pass.`,
      },
      { h2: "Slik får du hjelp" },
      {
        ul: [
          `Nødsituasjon: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — gratis råd døgnet rundt, tolk tilgjengelig. Healthline kan også henvise deg til en legevakt eller et apotek.`,
          `Ambulanseutrykninger er gratis i Wellington-regionen; andre steder tar St John betalt for enkelte utrykninger.`,
          `I større byer finnes det apotek som har åpent utenom vanlig åpningstid.`,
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
        a: "ACC kan dekke behandling av ulykkesskader uansett bostedsstatus når ACC godkjenner søknaden. Sykdom dekker ACC ikke, og en del av utgiftene kan du måtte betale selv.",
      },
      {
        q: "Er behandling gratis for norske besøkende?",
        a: "Nei. New Zealand har bare helseavtaler med Storbritannia og Australia. Andre besøkende betaler som regel selv — derfor anbefaler myndighetene en reiseforsikring med full dekning av sykdom.",
      },
    ],
  },

  /* ── Bilkjøring ── */
  {
    slug: "bilkjoring-i-new-zealand",
    enSlug: "driving-in-new-zealand",
    nav: "Bilkjøring i New Zealand",
    title: "Bilkjøring i New Zealand med utenlandsk førerkort: dette må besøkende vite",
    description:
      "Venstrekjøring, førerkortet alltid med, uten engelsk i tillegg oversettelse eller IDP. Promillegrenser og endringen i november 2026.",
    related: ["nodnumre-og-sikkerhet", "oppholdets-lengde", "royking-og-alkohol", "mobil-og-simkort"],
    blocks: [
      {
        p: `Besøkende kan kjøre i New Zealand på sitt utenlandske førerkort så lenge det er gjeldende og gyldig, og du ikke har fått førerretten inndratt eller suspendert i New Zealand. NZeTA har ingenting med dette å gjøre — den erstatter ikke et førerkort og begrenser det heller ikke.`,
      },
      { h2: "Hvor lenge et utenlandsk førerkort gjelder" },
      {
        ul: [
          `Til og med 31. oktober 2026: med et utenlandsk førerkort for personbil i opptil 18 måneder fra siste innreise, med førerkort for motorsykkel eller lastebil i 12 måneder.`,
          `Fra 1. november 2026: For førerkort for personbil reduseres fristen til 12 måneder fra datoen for siste innreise.`,
          `Har du reist inn mellom 1. november 2024 og 31. oktober 2026, gjelder fristen på 18 måneder fortsatt for deg.`,
        ],
      },
      {
        p: `Med norsk pass kan du som besøkende bli i opptil ${F.stayMonths} måneder per innreise (de ${F.stayUkMonths} månedene gjelder bare britiske pass). Disse fristene har altså bare betydning hvis du blir vesentlig lenger på et annet visum.`,
      },
      { h2: "Hvis førerkortet ditt ikke er på engelsk" },
      {
        p: `Da må du i tillegg ha en nøyaktig engelsk oversettelse eller et internasjonalt førerkort (IDP) — og alltid også det originale førerkortet. Oversettelsen må komme fra en oversettelsestjeneste godkjent av NZ Transport Agency (NZTA), fra en ambassade, et konsulat eller en High Commission, eller fra myndigheten som har utstedt førerkortet ditt. Et IDP utstedt etter en FN-konvensjon om veitrafikk godtas som oversettelse; for førerkort for personbil må det være gyldig eller utløpt for høyst seks måneder siden.`,
      },
      {
        note: `Om et norsk førerkort regnes som «på engelsk», sier myndighetene i New Zealand ikke uttrykkelig. Regelen lyder bare: Er det ikke på engelsk, må en godkjent oversettelse eller et IDP medbringes sammen med originalen. Skal du leie bil, anbefaler NZTA at du før avtalen avklarer med utleieren om førerkortet ditt dekker kjøretøyet du ønsker. Minstealder og øvrige vilkår fastsetter hvert selskap selv.`,
      },
      { h2: "Regler som ofte overrasker besøkende" },
      {
        ul: [
          `Kjør på venstre side — og hold deg til venstre i hvert kryss og når du kjører inn på en vei.`,
          `Stopp helt ved stoppskiltet, og la deretter all trafikk passere. Kjør med klokken i rundkjøringer, og gi trafikk fra høyre forkjørsrett.`,
          `På enfeltsbruer viser den lille røde pilen på skiltet hvilken retning som må vente.`,
          `En heltrukken gul linje på din side av midtlinjen betyr forbikjøringsforbud.`,
          `Alle i bilen må bruke bilbelte; barn under 7 år må sitte i godkjent bilsete.`,
          `Det er forbudt å holde mobilen i hånden under kjøring — NZ$150 i bot og 20 prikker.`,
          `Hastigheter oppgis i km/t og står på skilt. Kjøretøy over 3 500 kg eller med tilhenger (også campingvogn) kan kjøre høyst 90 km/t, selv der 100 er tillatt.`,
        ],
      },
      { h2: "Alkohol, rusmidler og for høy fart" },
      {
        ul: [
          `Førere på 20 år og eldre: grense på 250 mikrogram alkohol per liter utåndingsluft (50 mg per 100 ml blod).`,
          `Førere under 20 år: Grensen er null.`,
          `Politiet kan når som helst ta utåndingsprøver og spyttprøver for rusmidler.`,
          `Bøtene for for høy fart går fra NZ$30 (under 10 km/t for fort) til NZ$630 (opptil 50 km/t for fort); ved mer enn 40 km/t for fort risikerer du i tillegg 28 dagers kjøreforbud.`,
        ],
      },
      {
        p: `Vil politiet stanse deg, kjører de bak deg med rødt og blått lys og sirene. Kjør inn til siden så fort det kan gjøres trygt, og vent i bilen. Hastende, men ikke livstruende hendelser i trafikken melder du fra mobilen på ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA utgir brosjyren «Driving in New Zealand» for besøkende på mange språk, samt hele New Zealand Road Code på nett.`,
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
        q: "Kan jeg kjøre i New Zealand med mitt norske førerkort?",
        a: "Ja, hvis det er gjeldende og gyldig. Er det ikke på engelsk, må du ha med en godkjent engelsk oversettelse eller et internasjonalt førerkort sammen med originalen.",
      },
      {
        q: "Hvilken promillegrense gjelder i New Zealand?",
        a: "250 mikrogram per liter utåndingsluft (50 mg per 100 ml blod) for førere på 20 år og eldre, null for førere under 20.",
      },
      {
        q: "Hvilken side av veien kjører man på?",
        a: "Venstre side. Hold deg til venstre i hvert kryss og når du kjører inn på en vei.",
      },
    ],
  },

  /* ── Røyking og alkohol ── */
  {
    slug: "royking-og-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Røyking, vaping og alkohol",
    title: "Røyking, vaping og alkohol i New Zealand: reglene",
    description:
      "Alkohol, tobakk og vapes fra 18 år, og for besøkende gjelder passet som legitimasjon. Røykeforbud innendørs på barer og lokale alkoholforbud.",
    related: ["bilkjoring-i-new-zealand", "helligdager", "ankomsterklaering"],
    blocks: [
      { h2: "Kjøp av alkohol: fra 18 år, med pass" },
      {
        p: `Aldersgrensen for kjøp er 18 år. Ser du ut til å være 25 år eller yngre, kan du bli bedt om å dokumentere alderen din. Bare pass, newzealandsk førerkort eller Kiwi Access Card godtas. Et utenlandsk førerkort står ikke på listen — ta derfor med passet hvis du vil ha noe å drikke.`,
      },
      {
        ul: [
          `Barer, puber og klubber må stenge senest kl. 4; supermarkeder og vinbutikker selger alkohol mellom kl. 7 og 23 (councils kan fastsette andre tider).`,
          `Berusede personer får ikke servering og slippes ikke inn på steder med skjenkebevilling.`,
          `Bruker du falsk alderslegitimasjon, risikerer du en bot på NZ$250.`,
          `Alkohol kan bare gis til personer under 18 år av foreldre eller foresatte eller med deres uttrykkelige samtykke.`,
        ],
      },
      { h2: "Soner med alkoholforbud" },
      {
        p: `I de fleste byer er det alkoholforbud på bestemte offentlige steder, for eksempel i sentrum eller rundt stadioner. Drikker du der eller har en åpen beholder på deg, risikerer du en bot på NZ$250 eller arrestasjon — og en forbudssone kan også omfatte parkeringsplasser, ikke bare gater og parker. Også det å drikke på offentlig transport, inkludert drosjer, kan gi bot.`,
      },
      {
        p: `Hvert council fastsetter selv sine soner og tidspunkter. I Hamilton er det for eksempel forbudt å drikke offentlig i sentrum døgnet rundt og på alle andre offentlige steder fra kl. 22 til 6. Sjekk nettsiden til councilet i byen du oppholder deg i.`,
      },
      { h2: "Røyking og vaping" },
      {
        ul: [
          `Røyking og vaping er alltid forbudt innendørs på arbeidsplasser, steder med skjenkebevilling og enkelte lukkede offentlige områder — barer, restauranter, kafeer, kasinoer og klubber har vært røykfrie innendørs siden 2004.`,
          `På hele området ved skoler og barnehager er begge deler forbudt, både inne og ute.`,
          `Det er forbudt å røyke og vape i bilen når det er barn med.`,
          `Mange councils har røykfrie parker, lekeplasser eller arrangementer.`,
          `Tobakk og vapeprodukter kan du først kjøpe fra 18 år.`,
        ],
      },
      {
        p: `Engangsvapes kan ikke lenger selges siden 17. juni 2025. Loven om en «røykfri generasjon», som ville ha forbudt salg av tobakk til alle fra et bestemt årskull, trådte aldri i kraft; den ble opphevet i 2024, så aldersgrensen forblir 18 år.`,
      },
      { h2: "Egne medbrakte varer" },
      {
        p: `Reisende på ${F.customsAlcoholAgeMin} år og eldre kan tollfritt innføre opptil ${F.customsWineBeerLitres} liter vin eller øl, ${F.customsSpiritsBottles} flasker brennevin eller likør (hver på høyst 1,125 liter) og ${F.customsCigarettes} sigaretter eller 50 g tobakksvarer. Det som overstiger dette, må deklareres.`,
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
        q: "Hvor gammel må man være for å kjøpe alkohol i New Zealand?",
        a: "Aldersgrensen for kjøp er 18 år. Til personer under 18 kan bare foreldre eller foresatte gi alkohol, eller andre med deres samtykke.",
      },
      {
        q: "Kan jeg bruke det norske førerkortet mitt som legitimasjon på en bar?",
        a: "Nei. Som alderslegitimasjon godtas bare pass, newzealandsk førerkort eller Kiwi Access Card.",
      },
      {
        q: "Kan jeg røyke på restaurantens uteservering?",
        a: "Loven forbyr røyking og vaping innendørs. Utendørs er det lovlig, men stedet kan også forby det der, og noen councils har røykfrie uteområder.",
      },
    ],
  },

  /* ── 2026-11-15 lagt til (engelske major-airports / public-transport, kontrolldato 15. november 2026).
        ⚠️ Som i den engelske versjonen: fasiliteter på Auckland lufthavn, SkyBus, AirportLink-priser
           og priser i Christchurch og Queenstown skrives ikke (ikke bekreftet). ── */
  {
    slug: "flyplasser-new-zealand",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Internasjonale flyplasser",
    title: "New Zealands internasjonale flyplasser: Auckland, Wellington, Christchurch og Queenstown",
    description:
      "De fire flyplassene med tollvesenets eGates, hva som skjer ved ankomst, og hvordan du kommer deg fra hver flyplass inn til byen med kollektivtransport.",
    related: ["kollektivtransport", "egate-new-zealand", "ankomsterklaering", "biosikkerhet"],
    blocks: [
      {
        p: `New Zealand Customs har eGates på fire flyplasser — Auckland, Wellington, Christchurch og Queenstown — både for ankommende og avreisende. Av de fire håndterer bare Auckland transittpassasjerer.`,
      },
      { h2: "Ved ankomst" },
      {
        ul: [
          `Fyll ut New Zealand Traveller Declaration (NZTD) før du kommer til passkontrollen. Ifølge tollvesenet kontrolleres den automatisk når du skanner passet ved eGate, eller når en grensekontrollør sjekker passet ditt; du trenger ikke å skrive ut noe.`,
          `Tollvesenet gjør oppmerksom på at tollkontroll, bagasjeutlevering og biosikkerhetskontroll kan ta lengre tid enn vanlig, og at det ofte er kø.`,
          `Alle internasjonale ankomster gjennomgår en risikovurdering av biosikkerheten.`,
        ],
      },
      { h2: "eGates byttes ut frem til september 2027" },
      {
        p: `Tollvesenet bytter ut eGates over hele landet frem til september 2027 og gjør oppmerksom på at det kan gi lengre ventetid enn vanlig. Reiser du ut av New Zealand i denne perioden, bør du ifølge tollvesenet beregne ekstra tid til avreise og tollbehandling.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport er den eneste flyplassen der du kan reise i transitt gjennom New Zealand, og transittpassasjerer må bli i transittområdet. Kollektivtransporten mellom flyplassen og byen drives av Auckland Transport: Den oransje AirportLink-bussen går fra holdeplass A ved den internasjonale terminalen og fra holdeplass B ved innenlandsterminalen. Ruter og betaling er beskrevet på siden vår om kollektivtransport.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express går alle dager i uken mellom Wellington lufthavn og hovedstasjonen (Wellington Railway Station).`,
          `Turen tar ca. 25–35 minutter avhengig av trafikken.`,
          `Gå ut av terminalen i første etasje gjennom dør E, og følg skiltene til Airport Express.`,
          `Ifølge Wellington Airport kan du kjøpe Snapper-kort til NZ$10 i Snapper-kiosken i første etasje ved dør E (nær International Arrivals) eller fylle på kortet der.`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Bussene går fra den nordlige enden av International Arrivals ved siden av Novotel (utgang gjennom dør 9).`,
          `Linje 3 går fra flyplassen via Avonhead og sentrum til Sumner. Christchurch Airport beskriver den som en fast forbindelse hvert 10. minutt på hverdager og hvert 15. minutt i helgene.`,
          `Linje 29 går fra flyplassen via Fendalton inn til byen hvert 30. minutt alle dager i uken.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Ved en internasjonal ankomst går du først gjennom passkontrollen og henter deretter bagasjen.`,
          `Holdeplassene for de offentlige bussene ligger foran terminalen og er godt skiltet; bussene stopper ca. hvert 15. minutt nær ankomst- og avgangsområdet.`,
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
    slug: "kollektivtransport",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Kollektivtransport",
    title: "Kollektivtransport i New Zealand: Auckland, Wellington, Christchurch og Queenstown",
    description:
      "Slik betaler besøkende for buss og tog i hver by, flyplassforbindelser, pristak og Interislander-fergen — ifølge transportselskapene.",
    related: ["flyplasser-new-zealand", "bilkjoring-i-new-zealand", "penger-og-tips", "mobil-og-simkort"],
    blocks: [
      {
        p: `Hver region driver sin egen kollektivtransport med sitt eget kort. I flere byer kan du betale kontaktløst med bankkortet ditt, men reglene varierer fra sted til sted. Nedenfor står det de enkelte selskapene selv opplyser.`,
      },
      { h2: "Auckland: fra flyplassen til byen" },
      {
        ul: [
          `Den oransje AirportLink-bussen forbinder Auckland lufthavn med Puhinui Station og Manukau Bus Station.`,
          `Fra Puhinui Station går den hvert 10. minutt fra kl. 4.30 til 0.40, alle dager i uken.`,
          `Fra Puhinui Station til den internasjonale terminalen tar det 18 til 20 minutter, til innenlandsterminalen 13 til 17 minutter.`,
          `I Puhinui går tog på East West Line og South City Line til Karanga-a-Hape, Te Waihorotiu og Waitematā.`,
          `Alternativt går linje 38 mellom flyplassen og Onehunga via Māngere Town Centre; fra Onehunga til flyplassen tar det 30 til 35 minutter.`,
          `Går det ikke tog på grunn av anleggsarbeid, ta en buss for tog til Puhinui.`,
        ],
      },
      { h2: "Auckland: betaling" },
      {
        p: `Auckland Transport tar imot AT HOP-kortet, kontaktløse debet- eller kredittkort (Visa, Mastercard, American Express, UnionPay) eller en smarttelefon eller smartklokke.`,
      },
      {
        ul: [
          `Et AT HOP-kort koster NZ$5 når du kjøper det over disk (med en påfylling på minst NZ$1 ved kjøpet), eller NZ$25 i automaten inkludert NZ$20 i saldo. Det selges både i innenlandsterminalen og i den internasjonale terminalen på Auckland lufthavn.`,
          `Kontaktløse betalinger avregnes etter HOP-taksten for voksne.`,
          `Hver person må sjekke inn og ut med sitt eget kontaktløse kort eller sin egen enhet; man kan ikke betale for andre kontaktløst.`,
          `Med AT HOP-kortet betaler du høyst NZ$50 i løpet av 7 dager. Ved kontaktløs betaling finnes ikke dette 7-dagerstaket, men i stedet et dagstak på NZ$20.`,
          `Ved bytte må du sjekke inn igjen innen 30 minutter etter utsjekk og avslutte reisen innen 4 timer.`,
          `Fullers360 til Waiheke og turistferger er unntatt fra kontaktløs betaling.`,
          `Papirbilletter finnes bare for tog og ferger, ikke for busser.`,
          `Overstiger de kontaktløse reisene dine NZ$35 på én dag, kan de vises som 2 posteringer på kontoutskriften.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Metlinks Airport Express (AX) går alle dager i uken hvert 10.–20. minutt, bortsett fra de første avgangene morgen og kveld.`,
          `Fra Wellington Station til flyplassen tar det ca. 25–35 minutter.`,
          `Du betaler om bord med Snapper, kontanter eller kontaktløst.`,
          `Voksne: NZ$12,00 kontant eller kontaktløst, NZ$9,23 med Snapper-kort. Barn: NZ$6,00 kontant eller kontaktløst, NZ$4,62 med Snapper-kort.`,
          `Airport Express har sitt eget kontaktløse system: Hold kortet én gang mot terminalen foran i bussen når du går på; du skal ikke sjekke ut.`,
          `Rabatt utenom rushtiden og gratis bytte gjelder ikke for Airport Express.`,
          `Med ett Snapper-kort kan opptil 5 personer sjekke inn.`,
        ],
      },
      {
        p: `Metlink gjør oppmerksom på at utenlandske kort som tilsvarer SuperGold-kortet, ikke gir rett til gratis reiser utenom rushtiden.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Metro-busser og -ferger i Christchurch, Selwyn og Waimakariri bruker Motu Move til betaling og billetter.`,
          `Du kan betale kontaktløst med kreditt- eller debetkort, også med Apple Pay og Google Pay — men bare for én person per kort eller enhet.`,
          `Er du ikke i Christchurch, kan du bestille Motu Move-kort på nett for NZ$10 per kort med en minste påfylling på NZ$5.`,
          `Alle betalingsmåtene i Motu Move støtter pristak og opptil to gratis bytter innen 2 timer.`,
        ],
      },
      {
        note: `Ifølge Christchurch Airport tas Metrocard og kontanter fortsatt imot på Metro-bussene, men de avvikles 23. november 2026. Fra den datoen kan du ikke lenger betale for Metro-reiser med Metrocard eller kontanter.`,
      },
      { h2: "Queenstown: Orbus og Bee Card" },
      {
        ul: [
          `Orbus-nettet drives av Otago Regional Council.`,
          `Et registrert Bee Card gir de laveste prisene; om bord tas det også imot kontanter.`,
          `For uregistrerte kort gjelder voksentaksten.`,
          `Et Bee Card kan du få på nett, i PaperPlus-butikken i flyplassterminalen eller i åpningstiden på Otago Regional Councils kontor i Frankton.`,
          `Bytter du innen 45 minutter med samme Bee Card, er ett bytte gratis.`,
        ],
      },
      { h2: "Mellom øyene og med tog" },
      {
        p: `Great Journeys New Zealand fra KiwiRail driver Interislander-fergen over Cookstredet mellom Wellington og Picton — en overfart på 93 kilometer som tar tre og en halv time — samt tre togstrekninger: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) og Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Billettpriser, rutetider og endringer publiserer hvert selskap selv. Sjekk siden til det aktuelle selskapet for reisedagen din.`,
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

export const NO_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
