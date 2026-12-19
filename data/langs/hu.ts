import { FACTS as F, type LangContent } from "./_schema";
import { HU_PRACTICAL } from "./hu-practical";

/* F.decisionTypical ("72 hours") magyarul. Ha F változik, itt is módosítani kell. */
const DECISION = "72 óra"; // = F.decisionTypical

/*
 * Magyar (/hu/). Olvasók = magyar útlevéllel rendelkező utazók.
 *
 * Magyarország feltétel nélkül szerepel a vízummentes országok hivatalos listáján
 * (nzeta-eligibility.md) → elég az NZeTA, vízum nem kell. A magyar útlevél szerepel az eGate-listán.
 * Tartózkodás: beutazásonként 3 hónap (6 hónap csak brit útlevéllel),
 * 12 hónapon belül összesen legfeljebb 6 hónap.
 * Összegek mindig F-ből (data/facts.ts), soha nem kézzel.
 */
export const hu: LangContent = {
  code: "hu",
  htmlLang: "hu",
  label: "Magyar",
  audience: "Magyar útlevéllel utazók",
  siteName: "NZeTA Útmutató",
  tagline: "Az új-zélandi utazási engedély lépésről lépésre",
  homeTitle: `NZeTA magyar állampolgároknak: összesen ${F.totalApp}, ${F.validYears} évig érvényes`,
  homeDescription: `Magyar nyelvű útmutató az NZeTA-hoz: ${F.feeApp} kérelmezési díj és ${F.ivl} IVL-illeték, összesen ${F.totalApp}. ${F.validYears} évig érvényes, beutazásonként legfeljebb ${F.stayMonths} hónap tartózkodás.`,
  homeLead: `Magyar útlevéllel nem kell vízum Új-Zélandra, NZeTA-ra viszont szüksége van. Magyarország minden feltétel nélkül szerepel a vízummentes országok hivatalos listáján. Az NZeTA díja ${F.feeApp} a hivatalos alkalmazásban, ehhez jön a ${F.ivl} összegű illeték — összesen ${F.totalApp}. A döntés általában ${DECISION} alatt megszületik.`,
  officialLinkLabel: "Igénylés Új-Zéland hivatalos oldalán",
  sticky: {
    title: `NZeTA igénylése — ${F.totalApp} az illetékkel együtt`,
    sub: "Az Immigration New Zealand hivatalos alkalmazása és weboldala · független útmutató",
    button: "Igénylés most",
  },
  disclaimer:
    "Ez egy független útmutató. Nem tartozunk Új-Zéland kormányához, nem fogadunk be kérelmeket, és nem szedünk díjat.",
  ui: {
    updated: "Frissítve",
    pages: "Összes téma",
    backToTop: "Vissza a tetejére",
    languages: "Nyelv",
    years: "év érvényesség",
    monthsPerEntry: "hónap beutazásonként",
    decision: "Döntés általában",
    faq: "Gyakori kérdések",
  },
  pages: [
    {
      slug: "mi-az-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Mi az NZeTA",
      title: "Mi az NZeTA? Utazási engedély, nem vízum",
      description:
        "Az NZeTA előzetes engedély vízummentes útlevéllel utazóknak. Mire terjed ki, kinek kell, és mi az, ami kifejezetten nem.",
      blocks: [
        {
          p: `A New Zealand Electronic Travel Authority (NZeTA) olyan engedély, amellyel már az indulás előtt rendelkeznie kell. Azokra vonatkozik, akik vízummentes ország útlevelével utaznak — Magyarország minden feltétel nélkül szerepel ezen a listán —, továbbá a hajóutak utasaira és az Aucklandon átszállókra.`,
        },
        { h2: "Nem vízum" },
        {
          p: `Ez a legfontosabb tudnivaló. Az NZeTA lehetővé teszi, hogy felszálljon a gépre és megjelenjen a határellenőrzésen. A beléptetésről azonban az új-zélandi határőrizeti hatóság dönt, nem az NZeTA.`,
        },
        {
          ul: [
            `Elektronikusan kapcsolódik az útleveléhez — semmit nem kell kinyomtatni.`,
            `${F.validYears} évig érvényes, és többszöri beutazásra jogosít.`,
            `Beutazásonként legfeljebb ${F.stayMonths} hónapos tartózkodást tesz lehetővé.`,
          ],
        },
        {
          note: `Hat hónapos tartózkodás csak brit útlevéllel lehetséges. Magyar útlevéllel ${F.stayMonths} hónap — akkor is, ha máshol mást olvas.`,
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
      slug: "koltseg-nzeta",
      enSlug: "cost",
      nav: "Költségek",
      title: `Mennyibe kerül az NZeTA? ${F.totalApp} — két részletben`,
      description: `A kérelmezési díj ${F.feeApp} a hivatalos alkalmazásban (${F.feeWeb} böngészőből). Ehhez jön a ${F.ivl} összegű IVL-illeték.`,
      blocks: [
        {
          p: `Az árat gyakran pontatlanul adják meg, mert két részből áll, és az igénylés módjától függően eltér.`,
        },
        { h2: "A két összetevő" },
        {
          ul: [
            `Kérelmezési díj: ${F.feeApp} a hivatalos alkalmazásban, ${F.feeWeb} a weboldalon.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Összesen: ${F.totalApp} az alkalmazásban, ${F.totalWeb} a weboldalon.`,
          ],
        },
        { h2: "Miért kérnek más oldalak többet" },
        {
          p: `A kereskedelmi szolgáltatók ugyanazt az űrlapot töltik ki, és szolgáltatási díjat számítanak fel rá. Nem ők döntenek a kérelemről, és meggyorsítani sem tudják. A döntést mindkét esetben ugyanaz a hatóság hozza meg.`,
        },
        {
          note: `Az alkalmazás olcsóbb, mint a böngészős igénylés. Ez nem egy ügynökség kedvezménye, hanem a hivatalos árkülönbség.`,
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
      slug: "tartozkodas-idotartama",
      enSlug: "length-of-stay",
      nav: "Tartózkodás időtartama",
      title: `Meddig maradhat NZeTA-val? ${F.stayMonths} hónapig`,
      description: `Magyar útlevéllel beutazásonként legfeljebb ${F.stayMonths} hónap — és 12 hónapon belül összesen legfeljebb ${F.stayMaxInTwelveMonths} hónap.`,
      blocks: [
        {
          p: `Beutazásonként legfeljebb ${F.stayMonths} hónapig tartózkodhat az országban. Emögött azonban van egy második korlát is, amelyet sokan figyelmen kívül hagynak.`,
        },
        { h2: `12 hónapon belül legfeljebb ${F.stayMaxInTwelveMonths} hónap` },
        {
          p: `Új-Zéland a tervezett kiutazás napjától visszafelé számol. Ebben a 12 hónapos időszakban összesen legfeljebb ${F.stayMaxInTwelveMonths} hónapot tölthetett az országban. A többszöri ki- és beutazás ezt a korlátot nem írja felül.`,
        },
        { h2: "Mit vár még a határőrizeti hatóság" },
        {
          ul: [
            `Olyan útlevelet, amely a kiutazáskor még legalább ${F.passportValidityMonths} hónapig érvényes.`,
            `A továbbutazás igazolását.`,
            `Elegendő anyagi fedezetet: havonta körülbelül ${F.fundsPerMonth}, illetve ${F.fundsPerMonthPrepaid}, ha a szállást már kifizette.`,
          ],
        },
        {
          note: `Az útlevél érvényességét a tervezett kiutazás napjától számítják, nem a beutazás napjától.`,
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
      slug: "munka-es-tanulas",
      enSlug: "work-and-study",
      nav: "Munka és tanulás",
      title: `Dolgozhat NZeTA-val? Nem — tanulni legfeljebb ${F.studyMonthsInTwelveMonths} hónapig lehet`,
      description: `Látogatóként legfeljebb ${F.studyMonthsInTwelveMonths} hónapos kurzusokon vehet részt. Munkát nem vállalhat, és a munka fogalma tágabb, mint sokan gondolják.`,
      blocks: [
        {
          p: `Az NZeTA látogatóként juttatja be az országba. Azt, hogy ott mit tehet, a látogatói tartózkodás feltételei határozzák meg — és ezek szigorúak.`,
        },
        { h2: "Munkát vállalni nem szabad" },
        {
          p: `Ez akkor is érvényes, ha a tevékenység rövid, látszólag fizetség nélküli, vagy egy Új-Zélandon kívüli munkáltató fizeti. Ha a kereset az utazás céljának része, munkavállalási vízumra van szüksége.`,
        },
        { h2: `Tanulás legfeljebb ${F.studyMonthsInTwelveMonths} hónapig` },
        {
          p: `Rövid kurzusok elvégezhetők. A határ 12 hónapon belül ${F.studyMonthsInTwelveMonths} hónapnyi tanulás. Hosszabb képzéshez diákvízum kell; ezen az sem változtat, ha már beiratkozott.`,
        },
        {
          ul: [
            `Egy konferencián részt venni általában nem okoz gondot — fizetett előadást tartani ott viszont igen.`,
            `Az önkéntes munka is munkának minősülhet, ha egy fizetett állást vált ki.`,
            `A külföldi munkáltatónak végzett távmunka sem automatikusan aggálytalan.`,
          ],
        },
        {
          note: `Ha bizonytalan, utazás előtt kérdezze meg az Immigration New Zealandet. A határon történő visszafordítás sokkal többe kerül, mint egy kérdés.`,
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
      slug: "igenyles",
      enSlug: "how-to-apply",
      nav: "Igénylés",
      title: "Hogyan és hol igényelheti az NZeTA-t",
      description: `Az igénylés Új-Zéland hivatalos alkalmazásában vagy weboldalán történik. A döntés általában ${DECISION} alatt megszületik.`,
      blocks: [
        {
          p: `Pontosan két hivatalos út létezik: az Immigration New Zealand alkalmazása és weboldala. Minden más közvetítő. Magyar útlevéllel minden feltétel nélkül igényelhet NZeTA-t, mivel Magyarország szerepel a vízummentes országok hivatalos listáján.`,
        },
        { h2: "Mit készítsen elő" },
        {
          ul: [
            `Azt az útlevelet, amellyel ténylegesen utazni fog.`,
            `Fizetési módot ${F.totalApp} (alkalmazás), illetve ${F.totalWeb} (weboldal) összegre.`,
            `Olyan e-mail-címet, amelyet útközben is elér.`,
          ],
        },
        { h2: "Időzítés" },
        {
          p: `A döntés általában ${DECISION} alatt megszületik, de tovább is tarthat. Ne az indulás napján igényelje. A légitársaságok utasfelvételkor ellenőrzik az engedély státuszát.`,
        },
        {
          note: `A nevét, az útlevélszámot és a születési dátumot pontosan úgy adja meg, ahogyan az útlevélben szerepel. Az eltérések a beszállási problémák leggyakoribb okai.`,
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
      slug: "adatlap-erkezeskor",
      enSlug: "traveller-declaration",
      nav: "Érkezési nyilatkozat",
      title: "A New Zealand Traveller Declaration: kötelező, ingyenes, digitális",
      description: `Az NZeTA mellett minden utazónak érkezési nyilatkozatot is ki kell töltenie. Ingyenes, és ${F.nztdHoursBefore} órával az indulás előtt már beadható.`,
      blocks: [
        {
          p: `Nem az NZeTA az egyetlen dokumentum. Érkezés előtt minden utazónak ki kell töltenie a New Zealand Traveller Declarationt (NZTD) — a gyermekeknek is.`,
        },
        { h2: "Ingyenes, és független az NZeTA-tól" },
        {
          p: `A nyilatkozat ingyenes. Az indulás előtt ${F.nztdHoursBefore} órától nyújtható be, és a korábbi papíralapú kártyát váltja fel.`,
        },
        { h2: "Miért fontos" },
        {
          p: `A nyilatkozatban többek között azt is fel kell tüntetnie, milyen élelmiszert, növényi vagy állati eredetű terméket visz magával. A hamis vagy elmulasztott adatközlést a biobiztonsági szabályok szerint szankcionálják — egy szabálysértés azonnal ${F.biosecurityInstantFine} bírságba kerül.`,
        },
        {
          note: `A nyilatkozatot repülés előtt töltse ki, ne a gépen. Hálózat nélkül feleslegesen kapkodóvá válik.`,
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
      slug: "biobiztonsag",
      enSlug: "biosecurity",
      nav: "Biobiztonság",
      title: `Biobiztonság Új-Zélandon: hibás nyilatkozat esetén azonnal ${F.biosecurityInstantFine}`,
      description: `Új-Zéland szigorúan ellenőrzi az élelmiszereket és a természetes eredetű termékeket. Egy be nem jelentett tárgy ${F.biosecurityInstantFine} bírságba kerül — szándékosság nélkül is.`,
      blocks: [
        {
          p: `Új-Zéland szigetország, amelynek mezőgazdasága bizonyos kártevők távoltartására épül. A belépéskori ellenőrzés ennek megfelelően szigorú, és következetesen érvényesítik.`,
        },
        { h2: "A bírság azonnal jár" },
        {
          ul: [
            `Be nem jelentett kockázatos áruk: ${F.biosecurityInstantFine} azonnali bírság.`,
            `Súlyosabb esetekben: legfeljebb ${F.biosecurityMaxFine} vagy legfeljebb ${F.biosecurityMaxPrisonYears} év szabadságvesztés.`,
            `A tévedés nem mentesít — az számít, hogy bejelentette-e.`,
          ],
        },
        { h2: "Ami rendszeresen gondot okoz" },
        {
          p: `Gyümölcs a repülőgépről, dió és aszalt gyümölcs a kézipoggyászban, méz, felvágottak, földes túracipő, fából készült szuvenírek. Kétség esetén: jelentse be. Maga a bejelentés semmibe sem kerül, és legrosszabb esetben a tárgyat visszatartják.`,
        },
        {
          note: `Az ellenőrzés előtt biobiztonsági hulladékgyűjtők állnak rendelkezésre. Ezekbe ingyenesen kidobhatja a tárgyat — ha megtartja és nem jelenti be, az viszont költséges.`,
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
      slug: "elbiralasi-ido",
      enSlug: "processing-time",
      nav: "Elbírálási idő",
      title: `Mennyi ideig tart az NZeTA elbírálása? Számoljon ${DECISION} elbírálási idővel`,
      description: `A legtöbb kérelemről percek alatt döntenek. Az Immigration New Zealand mégis ${DECISION} irányadó időt ad meg — és erre érdemes tervezni.`,
      blocks: [
        {
          p: `A hivatalos tájékoztatás szerint legfeljebb ${DECISION}. A gyakorlatban a kérelmek jelentős részét néhány perc alatt automatikusan jóváhagyják. Erre azonban nem érdemes tervezni.`,
        },
        { h2: "Mi késlelteti a döntést" },
        {
          ul: [
            `Bejelentett büntetett előélet vagy korábbi kitoloncolás.`,
            `Olyan adatok, amelyek nem egyeznek pontosan az útlevéllel.`,
            `Olyan fénykép, amelyet nem lehet feldolgozni.`,
            `Ünnepek előtti igénylés, amikor sokan egyszerre adják be kérelmüket.`,
          ],
        },
        { h2: "Mikor igényeljen" },
        {
          p: `Amint az utazás biztossá vált — és mielőtt bármit is lefoglalna, ami nem visszatéríthető. A légitársaságok utasfelvételkor elektronikusan ellenőrzik az engedélyt. Amíg nincs döntés, nem repülhet.`,
        },
        {
          note: `Egyetlen hivatalos csatorna sem kínál fizetős expressz ügyintézést. Azok a szolgáltatók, amelyek felár ellenében gyorsabb elbírálást ígérnek, a sorrenden semmit sem tudnak változtatni.`,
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
      slug: "ervenyesseg",
      enSlug: "validity",
      nav: "Érvényesség",
      title: `Meddig érvényes az NZeTA? ${F.validYears} évig, többszöri beutazásra`,
      description: `A jóváhagyott NZeTA a kiállítástól számítva ${F.validYears} évig érvényes — vagy amíg az útlevele lejár, attól függően, melyik következik be előbb.`,
      blocks: [
        {
          p: `A jóváhagyott NZeTA a kiállítás napjától számítva ${F.validYears} évig érvényes, vagy amíg a hozzá kapcsolt útlevél le nem jár. A kettő közül a korábbi időpont számít.`,
        },
        { h2: "Többszöri beutazás" },
        {
          p: `Ezen időszak alatt annyiszor utazhat be, ahányszor csak szeretne. Minden tartózkodásra a megengedett időtartam vonatkozik, és minden beutazásról a határőrizeti hatóság újra dönt.`,
        },
        { h2: "Új útlevél, új NZeTA" },
        {
          p: `Az engedély ahhoz az útlevélhez kötődik, amellyel igényelte. Ha útlevelet cserél, megváltozik a neve, vagy második állampolgársága útlevelével utazik, újra kell igényelnie. Átvitelre nincs lehetőség.`,
        },
        { h2: "Hajóutak utasai" },
        {
          p: `A hajóutak utasainak állampolgárságuktól függetlenül NZeTA-ra van szükségük, és ugyanaz az érvényességi idő vonatkozik rájuk. Ha az utazás közel esik a lejárati dátumhoz, indulás előtt ellenőrizze.`,
        },
        {
          note: `A lejárat a kiállítástól függ, nem az utazásától. Egy két évvel ezelőtt egy másik nyaraláshoz igényelt NZeTA könnyen lehet, hogy éppen most járt le.`,
        },
      ],
    },
    {
      slug: "atszallas-auckland",
      enSlug: "transit",
      nav: "Átszállás Aucklandban",
      title: "Kell NZeTA csak az aucklandi átszálláshoz is?",
      description:
        "Többnyire igen. Az átszállásnál feledkeznek meg leggyakrabban az engedélyről — pedig az ember ki sem lép a repülőtér épületéből.",
      blocks: [
        {
          p: `A legtöbb esetben igen. Az átszállás az a követelmény, amelyről a leggyakrabban megfeledkeznek, mert sok országban az átszálláshoz semmi sem kell. Új-Zéland nem ilyen: az Auckland International Airporton átszálló utasok többségének NZeTA-ra van szüksége.`,
        },
        { h2: "Miért csúszik el ez olyan gyakran" },
        {
          ul: [
            `Nem lép be az országba — nem tűnik olyasminek, amihez engedély kell.`,
            `Az ellenőrzés az indulási repülőtéren történik, nem érkezéskor.`,
            `Engedély nélkül a légitársaság megtagadja a szállítást. Az utazás véget ér, mielőtt elkezdődne.`,
          ],
        },
        { h2: "Mi a teendő" },
        {
          p: `Igényelje az NZeTA-t indulás előtt, ugyanúgy, mint bármely más utazó: ${F.feeApp} a hivatalos alkalmazásban vagy ${F.feeWeb} a weboldalon, és számoljon a döntéshez általában szükséges ${DECISION} várakozási idővel.`,
        },
        {
          note: `Ha módosul az útvonala, és az átszállásból hosszabb, repülőtéren kívüli tartózkodás lesz, már nem tranzitutas, hanem látogató — ilyenkor a látogatói tartózkodás feltételei érvényesek.`,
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
      slug: "gyakori-kerdesek",
      enSlug: "faq",
      nav: "Gyakori kérdések",
      title: "NZeTA: gyakran ismételt kérdések",
      description:
        "Rövid válaszok az új-zélandi utazási engedéllyel kapcsolatos leggyakoribb kérdésekre.",
      blocks: [
        { h2: "Magyar útlevéllel kell vízum Új-Zélandra?" },
        {
          p: `Nem. Magyarország minden feltétel nélkül szerepel a vízummentes országok hivatalos listáján, így elég az NZeTA.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Tényleg ${F.totalApp} az NZeTA?` },
        {
          p: `A kérelmezési díj ${F.feeApp} az alkalmazásban vagy ${F.feeWeb} böngészőből, és a ${F.ivl} összegű illetéket ezzel egyidejűleg szedik be. Együtt a legtöbb utazó ${F.totalApp} és ${F.totalWeb} közötti összeget fizet.`,
        },
        { h2: "Valóban olcsóbb az alkalmazás, mint a weboldal?" },
        { p: `Igen, NZ$6-ral — pontosan ugyanazért az engedélyért.` },
        { h2: "Kell a gyermekeknek saját NZeTA?" },
        {
          p: `Igen. Minden utazónak saját engedély kell, a csecsemőknek is, mindenkinek a saját útlevelére.`,
        },
        { h2: "Kell NZeTA, ha csak átszállok?" },
        {
          p: `Az Aucklandon átszálló utasok többségének kell — akkor is, ha nem hagyják el a repülőteret.`,
        },
        { h2: "Új útlevelem van. Érvényes marad az NZeTA-m?" },
        { p: `Nem. A régi útlevélhez kötődik. Igényelje újra az új útlevéllel.` },
        { h2: "Garantálja az NZeTA a beléptetést?" },
        {
          p: `Nem. Az odautazást teszi lehetővé. A beléptetésről érkezéskor a határőrizeti hatóság dönt.`,
        },
        { h2: "Dolgozhatok Új-Zélandon NZeTA-val?" },
        {
          p: `Nem. Üzleti látogatások, például megbeszélések és konferenciák megengedettek, új-zélandi munkáltatónál való alkalmazás viszont nem.`,
        },
        { h2: `Meddig maradhatok?` },
        {
          p: `Magyar útlevéllel beutazásonként legfeljebb ${F.stayMonths} hónapig, és 12 hónapon belül összesen legfeljebb ${F.stayMaxInTwelveMonths} hónapig. A gyakran idézett beutazásonkénti hat hónap csak brit útlevélre vonatkozik.`,
        },
      ],
    },
    {
      slug: "melyik-utazasi-engedely",
      enSlug: "travel-authorisations-compared",
      nav: "Melyik engedély kell?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: melyik engedélyre van szüksége és mihez?",
      description:
        "Hasonló nevek, nagyon eltérő szabályok. Melyik rendszer melyik úti célra vonatkozik — és mely összetévesztések kerülnek valóban pénzbe.",
      blocks: [
        {
          p: `Az elektronikus utazási engedélyek kívülről felcserélhetőnek tűnnek. Nem azok. Minden ország saját rendszert működtet, saját országlistával, saját árral és saját elképzeléssel arról, mi is ez a dokumentum — egyesek vízumok, mások kifejezetten nem.`,
        },
        { h2: "Új-Zéland — NZeTA" },
        {
          p: `Magyar útlevéllel: NZeTA, nem vízum. Összesen ${F.totalApp} (${F.feeApp} kérelmezési díj plusz ${F.ivl} illeték), ${F.validYears} évig érvényes.`,
        },
        { h2: "Ausztrália — eVisitor vagy ETA" },
        {
          p: `Ausztrália az útlevéltől függően két rendszert alkalmaz. Az eVisitor (subclass 651) vízum, és ingyenes. Az ETA (subclass 601) a fizetős alternatíva, amelyet a hivatalos alkalmazásban kell igényelni.`,
        },
        { h2: "Dél-Korea — K-ETA" },
        {
          p: `⚠️ Jelenleg számos állampolgárság ideiglenesen mentesül a K-ETA alól, ezért az első kérdés nem az, hogyan kell igényelni, hanem az, hogy egyáltalán szüksége van-e rá. Mielőtt fizetne, ellenőrizze a hivatalos K-ETA-oldalon.`,
        },
        { h2: "Egyesült Királyság — ETA" },
        {
          p: `Legfeljebb 6 hónapos látogatásokra az Egyesült Királyságba, Jerseyre, Guernseyre és a Man-szigetre. A GOV.UK szerint az ára £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Egyesült Államok — ESTA, Kanada — eTA" },
        {
          p: `Mindkét ország hasonló rendszert működtet a vízummentesen utazók számára. Díjaikat itt nem tüntetjük fel, mert az oldal írásakor nem tudtuk a hivatalos forrásokban ellenőrizni az aktuális összegeket. Nézzen utána közvetlenül a hivatalos oldalakon — és csak ott: esta.cbp.dhs.gov az Egyesült Államok, canada.ca Kanada esetében.`,
        },
        { h2: "Az összetévesztések, amelyek pénzbe kerülnek" },
        {
          ul: [
            `Azt feltételezni, hogy egy engedély több országot érintő utazásra is kiterjed. Minden úti cél külön számít — az a közbenső megálló is, amelynél elhagyja a repülőteret.`,
            `Azt feltételezni, hogy vízumról van szó. Egyesek azok, mások nem, és ettől függ, mit tehet a helyszínen.`,
            `Azt feltételezni, hogy a feltüntetett ár a végleges ár. Több rendszer külön illetéket is felszámít.`,
            `Fizetős közvetítőn keresztül igényelni abban a hitben, hogy így gyorsabb. Ugyanaz az űrlap és ugyanaz a döntés.`,
          ],
        },
      ],
    },
    /* Gyakorlati oldalak érkezés után (hu-practical.ts) */
    ...HU_PRACTICAL,
  ],
};
