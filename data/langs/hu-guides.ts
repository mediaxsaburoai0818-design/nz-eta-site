import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Magyar nyelvű útmutatók (2026-12-19), a de-guides.ts modell alapján.
 * Olvasók: magyar útlevéllel rendelkezők — Magyarország feltétel nélkül szerepel a vízummentes
 * országok listáján (NZeTA, vízum nélkül), és az eGate-listán is (forrás: nzeta-eligibility.md).
 * ⚠️ A számok az F-ből (data/facts.ts) jönnek. A szövegbe kézzel nem írunk számot.
 * ⚠️ Tartózkodás: beutazásonként 3 hónap (a 6 hónap csak brit útlevélre vonatkozik).
 * ⚠️ Az angol pages-guides.ts-ből átvett oldalak (gyakori-hibak / nzeta-alkalmazas / hivatalos-oldal / hirek)
 *    az angol változathoz hasonlóan nem tüntetik fel a NZ$23 (web) összeget és az IVL összegét.
 */

/* Az angol pages-guides.ts oldalainak ellenőrzési dátuma (= "15 November 2026") */
const CHECKED = "2026. november 15.";
/* = F.decisionTypical ("72 hours"). ⚠️ Ha az F változik, ezt is módosítani kell */
const DECISION = "72 óra";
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

