import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Česká verze praktických stránek po příletu (odpovídá data/pages-practical.ts, struktura podle de-practical.ts).
 * Fakta = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * - Nepřidávat fakta, která nejsou v anglické verzi ani ve faktografickém listu.
 * - Pobyt: český pas = 3 měsíce (6 měsíců jen britské pasy).
 * - Česko je na seznamu eGate (nzeta-eligibility.md).
 * - Zda se české řidičské oprávnění považuje za „v angličtině“, není potvrzeno — netvrdit.
 * - Čísla přes F.
 */
/* Stránky ověřené na oficiálních webech 2026-10-12 (zobrazené datum ověření) */
const CHECKED = "12. října 2026";
/* Stránky ověřené 2026-11-15 (letiste-noveho-zelandu / verejna-doprava = anglicky major-airports / public-transport) */
const CHECKED_NOV = "15. listopadu 2026";

const RAW: LangPage[] = [
  /* ── Rozcestník ── */
  {
    slug: "prilet-na-novy-zeland",
    enSlug: "arriving-in-new-zealand",
    nav: "Přílet na Nový Zéland",
    title: "Přílet na Nový Zéland: praktický průvodce po získání NZeTA",
    description:
      "NZeTA vás dostane do letadla. Co je důležité potom: eGate, biologická bezpečnost, peníze, řízení auta, telefon, zdraví a svátky.",
    related: ["prijezdove-prohlaseni", "biologicka-bezpecnost", "egate-novy-zeland"],
    blocks: [
      {
        p: `NZeTA rozhoduje pouze o tom, zda smíte nastoupit do letadla. Jakmile přistanete, platí jiná pravidla — od hraniční kontroly a biologické bezpečnosti až po řízení auta, peníze a zdravotní péči. Každá z následujících stránek je ověřena u příslušného novozélandského úřadu.`,
      },
      { h2: "Na hranici" },
      {
        links: [
          { href: "/cs/prijezdove-prohlaseni/", label: "Příjezdové prohlášení (NZTD)" },
          { href: "/cs/egate-novy-zeland/", label: "eGate při vstupu" },
          { href: "/cs/biologicka-bezpecnost/", label: "Biologická bezpečnost" },
          { href: "/cs/celni-limity/", label: "Celní limity" },
          { href: "/cs/leky/", label: "Léky na cestu" },
        ],
      },
      { h2: "Během pobytu" },
      {
        links: [
          { href: "/cs/tekutiny-prirucni-zavazadlo/", label: "Tekutiny v příručním zavazadle" },
          { href: "/cs/penize-a-spropitne/", label: "Peníze, karty a spropitné" },
          { href: "/cs/zadne-vraceni-gst/", label: "Žádné vracení GST" },
          { href: "/cs/telefon-a-sim-karta/", label: "Telefon a SIM karta" },
          { href: "/cs/zasuvky-a-elektrina/", label: "Zásuvky a elektřina" },
          { href: "/cs/svatky/", label: "Svátky 2026–2027" },
          { href: "/cs/tisnova-volani-a-bezpecnost/", label: "Tísňová volání a bezpečnost" },
          { href: "/cs/zdravotni-pece/", label: "Zdraví a ACC" },
          { href: "/cs/rizeni-auta/", label: "Řízení auta na Novém Zélandu" },
          { href: "/cs/tabak-a-alkohol/", label: "Kouření, vapování a alkohol" },
          { href: "/cs/letiste-noveho-zelandu/", label: "Mezinárodní letiště" },
          { href: "/cs/verejna-doprava/", label: "Veřejná doprava" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-novy-zeland",
    enSlug: "egate-new-zealand",
    nav: "eGate při vstupu",
    title: `eGate na Novém Zélandu: od ${F.egateMinAge} let, i s českým pasem`,
    description: `Brány eGate v Aucklandu, Wellingtonu, Christchurchi a Queenstownu: e-pasy z ${F.egateCountries} zemí, od ${F.egateMinAge} let. NZTD zůstává povinné.`,
    related: ["prijezdove-prohlaseni", "biologicka-bezpecnost", "tekutiny-prirucni-zavazadlo"],
    blocks: [
      {
        p: `Novozélandská celní správa (New Zealand Customs) provozuje automatické brány eGate na čtyřech letištích — v Aucklandu, Wellingtonu, Christchurchi a Queenstownu —, a to při příletu i při odletu. Brána přečte váš elektronický pas a biometricky porovná váš obličej s fotografií v pasu.`,
      },
      { h2: "Kdo může eGate použít" },
      {
        ul: [
          `Musí vám být nejméně ${F.egateMinAge} let.`,
          `Potřebujete e-pas (se symbolem čipu na obálce) vydaný jednou z ${F.egateCountries} schválených zemí a území.`,
          `Česká republika je na seznamu — stejně jako všechny ostatní státy EU, Spojené království, Irsko, USA, Kanada, Austrálie, Japonsko a Jižní Korea.`,
          `Rodiny s dětmi mladšími 10 let jsou odkázány k přepážce s hraničními úředníky.`,
        ],
      },
      {
        note: `NZeTA a eGate jsou dvě různé věci. NZeTA vás dostane do letadla; eGate je jen způsob, jakým se po příletu kontroluje váš pas. Z jednoho nic nevyplývá pro druhé.`,
      },
      { h2: "Příjezdové prohlášení platí i tak" },
      {
        p: `Všichni přijíždějící musejí před pasovou kontrolou vyplnit New Zealand Traveller Declaration (NZTD) — i ti, kdo používají eGate. Je zdarma. Prohlášení je propojeno s vaším pasem a při naskenování v bráně se automaticky zkontroluje; nic tedy nemusíte tisknout.`,
      },
      { h2: "U brány" },
      {
        ul: [
          `Mějte pas připravený ke skenování.`,
          `Sundejte si klobouk, šálu nebo závoj, které zakrývají část obličeje.`,
          `Brýle si můžete ponechat, pokud je máte i na fotografii v pasu a mají úzké obroučky.`,
          `Při odletu mějte připravený pas a palubní vstupenku.`,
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
          label: "New Zealand Customs Service — dalších jedenáct zemí a území s přístupem k eGate (říj. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Mohou cestující s českým pasem používat eGate?",
        a: `Ano. Česká republika je na seznamu eGate novozélandské celní správy — za předpokladu, že máte e-pas a je vám nejméně ${F.egateMinAge} let.`,
      },
      {
        q: "Potřebuji příjezdové prohlášení, i když používám eGate?",
        a: "Ano. Všichni cestující musejí NZTD vyplnit před pasovou kontrolou. Brána eGate ho automaticky zkontroluje, když naskenujete pas.",
      },
      {
        q: "Může moje osmileté dítě projít bránou eGate?",
        a: `Ne. Minimální věk je ${F.egateMinAge} let a rodiny s dětmi mladšími 10 let jsou odkázány k přepážce s hraničními úředníky.`,
      },
    ],
  },

  /* ── Tekutiny ── */
  {
    slug: "tekutiny-prirucni-zavazadlo",
    enSlug: "airport-security-liquids",
    nav: "Tekutiny v příručním zavazadle",
    title: `Tekutiny v příručním zavazadle na Novém Zélandu: ${F.liquidsContainerMl} ml, jen u mezinárodních letů`,
    description: `Mezinárodní lety z Nového Zélandu: tekutiny v příručním zavazadle v nádobách do ${F.liquidsContainerMl} ml, jeden ${F.liquidsBagLitres}litrový sáček. Vnitrostátní lety: bez omezení.`,
    related: ["tranzit-auckland", "egate-novy-zeland", "biologicka-bezpecnost"],
    blocks: [
      {
        p: `Bezpečnostní kontrolu na novozélandských letištích provádí Aviation Security Service (AvSec). Jeho pravidla pro prášky, tekutiny, aerosoly a gely platí pro příruční zavazadla na mezinárodních letech — ne pro vnitrostátní lety a ne pro odbavená zavazadla.`,
      },
      { h2: "Mezinárodní lety: limity" },
      {
        ul: [
          `Každá nádoba smí mít objem nejvýše ${F.liquidsContainerMl} ml — rozhoduje velikost nádoby, ne to, kolik v ní ještě zbývá.`,
          `Všechny nádoby se musejí vejít do jednoho znovu uzavíratelného plastového sáčku o rozměrech ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (přibližně ${F.liquidsBagLitres} litr).`,
          `Pokud je na nádobě uveden objem v mililitrech i hmotnost v gramech, rozhodují mililitry.`,
          `Spreje musejí mít nasazené víčko nebo pojistku.`,
          `Vše větší patří do odbaveného zavazadla.`,
        ],
      },
      { h2: "Samostatný limit pro prášky" },
      {
        p: `Nový Zéland navíc omezuje anorganické prášky (například některou kosmetiku nebo koupelové soli) na ${F.powdersMl} ml, resp. ${F.powdersMl} g na osobu — zhruba tolik jako jedna plechovka nápoje. Prášky nemusejí být v plastovém sáčku.`,
      },
      { h2: "Výjimky" },
      {
        ul: [
          `Léky na předpis, které potřebujete během letu: v původním balení, vystavené na vaše jméno (shodné s cestovním dokladem), s lékařským potvrzením, pokud potřeba není zřejmá.`,
          `Jídlo, nápoje, kojenecká výživa, mléko a dětské příkrmy pro malé dítě v množství přiměřeném letu.`,
          `Speciální dietní výrobky s potvrzením lékaře.`,
          `Bezcelní zboží zakoupené na Novém Zélandu po bezpečnostní kontrole.`,
        ],
      },
      {
        note: `Zmrazené potraviny se i tak považují za tekutinu, pokud jsou při pokojové teplotě tekuté nebo roztíratelné. Pokud vaše cesta vede přes další země, AvSec doporučuje ověřit si pravidla na každém letišti na trase — i pro bezcelní nákupy z Nového Zélandu.`,
      },
      { h2: "Vnitrostátní lety" },
      {
        p: `Na letech v rámci Nového Zélandu se množství tekutin neomezuje a léky můžete vézt bez omezení. Některé regionální lety letadly s méně než 90 sedadly nemají bezpečnostní kontrolu vůbec.`,
      },
      {
        p: `AvSec doporučuje být na letišti 90 minut před vnitrostátním letem a tři hodiny před mezinárodním letem.`,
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
        q: "Platí na vnitrostátních letech na Novém Zélandu limit pro tekutiny?",
        a: "Ne. Limity AvSec platí pouze pro příruční zavazadla na mezinárodních letech.",
      },
      {
        q: "Mohu vzít kojenecké mléko přes bezpečnostní kontrolu?",
        a: "Ano. Kojenecká výživa, mléko, dětské příkrmy a nápoje pro malé dítě jsou povoleny i nad rámec limitů, v množství přiměřeném letu.",
      },
      {
        q: "Počítá se poloprázdná 200ml lahev?",
        a: `Neprojde. Rozhoduje velikost nádoby — každá nádoba nad ${F.liquidsContainerMl} ml bude odmítnuta, i když v ní je méně.`,
      },
    ],
  },

  /* ── Peníze ── */
  {
    slug: "penize-a-spropitne",
    enSlug: "money-and-tipping",
    nav: "Peníze, karty a spropitné",
    title: "Peníze na Novém Zélandu: hotovost, karty, GST a spropitné",
    description: `Platí se novozélandskými dolary. Ceny zahrnují ${F.gstRate} GST nebo to uvádějí, spropitné není zvykem, hotovost od ${F.customsCashThreshold} je třeba deklarovat.`,
    related: ["zadne-vraceni-gst", "cena", "prijezdove-prohlaseni"],
    blocks: [
      {
        p: `Měnou je novozélandský dolar (NZD). Nejčastěji se přijímají karty Visa a Mastercard a mnoho obchodů ve větších městech přijímá Apple Pay. Cestovní šeky se již nepřijímají.`,
      },
      { h2: "Bankovky, mince a zaokrouhlování" },
      {
        ul: [
          `Bankovky: 5, 10, 20, 50 a 100 dolarů.`,
          `Mince: 10, 20 a 50 centů, 1 a 2 dolary — mince 1, 2 ani 5 centů neexistují.`,
          `Při platbě v hotovosti se zaokrouhluje: většina obchodů zaokrouhluje částky končící na 1–4 centy dolů a na 6–9 centů nahoru. Jak naložit s 5 centy, rozhoduje obchod.`,
        ],
      },
      { h2: `GST činí ${F.gstRate}` },
      {
        p: `Na zboží a služby se uplatňuje ${F.gstRate} daň Goods and Services Tax (GST). Podle Commerce Commission musejí ceny GST zahrnovat, nebo jasně uvádět, že ji nezahrnují. Cenu z regálu můžete důvodně očekávat i u pokladny. Poznámka drobným písmem, že se GST připočítá, obvykle nestačí.`,
      },
      {
        note: `Návštěvníci si nemohou GST při odjezdu nechat vrátit. Kdo se jí chce u většího nákupu vyhnout, musí to vyřešit už při nákupu — viz stránka o vracení GST.`,
      },
      { h2: "Příplatky za platbu kartou" },
      {
        p: `Některé obchody účtují příplatek za platbu kartou. V tom případě musí být jasně uveden — na cedulce u terminálu nebo v online košíku. Od podniků se očekává, že nabídnou alespoň jeden způsob platby bez příplatku; na místě to obvykle znamená zasunout nebo protáhnout debetní kartu místo bezkontaktní platby.`,
      },
      { h2: "Spropitné" },
      {
        p: `Spropitné není na Novém Zélandu povinné, a to ani v restauracích a barech. Hotely a restaurace nepřipočítávají k účtu servisní poplatek. Spropitné za dobrou obsluhu je zcela na vašem rozhodnutí.`,
      },
      { h2: `Hotovost od ${F.customsCashThreshold}` },
      {
        p: `Hotovost ve výši ${F.customsCashThreshold} a více (nebo ekvivalent v cizí měně) musíte deklarovat celní správě — při příjezdu i při odjezdu. Při odjezdu se to provádí formulářem Border Cash Report, papírově nebo online do 72 hodin před cestou.`,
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
        q: "Dává se na Novém Zélandu spropitné?",
        a: "Neočekává se. Podle Tourism New Zealand není spropitné povinné ani v restauracích a barech a na účtu není servisní poplatek.",
      },
      {
        q: "Jsou ceny uváděny včetně daně?",
        a: `Zpravidla ano. Ceny musejí zahrnovat ${F.gstRate} GST, nebo jasně uvádět, že ji nezahrnují.`,
      },
      {
        q: "Kolik hotovosti si mohu vzít na Nový Zéland?",
        a: `Horní hranice neexistuje, ale částku ${F.customsCashThreshold} a více (nebo ekvivalent v cizí měně) musíte při příjezdu i odjezdu deklarovat celní správě.`,
      },
    ],
  },

  /* ── Vracení GST ── */
  {
    slug: "zadne-vraceni-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Žádné vracení GST",
    title: "Vracení GST turistům na Novém Zélandu? Neexistuje — co funguje místo toho",
    description: `Nový Zéland návštěvníkům GST nevrací. ${F.gstRate} se lze vyhnout jen při nákupu: duty-free, zaslání do zahraničí nebo vyzvednutí za bezpečnostní kontrolou.`,
    related: ["penize-a-spropitne", "tekutiny-prirucni-zavazadlo", "prijezdove-prohlaseni"],
    blocks: [
      {
        p: `Mnoho zemí vrací odjíždějícím návštěvníkům daň z přidané hodnoty. Nový Zéland ne. Novozélandská celní správa to říká jednoznačně: za zboží zakoupené na Novém Zélandu se GST nevrací. Na letišti není žádná přepážka pro vracení daně ani formulář, který by šlo podat později.`,
      },
      { h2: "Jak nakoupit bez GST" },
      {
        p: `GST se lze vyhnout jen tehdy, pokud to vyřešíte už při nákupu. Celní správa uvádí tři možnosti:`,
      },
      {
        ul: [
          `Nakoupit v obchodě duty-free.`,
          `Nechat prodejce zaslat zboží do zahraničí.`,
          `Nechat prodejce doručit zboží do zabezpečeného prostoru — například na výdejní místo v mezinárodním terminálu za celní a bezpečnostní kontrolou —, kde si ho při odletu vyzvednete.`,
        ],
      },
      {
        p: `Daňový úřad Inland Revenue považuje takové prodeje za osvobozené od GST (zero-rated): prodejce zboží odešle do zahraničí nebo ho pošle na letiště, kde si ho při odletu vyzvednete. Před zaplacením se zeptejte, zda obchod tuto možnost nabízí — ne každý prodejce ji poskytuje.`,
      },
      {
        note: `Zboží zakoupené tímto způsobem opouští Nový Zéland spolu s vámi nebo je odesláno do zahraničí. V domovské zemi pak může podléhat clu nebo daním podle tamních limitů.`,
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
        q: "Mohu si nechat vrátit GST na letišti v Aucklandu?",
        a: "Ne. Nový Zéland nemá pro návštěvníky žádný systém vracení GST. GST se lze vyhnout jen při nákupu — v obchodech duty-free, zasláním zboží prodejcem nebo doručením do zabezpečeného prostoru letiště.",
      },
      {
        q: "Je cena v obchodě duty-free už bez GST?",
        a: "Prodeje obchodů duty-free odlétajícím mezinárodním cestujícím jsou osvobozeny od GST (zero-rated) — proto se tam prodává bez GST.",
      },
    ],
  },

  /* ── Telefon ── */
  {
    slug: "telefon-a-sim-karta",
    enSlug: "phones-and-sim-cards",
    nav: "Telefon a SIM karta",
    title: "Mobilní telefon na Novém Zélandu: SIM karta, pokrytí a Wi-Fi",
    description: `Pro místní síť potřebujete novozélandskou SIM kartu. Ve městech dobré pokrytí, na venkově mezery. ${F.emergencyNumber} je zdarma i bez kreditu.`,
    related: ["tisnova-volani-a-bezpecnost", "rizeni-auta", "zasuvky-a-elektrina"],
    blocks: [
      {
        p: `Rada Tourism New Zealand je jednoduchá: kdo chce se zahraničním telefonem volat a používat mobilní data v novozélandské síti, koupí si SIM kartu u některého z místních operátorů — doporučuje se předplacený tarif.`,
      },
      { h2: "Před nákupem" },
      {
        ul: [
          `Pokud chcete místo toho využívat roaming s českou SIM kartou, zjistěte si před cestou cenu u svého operátora — ceny roamingu stanovuje on, nikoli Nový Zéland.`,
          `Předplacené balíčky se liší hlavně objemem dat; nabídky porovnejte přímo na stránkách operátorů.`,
        ],
      },
      { h2: "Pokrytí signálem" },
      {
        p: `Větší města a obce mají silné mobilní pokrytí a je dostupná síť 5G. Mimo ně se pokrytí výrazně liší. V některých venkovských a odlehlých oblastech není signál vůbec. V divočině nespoléhejte na to, že si mobilem přivoláte pomoc.`,
      },
      { h2: "Wi-Fi zdarma" },
      {
        p: `Velká letiště a některá regionální letiště nabízejí v terminálech bezplatnou Wi-Fi, stejně jako veřejné knihovny po celé zemi.`,
      },
      { h2: "Tísňová volání" },
      {
        p: `Volání na ${F.emergencyNumber} je zdarma a z mobilu funguje i bez kreditu. Kdo na Novém Zélandu vytočí z mobilu 112, bude rovněž přepojen na ${F.emergencyNumber}.`,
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
        q: "Funguje na Novém Zélandu číslo 112?",
        a: `Ano. Podle novozélandské policie je volání na 112 z mobilu na Novém Zélandu přepojeno na ${F.emergencyNumber}.`,
      },
      {
        q: "Budu mít na turistických trasách signál?",
        a: "Často ne. V některých venkovských a odlehlých oblastech není pokrytí. Do divočiny si vezměte nouzový lokátor (Personal Locator Beacon), místo abyste spoléhali na telefon.",
      },
    ],
  },

  /* ── Zásuvky ── */
  {
    slug: "zasuvky-a-elektrina",
    enSlug: "power-plugs",
    nav: "Zásuvky a elektřina",
    title: `Zásuvky na Novém Zélandu: typ I, ${F.voltage} ${F.frequency} — potřebujete adaptér`,
    description: `Nový Zéland používá zástrčky typu I se dvěma šikmými plochými kolíky, síť ${F.voltage}, ${F.frequency}. Zástrčky z Česka potřebují adaptér.`,
    related: ["telefon-a-sim-karta", "penize-a-spropitne", "co-je-nzeta"],
    blocks: [
      {
        p: `Na Novém Zélandu se používá zástrčka typu I — stejná jako v Austrálii a na mnoha tichomořských ostrovech. Má tři ploché kolíky: dva šikmé jako obrácené V a jeden svislý pod nimi. Síťové napětí je ${F.voltage} při ${F.frequency}.`,
      },
      { h2: "Adaptér, nebo měnič napětí?" },
      {
        ul: [
          `Adaptér přizpůsobí jen tvar zástrčky. Potřebujete ho, pokud vaše zařízení nemá zástrčku typu I — evropské zástrčky, včetně těch používaných v Česku, se do novozélandských zásuvek nevejdou.`,
          `Měnič napětí (transformátor) mění napětí. Potřebujete ho jen tehdy, pokud vaše zařízení není určeno pro novozélandské napětí.`,
          `Podívejte se na typový štítek zařízení nebo nabíječky: Tourism New Zealand doporučuje ověřit, zda je na něm jednoznačně uvedeno, že je bezpečné pro provoz až do 240 voltů.`,
          `Pokud ne — například u některých zařízení pro země s nižším napětím, jako jsou USA, Kanada nebo Japonsko —, potřebujete navíc měnič napětí.`,
        ],
      },
      {
        note: `V mnoha koupelnách hotelů a motelů je zásuvka 110 V. Je určena pouze pro elektrické holicí strojky (dimenzována na 20 wattů) — nic jiného do ní nezapojujte.`,
      },
      {
        p: `Elektrospotřebiče prodávané na Novém Zélandu musejí být určeny pro běžnou síť ${F.voltage} ${F.frequency} a odpovídajícím způsobem označeny.`,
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
        q: "Hodí se české zástrčky na Novém Zélandu?",
        a: "Ne. Evropské zástrčky, včetně českých, potřebují pro novozélandské zásuvky typu I adaptér.",
      },
      {
        q: "Funguje australská zástrčka na Novém Zélandu?",
        a: "Ano. Obě země používají zástrčku typu I.",
      },
    ],
  },

  /* ── Svátky ── */
  {
    slug: "svatky",
    enSlug: "public-holidays",
    nav: "Svátky 2026–2027",
    title: "Státní svátky na Novém Zélandu 2026 a 2027 (a kdy jsou obchody zavřené)",
    description:
      "Oficiální státní svátky na Novém Zélandu v letech 2026 a 2027, regionální Anniversary Days a tři a půl dne, kdy mají zavřeno téměř všechny obchody.",
    related: ["delka-pobytu", "penize-a-spropitne", "rizeni-auta"],
    blocks: [
      {
        p: `Následující data jsou státní svátky zveřejněné úřadem Employment New Zealand. Pokud svátek připadne na víkend, často se přesouvá na následující pondělí („Mondayisation“).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Nový rok (New Year's Day) — čtvrtek 1. ledna; den po Novém roce — pátek 2. ledna`,
          `Waitangi Day — pátek 6. února`,
          `Velký pátek — 3. dubna; Velikonoční pondělí — 6. dubna`,
          `Anzac Day — sobota 25. dubna (pro většinu zaměstnanců pondělí 27. dubna)`,
          `King's Birthday (narozeniny krále) — pondělí 1. června`,
          `Matariki — pátek 10. července`,
          `Labour Day — pondělí 26. října`,
          `1. svátek vánoční (Christmas Day) — pátek 25. prosince; Boxing Day — sobota 26. prosince (pro většinu zaměstnanců pondělí 28. prosince)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Nový rok — pátek 1. ledna; den po Novém roce — sobota 2. ledna (pondělí 4. ledna)`,
          `Waitangi Day — sobota 6. února (pondělí 8. února)`,
          `Velký pátek — 26. března; Velikonoční pondělí — 29. března`,
          `Anzac Day — neděle 25. dubna (pondělí 26. dubna)`,
          `King's Birthday — pondělí 7. června`,
          `Matariki — pátek 25. června`,
          `Labour Day — pondělí 25. října`,
          `1. svátek vánoční — sobota 25. prosince (pondělí 27. prosince); Boxing Day — neděle 26. prosince (úterý 28. prosince)`,
        ],
      },
      {
        note: `V tabulce Employment New Zealand pro rok 2027 je Anzac Day uveden jako „Saturday 25 April“. Dne 25. dubna 2027 je však neděle; volné pondělí 26. dubna se tím nemění.`,
      },
      { h2: "Regionální Anniversary Days" },
      {
        p: `Každý region má navíc vlastní výroční den (Anniversary Day), obvykle v pondělí nejbližší historickému datu. Příklady:`,
      },
      {
        ul: [
          `Wellington — pondělí 19. ledna 2026 / pondělí 25. ledna 2027`,
          `Auckland — pondělí 26. ledna 2026 / pondělí 1. února 2027`,
          `Otago — pondělí 23. března 2026 / pondělí 22. března 2027`,
          `Canterbury — pátek 13. listopadu 2026 / pátek 12. listopadu 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand upozorňuje, že regionální seznam může obsahovat chyby a nejspolehlivějším zdrojem je místní samospráva (council).`,
      },
      { h2: "Kdy mají zavřeno téměř všechny obchody" },
      {
        ul: [
          `1. svátek vánoční`,
          `Velký pátek`,
          `Velikonoční neděle (není státní svátek, ale obchody mají zavřeno — některé councils místně otevření povolují)`,
          `Anzac Day do 13 hodin`,
        ],
      },
      {
        p: `I v tyto dny smějí mít některé obchody otevřeno, například ty s potravinami a nápoji nebo s hotovými jídly. Určitá turistická místa, jako Queenstown a Taupō, mají výjimky.`,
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
        q: "Kdy je Matariki?",
        a: "V pátek 10. července 2026 a v pátek 25. června 2027.",
      },
      {
        q: "Mají obchody na Novém Zélandu o Vánocích otevřeno?",
        a: "Téměř všechny obchody musejí mít zavřeno na 1. svátek vánoční, na Velký pátek, na Velikonoční neděli a dopoledne na Anzac Day. Výjimky platí například pro potraviny a nápoje a v některých turistických místech.",
      },
    ],
  },

  /* ── Tísňová volání ── */
  {
    slug: "tisnova-volani-a-bezpecnost",
    enSlug: "emergency-and-safety",
    nav: "Tísňová volání a bezpečnost",
    title: `Tísňová čísla na Novém Zélandu: ${F.emergencyNumber}, ${F.policeNonEmergency} a bezpečnost v přírodě`,
    description: `${F.emergencyNumber} pro policii, hasiče a záchranku, ${F.policeNonEmergency} pro policii v neakutních případech. Co dělat při zemětřesení, tsunami a před túrou.`,
    related: ["zdravotni-pece", "telefon-a-sim-karta", "rizeni-auta"],
    blocks: [
      { h2: "Důležitá čísla" },
      {
        ul: [
          `${F.emergencyNumber} — policie, hasiči nebo záchranná služba. Zdarma, funguje i z mobilu bez kreditu. Volání na 112 z mobilu je rovněž přepojeno na ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — policie v neakutních případech, nepřetržitě (nebo nahlášení online).`,
          `${F.roadIncidentMobile} — naléhavé, ale život neohrožující události v silničním provozu, zdarma z mobilu (ne z pevné linky).`,
          `Healthline ${F.healthline} — bezplatné zdravotní poradenství nepřetržitě, s tlumočníky.`,
        ],
      },
      {
        p: `Pokud si nejste jisti, zda jde o skutečný tísňový případ, a máte obavy, novozélandská policie radí: zavolejte na ${F.emergencyNumber} a zeptejte se na operačním středisku.`,
      },
      { h2: "Zemětřesení: Drop, Cover, Hold" },
      {
        p: `Celý Nový Zéland je ohrožen zemětřesením. Když se země otřásá: klekněte na ruce a kolena, chraňte si hlavu a krk (pod pevným stolem, pokud je jen pár kroků od vás) a držte se, dokud otřesy neustanou. Neutíkejte ven a nestavte se do dveří.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Zasaženo může být kterékoli pobřeží. Pokud jste v blízkosti pobřeží a zemětřesení trvá déle než minutu nebo se při něm těžko stojí na nohou, okamžitě se přesuňte do vyšších poloh nebo co nejdále do vnitrozemí — pokud možno pěšky nebo na kole. Nečekejte na oficiální varování a nikdy se nechoďte na tsunami dívat.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Úřady mohou posílat varování na mobilní telefony v zasažené oblasti. Zpráva přichází s hlasitým signálem; přerušte, co právě děláte, a řiďte se pokyny. Registrace není nutná. Varování dokáže přijímat většina telefonů zakoupených po roce 2017.`,
      },
      { h2: "Před túrou" },
      {
        ul: [
          `Vyberte si trasu odpovídající vaší kondici a zkušenostem a zkontrolujte počasí — v horách se rychle mění.`,
          `Zabalte si teplé oblečení a jídlo navíc.`,
          `Nechte své plány u důvěryhodné osoby, včetně času, kdy má vyhlásit poplach, pokud se nevrátíte.`,
          `Vezměte si prostředek, jak přivolat pomoc. Mobilní signál je nespolehlivý; nouzový lokátor (Personal Locator Beacon, PLB) funguje i tam, kde telefony selhávají. PLB si lze půjčit mimo jiné v několika návštěvnických centrech Department of Conservation.`,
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
        q: "Jaké je tísňové číslo na Novém Zélandu?",
        a: `${F.emergencyNumber}. Platí pro policii, hasiče i záchrannou službu, je zdarma a z mobilu funguje i bez kreditu. Volání na 112 z mobilu je přepojeno na ${F.emergencyNumber}.`,
      },
      {
        q: "Co mám dělat, když na pláži ucítím silné zemětřesení?",
        a: "Drop, Cover, Hold, dokud otřesy neustanou — pak okamžitě do vyšších poloh nebo do vnitrozemí. Dlouhé nebo silné zemětřesení je samo o sobě varováním před tsunami.",
      },
    ],
  },

  /* ── Zdraví ── */
  {
    slug: "zdravotni-pece",
    enSlug: "healthcare-for-visitors",
    nav: "Zdraví a ACC",
    title: "Zdravotní péče na Novém Zélandu pro návštěvníky: ACC, náklady, pojištění",
    description:
      "ACC může krýt úrazy návštěvníků, ale ne nemoci. Dohody o zdravotní péči existují jen se Spojeným královstvím a Austrálií, ne s Českem.",
    related: ["tisnova-volani-a-bezpecnost", "telefon-a-sim-karta", "delka-pobytu"],
    blocks: [
      {
        p: `Veřejný zdravotní systém na Novém Zélandu není pro většinu návštěvníků zdarma. Co zaplatíte, závisí na dvou samostatných otázkách: zda jste se zranili při úrazu a zda máte nárok na péči hrazenou z veřejných prostředků.`,
      },
      { h2: "Úrazy: ACC" },
      {
        p: `Nový Zéland má úrazové pojištění bez ohledu na zavinění, které provozuje Accident Compensation Corporation (ACC). Může uhradit léčbu úrazů bez ohledu na status pobytu — tedy i u návštěvníků. O podání žádosti rozhoduje váš lékař nebo nemocnice; formulář žádosti vyplníte během ošetření a ACC musí žádost přijmout, než začne platit.`,
      },
      {
        note: `ACC se vztahuje na zranění způsobená úrazem. Není to zdravotní pojištění: nemoc není úraz a ani u zranění ACC nehradí vše. Podle vlády možná budete muset část nákladů uhradit sami.`,
      },
      { h2: "Nemoc: zpravidla platíte sami" },
      {
        p: `Návštěvníci bez nároku na péči hrazenou z veřejných prostředků mohou veřejné služby přesto využít, ale obvykle je musejí zaplatit. Praktičtí lékaři (GPs) jsou soukromé podniky, své poplatky si stanovují sami a od nezapsaných pacientů obvykle účtují vyšší sazbu („casual rate“). Zapsat se mohou jen lidé s nárokem na péči hrazenou z veřejných prostředků. Na cenu se zeptejte před návštěvou.`,
      },
      { h2: "Dohody jen se Spojeným královstvím a Austrálií" },
      {
        ul: [
          `Spojené království: Britští občané s obvyklým bydlištěm ve Spojeném království dostanou včasné ošetření potíží, které vznikly nebo se zhoršily po příjezdu, za stejných podmínek jako Novozélanďané. Britští držitelé trvalého pobytu bez občanství nejsou zahrnuti.`,
          `Austrálie: Australané na dočasné návštěvě dostanou bezprostředně nutné ošetření, včetně nemocniční péče a dotovaných léků — ale ne dotované návštěvy praktického lékaře ani bezplatný převoz záchrannou službou.`,
          `S žádnou jinou zemí dohoda neexistuje — ani s Českou republikou.`,
        ],
      },
      {
        p: `Health New Zealand upozorňuje, že žádná z obou dohod nekryje vše a že od 1. prosince 2026 se mění okruh osob s nárokem na zdravotní služby hrazené z veřejných prostředků.`,
      },
      { h2: "Cestovní pojištění" },
      {
        p: `Novozélandská vláda návštěvníkům důrazně doporučuje komplexní cestovní pojištění s plným krytím léčebných výloh — zejména pokud nemáte nárok na péči hrazenou z veřejných prostředků. Protože s Českou republikou žádná dohoda neexistuje, týká se to přímo cestujících s českým pasem.`,
      },
      { h2: "Kde získat pomoc" },
      {
        ul: [
          `Tísňová situace: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — bezplatné poradenství nepřetržitě, k dispozici tlumočníci. Doporučí vám také pohotovost praktického lékaře nebo lékárnu.`,
          `Zásahy záchranné služby jsou v regionu Wellington zdarma; jinde St John za některé zásahy účtuje poplatky.`,
          `Ve větších městech jsou lékárny s pohotovostní službou.`,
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
        q: "Platí ACC i za turisty?",
        a: "ACC může uhradit léčbu úrazů bez ohledu na status pobytu, jakmile žádost přijme. Nemoci ACC nekryje a část nákladů možná budete muset zaplatit sami.",
      },
      {
        q: "Je léčba pro návštěvníky z Česka zdarma?",
        a: "Ne. Nový Zéland má dohody o zdravotní péči jen se Spojeným královstvím a Austrálií. Ostatní návštěvníci zpravidla platí sami — proto vláda doporučuje cestovní pojištění s plným krytím léčebných výloh.",
      },
    ],
  },

  /* ── Řízení auta ── */
  {
    slug: "rizeni-auta",
    enSlug: "driving-in-new-zealand",
    nav: "Řízení auta na Novém Zélandu",
    title: "Řízení auta na Novém Zélandu se zahraničním řidičským průkazem: co návštěvníci potřebují",
    description:
      "Jízda vlevo, řidičský průkaz vždy u sebe, bez angličtiny navíc překlad nebo mezinárodní průkaz. Limity alkoholu a změna v listopadu 2026.",
    related: ["tisnova-volani-a-bezpecnost", "delka-pobytu", "tabak-a-alkohol", "telefon-a-sim-karta"],
    blocks: [
      {
        p: `Návštěvníci smějí na Novém Zélandu řídit se zahraničním řidičským průkazem, pokud je aktuální a platný a pokud vám na Novém Zélandu nebylo řidičské oprávnění odebráno ani pozastaveno. S NZeTA to nesouvisí — nenahrazuje řidičský průkaz ani ho neomezuje.`,
      },
      { h2: "Jak dlouho platí zahraniční řidičský průkaz" },
      {
        ul: [
          `Do 31. října 2026: se zahraničním průkazem na osobní automobil až 18 měsíců od posledního vstupu, s průkazem na motocykl nebo nákladní vozidlo 12 měsíců.`,
          `Od 1. listopadu 2026: u průkazů na osobní automobil se lhůta zkracuje na 12 měsíců ode dne posledního vstupu.`,
          `Pokud jste přicestovali mezi 1. listopadem 2024 a 31. říjnem 2026, platí pro vás nadále lhůta 18 měsíců.`,
        ],
      },
      {
        p: `S českým pasem můžete jako návštěvník zůstat až ${F.stayMonths} měsíce při jednom vstupu (${F.stayUkMonths} měsíců platí jen pro britské pasy). Tyto lhůty tedy hrají roli jen tehdy, pokud s jiným vízem zůstáváte výrazně déle.`,
      },
      { h2: "Pokud váš řidičský průkaz není v angličtině" },
      {
        p: `Pak potřebujete navíc přesný anglický překlad nebo mezinárodní řidičský průkaz (IDP) — a vždy také originál řidičského průkazu. Překlad musí pocházet od překladatelské služby schválené NZ Transport Agency (NZTA), od velvyslanectví, konzulátu nebo vysokého komisařství (High Commission), nebo od úřadu, který váš řidičský průkaz vydal. IDP vydaný podle úmluvy OSN o silničním provozu se uznává jako překlad; u průkazů na osobní automobil smí být platný nebo nejvýše šest měsíců po skončení platnosti.`,
      },
      {
        note: `Zda se český řidičský průkaz považuje za „v angličtině“, novozélandské úřady výslovně neuvádějí. Pravidlo zní pouze: pokud není v angličtině, patří k němu uznaný překlad nebo IDP a originál. Pokud si chcete pronajmout auto, NZTA doporučuje ještě před uzavřením smlouvy ověřit u půjčovny, zda váš řidičský průkaz pro dané vozidlo vyhovuje. Minimální věk a další podmínky si stanovuje každá firma sama.`,
      },
      { h2: "Pravidla, která návštěvníky často překvapí" },
      {
        ul: [
          `Jezděte vlevo — a na každé křižovatce i při vjezdu na silnici se držte vlevo.`,
          `U značky Stop úplně zastavte a pak dejte přednost veškerému provozu. Na kruhovém objezdu jezděte ve směru hodinových ručiček a dávejte přednost vozidlům zprava.`,
          `Na jednopruhových mostech ukazuje malá červená šipka na značce, který směr musí čekat.`,
          `Plná žlutá čára na vaší straně středové čáry znamená zákaz předjíždění.`,
          `Všichni ve vozidle musejí být připoutáni; děti mladší 7 let potřebují schválenou dětskou autosedačku.`,
          `Držet telefon v ruce při řízení je zakázáno — pokuta NZ$150 a 20 trestných bodů.`,
          `Rychlosti se uvádějí v km/h a jsou na značkách. Vozidla nad 3 500 kg nebo s přívěsem (včetně obytného přívěsu) smějí jet nejvýše 90 km/h, i tam, kde je povoleno 100.`,
        ],
      },
      { h2: "Alkohol, drogy a překročení rychlosti" },
      {
        ul: [
          `Řidiči od 20 let: limit 250 mikrogramů alkoholu na litr vydechovaného vzduchu (50 mg na 100 ml krve).`,
          `Řidiči mladší 20 let: limit je nulový.`,
          `Policie smí kdykoli provádět dechové zkoušky na alkohol a testy slin na drogy.`,
          `Pokuty za překročení rychlosti se pohybují od NZ$30 (o méně než 10 km/h) do NZ$630 (o 50 km/h); při překročení o více než 40 km/h hrozí navíc zákaz řízení na 28 dní.`,
        ],
      },
      {
        p: `Pokud vás chce policie zastavit, jede za vámi s červenými a modrými světly a sirénou. Co nejdříve bezpečně zastavte u okraje silnice a počkejte ve voze. Naléhavé, ale život neohrožující události v silničním provozu hlaste z mobilu na čísle ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA vydává pro návštěvníky brožuru „Driving in New Zealand“ v mnoha jazycích a celý New Zealand Road Code je k dispozici online.`,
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
        q: "Mohu na Novém Zélandu řídit s českým řidičským průkazem?",
        a: "Ano, pokud je aktuální a platný. Pokud není v angličtině, mějte u sebe spolu s originálem uznaný anglický překlad nebo mezinárodní řidičský průkaz.",
      },
      {
        q: "Jaký limit alkoholu platí na Novém Zélandu?",
        a: "250 mikrogramů na litr vydechovaného vzduchu (50 mg na 100 ml krve) pro řidiče od 20 let, nula pro řidiče mladší 20 let.",
      },
      {
        q: "Na které straně silnice se jezdí?",
        a: "Vlevo. Na každé křižovatce i při vjezdu na silnici se držte vlevo.",
      },
    ],
  },

  /* ── Kouření a alkohol ── */
  {
    slug: "tabak-a-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Kouření, vapování a alkohol",
    title: "Kouření, vapování a alkohol na Novém Zélandu: pravidla",
    description:
      "Alkohol, tabák a vapy od 18 let, jako doklad pro návštěvníky slouží cestovní pas. V barech uvnitř zákaz kouření, k tomu místní zákazy alkoholu.",
    related: ["rizeni-auta", "svatky", "prijezdove-prohlaseni"],
    blocks: [
      { h2: "Nákup alkoholu: od 18 let, s cestovním pasem" },
      {
        p: `Zákonná minimální věková hranice pro nákup je 18 let. Kdo vypadá na 25 let nebo mladší, může být požádán o doklad o věku. Uznávají se pouze cestovní pas, novozélandský řidičský průkaz nebo karta Kiwi Access Card. Zahraniční řidičský průkaz na seznamu není — pokud si chcete dát něco k pití, vezměte si s sebou pas.`,
      },
      {
        ul: [
          `Bary, hospody a kluby musejí zavírat nejpozději ve 4 hodiny ráno; supermarkety a obchody s lihovinami prodávají alkohol mezi 7. a 23. hodinou (councils mohou stanovit jiné časy).`,
          `Opilým osobám se nesmí nalévat ani je nelze vpustit do podniků s licencí.`,
          `Kdo použije padělaný doklad o věku, riskuje pokutu NZ$250.`,
          `Osobám mladším 18 let smějí alkohol podávat jen rodiče nebo zákonní zástupci, případně jiné osoby s jejich výslovným souhlasem.`,
        ],
      },
      { h2: "Zóny se zákazem alkoholu" },
      {
        p: `Ve většině měst platí zákazy alkoholu na určitých veřejných místech, například v centru nebo v okolí stadionů. Kdo tam pije nebo má u sebe otevřenou nádobu, riskuje pokutu NZ$250 nebo zatčení — a zóna se zákazem může zahrnovat i parkoviště, nejen ulice a parky. Pokutu může přinést i pití ve veřejné dopravě, včetně taxíků.`,
      },
      {
        p: `Každá council si své zóny a časy stanovuje sama. Například v Hamiltonu je pití na veřejnosti v centru zakázáno nepřetržitě, na všech ostatních veřejných místech od 22 do 6 hodin. Informace najdete na webu council města, ve kterém se nacházíte.`,
      },
      { h2: "Kouření a vapování" },
      {
        ul: [
          `Kouření a vapování je vždy zakázáno ve vnitřních prostorách pracovišť, podniků s licencí a některých uzavřených veřejných prostor — bary, restaurace, kavárny, kasina a kluby jsou uvnitř nekuřácké od roku 2004.`,
          `Na celém pozemku škol a dětských zařízení je obojí zakázáno, uvnitř i venku.`,
          `Kouření a vapování v autě s dětmi na palubě je zakázáno.`,
          `Mnoho councils má nekuřácké parky, dětská hřiště nebo akce.`,
          `Tabák a výrobky pro vapování si můžete koupit až od 18 let.`,
        ],
      },
      {
        p: `Jednorázové vapy se od 17. června 2025 nesmějí prodávat. Zákon o „nekuřácké generaci“, který by zakázal prodej tabáku všem od určitého ročníku narození, nikdy nevstoupil v platnost; v roce 2024 byl zrušen, takže minimální věk zůstává 18 let.`,
      },
      { h2: "Vlastní dovoz" },
      {
        p: `Cestující od ${F.customsAlcoholAgeMin} let smějí bez cla dovézt až ${F.customsWineBeerLitres} litrů vína nebo piva, ${F.customsSpiritsBottles} lahve lihovin nebo likéru (každou do 1,125 litru) a ${F.customsCigarettes} cigaret nebo 50 g tabákových výrobků. Co tyto limity překračuje, je nutné deklarovat.`,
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
        q: "Od kolika let se na Novém Zélandu prodává alkohol?",
        a: "Zákonná minimální věková hranice pro nákup je 18 let. Osobám mladším 18 let smějí alkohol podávat jen rodiče nebo zákonní zástupci, případně jiné osoby s jejich souhlasem.",
      },
      {
        q: "Mohu v baru použít český řidičský průkaz jako doklad totožnosti?",
        a: "Ne. Jako doklad o věku platí pouze cestovní pas, novozélandský řidičský průkaz nebo karta Kiwi Access Card.",
      },
      {
        q: "Smím kouřit na terase restaurace?",
        a: "Zákon zakazuje kouření a vapování ve vnitřních prostorách. Venku je to podle zákona povoleno, ale podnik to může zakázat i tam a některé councils mají nekuřácké venkovní prostory.",
      },
    ],
  },

  /* ── 2026-11-15 doplněno (anglicky major-airports / public-transport, ověřeno 15. listopadu 2026).
        Stejně jako v anglické verzi neuvádět vybavení letiště Auckland, SkyBus, jízdné AirportLink
        ani výši jízdného v Christchurchi a Queenstownu (neověřeno). ── */
  {
    slug: "letiste-noveho-zelandu",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Mezinárodní letiště",
    title: "Mezinárodní letiště Nového Zélandu: Auckland, Wellington, Christchurch a Queenstown",
    description:
      "Čtyři letiště s branami eGate celní správy, co se děje po příletu a jak se z každého letiště dostanete veřejnou dopravou do města.",
    related: ["verejna-doprava", "egate-novy-zeland", "prijezdove-prohlaseni", "biologicka-bezpecnost"],
    blocks: [
      {
        p: `New Zealand Customs provozuje brány eGate na čtyřech letištích — v Aucklandu, Wellingtonu, Christchurchi a Queenstownu —, a to pro přilétající i odlétající cestující. Z těchto čtyř odbavuje tranzitní cestující pouze Auckland.`,
      },
      { h2: "Po příletu" },
      {
        ul: [
          `Vyplňte New Zealand Traveller Declaration (NZTD) dříve, než dojdete k pasové kontrole. Podle celní správy se automaticky zkontroluje, když naskenujete pas v bráně eGate nebo když váš pas kontroluje hraniční úředník; nic tisknout nemusíte.`,
          `Celní správa upozorňuje, že celní kontrola, výdej zavazadel a kontrola biologické bezpečnosti mohou trvat déle než obvykle a fronty jsou časté.`,
          `Všechny mezinárodní přílety procházejí posouzením rizik z hlediska biologické bezpečnosti.`,
        ],
      },
      { h2: "Brány eGate se do září 2027 vyměňují" },
      {
        p: `Celní správa do září 2027 vyměňuje brány eGate v celé zemi a upozorňuje, že kvůli tomu může docházet k delšímu čekání než obvykle. Kdo v tomto období z Nového Zélandu odlétá, má si podle celní správy rozhodně vyhradit více času na odlet a celní odbavení.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport je jediné letiště, přes které můžete Novým Zélandem cestovat tranzitem, a tranzitní cestující musejí zůstat v tranzitním prostoru. Veřejnou dopravu mezi letištěm a městem provozuje Auckland Transport: oranžový autobus AirportLink odjíždí u mezinárodního terminálu ze zastávky A a u vnitrostátního terminálu ze zastávky B. Trasy a způsoby platby vysvětluje naše stránka o veřejné dopravě.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express jezdí sedm dní v týdnu mezi letištěm Wellington a hlavním nádražím (Wellington Railway Station).`,
          `Jízda trvá podle provozu přibližně 25–35 minut.`,
          `Terminál opusťte v přízemí dveřmi E a řiďte se značením k Airport Express.`,
          `Podle Wellington Airport si můžete kartu Snapper za NZ$10 koupit nebo dobít v kiosku Snapper v přízemí u dveří E (poblíž International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Autobusy odjíždějí na severním konci haly International Arrivals vedle hotelu Novotel (výstup dveřmi 9).`,
          `Linka 3 jezdí z letiště přes Avonhead a centrum města do Sumneru. Christchurch Airport ji popisuje jako pravidelný spoj každých 10 minut v pracovní dny a každých 15 minut o víkendu.`,
          `Linka 29 jezdí z letiště přes Fendalton do města, každých 30 minut sedm dní v týdnu.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Při mezinárodním příletu projdete nejprve pasovou kontrolou a poté si vyzvednete zavazadla.`,
          `Zastávky veřejných autobusů jsou před terminálem a jsou dobře značené; autobusy zastavují přibližně každých 15 minut poblíž příletové a odletové haly.`,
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
    slug: "verejna-doprava",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Veřejná doprava",
    title: "Veřejná doprava na Novém Zélandu: Auckland, Wellington, Christchurch a Queenstown",
    description:
      "Jak návštěvníci v jednotlivých městech platí za autobus a vlak, spoje z letiště, cenové stropy a trajekt Interislander — podle údajů dopravců.",
    related: ["letiste-noveho-zelandu", "rizeni-auta", "penize-a-spropitne", "telefon-a-sim-karta"],
    blocks: [
      {
        p: `Každý region provozuje vlastní veřejnou dopravu s vlastní kartou. V několika městech můžete platit bezkontaktně bankovní kartou, pravidla se však místo od místa liší. Níže uvádíme, co sdělují jednotliví provozovatelé.`,
      },
      { h2: "Auckland: z letiště do města" },
      {
        ul: [
          `Oranžový autobus AirportLink spojuje letiště Auckland se stanicí Puhinui Station a s autobusovým nádražím Manukau Bus Station.`,
          `Ze stanice Puhinui jezdí každých 10 minut od 4:30 do 0:40, sedm dní v týdnu.`,
          `Ze stanice Puhinui k mezinárodnímu terminálu to trvá 18 až 20 minut, k vnitrostátnímu terminálu 13 až 17 minut.`,
          `V Puhinui jezdí vlaky linek East West Line a South City Line do stanic Karanga-a-Hape, Te Waihorotiu a Waitematā.`,
          `Alternativně jezdí linka 38 mezi letištěm a Onehungou přes Māngere Town Centre; z Onehungy na letiště to trvá 30 až 35 minut.`,
          `Pokud kvůli stavebním pracím nejezdí vlaky, použijte náhradní autobusovou dopravu do Puhinui.`,
        ],
      },
      { h2: "Auckland: placení" },
      {
        p: `Auckland Transport přijímá kartu AT HOP, bezkontaktní debetní nebo kreditní karty (Visa, Mastercard, American Express, UnionPay) nebo chytrý telefon či chytré hodinky.`,
      },
      {
        ul: [
          `Karta AT HOP stojí při osobním nákupu NZ$5 (s dobitím alespoň NZ$1 při nákupu), v automatu NZ$25 včetně kreditu NZ$20. Prodává se na vnitrostátním i mezinárodním terminálu letiště Auckland.`,
          `Bezkontaktní platby se účtují za jízdné HOP pro dospělé.`,
          `Každá osoba se musí odbavit při nástupu i výstupu vlastní bezkontaktní kartou nebo vlastním zařízením; za jiné bezkontaktně platit nelze.`,
          `S kartou AT HOP zaplatíte během 7 dní nejvýše NZ$50. U bezkontaktní platby tento 7denní strop neplatí, místo něj platí denní strop NZ$20.`,
          `Při přestupu se musíte znovu odbavit do 30 minut od odbavení při výstupu a cestu dokončit do 4 hodin.`,
          `Fullers360 na Waiheke a turistické trajekty jsou z bezkontaktní platby vyňaty.`,
          `Papírové jízdenky existují jen pro vlaky a trajekty, ne pro autobusy.`,
          `Pokud vaše bezkontaktní jízdy za den přesáhnou NZ$35, mohou se na výpisu z účtu objevit jako 2 platby.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Airport Express (AX) společnosti Metlink jezdí sedm dní v týdnu každých 10–20 minut, s výjimkou prvních ranních a posledních večerních spojů.`,
          `Z nádraží Wellington na letiště to trvá přibližně 25–35 minut.`,
          `Platí se na palubě kartou Snapper, v hotovosti nebo bezkontaktně.`,
          `Dospělí: NZ$12,00 v hotovosti nebo bezkontaktně, NZ$9,23 s kartou Snapper. Děti: NZ$6,00 v hotovosti nebo bezkontaktně, NZ$4,62 s kartou Snapper.`,
          `Airport Express má vlastní bezkontaktní systém: při nástupu přiložte kartu jednou k terminálu v přední části autobusu; při výstupu se odbavovat nemusíte.`,
          `Slevy mimo špičku a bezplatné přestupy se na Airport Express nevztahují.`,
          `Na jednu kartu Snapper se může odbavit až 5 osob.`,
        ],
      },
      {
        p: `Metlink upozorňuje, že zahraniční obdoby karty SuperGold neopravňují k bezplatným jízdám mimo špičku.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Autobusy a trajekty Metro v Christchurchi, Selwynu a Waimakariri používají pro placení a jízdenky systém Motu Move.`,
          `Můžete platit bezkontaktně kreditní nebo debetní kartou, také přes Apple Pay a Google Pay — ale jen za jednu osobu na kartu nebo zařízení.`,
          `Pokud nejste v Christchurchi, můžete si karty Motu Move objednat online za NZ$10 za kartu s minimálním dobitím NZ$5.`,
          `Všechny způsoby platby Motu Move podporují cenové stropy a až dva bezplatné přestupy během 2 hodin.`,
        ],
      },
      {
        note: `Podle Christchurch Airport se karty Metrocard a hotovost v autobusech Metro zatím přijímají, ale 23. listopadu 2026 budou zrušeny. Od tohoto data už jízdy Metro kartou Metrocard ani v hotovosti nezaplatíte.`,
      },
      { h2: "Queenstown: Orbus a karta Bee Card" },
      {
        ul: [
          `Síť Orbus provozuje Otago Regional Council.`,
          `Registrovaná karta Bee Card nabízí nejnižší jízdné; na palubě se přijímá i hotovost.`,
          `Pro neregistrované karty platí jízdné pro dospělé.`,
          `Kartu Bee Card získáte online, v obchodě PaperPlus v letištním terminálu nebo v úředních hodinách v kanceláři Otago Regional Council ve Franktonu.`,
          `Kdo přestoupí do 45 minut se stejnou kartou Bee Card, má jeden přestup zdarma.`,
        ],
      },
      { h2: "Mezi ostrovy a vlakem" },
      {
        p: `Great Journeys New Zealand společnosti KiwiRail provozuje trajekt Interislander přes Cookův průliv mezi Wellingtonem a Pictonem — plavbu dlouhou 93 kilometrů, která trvá tři a půl hodiny — a tři železniční trasy: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) a Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Jízdné, jízdní řády a změny zveřejňuje každý provozovatel sám. Pro den své cesty si ověřte informace na stránkách příslušného provozovatele.`,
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

export const CS_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
