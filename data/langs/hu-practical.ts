import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Magyar nyelvű gyakorlati oldalak érkezés utánra (megfelel a data/pages-practical.ts oldalainak, szerkezet a de-practical.ts alapján).
 * Tények = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * - Az angol változatban és a ténylapon nem szereplő tényt nem teszünk hozzá.
 * - Tartózkodás: magyar útlevéllel 3 hónap (6 hónap csak brit útlevéllel).
 * - Magyarország szerepel az eGate-listán (nzeta-eligibility.md).
 * - Hogy a magyar vezetői engedély „angol nyelvűnek” számít-e, nincs megerősítve — nem állítjuk.
 * - Számok csak F-en keresztül.
 */
/* 2026-10-12-én a hivatalos forrásokkal egyeztetett oldalak (megjelenített ellenőrzési dátum) */
const CHECKED = "2026. október 12.";
/* 2026-11-15-én egyeztetett oldalak (repuloterek-uj-zeland / tomegkozlekedes = angol major-airports / public-transport) */
const CHECKED_NOV = "2026. november 15.";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "erkezes-uj-zelandra",
    enSlug: "arriving-in-new-zealand",
    nav: "Érkezés Új-Zélandra",
    title: "Érkezés Új-Zélandra: gyakorlati útmutató az NZeTA után",
    description:
      "Az NZeTA felültet a repülőre. Ami utána számít: eGate, biobiztonság, pénz, autóvezetés, telefon, egészségügy és ünnepnapok.",
    related: ["adatlap-erkezeskor", "biobiztonsag", "egate-uj-zeland"],
    blocks: [
      {
        p: `Az NZeTA csak arról dönt, hogy felszállhat-e a gépre. Leszállás után már más szabályok érvényesek — a határellenőrzéstől és a biobiztonságtól az autóvezetésen és a pénzügyeken át az egészségügyi ellátásig. Az alábbi oldalak mindegyikét az illetékes új-zélandi hatóság tájékoztatásával egyeztettük.`,
      },
      { h2: "A határon" },
      {
        links: [
          { href: "/hu/adatlap-erkezeskor/", label: "Utasnyilatkozat (NZTD)" },
          { href: "/hu/egate-uj-zeland/", label: "eGate belépéskor" },
          { href: "/hu/biobiztonsag/", label: "Biobiztonság" },
          { href: "/hu/vamkeretek/", label: "Vámmentes keretek" },
          { href: "/hu/gyogyszerek/", label: "Gyógyszerek bevitele" },
        ],
      },
      { h2: "Ott-tartózkodás alatt" },
      {
        links: [
          { href: "/hu/folyadekok-kezipoggyasz/", label: "Folyadékok a kézipoggyászban" },
          { href: "/hu/penz-es-borravalo/", label: "Pénz, kártyák és borravaló" },
          { href: "/hu/nincs-gst-visszaterites/", label: "Nincs GST-visszatérítés" },
          { href: "/hu/telefon-es-sim-kartya/", label: "Telefon és SIM-kártya" },
          { href: "/hu/konnektorok-es-aram/", label: "Konnektorok és áram" },
          { href: "/hu/unnepnapok/", label: "Ünnepnapok 2026–2027" },
          { href: "/hu/segelyhivo-es-biztonsag/", label: "Segélyhívás és biztonság" },
          { href: "/hu/egeszsegugyi-ellatas/", label: "Egészségügy és ACC" },
          { href: "/hu/autovezetes-uj-zelandon/", label: "Autóvezetés Új-Zélandon" },
          { href: "/hu/dohanyzas-es-alkohol/", label: "Dohányzás, e-cigaretta és alkohol" },
          { href: "/hu/repuloterek-uj-zeland/", label: "Nemzetközi repülőterek" },
          { href: "/hu/tomegkozlekedes/", label: "Tömegközlekedés" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-uj-zeland",
    enSlug: "egate-new-zealand",
    nav: "eGate belépéskor",
    title: `eGate Új-Zélandon: ${F.egateMinAge} éves kortól, magyar útlevéllel is`,
    description: `eGate kapuk Aucklandben, Wellingtonban, Christchurchben és Queenstownban: ${F.egateCountries} ország e-útlevelével, ${F.egateMinAge} éves kortól. Az NZTD ettől még kötelező.`,
    related: ["adatlap-erkezeskor", "biobiztonsag", "folyadekok-kezipoggyasz"],
    blocks: [
      {
        p: `Az új-zélandi vámhatóság (New Zealand Customs) négy repülőtéren — Aucklandben, Wellingtonban, Christchurchben és Queenstownban — üzemeltet automatikus eGate kapukat, belépéskor és kilépéskor egyaránt. A kapu beolvassa az elektronikus útlevelét, és biometrikusan összeveti az arcát az útlevélfényképpel.`,
      },
      { h2: "Ki használhatja az eGate-et" },
      {
        ul: [
          `Legalább ${F.egateMinAge} évesnek kell lennie.`,
          `E-útlevélre van szükség (a borítón chip-szimbólummal) a ${F.egateCountries} engedélyezett ország és terület valamelyikéből.`,
          `Magyarország szerepel a listán — csakúgy, mint az összes többi uniós tagállam, az Egyesült Királyság, Írország, az Egyesült Államok, Kanada, Ausztrália, Japán és Dél-Korea.`,
          `A 10 év alatti gyermekkel utazó családokat határőr által kezelt ellenőrzőpulthoz irányítják.`,
        ],
      },
      {
        note: `Az NZeTA és az eGate két különböző dolog. Az NZeTA a repülőgépre való beszálláshoz kell; az eGate csupán az útlevél-ellenőrzés módja érkezéskor. Az egyikből semmi sem következik a másikra.`,
      },
      { h2: "Az utasnyilatkozat ettől még kötelező" },
      {
        p: `Minden érkezőnek ki kell töltenie az útlevél-ellenőrzés előtt a New Zealand Traveller Declarationt (NZTD) — annak is, aki az eGate-et használja. A kitöltés ingyenes. A nyilatkozat az útleveléhez kapcsolódik, és a kapunál a beolvasáskor automatikusan ellenőrzik, így semmit sem kell kinyomtatnia.`,
      },
      { h2: "A kapunál" },
      {
        ul: [
          `Tartsa készenlétben az útlevelét a beolvasáshoz.`,
          `Vegye le a kalapot, sálat vagy fátylat, amely az arca egy részét eltakarja.`,
          `A szemüveget fennhagyhatja, ha az útlevélfényképen is viseli, és a kerete vékony.`,
          `Kilépéskor tartsa készenlétben az útlevelét és a beszállókártyáját.`,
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
          label: "New Zealand Customs Service — további tizenegy ország és terület használhatja az eGate-et (2025. okt.)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Használhatják az eGate-et a magyar útlevéllel utazók?",
        a: `Igen. Magyarország szerepel az új-zélandi vámhatóság eGate-listáján — feltéve, hogy e-útlevele van, és legalább ${F.egateMinAge} éves.`,
      },
      {
        q: "Akkor is ki kell töltenem az utasnyilatkozatot, ha az eGate-et használom?",
        a: "Igen. Minden utasnak ki kell töltenie az NZTD-t az útlevél-ellenőrzés előtt. Az eGate automatikusan ellenőrzi, amikor beolvassa az útlevelét.",
      },
      {
        q: "Használhatja a nyolcéves gyermekem az eGate-et?",
        a: `Nem. A korhatár ${F.egateMinAge} év, és a 10 év alatti gyermekkel utazó családokat határőr által kezelt pulthoz irányítják.`,
      },
    ],
  },

  /* ── Folyadékok ── */
  {
    slug: "folyadekok-kezipoggyasz",
    enSlug: "airport-security-liquids",
    nav: "Folyadékok a kézipoggyászban",
    title: `Folyadékok a kézipoggyászban Új-Zélandon: ${F.liquidsContainerMl} ml, csak nemzetközi járatokon`,
    description: `Nemzetközi járatok Új-Zélandról: folyadékok a kézipoggyászban legfeljebb ${F.liquidsContainerMl} ml-es tartályokban, egy ${F.liquidsBagLitres} literes tasakban. Belföldi járatokon nincs korlátozás.`,
    related: ["atszallas-auckland", "egate-uj-zeland", "biobiztonsag"],
    blocks: [
      {
        p: `Az új-zélandi repülőtereken a biztonsági ellenőrzést az Aviation Security Service (AvSec) végzi. A porokra, folyadékokra, aeroszolokra és gélekre vonatkozó szabályai a nemzetközi járatok kézipoggyászára érvényesek — a belföldi járatokra és a feladott poggyászra nem.`,
      },
      { h2: "Nemzetközi járatok: a korlátok" },
      {
        ul: [
          `Egy tartály legfeljebb ${F.liquidsContainerMl} ml-es lehet — a tartály mérete számít, nem az, hogy mennyi van még benne.`,
          `Az összes tartálynak bele kell férnie egy ${F.liquidsBagCm} × ${F.liquidsBagCm} cm-es, visszazárható műanyag tasakba (kb. ${F.liquidsBagLitres} liter).`,
          `Ha a tartályon milliliter és gramm is szerepel, a milliliter az irányadó.`,
          `A spray-flakonokon kupaknak vagy zárszerkezetnek kell lennie.`,
          `Minden nagyobb kiszerelés a feladott poggyászba kerüljön.`,
        ],
      },
      { h2: "Külön korlát a porokra" },
      {
        p: `Új-Zéland ezenfelül személyenként ${F.powdersMl} ml-ben, illetve ${F.powdersMl} g-ban korlátozza a szervetlen porokat (például egyes kozmetikumokat vagy fürdősókat) — ez nagyjából egy üdítősdoboznyi mennyiség. A porokat nem kell a műanyag tasakba tenni.`,
      },
      { h2: "Kivételek" },
      {
        ul: [
          `A repülés alatt szükséges vényköteles gyógyszerek: eredeti csomagolásban, az Ön nevére kiállítva (az úti okmánnyal egyezően), orvosi igazolással, ha a szükséglet nem nyilvánvaló.`,
          `Kisgyermek számára étel, ital, tápszer, tej és bébiétel, a repüléshez mért észszerű mennyiségben.`,
          `Speciális diétás termékek, orvosi igazolással.`,
          `Új-Zélandon a biztonsági ellenőrzés után vásárolt vámmentes áruk.`,
        ],
      },
      {
        note: `A fagyasztott élelmiszer is folyadéknak számít, ha szobahőmérsékleten folyékony vagy kenhető. Ha az útja további országokon át vezet, az AvSec azt tanácsolja, hogy az útvonal minden repülőterén ellenőrizze a szabályokat — az Új-Zélandon vásárolt vámmentes árukra is.`,
      },
      { h2: "Belföldi járatok" },
      {
        p: `Új-Zélandon belüli járatokon nincs korlátozás a folyadékokra, és gyógyszert is korlátozás nélkül vihet. Egyes, 90 ülőhelynél kisebb gépekkel közlekedő regionális járatokon egyáltalán nincs biztonsági ellenőrzés.`,
      },
      {
        p: `Az AvSec azt javasolja, hogy belföldi járat előtt 90 perccel, nemzetközi járat előtt három órával érkezzen a repülőtérre.`,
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
        q: "Van folyadékkorlát az új-zélandi belföldi járatokon?",
        a: "Nincs. Az AvSec korlátai csak a nemzetközi járatok kézipoggyászára vonatkoznak.",
      },
      {
        q: "Átvihetem a babatápszert a biztonsági ellenőrzésen?",
        a: "Igen. Kisgyermek számára a tápszer, a tej, a bébiétel és az ital a korlátokon felül is megengedett, a repüléshez mért észszerű mennyiségben.",
      },
      {
        q: "Átengedik a félig üres 200 ml-es palackot?",
        a: `Nem. A tartály mérete a döntő — minden ${F.liquidsContainerMl} ml-nél nagyobb tartályt visszautasítanak, akkor is, ha kevesebb van benne.`,
      },
    ],
  },

  /* ── Pénz ── */
  {
    slug: "penz-es-borravalo",
    enSlug: "money-and-tipping",
    nav: "Pénz, kártyák és borravaló",
    title: "Pénz Új-Zélandon: készpénz, kártyák, GST és borravaló",
    description: `Fizetőeszköz az új-zélandi dollár. Az árak tartalmazzák a ${F.gstRate} GST-t, vagy jelzik, ha nem; borravaló nem szokás; ${F.customsCashThreshold} feletti készpénzt be kell jelenteni.`,
    related: ["nincs-gst-visszaterites", "koltseg-nzeta", "adatlap-erkezeskor"],
    blocks: [
      {
        p: `A fizetőeszköz az új-zélandi dollár (NZD). Leggyakrabban Visa és Mastercard kártyát fogadnak el, és a nagyobb városokban sok üzletben fizethet Apple Payjel is. Utazási csekket már nem fogadnak el.`,
      },
      { h2: "Bankjegyek, érmék és kerekítés" },
      {
        ul: [
          `Bankjegyek: 5, 10, 20, 50 és 100 dollár.`,
          `Érmék: 10, 20 és 50 cent, 1 és 2 dollár — 1, 2 és 5 centes érme nincs.`,
          `Készpénzes fizetéskor kerekítenek: a legtöbb üzlet az 1–4 centre végződő összegeket lefelé, a 6–9 centre végződőket felfelé kerekíti. Hogy az 5 centtel mi történik, azt az üzlet dönti el.`,
        ],
      },
      { h2: `A GST mértéke ${F.gstRate}` },
      {
        p: `Az árukra és szolgáltatásokra ${F.gstRate} Goods and Services Tax (GST) terhel. A Commerce Commission szerint az áraknak tartalmazniuk kell a GST-t, vagy egyértelműen jelezniük kell, hogy nem tartalmazzák. A polcon látott árat észszerűen elvárhatja a pénztárnál is. Az apró betűs megjegyzés, hogy az árhoz még GST jön, általában nem elegendő.`,
      },
      {
        note: `A látogatók kiutazáskor nem igényelhetik vissza a GST-t. Aki egy nagyobb vásárlásnál el akarja kerülni, annak ezt már a vásárláskor kell intéznie — lásd a GST-visszatérítésről szóló oldalt.`,
      },
      { h2: "Kártyás fizetési felár" },
      {
        p: `Egyes üzletek felárat számítanak fel a kártyás fizetésért. Ilyenkor ezt jól láthatóan jelezniük kell — a terminál melletti táblán vagy az online kosárban. A vállalkozásoktól elvárják, hogy legalább egy felár nélküli fizetési módot kínáljanak; a helyszínen ez többnyire azt jelenti, hogy a betéti kártyát behelyezi vagy lehúzza, ahelyett hogy érintéssel fizetne.`,
      },
      { h2: "Borravaló" },
      {
        p: `Új-Zélandon a borravaló nem kötelező, éttermekben és bárokban sem. A szállodák és éttermek nem számítanak fel szervizdíjat a számlán. Hogy jó kiszolgálásért ad-e borravalót, teljes mértékben az Ön döntése.`,
      },
      { h2: `Készpénz ${F.customsCashThreshold} felett` },
      {
        p: `${F.customsCashThreshold} vagy annál nagyobb összegű készpénzt (vagy annak megfelelő külföldi valutát) be kell jelentenie a vámhatóságnak — belépéskor és kilépéskor is. Kilépéskor ez Border Cash Report formájában történik, papíron vagy online, az utazás előtti 72 órán belül.`,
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
        q: "Szokás borravalót adni Új-Zélandon?",
        a: "Nem várják el. A Tourism New Zealand szerint a borravaló éttermekben és bárokban sem kötelező, és a számlán nem szerepel szervizdíj.",
      },
      {
        q: "Az árak adóval együtt vannak feltüntetve?",
        a: `Általában igen. Az áraknak tartalmazniuk kell a ${F.gstRate} GST-t, vagy egyértelműen jelezniük kell, hogy nem tartalmazzák.`,
      },
      {
        q: "Mennyi készpénzt vihetek be Új-Zélandra?",
        a: `Felső határ nincs, de ${F.customsCashThreshold} vagy annál nagyobb összeget (vagy annak megfelelő külföldi valutát) belépéskor és kilépéskor be kell jelentenie a vámhatóságnak.`,
      },
    ],
  },

  /* ── GST-visszatérítés ── */
  {
    slug: "nincs-gst-visszaterites",
    enSlug: "gst-refund-for-visitors",
    nav: "Nincs GST-visszatérítés",
    title: "GST-visszatérítés turistáknak Új-Zélandon? Nincs — helyette ez a megoldás",
    description: `Új-Zéland nem téríti vissza a GST-t a látogatóknak. A ${F.gstRate} csak a vásárláskor kerülhető el: vámmentes bolt, külföldre szállítás vagy átvétel a repülőtér biztonsági területén.`,
    related: ["penz-es-borravalo", "folyadekok-kezipoggyasz", "adatlap-erkezeskor"],
    blocks: [
      {
        p: `Sok ország visszatéríti a forgalmi adót a távozó látogatóknak. Új-Zéland nem. Az új-zélandi vámhatóság egyértelműen fogalmaz: az Új-Zélandon vásárolt árukra nincs GST-visszatérítés. A repülőtéren nincs visszatérítési pult, és utólag benyújtható nyomtatvány sincs.`,
      },
      { h2: "Így vásárolhat GST nélkül" },
      {
        p: `A GST csak akkor kerülhető el, ha ezt már a vásárláskor elintézi. A vámhatóság három lehetőséget említ:`,
      },
      {
        ul: [
          `Vásárlás vámmentes üzletben.`,
          `A kereskedő külföldre szállítja az árut.`,
          `A kereskedő a biztonsági területre szállítja az árut — például a nemzetközi terminál vám- és biztonsági ellenőrzés utáni átvételi pontjára —, ahol indulásakor átveheti.`,
        ],
      },
      {
        p: `Az Inland Revenue adóhatóság az ilyen értékesítéseket GST-mentesnek (zero-rated) tekinti: a kereskedő külföldre küldi az árut, vagy a repülőtérre szállítja, ahol Ön indulásakor átveszi. Fizetés előtt kérdezze meg, kínálja-e ezt az üzlet — nem minden kereskedő teszi.`,
      },
      {
        note: `Az így vásárolt áruk Önnel együtt hagyják el Új-Zélandot, vagy külföldre küldik őket. Hazájában ilyenkor vám vagy adó merülhet fel az ottani vámmentes keretek szerint.`,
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
        q: "Visszakaphatom a GST-t az aucklandi repülőtéren?",
        a: "Nem. Új-Zélandon nincs GST-visszatérítési eljárás a látogatók számára. A GST csak a vásárláskor kerülhető el — vámmentes üzletben, a kereskedő általi külföldre szállítással vagy a biztonsági területre történő kiszállítással.",
      },
      {
        q: "A vámmentes üzletben az ár már GST nélküli?",
        a: "A vámmentes üzletek távozó nemzetközi utasoknak történő értékesítése GST-mentes (zero-rated) — ezért ott GST nélkül árusítanak.",
      },
    ],
  },

  /* ── Telefon ── */
  {
    slug: "telefon-es-sim-kartya",
    enSlug: "phones-and-sim-cards",
    nav: "Telefon és SIM-kártya",
    title: "Telefon Új-Zélandon: SIM-kártya, lefedettség és wifi",
    description: `A helyi hálózathoz új-zélandi SIM-kártya kell. A városokban jó a lefedettség, vidéken vannak hiányok. A ${F.emergencyNumber} egyenleg nélkül is ingyenes.`,
    related: ["segelyhivo-es-biztonsag", "autovezetes-uj-zelandon", "konnektorok-es-aram"],
    blocks: [
      {
        p: `A Tourism New Zealand tanácsa egyszerű: aki külföldi telefonnal szeretne telefonálni és mobilinternetet használni az új-zélandi hálózaton, vásároljon SIM-kártyát valamelyik helyi szolgáltatónál — a javaslat egy feltöltőkártyás (prepaid) csomag.`,
      },
      { h2: "Vásárlás előtt" },
      {
        ul: [
          `Ha ehelyett magyar SIM-kártyájával roamingolna, utazás előtt kérdezze meg a díjat saját szolgáltatójától — a roamingdíjakat ő határozza meg, nem Új-Zéland.`,
          `A feltöltőkártyás csomagok főként az adatkeretben különböznek; az ajánlatokat közvetlenül a szolgáltatók oldalain hasonlítsa össze.`,
        ],
      },
      { h2: "Lefedettség" },
      {
        p: `A nagyobb városokban és településeken erős a mobillefedettség, 5G is elérhető. Ezeken kívül a lefedettség nagyon változó. Egyes vidéki és félreeső területeken egyáltalán nincs térerő. Ne számítson arra, hogy a vadonban telefonon tud segítséget hívni.`,
      },
      { h2: "Ingyenes wifi" },
      {
        p: `A nagy repülőterek és néhány regionális repülőtér a termináljaiban ingyenes wifit kínál, csakúgy, mint a nyilvános könyvtárak az egész országban.`,
      },
      { h2: "Segélyhívás" },
      {
        p: `A ${F.emergencyNumber} hívása ingyenes, és mobilról egyenleg nélkül is működik. Aki Új-Zélandon mobilról a 112-t hívja, azt szintén a ${F.emergencyNumber} számra kapcsolják.`,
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
        q: "Működik a 112 Új-Zélandon?",
        a: `Igen. Az új-zélandi rendőrség szerint az Új-Zélandon mobilról indított 112-es hívást a ${F.emergencyNumber} számra kapcsolják.`,
      },
      {
        q: "Lesz térerő a túraútvonalakon?",
        a: "Gyakran nem. Egyes vidéki és félreeső területeken nincs lefedettség. A vadonba vigyen magával személyi vészjeladót (Personal Locator Beacon), ahelyett hogy a telefonjára hagyatkozna.",
      },
    ],
  },

  /* ── Konnektorok ── */
  {
    slug: "konnektorok-es-aram",
    enSlug: "power-plugs",
    nav: "Konnektorok és áram",
    title: `Konnektorok Új-Zélandon: I típus, ${F.voltage} ${F.frequency} — adapter kell`,
    description: `Új-Zélandon I típusú, két ferde lapos érintkezős csatlakozót használnak, a hálózat ${F.voltage}, ${F.frequency}. A Magyarországon használt csatlakozókhoz adapter kell.`,
    related: ["telefon-es-sim-kartya", "penz-es-borravalo", "mi-az-nzeta"],
    blocks: [
      {
        p: `Új-Zélandon az I típusú csatlakozót használják — ugyanazt, mint Ausztráliában és sok csendes-óceáni szigeten. Három lapos érintkezője van: kettő ferdén áll, mint egy fordított V, alattuk egy függőleges. A hálózati feszültség ${F.voltage}, ${F.frequency}.`,
      },
      { h2: "Adapter vagy feszültségátalakító?" },
      {
        ul: [
          `Az adapter csak a csatlakozó formáját igazítja. Akkor van rá szükség, ha a készüléke nem eleve I típusú csatlakozóval készült — az európai, köztük a Magyarországon használt (C/F típusú) csatlakozók nem illenek az új-zélandi aljzatokba.`,
          `A feszültségátalakító (transzformátor) a feszültséget módosítja. Csak akkor kell, ha a készüléke nem az új-zélandi feszültségre készült.`,
          `Nézze meg a készülék vagy a töltő adattábláját: a Tourism New Zealand azt tanácsolja, ellenőrizze, egyértelműen szerepel-e rajta, hogy 240 voltig biztonságosan üzemeltethető.`,
          `Ha nem — például egyes, alacsonyabb feszültségű országokba (USA, Kanada, Japán) szánt készülékeknél —, feszültségátalakítóra is szüksége lesz.`,
        ],
      },
      {
        note: `Sok szállodai és moteles fürdőszobában van egy 110 V-os aljzat. Ez csak elektromos borotvához való (20 wattra méretezve) — ne csatlakoztasson bele mást.`,
      },
      {
        p: `Az Új-Zélandon forgalmazott elektromos készülékeknek a szokásos ${F.voltage} ${F.frequency} hálózatra kell készülniük, és ennek megfelelő jelöléssel kell rendelkezniük.`,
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
        q: "Használhatók a magyar csatlakozók Új-Zélandon?",
        a: "Nem. Az európai, köztük a magyar (C/F típusú) csatlakozókhoz adapter kell az új-zélandi I típusú aljzatokhoz.",
      },
      {
        q: "Működik az ausztrál csatlakozó Új-Zélandon?",
        a: "Igen. Mindkét ország az I típusú csatlakozót használja.",
      },
    ],
  },

  /* ── Ünnepnapok ── */
  {
    slug: "unnepnapok",
    enSlug: "public-holidays",
    nav: "Ünnepnapok 2026–2027",
    title: "Ünnepnapok Új-Zélandon 2026-ban és 2027-ben (és mikor zárnak be az üzletek)",
    description:
      "Hivatalos új-zélandi ünnepnapok 2026-ban és 2027-ben, a regionális Anniversary Dayek, valamint az a három és fél nap, amikor szinte minden üzlet zárva tart.",
    related: ["tartozkodas-idotartama", "penz-es-borravalo", "autovezetes-uj-zelandon"],
    blocks: [
      {
        p: `Az alábbi dátumok az Employment New Zealand által közzétett ünnepnapok. Ha egy ünnepnap hétvégére esik, gyakran a következő hétfőre helyezik át („Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Újév (New Year's Day) — január 1., csütörtök; az újév utáni nap — január 2., péntek`,
          `Waitangi Day — február 6., péntek`,
          `Nagypéntek — április 3.; húsvéthétfő — április 6.`,
          `Anzac Day — április 25., szombat (a legtöbb munkavállalónak április 27., hétfő)`,
          `King's Birthday (a király születésnapja) — június 1., hétfő`,
          `Matariki — július 10., péntek`,
          `Labour Day — október 26., hétfő`,
          `Karácsony (Christmas Day) — december 25., péntek; Boxing Day — december 26., szombat (a legtöbb munkavállalónak december 28., hétfő)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Újév — január 1., péntek; az újév utáni nap — január 2., szombat (január 4., hétfő)`,
          `Waitangi Day — február 6., szombat (február 8., hétfő)`,
          `Nagypéntek — március 26.; húsvéthétfő — március 29.`,
          `Anzac Day — április 25., vasárnap (április 26., hétfő)`,
          `King's Birthday — június 7., hétfő`,
          `Matariki — június 25., péntek`,
          `Labour Day — október 25., hétfő`,
          `Karácsony — december 25., szombat (december 27., hétfő); Boxing Day — december 26., vasárnap (december 28., kedd)`,
        ],
      },
      {
        note: `Az Employment New Zealand 2027-es táblázatában az Anzac Day „Saturday 25 April” megjelöléssel szerepel. 2027. április 25. azonban vasárnap; ez nem érinti az április 26-i, hétfői munkaszüneti napot.`,
      },
      { h2: "Regionális Anniversary Dayek" },
      {
        p: `Minden régiónak van saját évfordulós ünnepe (Anniversary Day) is, többnyire a történelmi dátumhoz legközelebb eső hétfőn. Példák:`,
      },
      {
        ul: [
          `Wellington — 2026. január 19., hétfő / 2027. január 25., hétfő`,
          `Auckland — 2026. január 26., hétfő / 2027. február 1., hétfő`,
          `Otago — 2026. március 23., hétfő / 2027. március 22., hétfő`,
          `Canterbury — 2026. november 13., péntek / 2027. november 12., péntek (Christchurch Show Day)`,
        ],
      },
      {
        p: `Az Employment New Zealand felhívja a figyelmet arra, hogy a regionális lista hibákat tartalmazhat, és a legmegbízhatóbb forrás a helyi önkormányzat (council).`,
      },
      { h2: "Mikor van szinte minden üzlet zárva" },
      {
        ul: [
          `Karácsony napja (december 25.)`,
          `Nagypéntek`,
          `Húsvétvasárnap (nem munkaszüneti nap, de az üzleteknek zárva kell tartaniuk — egyes councilok helyben engedélyezhetik a nyitvatartást)`,
          `Anzac Day 13 óráig`,
        ],
      },
      {
        p: `Ezeken a napokon egyes üzletek ennek ellenére kinyithatnak, például az élelmiszert és italt vagy fogyasztásra kész ételt árusítók. Bizonyos turistahelyek, például Queenstown és Taupō, kivételes szabályok alá esnek.`,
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
        q: "Mikor van Matariki?",
        a: "2026. július 10-én, pénteken, és 2027. június 25-én, pénteken.",
      },
      {
        q: "Nyitva vannak az üzletek karácsonykor Új-Zélandon?",
        a: "Szinte minden üzletnek zárva kell tartania karácsony napján, nagypénteken, húsvétvasárnap és az Anzac Day délelőttjén. Kivételek vannak például az élelmiszer- és italárusítóknál, valamint néhány turistahelyen.",
      },
    ],
  },

  /* ── Segélyhívás ── */
  {
    slug: "segelyhivo-es-biztonsag",
    enSlug: "emergency-and-safety",
    nav: "Segélyhívás és biztonság",
    title: `Segélyhívó számok Új-Zélandon: ${F.emergencyNumber}, ${F.policeNonEmergency} és biztonság a szabadban`,
    description: `${F.emergencyNumber} a rendőrség, tűzoltóság és mentők, ${F.policeNonEmergency} a nem sürgős rendőrségi ügyek számára. Teendők földrengés, cunami esetén és túra előtt.`,
    related: ["egeszsegugyi-ellatas", "telefon-es-sim-kartya", "autovezetes-uj-zelandon"],
    blocks: [
      { h2: "Fontos telefonszámok" },
      {
        ul: [
          `${F.emergencyNumber} — rendőrség, tűzoltóság vagy mentőszolgálat. Ingyenes, mobilról egyenleg nélkül is működik. A mobilról hívott 112-t is a ${F.emergencyNumber} számra kapcsolják.`,
          `${F.policeNonEmergency} — rendőrség, ha nem vészhelyzetről van szó, éjjel-nappal (vagy online bejelentés).`,
          `${F.roadIncidentMobile} — sürgős, de nem életveszélyes közúti események, mobilról ingyenesen (vezetékes vonalról nem).`,
          `Healthline ${F.healthline} — ingyenes egészségügyi tanácsadás éjjel-nappal, tolmács igénybevételével.`,
        ],
      },
      {
        p: `Ha nem biztos benne, hogy valódi vészhelyzetről van-e szó, de aggódik, az új-zélandi rendőrség tanácsa: hívja a ${F.emergencyNumber}-et, és kérdezzen rá az ügyeleten.`,
      },
      { h2: "Földrengés: Drop, Cover, Hold" },
      {
        p: `Egész Új-Zéland földrengésveszélyes. Ha remeg a föld: ereszkedjen négykézlábra, védje a fejét és a nyakát (egy stabil asztal alatt, ha van ilyen néhány lépésre), és kapaszkodjon, amíg a rengés el nem múlik. Ne fusson ki a szabadba, és ne álljon ajtókeretbe.`,
      },
      { h2: "Cunami: Long or Strong, Get Gone" },
      {
        p: `Bármelyik partszakasz érintett lehet. Ha a part közelében tartózkodik, és egy földrengés egy percnél tovább tart, vagy nehéz miatta állva maradni, azonnal menjen magasabban fekvő helyre vagy a lehető legbeljebb a szárazföldön — lehetőleg gyalog vagy kerékpárral. Ne várjon hivatalos figyelmeztetésre, és soha ne menjen ki megnézni a cunamit.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `A hatóságok figyelmeztetéseket küldhetnek az érintett terület mobiltelefonjaira. Az üzenet hangos jelzéssel érkezik; hagyja abba, amit éppen csinál, és kövesse az utasításokat. Regisztráció nem szükséges. A legtöbb 2017 után vásárolt telefon képes fogadni a figyelmeztetéseket.`,
      },
      { h2: "Túra előtt" },
      {
        ul: [
          `Válasszon az erőnlétének és tapasztalatának megfelelő útvonalat, és nézze meg az időjárást — a hegyekben gyorsan változik.`,
          `Csomagoljon meleg ruhát és tartalék élelmet.`,
          `Hagyja meg terveit egy megbízható személynél, azzal az időponttal együtt, amikor riasztania kell, ha addig nem tért vissza.`,
          `Vigyen magával olyan eszközt, amellyel segítséget hívhat. A mobillefedettség hiányos; a személyi vészjeladó (Personal Locator Beacon, PLB) ott is működik, ahol a telefon nem. PLB bérelhető, többek között a Department of Conservation több látogatóközpontjában.`,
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
        q: "Mi a segélyhívó szám Új-Zélandon?",
        a: `${F.emergencyNumber}. Ez a rendőrség, a tűzoltóság és a mentőszolgálat száma, ingyenes, és mobilról egyenleg nélkül is működik. A mobilról hívott 112-t a ${F.emergencyNumber} számra kapcsolják.`,
      },
      {
        q: "Mit tegyek, ha a tengerparton erős földrengést érzek?",
        a: "Drop, Cover, Hold, amíg a rengés el nem múlik — utána azonnal magasabban fekvő helyre vagy beljebb a szárazföldön. Egy hosszú vagy erős földrengés már önmagában cunamifigyelmeztetés.",
      },
    ],
  },

  /* ── Egészségügy ── */
  {
    slug: "egeszsegugyi-ellatas",
    enSlug: "healthcare-for-visitors",
    nav: "Egészségügy és ACC",
    title: "Egészségügyi ellátás látogatóknak Új-Zélandon: ACC, költségek, biztosítás",
    description:
      "Az ACC fedezheti a látogatók baleseti sérüléseit, a betegséget azonban nem. Egészségügyi egyezmény csak az Egyesült Királysággal és Ausztráliával van, Magyarországgal nincs.",
    related: ["segelyhivo-es-biztonsag", "telefon-es-sim-kartya", "tartozkodas-idotartama"],
    blocks: [
      {
        p: `Az új-zélandi közfinanszírozott egészségügy a legtöbb látogató számára nem ingyenes. Hogy mennyit fizet, két külön kérdésen múlik: balesetben sérült-e meg, és jogosult-e közfinanszírozott ellátásra.`,
      },
      { h2: "Balesetek: ACC" },
      {
        p: `Új-Zélandon vétkességtől független balesetbiztosítás működik, amelyet az Accident Compensation Corporation (ACC) üzemeltet. Ez a lakóhelyi státusztól függetlenül átvállalhatja a baleseti sérülések kezelését — tehát látogatók esetében is. Hogy benyújtanak-e igényt, azt a kezelőorvos vagy a kórház dönti el; az igénylőlapot a kezelés során tölti ki, és az ACC-nek el kell fogadnia az igényt, mielőtt fizetne.`,
      },
      {
        note: `Az ACC a balesetből eredő sérülésekre vonatkozik. Nem egészségbiztosítás: a betegség nem baleset, és az ACC sérülések esetén sem fedez mindent. A kormány tájékoztatása szerint előfordulhat, hogy a költségek egy részét Önnek kell állnia.`,
      },
      { h2: "Betegség: általában Ön fizet" },
      {
        p: `A közfinanszírozott ellátásra nem jogosult látogatók igénybe vehetik a közszolgáltatásokat, de rendszerint fizetniük kell értük. A háziorvosi rendelők (GP-k) magánvállalkozások, maguk állapítják meg díjaikat, és a be nem jelentkezett betegektől többnyire magasabb díjat kérnek („casual rate”). Bejelentkezni csak a közfinanszírozott ellátásra jogosultak tudnak. Az időpont előtt érdeklődjön az árról.`,
      },
      { h2: "Egyezmény csak az Egyesült Királysággal és Ausztráliával" },
      {
        ul: [
          `Egyesült Királyság: az Egyesült Királyságban szokásos tartózkodási hellyel rendelkező brit állampolgárok az érkezés után fellépő vagy súlyosbodó panaszaikra időben kapnak kezelést, az új-zélandiakkal azonos feltételekkel. Az állampolgársággal nem rendelkező brit letelepedettekre ez nem vonatkozik.`,
          `Ausztrália: az ideiglenesen látogató ausztrálok megkapják a közvetlenül szükséges kezelést, beleértve a kórházi ellátást és a támogatott gyógyszereket — támogatott háziorvosi vizitet és ingyenes mentőszállítást azonban nem.`,
          `Más országgal nincs egyezmény — Magyarországgal sem.`,
        ],
      },
      {
        p: `A Health New Zealand felhívja a figyelmet arra, hogy egyik egyezmény sem fedez mindent, és 2026. december 1-jétől megváltozik, kik jogosultak közfinanszírozott egészségügyi szolgáltatásokra.`,
      },
      { h2: "Utasbiztosítás" },
      {
        p: `Az új-zélandi kormány nyomatékosan javasolja a látogatóknak a teljes körű utasbiztosítást, teljes egészségügyi fedezettel — különösen, ha nem jogosult közfinanszírozott ellátásra. Mivel Magyarországgal nincs egyezmény, ez közvetlenül érinti a magyar útlevéllel utazókat.`,
      },
      { h2: "Hol kaphat segítséget" },
      {
        ul: [
          `Vészhelyzet: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — ingyenes tanácsadás éjjel-nappal, tolmács elérhető. Ügyeletes háziorvost vagy gyógyszertárat is ajánl.`,
          `A mentőszolgálat Wellington régióban ingyenes; máshol a St John egyes kivonulásokért díjat számít fel.`,
          `A nagyobb településeken ügyeletes gyógyszertárak is vannak.`,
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
        q: "Turisták esetében is fizet az ACC?",
        a: "Az ACC a lakóhelyi státusztól függetlenül átvállalhatja a baleseti sérülések kezelését, amint elfogadja az igényt. A betegségeket az ACC nem fedezi, és a költségek egy részét adott esetben Önnek kell állnia.",
      },
      {
        q: "Ingyenes a kezelés a magyarországi látogatóknak?",
        a: "Nem. Új-Zélandnak csak az Egyesült Királysággal és Ausztráliával van egészségügyi egyezménye. A többi látogató általában maga fizet — ezért javasolja a kormány a teljes egészségügyi fedezettel rendelkező utasbiztosítást.",
      },
    ],
  },

  /* ── Autóvezetés ── */
  {
    slug: "autovezetes-uj-zelandon",
    enSlug: "driving-in-new-zealand",
    nav: "Autóvezetés Új-Zélandon",
    title: "Autóvezetés Új-Zélandon külföldi jogosítvánnyal: mire van szüksége a látogatóknak",
    description:
      "Bal oldali közlekedés, a jogosítvány mindig legyen Önnél, nem angol nyelvű engedélyhez fordítás vagy nemzetközi jogosítvány is kell. Véralkoholhatárok és a 2026. novemberi változás.",
    related: ["segelyhivo-es-biztonsag", "tartozkodas-idotartama", "dohanyzas-es-alkohol", "telefon-es-sim-kartya"],
    blocks: [
      {
        p: `A látogatók külföldi vezetői engedélyükkel vezethetnek Új-Zélandon, amíg az érvényes, és Új-Zélandon nem vonták vissza vagy függesztették fel a vezetési jogosultságukat. Ennek az NZeTA-hoz nincs köze — az NZeTA nem helyettesíti a jogosítványt, és nem is korlátozza.`,
      },
      { h2: "Meddig érvényes a külföldi jogosítvány" },
      {
        ul: [
          `2026. október 31-ig: külföldi személygépkocsi-vezetői engedéllyel a legutóbbi belépéstől számított legfeljebb 18 hónapig, motorkerékpár- vagy tehergépkocsi-vezetői engedéllyel 12 hónapig.`,
          `2026. november 1-jétől: a személygépkocsi-vezetői engedélyekre vonatkozó határidő a legutóbbi belépés napjától számított 12 hónapra csökken.`,
          `Ha 2024. november 1. és 2026. október 31. között lépett be, Önre továbbra is a 18 hónapos határidő vonatkozik.`,
        ],
      },
      {
        p: `Magyar útlevéllel látogatóként belépésenként legfeljebb ${F.stayMonths} hónapig tartózkodhat (a ${F.stayUkMonths} hónap csak brit útlevélre vonatkozik). Ezek a határidők tehát csak akkor számítanak, ha más vízummal jóval hosszabb ideig marad.`,
      },
      { h2: "Ha a jogosítványa nem angol nyelvű" },
      {
        p: `Ilyenkor pontos angol fordításra vagy nemzetközi vezetői engedélyre (IDP) is szüksége van — és mindig az eredeti jogosítványra is. A fordításnak a NZ Transport Agency (NZTA) által jóváhagyott fordítószolgálattól, nagykövetségtől, konzulátustól vagy főbiztosságtól (High Commission), illetve a jogosítványt kiállító hatóságtól kell származnia. A közúti közlekedésről szóló ENSZ-egyezmény alapján kiállított IDP fordításként elfogadott; személygépkocsi-vezetői engedélyhez érvényes vagy legfeljebb hat hónapja lejárt lehet.`,
      },
      {
        note: `Hogy a magyar vezetői engedély „angol nyelvűnek” számít-e, azt az új-zélandi hatóságok kifejezetten nem mondják ki. A szabály csupán annyi: ha nem angol nyelvű, elismert fordítás vagy IDP és az eredeti engedély is kell hozzá. Ha autót bérelne, az NZTA azt javasolja, hogy a szerződés megkötése előtt egyeztessen a bérbeadóval, megfelel-e a jogosítványa a kívánt járműhöz. A minimális életkort és az egyéb feltételeket minden cég maga határozza meg.`,
      },
      { h2: "Szabályok, amelyek gyakran meglepik a látogatókat" },
      {
        ul: [
          `Bal oldalon kell közlekedni — minden kereszteződésben és útra való behajtáskor is tartson balra.`,
          `A STOP táblánál teljesen álljon meg, majd adjon elsőbbséget minden forgalomnak. A körforgalomban az óramutató járásával megegyező irányban haladjon, és adjon elsőbbséget a jobbról érkezőknek.`,
          `Az egysávos hidaknál a táblán lévő kis piros nyíl jelzi, melyik iránynak kell várnia.`,
          `Az Ön oldalán, a felezővonal mellett húzódó folytonos sárga vonal előzési tilalmat jelent.`,
          `A járműben mindenkinek be kell kötnie magát; a 7 év alatti gyermekeknek jóváhagyott gyermekülés kell.`,
          `Vezetés közben tilos kézben tartva használni a telefont — NZ$150 bírság és 20 büntetőpont.`,
          `A sebességet km/h-ban adják meg, és táblák jelzik. A 3500 kg feletti vagy utánfutót (lakókocsit is) vontató járművek legfeljebb 90 km/h-val haladhatnak, akkor is, ha 100 a megengedett.`,
        ],
      },
      { h2: "Alkohol, drogok és gyorshajtás" },
      {
        ul: [
          `20 éves és idősebb vezetők: a határérték 250 mikrogramm alkohol literenként a kilélegzett levegőben (50 mg 100 ml vérben).`,
          `20 év alatti vezetők: a határérték nulla.`,
          `A rendőrség bármikor végezhet légalkohol- és nyálalapú drogtesztet.`,
          `A gyorshajtásért kiszabható bírság NZ$30-tól (10 km/h-nál kisebb túllépés) NZ$630-ig (legfeljebb 50 km/h túllépés) terjed; 40 km/h-nál nagyobb túllépésnél ezenfelül 28 napos eltiltás is jár.`,
        ],
      },
      {
        p: `Ha a rendőrség meg akarja állítani, piros-kék fényekkel és szirénával követi. Amint lehet, biztonságosan álljon meg az út szélén, és várjon az autóban. Sürgős, de nem életveszélyes közúti eseményt mobilról a ${F.roadIncidentMobile} számon jelenthet.`,
      },
      {
        note: `Az NZTA a látogatóknak szóló „Driving in New Zealand” című kiadványát számos nyelven teszi közzé, a teljes New Zealand Road Code pedig online is elérhető.`,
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
        q: "Vezethetek Új-Zélandon magyar jogosítvánnyal?",
        a: "Igen, ha az érvényes. Ha nem angol nyelvű, tartson magánál elismert angol fordítást vagy nemzetközi vezetői engedélyt az eredeti jogosítvánnyal együtt.",
      },
      {
        q: "Milyen véralkoholhatár érvényes Új-Zélandon?",
        a: "20 éves és idősebb vezetőknél 250 mikrogramm literenként a kilélegzett levegőben (50 mg 100 ml vérben), 20 év alatti vezetőknél nulla.",
      },
      {
        q: "Az út melyik oldalán közlekednek?",
        a: "A bal oldalon. Minden kereszteződésben és útra való behajtáskor tartson balra.",
      },
    ],
  },

  /* ── Dohányzás és alkohol ── */
  {
    slug: "dohanyzas-es-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Dohányzás, e-cigaretta és alkohol",
    title: "Dohányzás, e-cigaretta és alkohol Új-Zélandon: a szabályok",
    description:
      "Alkohol, dohány és e-cigaretta 18 éves kortól, látogatóknál az útlevél számít igazolványnak. Bárokban beltéren dohányzási tilalom, emellett helyi alkoholtilalmak.",
    related: ["autovezetes-uj-zelandon", "unnepnapok", "adatlap-erkezeskor"],
    blocks: [
      { h2: "Alkoholvásárlás: 18 éves kortól, útlevéllel" },
      {
        p: `A vásárlás törvényes korhatára 18 év. Akinek 25 évesnek vagy fiatalabbnak tűnik, annak adott esetben igazolnia kell az életkorát. Csak útlevelet, új-zélandi vezetői engedélyt vagy Kiwi Access Cardot fogadnak el. A külföldi jogosítvány nem szerepel a listán — ha inni szeretne, vigye magával az útlevelét.`,
      },
      {
        ul: [
          `A bároknak, puboknak és kluboknak legkésőbb hajnali 4 órakor be kell zárniuk; a szupermarketek és italboltok 7 és 23 óra között árusítanak alkoholt (a councilok ettől eltérő időpontokat is meghatározhatnak).`,
          `Ittas személyt nem szabad kiszolgálni, és nem engedhető be engedéllyel rendelkező vendéglátóhelyre.`,
          `Aki hamis életkor-igazolást használ, NZ$250 bírságot kockáztat.`,
          `18 év alattiaknak alkoholt csak a szülő vagy gondviselő adhat, vagy más az ő kifejezett hozzájárulásával.`,
        ],
      },
      { h2: "Alkoholtilalmi zónák" },
      {
        p: `A legtöbb városban bizonyos közterületeken — például a belvárosban vagy a stadionok környékén — alkoholtilalom van érvényben. Aki ott iszik vagy nyitott italt tart magánál, NZ$250 bírságot vagy őrizetbe vételt kockáztat — és a tilalmi zóna parkolókra is kiterjedhet, nem csak utcákra és parkokra. A tömegközlekedési eszközökön, így a taxikban való ivás is bírsággal járhat.`,
      },
      {
        p: `Minden council maga határozza meg a zónáit és az időszakokat. Hamiltonban például a belvárosban éjjel-nappal tilos közterületen inni, minden más közterületen 22 és 6 óra között. Nézze meg annak a városnak a council-honlapját, ahol éppen tartózkodik.`,
      },
      { h2: "Dohányzás és e-cigaretta" },
      {
        ul: [
          `A dohányzás és az e-cigaretta használata munkahelyek, engedéllyel rendelkező vendéglátóhelyek és egyes zárt közösségi terek belsejében mindig tilos — a bárok, éttermek, kávézók, kaszinók és klubok beltere 2004 óta füstmentes.`,
          `Iskolák és gyermekgondozási intézmények teljes területén mindkettő tilos, bent és kint egyaránt.`,
          `Tilos dohányozni és e-cigarettázni az autóban, ha gyermek utazik benne.`,
          `Sok council füstmentes parkokat, játszótereket vagy rendezvényeket jelölt ki.`,
          `Dohánytermékeket és e-cigarettát csak 18 éves kortól vásárolhat.`,
        ],
      },
      {
        p: `Az eldobható e-cigaretták árusítása 2025. június 17. óta tilos. A „füstmentes generációról” szóló törvény, amely egy bizonyos születési évtől kezdve mindenkinek megtiltotta volna a dohányvásárlást, soha nem lépett hatályba; 2024-ben hatályon kívül helyezték, így a korhatár 18 év maradt.`,
      },
      { h2: "Saját magával hozott termékek" },
      {
        p: `A ${F.customsAlcoholAgeMin}. életévüket betöltött utazók vámmentesen behozhatnak legfeljebb ${F.customsWineBeerLitres} liter bort vagy sört, ${F.customsSpiritsBottles} üveg égetett szeszt vagy likőrt (egyenként legfeljebb 1,125 liter) és ${F.customsCigarettes} szál cigarettát vagy 50 g dohányterméket. Az ezen felüli mennyiséget be kell jelenteni.`,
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
        q: "Hány éves kortól lehet alkoholt vásárolni Új-Zélandon?",
        a: "A vásárlás törvényes korhatára 18 év. 18 év alattiaknak csak a szülő vagy gondviselő adhat alkoholt, illetve más az ő hozzájárulásukkal.",
      },
      {
        q: "Használhatom a bárban igazolványként a magyar jogosítványomat?",
        a: "Nem. Életkor igazolására csak útlevél, új-zélandi vezetői engedély vagy Kiwi Access Card fogadható el.",
      },
      {
        q: "Dohányozhatok az étterem teraszán?",
        a: "A törvény beltéren tiltja a dohányzást és az e-cigarettát. A szabadban a törvény megengedi, de az üzemeltető ott is megtilthatja, és egyes councilok füstmentes kültéri területeket jelöltek ki.",
      },
    ],
  },

  /* ── 2026-11-15-i bővítés (angol major-airports / public-transport, ellenőrizve 2026. november 15.).
        Az angol változathoz hasonlóan nem írjuk le az aucklandi repülőtér létesítményeit, a SkyBust,
        az AirportLink viteldíját, sem a christchurchi és queenstowni viteldíjak összegét (nem ellenőrzött). ── */
  {
    slug: "repuloterek-uj-zeland",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Nemzetközi repülőterek",
    title: "Új-Zéland nemzetközi repülőterei: Auckland, Wellington, Christchurch és Queenstown",
    description:
      "A négy repülőtér, ahol a vámhatóság eGate kapukat üzemeltet, mi történik érkezéskor, és hogyan juthat be tömegközlekedéssel a városba az egyes repülőterekről.",
    related: ["tomegkozlekedes", "egate-uj-zeland", "adatlap-erkezeskor", "biobiztonsag"],
    blocks: [
      {
        p: `A New Zealand Customs négy repülőtéren — Aucklandben, Wellingtonban, Christchurchben és Queenstownban — üzemeltet eGate kapukat, az érkező és a távozó utasok számára egyaránt. A négy közül csak Auckland kezel tranzitutasokat.`,
      },
      { h2: "Érkezéskor" },
      {
        ul: [
          `Töltse ki a New Zealand Traveller Declarationt (NZTD), mielőtt az útlevél-ellenőrzéshez ér. A vámhatóság szerint automatikusan ellenőrzik, amikor az eGate-nél beolvassa az útlevelét, vagy amikor egy határőr ellenőrzi az útlevelét; nyomtatni semmit sem kell.`,
          `A vámhatóság figyelmeztet, hogy a vámellenőrzés, a poggyászkiadás és a biobiztonsági ellenőrzés a szokásosnál tovább tarthat, és gyakoriak a sorok.`,
          `Minden nemzetközi érkezés biobiztonsági kockázatértékelésen megy át.`,
        ],
      },
      { h2: "Az eGate kapukat 2027 szeptemberéig lecserélik" },
      {
        p: `A vámhatóság 2027 szeptemberéig országszerte lecseréli az eGate kapukat, és jelzi, hogy emiatt a szokásosnál hosszabb várakozási idő előfordulhat. Aki ebben az időszakban utazik el Új-Zélandról, annak a vámhatóság szerint feltétlenül több időt kell hagynia az indulásra és a vámkezelésre.`,
      },
      { h2: "Auckland" },
      {
        p: `Az Auckland International Airport az egyetlen repülőtér, amelyen keresztül tranzitként áthaladhat Új-Zélandon, és a tranzitutasoknak a tranzitterületen kell maradniuk. A repülőtér és a város közötti tömegközlekedést az Auckland Transport üzemelteti: a narancssárga AirportLink busz a nemzetközi terminálnál az A, a belföldi terminálnál a B megállóból indul. Az útvonalakat és a fizetést tömegközlekedési oldalunk ismerteti.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Az Airport Express a hét minden napján közlekedik a wellingtoni repülőtér és a főpályaudvar (Wellington Railway Station) között.`,
          `Az út a forgalomtól függően körülbelül 25–35 perc.`,
          `A terminált a földszinten, az E ajtón hagyja el, és kövesse az Airport Express feliratokat.`,
          `A Wellington Airport szerint a földszinti E ajtó melletti (International Arrivals közelében lévő) Snapper-kioszkban NZ$10-ért vásárolhat Snapper-kártyát, illetve feltöltheti azt.`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `A buszok az International Arrivals északi végénél, a Novotel mellett indulnak (kijárat a 9-es ajtón).`,
          `A 3-as járat a repülőtérről Avonheaden és a belvároson át Sumnerbe közlekedik. A Christchurch Airport szerint hétköznap 10 percenként, hétvégén 15 percenként jár.`,
          `A 29-es járat a repülőtérről Fendaltonon át a városba közlekedik, a hét minden napján 30 percenként.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Nemzetközi érkezéskor először az útlevél-ellenőrzésen megy át, utána veszi fel a poggyászát.`,
          `A helyi buszok megállói a terminál előtt vannak, jól jelzett helyen; a buszok körülbelül 15 percenként állnak meg az érkezési és indulási terület közelében.`,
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
    slug: "tomegkozlekedes",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Tömegközlekedés",
    title: "Tömegközlekedés Új-Zélandon: Auckland, Wellington, Christchurch és Queenstown",
    description:
      "Hogyan fizethetnek a látogatók buszon és vonaton az egyes városokban, repülőtéri járatok, napi és heti díjplafonok és az Interislander komp — az üzemeltetők tájékoztatása alapján.",
    related: ["repuloterek-uj-zeland", "autovezetes-uj-zelandon", "penz-es-borravalo", "telefon-es-sim-kartya"],
    blocks: [
      {
        p: `Minden régió saját tömegközlekedést üzemeltet, saját kártyával. Több városban érintéses bankkártyával is fizethet, a szabályok azonban helyről helyre eltérnek. Az alábbiakban az egyes üzemeltetők tájékoztatását foglaljuk össze.`,
      },
      { h2: "Auckland: a repülőtérről a városba" },
      {
        ul: [
          `A narancssárga AirportLink busz az aucklandi repülőteret a Puhinui Stationnel és a Manukau Bus Stationnel köti össze.`,
          `A Puhinui Stationről 10 percenként indul, 4:30-tól 0:40-ig, a hét minden napján.`,
          `A Puhinui Stationtől a nemzetközi terminálig 18–20 perc, a belföldi terminálig 13–17 perc az út.`,
          `Puhinuiból az East West Line és a South City Line vonatai Karanga-a-Hape, Te Waihorotiu és Waitematā felé közlekednek.`,
          `Másik lehetőségként a 38-as járat a repülőtér és Onehunga között közlekedik a Māngere Town Centre érintésével; Onehungából a repülőtérig 30–35 perc az út.`,
          `Ha építési munkák miatt nem járnak vonatok, vegye igénybe a Puhinuiba közlekedő pótlóbuszt.`,
        ],
      },
      { h2: "Auckland: fizetés" },
      {
        p: `Az Auckland Transport elfogadja az AT HOP kártyát, az érintéses betéti vagy hitelkártyákat (Visa, Mastercard, American Express, UnionPay), valamint az okostelefont, illetve okosórát.`,
      },
      {
        ul: [
          `Az AT HOP kártya személyesen megvásárolva NZ$5 (vásárláskor legalább NZ$1 feltöltéssel), automatából NZ$25, ebből NZ$20 egyenleg. Az aucklandi repülőtér belföldi és nemzetközi termináljánál is kapható.`,
          `Az érintéses fizetést a felnőtt HOP-díjszabás szerint számolják el.`,
          `Mindenkinek a saját érintéses kártyájával vagy eszközével kell be- és kijelentkeznie; érintéses fizetéssel nem lehet másokért is fizetni.`,
          `AT HOP kártyával 7 napon belül legfeljebb NZ$50-t fizet. Érintéses fizetésnél nincs 7 napos plafon, helyette NZ$20-os napi plafon van.`,
          `Átszálláskor a kijelentkezéstől számított 30 percen belül újra be kell jelentkeznie, és az utazást 4 órán belül be kell fejeznie.`,
          `A Fullers360 Waiheke-járatai és a turistakompok kivételt képeznek az érintéses fizetés alól.`,
          `Papíralapú jegy csak vonatra és kompra van, buszra nincs.`,
          `Ha egy napon az érintéses utazásai meghaladják a NZ$35-t, a bankszámlakivonaton 2 tételként jelenhetnek meg.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `A Metlink Airport Express (AX) járata a hét minden napján 10–20 percenként közlekedik, a reggeli és esti első járatok kivételével.`,
          `A wellingtoni pályaudvartól a repülőtérig körülbelül 25–35 perc az út.`,
          `A fedélzeten Snapperrel, készpénzzel vagy érintéses kártyával fizethet.`,
          `Felnőtt: NZ$12,00 készpénzzel vagy érintéses kártyával, NZ$9,23 Snapper-kártyával. Gyermek: NZ$6,00 készpénzzel vagy érintéses kártyával, NZ$4,62 Snapper-kártyával.`,
          `Az Airport Expressnek saját érintéses rendszere van: felszálláskor egyszer érintse a kártyáját a busz elején lévő terminálhoz; kijelentkeznie nem kell.`,
          `A csúcsidőn kívüli kedvezmények és az ingyenes átszállás az Airport Expressre nem vonatkoznak.`,
          `Egy Snapper-kártyával legfeljebb 5 személy jelentkezhet be.`,
        ],
      },
      {
        p: `A Metlink felhívja a figyelmet arra, hogy a SuperGold kártya külföldi megfelelői nem jogosítanak ingyenes utazásra csúcsidőn kívül.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Christchurch, Selwyn és Waimakariri Metro buszai és kompjai a Motu Move rendszert használják fizetésre és jegykezelésre.`,
          `Érintéses hitel- vagy betéti kártyával is fizethet, Apple Payjel és Google Payjel is — de kártyánként, illetve eszközönként csak egy személy után.`,
          `Ha nem Christchurchben tartózkodik, Motu Move kártyát online rendelhet kártyánként NZ$10-ért, legalább NZ$5 feltöltéssel.`,
          `A Motu Move minden fizetési módja támogatja a díjplafonokat és a 2 órán belüli legfeljebb két ingyenes átszállást.`,
        ],
      },
      {
        note: `A Christchurch Airport szerint a Metro buszokon a Metrocardot és a készpénzt még elfogadják, de 2026. november 23-án megszüntetik. Ettől a naptól kezdve a Metro utazásokat már nem lehet Metrocarddal vagy készpénzzel fizetni.`,
      },
      { h2: "Queenstown: Orbus és a Bee Card" },
      {
        ul: [
          `Az Orbus-hálózatot az Otago Regional Council üzemelteti.`,
          `A regisztrált Bee Card kínálja a legkedvezőbb díjakat; a fedélzeten készpénzt is elfogadnak.`,
          `A nem regisztrált kártyákra a felnőtt díjszabás vonatkozik.`,
          `Bee Cardot online, a repülőtéri terminál PaperPlus üzletében vagy nyitvatartási időben az Otago Regional Council frankton irodájában szerezhet be.`,
          `Aki 45 percen belül ugyanazzal a Bee Carddal száll át, annak egy átszállás ingyenes.`,
        ],
      },
      { h2: "A szigetek között és vasúton" },
      {
        p: `A KiwiRail Great Journeys New Zealand üzletága üzemelteti a Cook-szoroson át Wellington és Picton között közlekedő Interislander kompot — a 93 kilométeres átkelés három és fél órát tart —, valamint három vasútvonalat: a Northern Explorert (Auckland–Wellington), a TranzAlpine-t (Christchurch–Greymouth) és a Coastal Pacificot (Christchurch–Picton).`,
      },
      {
        note: `A viteldíjakat, a menetrendeket és a változásokat minden üzemeltető maga teszi közzé. Utazása napjára nézze meg az adott üzemeltető oldalát.`,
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

export const HU_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