export const huGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "szukseges-dokumentumok",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Szükséges dokumentumok",
    title: "Mire lesz szüksége az NZeTA-kérelemhez?",
    description:
      "Érvényes útlevél, egy arcfénykép, egy e-mail-cím és egy bankkártya. Milyen legyen a fénykép, és mire kérdez még rá az űrlap.",
    related: ["igenyles", "utlevel-ervenyessege", "gyerekek-es-csecsemok", "elbiralasi-ido"],
    blocks: [
      { p: `Az NZeTA-kérelem rövid. A legtöbb utazónak elegendő, ha az alábbi négy dolgot előkészíti.` },
      {
        p: `Magyarország minden feltétel nélkül szerepel a vízummentességet élvező országok és területek hivatalos listáján. Magyar útlevéllel tehát NZeTA-t kell igényelnie, nem vízumot.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "A négy legfontosabb dolog" },
      {
        ul: [
          `Az utazás idejére érvényes útlevél — az engedély ehhez az útlevélhez kapcsolódik.`,
          `Egy arcfénykép, amely a kérelem kitöltése közben készül.`,
          `Egy e-mail-cím, amelyet utazás közben is el tud érni.`,
          `Egy hitel- vagy betéti kártya a fizetéshez.`,
        ],
      },
      { h2: "A fényképről" },
      {
        p: `Az alkalmazás közvetlenül készíti el a fényképet. Nézzen egyenesen a kamerába, gondoskodjon egyenletes megvilágításról, vegye le a kalapot és a napszemüveget, és válasszon nyugodt hátteret. Mindenekelőtt kerülje az arcára eső árnyékokat.`,
      },
      { h2: "Kérdések, amelyekre válaszolnia kell" },
      {
        ul: [
          `Büntetett előélet, akkor is, ha az ítélet régen volt.`,
          `Kiutasították-e valamely országból, vagy megtagadták-e Öntől a beutazást.`,
          `Az utazás célja, valamint — hajóutasok esetében — a hajó neve.`,
        ],
      },
      {
        note: `Válaszoljon a valóságnak megfelelően. Az ellenőrzést igénylő adat késlelteti a döntést, a valótlan adat viszont elutasításhoz vezethet, és a későbbi kérelmeit is érinti.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "statusz-ellenorzese",
    enSlug: "status-check",
    added: ADDED,
    nav: "Státusz ellenőrzése",
    title: "Hogyan ellenőrizheti NZeTA-ja státuszát?",
    description:
      "Hová érkezik a visszaigazolás, hogyan ellenőrizhet egy meglévő NZeTA-t, és mi a teendő, ha nem jön meg az e-mail.",
    related: ["elbiralasi-ido", "hivatalos-oldal", "ervenyesseg", "nzeta-elutasitva"],
    blocks: [
      {
        p: `A döntésről e-mailben értesítik arra a címre, amelyet a kérelemben megadott. Semmit sem kell kinyomtatnia — az engedély elektronikusan kapcsolódik az útleveléhez.`,
      },
      { h2: "Ha nem érkezett meg az e-mail" },
      {
        ul: [
          `Először nézze meg a levélszemét- vagy a promóciós mappát.`,
          `Ellenőrizze, nincs-e elírás a kérelemben megadott címben.`,
          `Az Immigration New Zealand külön oldalt üzemeltet a státusz lekérdezésére: nzeta.immigration.govt.nz/check-status.`,
          `Várja ki a teljes elbírálási időt, mielőtt arra következtetne, hogy valami hiba történt.`,
        ],
      },
      { h2: "Egy régebbi NZeTA ellenőrzése" },
      {
        p: `Ha a kérelmet több mint ${F.validYears} évvel ezelőtt nyújtotta be, az NZeTA már lejárt. Ha nem biztos abban, hogy az Öné még érvényes-e, a legbiztosabb, ha az Immigration New Zealand hivatalos csatornáján ellenőrzi — nem pedig egy olyan harmadik fél oldalán, amely az útlevélszámát kéri.`,
      },
      {
        note: `Figyeljen arra, hol adja meg útlevele adatait. Valódi csatorna kizárólag az immigration.govt.nz és a hivatalos alkalmazás.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "hat-honap-tizenkettobol",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} hónap 12 hónapon belül`,
    title: `A szabály, amely valóban korlátozza a tartózkodását: ${F.stayMaxInTwelveMonths} hónap 12 hónapon belül`,
    description: `A beutazásonkénti ${F.stayMonths} hónap nem minden: 12 hónapon belül összesen legfeljebb ${F.stayMaxInTwelveMonths} hónapot tölthet Új-Zélandon, függetlenül attól, hány utazásra osztja el.`,
    related: ["tartozkodas-idotartama", "kiutazas-es-visszateres", "tartozkodas-meghosszabbitasa", "nzeta-vagy-vizum"],
    blocks: [
      {
        p: `Sok útmutató megáll a „beutazásonként ${F.stayMonths} hónap” szabálynál. Ez igaz, de nem ez az a korlát, amelybe az utazók ténylegesen beleütköznek. Az Immigration New Zealand a teljes időtartamot is korlátozza: ${2 * F.stayMaxInTwelveMonths} hónapon belül legfeljebb ${F.stayMaxInTwelveMonths} hónapig látogathatja Új-Zélandot.`,
      },
      { h2: "Miért van két szám?" },
      {
        p: `A beutazásonkénti korlát azt határozza meg, meddig tarthat egy-egy tartózkodás: magyar útlevéllel ${F.stayMonths} hónapig (a ${F.stayUkMonths} hónap kizárólag a brit útlevelekre vonatkozik). A „${F.stayMaxInTwelveMonths} hónap ${2 * F.stayMaxInTwelveMonths} hónapon belül” szabály azt határozza meg, hogy az évből összesen mennyi időt tölthet az országban. Mindkét korlátot be kell tartani.`,
      },
      { h2: "Mit jelent ez a gyakorlatban?" },
      {
        ul: [
          `Két különálló, egyenként ${F.stayMonths} hónapos tartózkodás egy éven belül eléri a ${F.stayMaxInTwelveMonths} hónapos felső határt.`,
          `Az időszak gördülő, nem naptári év — a számítás attól a naptól visszafelé történik, amikor be kíván utazni.`,
        ],
      },
      { h2: `Ha a ${F.stayMaxInTwelveMonths} hónapot már kimerítette` },
      {
        p: `Az Immigration New Zealand ebben egyértelmű: aki 12 hónapon belül már ${F.stayMaxInTwelveMonths} hónapot töltött Új-Zélandon, annak az utazás előtt látogatói vízumot (Visitor Visa) kell kérelmeznie. Ilyenkor az NZeTA-val történő beutazás nem lehetséges, és erről még a beszállás előtt döntenek.`,
      },
      { source: INZ_WAIVER },
      {
        note: `A jóváhagyott NZeTA nem írja felül ezt a szabályt. Lehetővé teszi, hogy elutazzon, de nem igazolja, hogy a ${F.stayMaxInTwelveMonths} hónapos keretét még nem merítette ki.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "kiutazas-es-visszateres",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Kiutazás és visszatérés",
    title: `Újraindul a ${F.stayMonths} hónap, ha rövid időre elhagyja az országot?`,
    description: `Egy kiruccanás Ausztráliába és vissza nem ad Önnek újabb ${F.stayMonths} hónapot. Mi kezdődik újra, mi nem, és miért vetnek fel kérdéseket az ismételt beutazások.`,
    related: ["hat-honap-tizenkettobol", "tartozkodas-idotartama", "tartozkodas-meghosszabbitasa", "utlevel-ervenyessege"],
    blocks: [
      {
        p: `Az Új-Zélandra történő vízummentes beutazásnál ezt a pontot gyakran félreértik. A rövid válasz: nem. Egy ausztráliai vagy csendes-óceáni szigeti kiruccanás, majd az azt követő visszatérés nem ad Önnek újabb ${F.stayMonths} hónapot.`,
      },
      { h2: "Mi kezdődik újra, és mi nem?" },
      {
        ul: [
          `A beutazásonkénti határidő valóban újraindul — minden újabb beutazás egy újabb, legfeljebb ${F.stayMonths} hónapos tartózkodás.`,
          `Az összesített korlát nem — továbbra is legfeljebb ${F.stayMaxInTwelveMonths} hónap ${2 * F.stayMaxInTwelveMonths} hónapon belül.`,
          `Az NZeTA-t ez semmilyen esetben nem érinti: ${F.validYears} évig érvényes, és több beutazásra is felhasználható.`,
        ],
      },
      {
        p: `A kiutazás tehát nem teremt új időt. Csupán elosztja a már meglévő idejét több tartózkodás között. Ha a ${F.stayMaxInTwelveMonths} hónapból 4-et már felhasznált, a ki- és visszautazás után még 2 marad.`,
      },
      { h2: "A minta ugyanannyit számít, mint a számítás" },
      {
        p: `A határőrök az utazási szokásait egészében vizsgálják, nem minden beutazást külön-külön. Aki háromhavonta három napra elutazik, az év többi részét pedig Új-Zélandon tölti, az valójában ott él — függetlenül attól, mit mutatnak a pecsétek. Számítson kérdésekre a Magyarországhoz fűződő kötődéseiről, a munkájáról, és arról, hogyan finanszírozza a hosszú tartózkodást.`,
      },
      { h2: "Mi legyen Önnél a visszautazáskor?" },
      {
        ul: [
          `A továbbutazásra vagy hazautazásra szóló jegye.`,
          `Igazolás a megfelelő anyagi fedezetről — havonta ${F.fundsPerMonth}, vagy havonta ${F.fundsPerMonthPrepaid}, ha a szállás már ki van fizetve.`,
          `Valami, ami azt mutatja, hogy hazatér: munkahely, bérleti szerződés, beiratkozás, családi kötelezettségek.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Ha a terve valóban évi ${F.stayMaxInTwelveMonths} hónapnál többet igényel, az utazás előtt kérelmezzen látogatói vízumot, ahelyett, hogy az ismételt beutazásokra hagyatkozna.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "tartozkodas-meghosszabbitasa",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Tartózkodás meghosszabbítása",
    title: "Meghosszabbítható-e a vízummentes tartózkodás Új-Zélandon?",
    description:
      "Magát az NZeTA-t nem lehet meghosszabbítani. Új-Zélandon belül látogatói vízumot kérelmezhet — ennél pedig az időzítés döntő.",
    related: ["hat-honap-tizenkettobol", "tartozkodas-idotartama", "nzeta-vagy-vizum", "orvosi-kezeles"],
    blocks: [
      {
        p: `Az NZeTA nem vízum, és nincs meghosszabbítási eljárása. A ${F.validYears} évig érvényes engedély a beszállásra jogosít, nem a hosszabb ott-tartózkodásra. Aki a vízummentes tartózkodáson túl szeretne maradni, annak más jogállásra van szüksége: látogatói vízumra (Visitor Visa).`,
      },
      { h2: "Kérelmezze, mielőtt a tartózkodása lejár" },
      {
        p: `Az a kérelem, amelyet akkor nyújt be, amikor még jogszerűen tartózkodik Új-Zélandon, egészen másként kezelendő, mint az, amelyet az engedélyezett tartózkodás lejárta után ad be. Amint túllépi a határidőt, jogellenesen tartózkodik az országban. Ez kihat a későbbi új-zélandi kérelmeire, és más országokban is következményekkel járhat. Ne hagyja, hogy a dátum elteljen, amíg még mérlegel.`,
      },
      { h2: `A ${F.stayMaxInTwelveMonths} hónapos felső határ továbbra is érvényes` },
      {
        p: `A látogatói vízumra is vonatkozik a látogatók összesített korlátja. Az Immigration New Zealand előírásai szerint a látogatók ${2 * F.stayMaxInTwelveMonths} hónapon belül legfeljebb ${F.stayMaxInTwelveMonths} hónapot tölthetnek Új-Zélandon; ennél hosszabb tartózkodást külön meg kell indokolni.`,
      },
      { h2: "Amit a látogatói vízum megkövetel, az NZeTA viszont nem" },
      {
        ul: [
          `Igazolás a megfelelő anyagi fedezetről a teljes meghosszabbított időszakra.`,
          `A hosszabb tartózkodás olyan indoka, amely összeegyeztethető a látogatással.`,
          `Bizonyíték arra, hogy el fogja hagyni az országot — a hazájához fűződő kötődései.`,
          `Bizonyos esetekben orvosi dokumentumok vagy a jó erkölcs igazolása.`,
        ],
      },
      { h2: "Amit a meghosszabbítás nem ad meg" },
      {
        ul: [
          `A jogot arra, hogy új-zélandi munkáltatónak dolgozzon.`,
          `Korlátlan tanulást — látogatóként a tanulás ${2 * F.stayMaxInTwelveMonths} hónapon belül ${F.studyMonthsInTwelveMonths} hónapra korlátozódik.`,
          `Letelepedési jogot (Residence) vagy az ahhoz vezető utat.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Kérelmet kizárólag az Immigration New Zealandnél lehet benyújtani. Harmadik fél nem tudja meghosszabbítani az Ön tartózkodását, és egyetlen fizetős szolgáltatás sem gyorsítja meg a döntést.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "utlevel-ervenyessege",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Útlevél érvényessége",
    title: "Meddig kell még érvényesnek lennie az útlevelének Új-Zélandhoz?",
    description: `Útlevelének a tervezett kiutazást követően még legalább ${F.passportValidityMonths} hónapig érvényesnek kell lennie — nem a beutazástól számítva. Új útlevél esetén az NZeTA érvényét veszti.`,
    related: ["ervenyesseg", "kettos-allampolgarsag", "gyerekek-es-csecsemok", "tartozkodas-idotartama"],
    blocks: [
      {
        p: `Az Immigration New Zealand előírja, hogy útlevelének legalább ${F.passportValidityMonths} hónappal túl kell érvényesnek lennie azon a dátumon, amikor el kívánja hagyni Új-Zélandot. Olvassa el figyelmesen: a számítás a kiutazástól indul, nem a beutazástól. Egy olyan útlevél, amely négy hónappal a landolás után jár le, akkor sem feltétlenül elegendő, ha három hónapig marad.`,
      },
      { h2: "Az utazás végétől számoljon" },
      {
        ul: [
          `Vegye a tervezett Új-Zélandról történő kiutazás dátumát.`,
          `Adjon hozzá ${F.passportValidityMonths} hónapot.`,
          `Útlevelének ezen a napon még érvényesnek kell lennie.`,
        ],
      },
      { h2: "Új útlevél, új NZeTA" },
      {
        p: `Az NZeTA elektronikusan ahhoz az útlevélhez kapcsolódik, amellyel a kérelmet benyújtotta. Ha megújítja az útlevelét, az engedély nem száll át az újra — még akkor sem, ha a ${F.validYears} éves érvényesség egyébként még nem telt volna le. Az utazás előtt újat kell kérelmeznie.`,
      },
      { h2: "Azzal az útlevéllel utazzon, amellyel a kérelmet benyújtotta" },
      {
        p: `Ha több állampolgársággal rendelkezik, a check-innél bemutatott útlevélnek annak kell lennie, amelyhez az NZeTA kapcsolódik. Ha a másik útlevelét mutatja be, a rendszer nem talál engedélyt, és nem szállhat fel a gépre.`,
      },
      { source: INZ_WAIVER },
      {
        note: `A sérült útlevél külön kockázatot jelent. A beázott vagy beszakadt adatoldalt akkor is elutasíthatják, ha a lejárati dátum megfelelő, és előfordulhat, hogy a chipet az NZeTA-alkalmazás nem tudja beolvasni.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "vamkeretek",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Vámmentes keretek",
    title: "Vámmentes keretek Új-Zélandon: áruk, alkohol, dohány és készpénz",
    description: `A ${F.customsGoodsAllowance} értéket meghaladó árukat, a ${F.customsCigarettes} szálnál több cigarettát és a ${F.customsCashThreshold} vagy annál nagyobb összegű készpénzt érkezéskor be kell jelentenie.`,
    related: ["biobiztonsag", "adatlap-erkezeskor", "gyogyszerek", "penz-es-borravalo"],
    blocks: [
      {
        p: `A vám és a biobiztonság két külön ellenőrzés, saját szabályokkal. A biobiztonság mindarról szól, ami Új-Zéland természetének kárt okozhat; a vám pedig a vámokról, a GST-ről és a tiltott árukról. Előfordulhat, hogy az egyik ellenőrzésen gond nélkül átjut, a másikon viszont feltartóztatják.`,
      },
      { h2: "Külföldön vásárolt áruk" },
      {
        p: `A külföldön szerzett vagy vámmentesen vásárolt, összesen ${F.customsGoodsAllowance} értéket meghaladó árukat be kell jelentenie — az ajándékokat is beleértve. Az útitársak nem vonhatják össze a vámmentes kereteiket egy nagyobb összeggé.`,
      },
      { h2: "Alkohol és dohány" },
      {
        ul: [
          `Az alkoholra és dohányra vonatkozó vámmentes keretek csak ${F.customsAlcoholAgeMin} éves kortól érvényesek.`,
          `Alkohol: ${F.customsSpiritsBottles} üveg (egyenként legfeljebb 1,125 literes) tömény szesznél és ${F.customsWineBeerLitres} liter bornál vagy sörnél többet be kell jelenteni.`,
          `Dohány: ${F.customsCigarettes} szál cigarettánál vagy ${F.customsCigarettes} gramm dohányterméknél többet be kell jelenteni.`,
        ],
      },
      { h2: "Készpénz" },
      {
        p: `Akinél ${F.customsCashThreshold} vagy annál nagyobb összeg van — illetve ennek megfelelő összeg más pénznemben —, annak ezt be kell jelentenie. Ide tartoznak az utazási csekkek, a bankcsekkek és a pénzutalványok is, nem csak a bankjegyek. Maga a bejelentés nem okoz gondot; annak elmulasztása viszont igen.`,
      },
      { h2: "Mennyibe kerül egy hiba?" },
      {
        p: `A hamis vagy helytelen bejelentés azonnali, ${F.biosecurityInstantFine} összegű bírsággal jár — ugyanannyival, mint a be nem jelentett biobiztonsági kockázatot jelentő áruk.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Az Új-Zéland felé vezető úton vásárolt duty-free termékek szintén beleszámítanak az árukra vonatkozó vámmentes keretbe. Az, hogy a biztonsági zónában vásárolta őket, ezen nem változtat.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "gyogyszerek",
    enSlug: "medicines",
    added: ADDED,
    nav: "Gyógyszerek",
    title: "Vényköteles gyógyszerek bevitele Új-Zélandra",
    description: `Vényköteles gyógyszerekből legfeljebb ${F.medsMonthsPrescription} havi adag vihető be, kábítószernek minősülő szerekből csak ${F.medsMonthsControlled} havi. Mindkettőhöz igazolás és bejelentés szükséges.`,
    related: ["vamkeretek", "adatlap-erkezeskor", "egeszsegugyi-ellatas", "folyadekok-kezipoggyasz"],
    blocks: [
      {
        p: `Új-Zéland a saját használatra szánt gyógyszereket behozatalként kezeli, és a szabályok attól függnek, milyen gyógyszerről van szó. Ha itt hibázik, az egyike azon kevés módnak, ahogyan egy gördülékeny érkezésből hosszú beszélgetés lesz a határon.`,
      },
      { h2: "A két korlát" },
      {
        ul: [
          `Vényköteles gyógyszerek: legfeljebb ${F.medsMonthsPrescription} havi adag.`,
          `Szájon át szedhető fogamzásgátlók: legfeljebb ${F.medsMonthsContraceptive} havi adag.`,
          `Kábítószernek (controlled drugs) is minősülő gyógyszerek: csak ${F.medsMonthsControlled} havi adag.`,
        ],
      },
      {
        p: `A kábítószereknél válik kényessé a helyzet. Ide tartoznak az erős fájdalomcsillapítók, egyes ADHD-gyógyszerek és egyes altatók is, még akkor is, ha otthon teljesen szokványos módon írják fel őket.`,
      },
      { h2: "Mi legyen Önnél?" },
      {
        ul: [
          `A recept másolata vagy orvosi igazolás arról, hogy Önt az adott gyógyszerrel kezelik.`,
          `A gyógyszer az eredeti, feliratozott csomagolásában — nem gyógyszeradagolóban.`,
          `Kábítószerek esetében az igazolásban szerepeljen a gyógyszer neve és hatáserőssége.`,
        ],
      },
      { h2: "Bejelentés" },
      {
        p: `A gyógyszereket a New Zealand Traveller Declarationben kell feltüntetnie. A kábítószereket kötelező bejelenteni. A bejelentés nem okoz gondot; be nem jelentett kábítószerrel érkezni viszont igen.`,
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
        note: `Ha az utazása tovább tart, mint amennyire az engedélyezett mennyiség elegendő, a kezelést Új-Zélandon szervezze meg, ahelyett, hogy többet vinne magával. Ami az engedélyezett mennyiséget meghaladja, az behozatalnak minősül, nem saját használatnak.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "hajoutak",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Hajóutak",
    title: "A hajóutasoknak állampolgárságtól függetlenül NZeTA kell",
    description:
      "Tengerjáró hajóval érkezve a vízummentes országok listája nem számít: minden utasnak NZeTA kell, a csecsemőknek is.",
    related: ["ervenyesseg", "gyerekek-es-csecsemok", "igenyles", "adatlap-erkezeskor"],
    blocks: [
      {
        p: `Ez a szabály másként működik, mint ahogy sokan gondolják. Repülőutazásnál az NZeTA csak a vízummentes országok útleveleire vonatkozik. Hajóutaknál viszont mindenkire — függetlenül attól, milyen útlevele van. Önnek, magyar útlevéllel rendelkező utazóként ez a gyakorlatban nem jelent változást: mindkét esetben NZeTA-ra van szüksége.`,
      },
      { h2: "Miért más ez?" },
      {
        p: `Egy tengerjáró hajó néhány napon belül több kikötőbe is befut. Ahelyett, hogy minden utast minden kikötőben külön ellenőriznének, Új-Zéland az engedélyt előre megköveteli minden utastól, és a hajó érkezését egy egységként kezeli.`,
      },
      { h2: "Mit jelent ez a gyakorlatban?" },
      {
        ul: [
          `Minden utasnak saját NZeTA kell, a csecsemőknek is.`,
          `Az állampolgárság nem ad felmentést — itt nem a vízummentes országok listája a mérce.`,
          `Az NZeTA-t a beszállás előtt igényelje, ne csak az első új-zélandi kikötőben.`,
        ],
      },
      { h2: "Ne hagyatkozzon a hajótársaságra" },
      {
        p: `Egyes hajótársaságok emlékeztetik erre az utasaikat, mások nem — a felelősség mindenképpen az Öné. Ha egy hajóút elején nem engedik fel a fedélzetre, az rosszabb, mint egy repülőtéri visszautasítás, mert a hajó Ön nélkül fut ki.`,
      },
      { source: INZ_NZETA },
      {
        note: `Az engedély ${F.validYears} évig érvényes. Egy kérelem tehát az ebben az időszakban tett további hajóutakra is kiterjed — feltéve, hogy még ugyanaz az útlevele.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-elutasitva",
    enSlug: "if-declined",
    added: ADDED,
    nav: "Elutasított NZeTA",
    title: "Mi történik, ha elutasítják az NZeTA-ját?",
    description:
      "Az elutasított NZeTA nem jelenti az utazás végét. Ugyanazokkal az adatokkal benyújtott új kérelem azonban nem változtat az eredményen. Mi a következő lépés.",
    related: ["elbiralasi-ido", "nzeta-vagy-vizum", "statusz-ellenorzese", "gyakori-hibak"],
    blocks: [
      {
        p: `Az NZeTA-kérelmek többségét automatikusan jóváhagyják. Ha egy kérelmet nem hagynak jóvá, azt vagy kézi vizsgálatra továbbítják — ez egyszerűen tovább tart —, vagy elutasítják. Ez két különböző dolog, és eltérő reakciót kíván.`,
      },
      { h2: "Először tisztázza, melyik eset áll fenn" },
      {
        ul: [
          `Még folyamatban van: a döntés általában ${DECISION} alatt születik meg, néha tovább tart. Várjon, ahelyett, hogy újra kérelmezne.`,
          `Elutasítva: a kérelmét megvizsgálták és elutasították. Egy újabb, ugyanazokkal az adatokkal benyújtott NZeTA-kérelem ugyanahhoz az eredményhez vezet.`,
        ],
      },
      { h2: "Miért utasítanak el NZeTA-kérelmeket?" },
      {
        ul: [
          `Az útlevele nem tartozik a vízummentesség hatálya alá.`,
          `A megadott adatok nem egyeznek az útlevélben szereplőkkel.`,
          `Büntetett előéletre vagy bevándorlási előzményekre vonatkozó kérdések, amelyek teljes körű vizsgálatot tesznek szükségessé.`,
          `Már kimerítette a látogatóként eltölthető idejét.`,
        ],
      },
      { h2: "Mit tehet helyette?" },
      {
        p: `Ha beviteli hibáról van szó, jogos azt kijavítani és újra kérelmezni. Ha az NZeTA az Ön esetében nem jöhet szóba, az út a látogatói vízumon keresztül vezet — ez egy részletesebb kérelem, amelyet ember bírál el. Ne nyújtson be egymás után újabb és újabb NZeTA-kérelmeket abban a reményben, hogy más lesz az eredmény: ez a minta maga is az Ön aktájának részévé válik.`,
      },
      { h2: "Ne bízza harmadik félre a „javítást”" },
      {
        p: `Egyetlen közvetítő sincs befolyással a döntésre, és egyik sem nyújthat be Ön helyett jogorvoslatot. Kérelmet kizárólag az Immigration New Zealandnél lehet benyújtani: az alkalmazásban ${F.feeApp}, a weboldalon ${F.feeWeb} a díj.`,
      },
      { source: INZ_NZETA },
      {
        note: `A jóváhagyott NZeTA sem garantálja a beutazást. Erről érkezéskor a határőrség dönt, és a határon történő visszautasítás más, mint egy elutasított NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "kettos-allampolgarsag",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Kettős állampolgárság",
    title: "Kettős állampolgárság: melyik útlevéllel igényelje az NZeTA-t?",
    description:
      "Az NZeTA pontosan egy útlevélhez kapcsolódik, és azzal kell utaznia. A második állampolgárság nem gond — a rossz útlevél a check-innél viszont igen.",
    related: ["utlevel-ervenyessege", "ervenyesseg", "gyakori-hibak", "igenyles"],
    blocks: [
      {
        p: `A szabály rövid: az NZeTA elektronikusan ahhoz az útlevélhez kapcsolódik, amellyel a kérelmet benyújtotta, és pontosan ezzel az útlevéllel kell utaznia. Minden más ebből következik.`,
      },
      { h2: "Melyik útlevelet válassza?" },
      {
        ul: [
          `Vízummentes ország vagy terület útlevelének kell lennie — különben ezzel az okmánnyal nem igényelhető NZeTA. A magyar útlevél ennek megfelel.`,
          `Ha csak az egyik útlevele jogosít, azt használja.`,
          `Ha mindkettő jogosít, azt válassza, amelyet ténylegesen magánál tart, és a check-innél bemutat.`,
        ],
      },
      { h2: "Hol csúszik el a dolog?" },
      {
        p: `A légitársaság a kezében lévő útlevelet veti össze a nyilvántartással. Ha az NZeTA a másik útleveléhez kapcsolódik, a rendszer nem talál semmit — és a check-in személyzete pontosan ehhez igazodik.`,
      },
      { h2: "Ha az egyik útlevelét megújítja" },
      {
        p: `Az új útlevél új NZeTA-t jelent, még akkor is, ha az engedély egyébként ${F.validYears} évig érvényes lenne. Ez arra az útlevélre vonatkozik, amelyhez az NZeTA kapcsolódik.`,
      },
      { h2: "Új-zélandi állampolgárság" },
      {
        p: `Ha az egyik állampolgársága új-zélandi, az új-zélandi útlevéllel utazik, és egyáltalán nincs szüksége NZeTA-ra. Ezen az sem változtat, ha a másik útlevelével kérelmet nyújt be.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "gyerekek-es-csecsemok",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Gyerekek és csecsemők",
    title: "Kell-e a gyerekeknek és csecsemőknek saját NZeTA?",
    description:
      "Igen. Minden utazónak a saját nevére szóló NZeTA kell — a szülő ölében, saját ülőhely nélkül utazó csecsemőknek is.",
    related: ["koltseg-nzeta", "szukseges-dokumentumok", "utlevel-ervenyessege", "hajoutak"],
    blocks: [
      {
        p: `Igen — minden utazónak kell, a csecsemőknek is. Nincs családi kérelem, és a gyermeket nem lehet feltüntetni a szülő engedélyében. Mindenkinek saját útlevele, így saját NZeTA-ja is van.`,
      },
      { h2: "Ez vonatkozik az alábbiakra is" },
      {
        ul: [
          `A szülő ölében, saját ülőhely nélkül utazó csecsemők.`,
          `A szülők foglalásán szereplő, de saját útlevéllel rendelkező gyermekek.`,
          `Bármilyen korú hajóutasok.`,
        ],
      },
      { h2: "Kérelem gyermek részére" },
      {
        ul: [
          `A gyermek útlevéladatait használja, ne a szülőét.`,
          `A fényképre vonatkozó követelmények a gyermekekre is érvényesek — csecsemőknél erre különösen figyeljen.`,
          `Minden kérelem díja ${F.feeApp} az alkalmazásban vagy ${F.feeWeb} a weboldalon, ehhez jön — ahol fizetni kell — a ${F.ivl} összegű illeték.`,
        ],
      },
      { h2: "Számoljon az egész családdal" },
      {
        p: `Egy négytagú család négy külön kérelmet nyújt be, és négyszer fizeti meg az illetéket. Aki minden kérelmet az alkalmazáson keresztül nyújt be, személyenként megtakarítja a ${F.feeApp} és a ${F.feeWeb} közötti különbözetet — ez összeadódik.`,
      },
      { h2: "A gyermekútlevelek hamarabb lejárnak" },
      {
        p: `A gyermekútleveleket rövidebb időre állítják ki, mint a felnőttekét. Az NZeTA ${F.validYears} évig érvényes, a gyermek útlevele azonban előbb is lejárhat — és akkor az NZeTA sem használható tovább. Ellenőrizze a lejárati dátumot, mielőtt abból indulna ki, hogy a tavalyi engedély az idei utazásra is kiterjed.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "ausztral-allampolgarok-es-lakosok",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Lakóhely Ausztráliában",
    title: "Az ausztrál állampolgároknak nem kell NZeTA, az állandó lakosoknak igen",
    description:
      "Az ausztrál állampolgároknak Új-Zélandhoz sem vízum, sem NZeTA nem kell. Akinek Ausztráliában csak állandó tartózkodási joga van, annak indulás előtt NZeTA szükséges.",
    related: ["kettos-allampolgarsag", "mi-az-nzeta", "igenyles", "melyik-utazasi-engedely"],
    blocks: [
      {
        p: `Ez az oldal akkor fontos Önnek, ha Ausztráliában él, vagy a magyar mellett ausztrál állampolgársággal is rendelkezik. Új-Zéland eltérően kezeli az ausztrál állampolgárságot és az ausztráliai állandó tartózkodást (Permanent Residence) — ezt érdemes a foglalás előtt tudnia.`,
      },
      { h2: "Ha Ön ausztrál állampolgár" },
      {
        p: `Nincs szüksége sem vízumra, sem NZeTA-ra. Az Immigration New Zealand az ausztrál állampolgárokat azon utazók közé sorolja, akiknek egyikre sincs szükségük. Ettől függetlenül ausztrál útlevelével utazik, és mindenki máshoz hasonlóan kitölti az érkezési nyilatkozatot. Ha magyar útlevele is van, az számít, melyik útlevéllel utazik — lásd a kettős állampolgárságról szóló oldalt.`,
      },
      { h2: "Ha Ön Ausztráliában állandó tartózkodási joggal rendelkezik" },
      {
        p: `Önnek NZeTA kell. Az ausztráliai állandó tartózkodás nem jár ugyanolyan beutazási joggal, mint az állampolgárság, és a légitársaságok a beszállás előtt ellenőrzik, hogy megvan-e az engedély. Magyar útlevelével bármely más utazóhoz hasonlóan igényelheti — az utazás előtt, nem a repülőtéren.`,
      },
      {
        note: `Az ausztrál vízum nem azonos az ausztráliai állandó tartózkodással. Ha nem biztos abban, mivel rendelkezik, mielőtt erre hagyatkozna, ellenőrizze a Department of Home Affairs engedélyező határozatát (grant letter).`,
      },
      { h2: "Továbbutazás Ausztráliába" },
      {
        p: `Ha Ausztráliába tartva vagy onnan jövet Új-Zélandon keresztül utazik, az Ausztráliába történő beutazáshoz az ausztrál kormány által kiadott érvényes vízumra van szüksége. Ezt nem Új-Zéland állítja ki, és az NZeTA nem helyettesíti.`,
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
    slug: "orvosi-kezeles",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Orvosi kezelés",
    title: "Orvosi kezelés céljából utazik Új-Zélandra? Az NZeTA nem elegendő",
    description:
      "Ha az utazás célja orvosi kezelés, az Immigration New Zealand Medical Treatment Visitor Visát ír elő. Az NZeTA erre nem terjed ki.",
    related: ["egeszsegugyi-ellatas", "nzeta-vagy-vizum", "tartozkodas-meghosszabbitasa", "gyogyszerek"],
    blocks: [
      {
        p: `Az NZeTA a szokásos látogatásokra terjed ki — nyaralásra, családlátogatásra, üzleti találkozókra. Aki kifejezetten kezelés céljából érkezik, arra más szabályok vonatkoznak.`,
      },
      { h2: "Mi szükséges helyette?" },
      {
        p: `Az Immigration New Zealand az orvosi kezelés céljából érkező utazókat a Medical Treatment Visitor Visára irányítja. Ez egy saját követelményekkel rendelkező vízumkérelem, nem pedig olyasmi, amire az NZeTA felhasználható.`,
      },
      { h2: "Ha az utazás során betegszik meg" },
      {
        p: `Ez más helyzet. Az olyan probléma kezelése, amely a látogatás alatt következik be, nem azonos a kezelés céljából tett utazással. Ha emiatt tovább kell maradnia, mint amennyit a tartózkodása megenged, meghosszabbításról van szó — és ezt még a jelenlegi tartózkodása lejárta előtt kell kezdeményeznie.`,
      },
      {
        note: `Új-Zéland állami egészségügyi rendszere a legtöbb látogatóra nem terjed ki. Az utazás előtt kössön egészségügyi fedezetet is tartalmazó utasbiztosítást, bármi legyen is az utazás célja.`,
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
    slug: "nzeta-vagy-vizum",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA vagy vízum?",
    title: "NZeTA vagy látogatói vízum: mire van valóban szüksége?",
    description: `Az NZeTA vízummentes útlevéllel tett rövid látogatásokra szolgál. A hosszabb tartózkodáshoz, a munkavállaláshoz, a ${F.studyMonthsInTwelveMonths} hónapnál hosszabb tanuláshoz és az orvosi kezeléshez vízum kell.`,
    related: ["mi-az-nzeta", "tartozkodas-idotartama", "munka-es-tanulas", "orvosi-kezeles"],
    blocks: [
      {
        p: `A legtöbb utazónak csak két kérdésre kell választ adnia: vonatkozik-e az útlevelemre a vízummentesség, és belefér-e az utazásom egy látogatói tartózkodás keretébe? Ha mindkettőre igen a válasz, az NZeTA a helyes út. Magyarország minden feltétel nélkül szerepel a vízummentes országok hivatalos listáján — az Ön esetében tehát a második kérdés a döntő.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Elegendő az NZeTA, ha" },
      {
        ul: [
          `vízummentes ország vagy terület útlevelével rendelkezik;`,
          `alkalmanként legfeljebb ${F.stayMonths} hónapig marad (a ${F.stayUkMonths} hónap csak a brit útlevéllel utazókra vonatkozik);`,
          `nem vállal munkát, és a tanulmányai nem tartanak ${F.studyMonthsInTwelveMonths} hónapnál tovább.`,
        ],
      },
      { h2: "Helyette látogatói vízumra van szüksége, ha" },
      {
        ul: [
          `útlevele nem szerepel a vízummentes országok listáján;`,
          `hosszabb ideig kíván maradni, mint amennyit a vízummentesség megenged;`,
          `az elmúlt 12 hónapban már ${F.stayMaxInTwelveMonths} hónapot töltött az országban;`,
          `orvosi kezelés céljából utazik;`,
          `nem Aucklandben, hanem más repülőtéren száll át.`,
        ],
      },
      { h2: "Nagy az árkülönbség" },
      {
        p: `Az NZeTA díja a hivatalos alkalmazásban ${F.feeApp}, ehhez jön a ${F.ivl} összegű illeték, így összesen ${F.totalApp}. A látogatói vízum lényegesen többe kerül, és lassabban születik róla döntés. Ez is egy ok arra, hogy fizetés előtt ellenőrizze, mi vonatkozik Önre.`,
      },
      {
        note: `Az Immigration New Zealand ellenőrző eszközt kínál, amely az Ön útlevelére és utazására pontosan megválaszolja ezt a kérdést. Használja ezt, ahelyett, hogy egy összefoglalóból vonna le következtetést — akár ebből is.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (angol pages-guides.ts, ellenőrizve: 15 November 2026) ── */
  {
    slug: "gyakori-hibak",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Gyakori hibák",
    title: "Tipikus hibák az NZeTA-nál — és hogyan kerülheti el őket",
    description:
      "Rossz útlevél, eltérő adatok, túl késői kérelem, elfelejtett NZTD: hibák, amelyek miatt nem szállhat fel, mindegyik hivatalos tájékoztatás alapján.",
    related: ["igenyles", "kettos-allampolgarsag", "adatlap-erkezeskor", "nzeta-alkalmazas"],
    blocks: [
      {
        p: `Az alábbi pontok mindegyike azon alapul, amit az Immigration New Zealand és az új-zélandi vámhatóság (New Zealand Customs) közzétesz. A legtöbbjük könnyen elkerülhető, ha a kérelem előtt ismeri őket.`,
      },
      { h2: "1. Másik útlevéllel igényelni az NZeTA-t" },
      {
        p: `Az Immigration New Zealand szerint az NZeTA-t útlevéllel kell igényelnie, mégpedig ugyanazzal, amellyel utazik. Ha több útlevele van, azzal igényelje, amelyet a check-innél bemutat.`,
      },
      { h2: "2. Az útlevéllel nem egyező adatok" },
      {
        p: `Az NZeTA-ban szereplő adatoknak mindig egyezniük kell annak az útlevélnek az adataival, amellyel Új-Zélandra utazik. Beküldés előtt vesse össze a nevet, az útlevélszámot és a dátumokat magával az útlevéllel.`,
      },
      { h2: "3. Túl röviddel indulás előtt kérelmezni" },
      {
        p: `Az Immigration New Zealand azt kéri, hogy számoljon ${DECISION} időtartammal. Saját tájékoztatása szerint az elbírálás akár 3 napig is tarthat, alaposabb vizsgálat esetén tovább. Az NZeTA-t jóval az indulás előtt igényelje.`,
      },
      { h2: "4. Azt feltételezni, hogy egy kérelem az egész családra vonatkozik" },
      {
        p: `A weboldalon minden együtt utazó személynek külön kérelem szükséges. A hivatalos alkalmazásban egyszerre legfeljebb 10 személy részére igényelhet NZeTA-t.`,
      },
      { h2: "5. Visszaigazolás nélkül megjelenni a check-innél" },
      {
        p: `Az Immigration New Zealand szerint az NZeTA visszaigazoló e-mailjének a check-innél Önnél kell lennie. Úgy tárolja, hogy a repülőtéren meg tudja nyitni.`,
      },
      { h2: "6. Nem hivatalos csatornát használni" },
      {
        p: `Az Immigration New Zealand azt javasolja, hogy az NZeTA-t a hivatalos weboldalon vagy a hivatalos alkalmazásban igényelje. Mindkét csatorna címét megtalálja a hivatalos weboldalról és alkalmazásról szóló oldalunkon.`,
      },
      { h2: "7. Elfelejteni a New Zealand Traveller Declarationt" },
      {
        p: `Az NZeTA és a New Zealand Traveller Declaration (NZTD) két külön dolog. A New Zealand Customs szerint mindenkinek, aki Új-Zélandra érkezik, ki kell töltenie az NZTD-t.`,
      },
      { h2: "8. Összekeverni a tranzitot egy megállóval" },
      {
        ul: [
          `Új-Zélandon keresztül tranzitálni csak az Auckland International Airporton lehet.`,
          `A repülőtér tranzitzónájában kell maradnia.`,
          `Legfeljebb 24 órát tölthet tranzitban. Akinek 24 óránál tovább kell maradnia, az nem tranzitutas.`,
        ],
      },
      { h2: "9. Szem elől téveszteni a 12 hónapos korlátot" },
      {
        p: `Az Immigration New Zealand szerint 12 hónapon belül legfeljebb ${F.stayMaxInTwelveMonths} hónapot tölthet Új-Zélandon. A következő utazás megtervezése előtt ezért adja össze a korábbi tartózkodásait. Emellett havonta legalább ${F.fundsPerMonth} összeggel kell rendelkeznie, vagy havonta ${F.fundsPerMonthPrepaid} összeggel, ha a szállását már kifizette.`,
      },
      {
        note: `Ha nem biztos abban, hogy e pontok valamelyike érinti-e az utazását, indulás előtt nézze meg az Immigration New Zealand NZeTA-oldalát.`,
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
    slug: "nzeta-alkalmazas",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Az NZeTA-alkalmazás",
    title: "A hivatalos NZeTA-alkalmazás: mire képes, és ki adja ki?",
    description:
      "Az ingyenes NZeTA-alkalmazást az új-zélandi MBIE minisztérium adja ki. iOS-re és Androidra, fizetésenként legfeljebb 10 személyre, olcsóbb, mint a weboldal.",
    related: ["igenyles", "hivatalos-oldal", "gyerekek-es-csecsemok", "gyakori-hibak"],
    blocks: [
      {
        p: `Az Immigration New Zealand két módot kínál az NZeTA igénylésére: a weboldalt és a mobilalkalmazást. Az alkalmazás kiadója az új-zélandi Ministry of Business, Innovation and Employment (MBIE), amely ingyenes, hivatalos új-zélandi kormányzati alkalmazásként írja le.`,
      },
      { h2: "Hol érhető el?" },
      {
        ul: [
          `Apple App Store (iOS): NZeTA néven, fejlesztő: Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): fejlesztő: Ministry Of Business, Innovation & Employment, csomagnév: nz.govt.mbie.eta.`,
          `Mindkét áruházra mutató hivatkozást megtalál az Immigration New Zealand NZeTA-oldalán.`,
        ],
      },
      {
        p: `A letöltés ingyenes. A kérelmet és a díjak — köztük az International Visitor Conservation and Tourism Levy (IVL) — megfizetését az alkalmazásban intézi.`,
      },
      { h2: "Mire képes az alkalmazás?" },
      {
        ul: [
          `Beszkenneli az útlevelét, és így átveszi az adatait.`,
          `Beszkenneli a hitel- vagy betéti kártyáját a fizetéshez.`,
          `Egyetlen fizetéssel legfeljebb 10 NZeTA-t igényelhet és fizethet ki a családja vagy csoportja részére.`,
          `Az MBIE az alkalmazást az NZeTA leggyorsabb útjaként jellemzi; a kérelem kitöltése várhatóan kevesebb mint 5 percet vesz igénybe.`,
        ],
      },
      { h2: "Miért az alkalmazás, és nem a weboldal?" },
      {
        p: `Az Immigration New Zealand szerint az alkalmazás olcsóbb, mint a weboldal, és egyszerre legfeljebb 10 személy részére igényelhet vele. A weboldalon minden személynek külön kérelem kell. Az Immigration New Zealand az árat „${F.feeApp}-tól” formában adja meg.`,
      },
      { h2: "Újdonságok az MBIE szerint" },
      {
        ul: [
          `1.6.0-s verzió (2025. október 26.): 2025. november 3. óta a Kínából és a Pacific Islands Forum országaiból érkező, jogosító ausztrál vízummal rendelkező utazók NZeTA-t igényelhetnek az Ausztráliából Új-Zélandra tartó utazáshoz.`,
          `1.7.8-as verzió: továbbfejlesztették az útlevéladatok rögzítésére szolgáló képernyőt, és bővebb tájékoztatást adnak arról, hogyan gyűjti és tárolja az Immigration New Zealand az adatokat, különösen a biometrikus adatokat.`,
        ],
      },
      {
        note: `A kérelem státuszát az Immigration New Zealand oldalán, a nzeta.immigration.govt.nz/check-status címen ellenőrizheti.`,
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
    slug: "hivatalos-oldal",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Hivatalos oldal",
    title: "A hivatalos NZeTA-weboldal és -alkalmazás: így ismerheti fel őket",
    description:
      "Két hivatalos út vezet az NZeTA-hoz: az Immigration New Zealand weboldala és alkalmazása. Mely címekre figyeljen, és mely oldalak hivatalosak.",
    related: ["igenyles", "nzeta-alkalmazas", "statusz-ellenorzese", "adatlap-erkezeskor"],
    blocks: [
      {
        p: `Az Immigration New Zealand azt javasolja, hogy az NZeTA-t a hivatalos weboldalon vagy a hivatalos alkalmazásban igényelje. Ezen az oldalon e csatornák címeit találja, hogy az útlevél- vagy kártyaadatai megadása előtt ellenőrizhesse, hol jár.`,
      },
      { h2: "A hivatalos csatornák" },
      {
        ul: [
          `Tájékoztatás: immigration.govt.nz — az NZeTA-oldal a kérelem űrlapjára és az alkalmazásra is hivatkozik.`,
          `Kéreleműrlap: nzeta.immigration.govt.nz`,
          `Státuszlekérdezés: nzeta.immigration.govt.nz/check-status`,
          `Alkalmazás: NZeTA, fejlesztő: Ministry of Business, Innovation and Employment az App Store-ban, nz.govt.mbie.eta csomag a Google Playen.`,
        ],
      },
      { h2: "A hivatalos ár" },
      {
        p: `Az Immigration New Zealand az árat „${F.feeApp}-tól” formában adja meg, és jelzi, hogy az alkalmazás olcsóbb, mint a weboldal. Hogy a kérelmezési díj és az illeték hogyan tevődik össze, azt a költségekről szóló oldalunk ismerteti.`,
      },
      { h2: "További hivatalos oldalak az utazásához" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `A New Zealand Customs szerint mindenkinek, aki Új-Zélandra érkezik, nyilatkozatot kell tennie, és a nyilatkozat benyújtása ingyenes.`,
      },
      {
        note: `Ez a weboldal független útmutató. Sem kérelmeket, sem befizetéseket nem fogad. NZeTA-kérelmet kizárólag a fent megnevezett hivatalos weboldalon és alkalmazásban lehet benyújtani.`,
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
    slug: "hirek",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Hírek",
    title: "Hírek az NZeTA-ról és a határról: dátummal ellátott változások hivatalos forrásokból",
    description:
      "Az NZeTA-t, az eGate-eket és a repülőtéri közlekedést érintő változások, amelyek az Új-Zélandra látogatókat érintik — mindegyik dátummal és hivatalos forrással.",
    related: ["egate-uj-zeland", "mi-az-nzeta", "tomegkozlekedes", "nzeta-alkalmazas"],
    blocks: [
      {
        p: `Itt azokat a változásokat találja, amelyeket az új-zélandi kormány és a közlekedési társaságok hivatalos oldalain megerősítettünk, a legfrissebbekkel kezdve. A lista nem teljes: csak az kerül fel rá, amit hivatalos oldalon meg tudtunk erősíteni.`,
      },
      { h2: "2026. november 23. — A Christchurch Metro már nem fogad el Metrocardot és készpénzt" },
      {
        p: `A christchurchi Metro buszokon még elfogadják a Metrocardot és a készpénzt. A Christchurch Airport tájékoztatása szerint azonban 2026. november 23-án ezeket megszüntetik. Ettől a dátumtól a Metro járatain már nem fizethet Metrocarddal vagy készpénzzel. A Metro a fizetéshez és a jegyekhez immár a Motu Move rendszert használja.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "2027 szeptemberéig — Lecserélik az eGate-eket" },
      {
        p: `A New Zealand Customs 2027 szeptemberéig országszerte lecseréli az eGate-eket, és jelzi, hogy emiatt a szokásosnál hosszabb várakozási idővel kell számolni. A vámhatóság szerint aki ebben az időszakban utazik el, feltétlenül tervezzen be több időt az indulásra és a vámkezelésre.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "2025. november 3. — NZeTA kínai és Pacific Islands Forum-beli állampolgároknak Ausztráliából érkezve" },
      {
        p: `Kína vagy a Pacific Islands Forum valamely országának állampolgárai, akik jogosító ausztrál vízummal utaznak Ausztráliából Új-Zélandra, NZeTA-t igényelhetnek. Az MBIE NZeTA-alkalmazás 1.6.0-s verziójához fűzött megjegyzései szerint ez a 2025. november 3-tól induló utazásokra vonatkozik. Hogy mely ausztrál vízumok jogosítanak, azt az Immigration New Zealand határozza meg; a kérelem előtt ellenőrizze ezt az NZeTA-oldalán. A magyar útlevéllel utazók számára ez nem jelent változást.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "2025. október 13. — eGate további 11 ország és terület számára" },
      {
        p: `A vámhatóság megnyitotta eGate-jeit Argentína, Brazília, Chile, Mexikó, Hongkong, Malajzia, Tajvan, Thaiföld, a Fülöp-szigetek, a Seychelle-szigetek és San Marino útlevelének birtokosai előtt.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "2025. május — eGate további 11 ország és terület számára" },
      {
        p: `A vámhatóság Andorrát, Izlandot, Liechtensteint, Monacót, Norvégiát, a Vatikánt, Makaót, Ománt, Kuvaitot, Bahreint és az Egyesült Arab Emírségeket felvette az eGate-listára.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "2024. szeptember 23. — eGate az EU mind a 27 tagállama számára" },
      {
        p: `2024. szeptember 23. óta az Európai Unió mind a 27 tagállamának — így Magyarországnak is — biometrikus útlevéllel rendelkező polgárai beutazáskor és kiutazáskor is használhatják az új-zélandi eGate-eket.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `2024. május 27. — Az eGate-ek használatának korhatára 12 évről ${F.egateMinAge} évre csökkent` },
      {
        p: `A vámhatóság az eGate-ek használatának alsó korhatárát 12 évről ${F.egateMinAge} évre csökkentette, és a kapukat további hat ország számára is megnyitotta.`,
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
