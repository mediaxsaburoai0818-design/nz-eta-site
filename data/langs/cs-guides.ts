import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Česká verze průvodců (2026-12-19) podle modelu de-guides.ts.
 * Čtenáři: držitelé českého pasu — Česká republika je bez podmínek na seznamu zemí
 * s bezvízovým stykem (NZeTA, bez víza) a na seznamu eGate (zdroj: nzeta-eligibility.md).
 * ⚠️ Čísla se berou z F (data/facts.ts). Nevpisovat je do textu ručně.
 * ⚠️ Pobyt: 3 měsíce na jeden vstup (6 měsíců platí jen pro britské pasy).
 * ⚠️ Stránky převzaté z anglického pages-guides.ts (caste-chyby / aplikace-nzeta / oficialni-web / novinky)
 *    neuvádějí částku NZ$23 (web) ani výši IVL, stejně jako anglická verze.
 */

/* Datum ověření stránek z pages-guides.ts (= "15 November 2026") */
const CHECKED = "15. listopadu 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Změnit, pokud se změní F */
const DECISION = "72 hodin";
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

export const csGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "potrebne-doklady",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Potřebné doklady",
    title: "Co budete potřebovat k žádosti o NZeTA",
    description:
      "Platný cestovní pas, fotografii obličeje, e-mailovou adresu a platební kartu. Jaké požadavky musí splňovat fotografie a na co se formulář ještě ptá.",
    related: ["jak-podat-zadost", "platnost-pasu", "deti-a-kojenci", "doba-vyrizeni"],
    blocks: [
      { p: `Žádost o NZeTA je krátká. Většině cestujících stačí mít připravené čtyři věci uvedené níže.` },
      {
        p: `Česká republika je na oficiálním seznamu zemí a území s bezvízovým stykem uvedena bez jakýchkoli podmínek. S českým pasem tedy žádáte o NZeTA, nikoli o vízum.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Čtyři nejdůležitější věci" },
      {
        ul: [
          `Cestovní pas platný po dobu vaší cesty — povolení je k němu vázáno.`,
          `Fotografii obličeje, která se pořizuje přímo během podávání žádosti.`,
          `E-mailovou adresu, ke které budete mít přístup i na cestách.`,
          `Kreditní nebo debetní kartu k zaplacení.`,
        ],
      },
      { h2: "K fotografii" },
      {
        p: `Aplikace pořídí fotografii přímo. Dívejte se rovně do fotoaparátu, zajistěte rovnoměrné osvětlení, sundejte si klobouk i sluneční brýle a dbejte na klidné pozadí. Vyhněte se především stínům na obličeji.`,
      },
      { h2: "Otázky, na které musíte odpovědět" },
      {
        ul: [
          `Záznamy v rejstříku trestů, a to i v případě, že trest je již dávno minulostí.`,
          `Zda jste byli z některé země vyhoštěni nebo vám byl zakázán vstup.`,
          `Účel cesty a — u cestujících na výletních lodích — název lodi.`,
        ],
      },
      {
        note: `Odpovídejte pravdivě. Údaj, který je nutné prověřit, rozhodnutí zdrží. Nepravdivý údaj však může vést k zamítnutí a ovlivní i vaše budoucí žádosti.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "kontrola-stavu",
    enSlug: "status-check",
    added: ADDED,
    nav: "Kontrola stavu",
    title: "Jak zkontrolovat stav vaší NZeTA",
    description:
      "Kam se zasílá potvrzení, jak ověřit již vydanou NZeTA a co dělat, když e-mail nepřijde.",
    related: ["doba-vyrizeni", "oficialni-web", "platnost", "nzeta-zamitnuta"],
    blocks: [
      {
        p: `Rozhodnutí přijde e-mailem na adresu, kterou jste uvedli v žádosti. Nic nemusíte tisknout — povolení je elektronicky propojeno s vaším cestovním pasem.`,
      },
      { h2: "Pokud e-mail nepřišel" },
      {
        ul: [
          `Nejprve se podívejte do složky nevyžádané pošty nebo do složky s reklamními sděleními.`,
          `Zkontrolujte, zda adresa zadaná v žádosti neobsahuje překlep.`,
          `Immigration New Zealand provozuje vlastní stránku pro ověření stavu: nzeta.immigration.govt.nz/check-status.`,
          `Než usoudíte, že se něco pokazilo, vyčkejte celou dobu vyřizování.`,
        ],
      },
      { h2: "Ověření starší NZeTA" },
      {
        p: `Pokud jste žádost podali před více než ${F.validYears} lety, platnost NZeTA již skončila. Nejste-li si jisti, zda je ta vaše stále platná, nejbezpečněji to ověříte oficiální cestou přes Immigration New Zealand — nikoli na stránkách třetích stran, které po vás chtějí číslo pasu.`,
      },
      {
        note: `Dávejte pozor, kam zadáváte údaje ze svého pasu. Skutečnými kanály jsou pouze immigration.govt.nz a oficiální aplikace.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "sest-mesicu-z-dvanacti",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} měsíců z 12`,
    title: `Pravidlo, které váš pobyt skutečně omezuje: ${F.stayMaxInTwelveMonths} měsíců během 12 měsíců`,
    description: `${F.stayMonths} měsíce na jeden vstup nejsou všechno: celkově smíte na Novém Zélandu strávit nejvýše ${F.stayMaxInTwelveMonths} měsíců během 12 měsíců, bez ohledu na počet cest.`,
    related: ["delka-pobytu", "odjezd-a-navrat", "prodlouzeni-pobytu", "nzeta-nebo-viza"],
    blocks: [
      {
        p: `Mnoho průvodců končí u věty „${F.stayMonths} měsíce na jeden vstup“. To je pravda, ale není to hranice, na které cestující ve skutečnosti narážejí. Immigration New Zealand omezuje i celkovou délku pobytu: během ${2 * F.stayMaxInTwelveMonths} měsíců smíte Nový Zéland navštívit nejvýše na ${F.stayMaxInTwelveMonths} měsíců.`,
      },
      { h2: "Proč existují dvě čísla" },
      {
        p: `Limit na jeden vstup určuje, jak dlouho smí trvat jednotlivý pobyt: s českým pasem ${F.stayMonths} měsíce (${F.stayUkMonths} měsíců platí výhradně pro britské pasy). Pravidlo „${F.stayMaxInTwelveMonths} měsíců během ${2 * F.stayMaxInTwelveMonths}“ určuje, jakou část roku smíte v zemi strávit celkem. Dodržet musíte oba limity současně.`,
      },
      { h2: "Co to znamená v praxi" },
      {
        ul: [
          `Dva samostatné pobyty po ${F.stayMonths} měsících v jednom roce vás dovedou na horní hranici ${F.stayMaxInTwelveMonths} měsíců.`,
          `Období je klouzavé, nejde o kalendářní rok — počítá se zpětně ode dne, kdy chcete vstoupit do země.`,
        ],
      },
      { h2: `Pokud jste svých ${F.stayMaxInTwelveMonths} měsíců již vyčerpali` },
      {
        p: `Immigration New Zealand je v tomto bodě jednoznačné: kdo již během 12 měsíců strávil na Novém Zélandu ${F.stayMaxInTwelveMonths} měsíců, musí před cestou požádat o návštěvnické vízum (Visitor Visa). Přicestovat s NZeTA pak není možné a rozhodnutí padne ještě předtím, než nastoupíte do letadla.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Schválená NZeTA toto pravidlo neruší. Umožňuje vám přicestovat; nepotvrzuje, že jste svůj limit ${F.stayMaxInTwelveMonths} měsíců ještě nevyčerpali.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "odjezd-a-navrat",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Odjezd a návrat",
    title: `Začnou vaše ${F.stayMonths} měsíce znovu, když na krátko vycestujete?`,
    description: `Výlet do Austrálie a zpět vám nové ${F.stayMonths} měsíce nepřinese. Co se počítá znovu, co ne a proč opakované vstupy vyvolávají otázky.`,
    related: ["sest-mesicu-z-dvanacti", "delka-pobytu", "prodlouzeni-pobytu", "platnost-pasu"],
    blocks: [
      {
        p: `U bezvízového vstupu na Nový Zéland jde o často nepochopený bod. Stručná odpověď zní: ne. Výlet do Austrálie nebo na některý z tichomořských ostrovů s následným návratem vám nové ${F.stayMonths} měsíce nezajistí.`,
      },
      { h2: "Co začíná znovu a co ne" },
      {
        ul: [
          `Lhůta na jeden vstup skutečně začíná znovu — každý nový vstup znamená nový pobyt v délce až ${F.stayMonths} měsíců.`,
          `Celkový limit nikoli — stále platí nejvýše ${F.stayMaxInTwelveMonths} měsíců během ${2 * F.stayMaxInTwelveMonths} měsíců.`,
          `Vaší NZeTA se to v žádném případě netýká: platí ${F.validYears} roky a pro více vstupů.`,
        ],
      },
      {
        p: `Vycestování tedy žádný nový čas nevytváří. Pouze rozdělí čas, který máte k dispozici, do více pobytů. Pokud jste vyčerpali 4 ze svých ${F.stayMaxInTwelveMonths} měsíců, zbývají vám po odjezdu a návratu ještě 2.`,
      },
      { h2: "Vzorec cestování je stejně důležitý jako výpočet" },
      {
        p: `Hraniční úředníci posuzují vaše cestování jako celek, nikoli každý vstup zvlášť. Kdo každé tři měsíce na tři dny vycestuje a zbytek roku tráví na Novém Zélandu, ve skutečnosti tam žije — bez ohledu na to, co říkají razítka. Počítejte s otázkami na vaše vazby na Českou republiku, na vaše zaměstnání a na to, jak dlouhý pobyt financujete.`,
      },
      { h2: "Co byste měli mít při opětovném vstupu u sebe" },
      {
        ul: [
          `Letenku do další destinace nebo zpáteční letenku.`,
          `Doklady o dostatku finančních prostředků — ${F.fundsPerMonth} na měsíc, nebo ${F.fundsPerMonthPrepaid} na měsíc, pokud je ubytování již zaplacené.`,
          `Něco, co dokládá, že se vrátíte: zaměstnání, nájemní smlouvu, zápis ke studiu, rodinné závazky.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Pokud vaše plány skutečně vyžadují více než ${F.stayMaxInTwelveMonths} měsíců v roce, požádejte před cestou o návštěvnické vízum, místo abyste spoléhali na opakované vstupy.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prodlouzeni-pobytu",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prodloužení pobytu",
    title: "Lze bezvízový pobyt na Novém Zélandu prodloužit?",
    description:
      "Samotnou NZeTA prodloužit nelze. Je však možné požádat o návštěvnické vízum přímo na Novém Zélandu — a přitom velmi záleží na načasování.",
    related: ["sest-mesicu-z-dvanacti", "delka-pobytu", "nzeta-nebo-viza", "lekarske-osetreni"],
    blocks: [
      {
        p: `NZeTA není vízum a nemá žádný postup prodloužení. Vaše povolení s platností ${F.validYears} roky se týká oprávnění nastoupit do letadla — nikoli oprávnění zůstat déle. Kdo chce zůstat déle, než umožňuje bezvízový pobyt, potřebuje jiný pobytový status: návštěvnické vízum (Visitor Visa).`,
      },
      { h2: "Požádejte dříve, než váš pobyt skončí" },
      {
        p: `Žádost podaná v době, kdy na Novém Zélandu ještě pobýváte legálně, se posuzuje zcela jinak než žádost podaná po uplynutí povoleného pobytu. Jakmile lhůtu překročíte, pobýváte v zemi nelegálně. To ovlivní vaše budoucí žádosti na Novém Zélandu a může mít následky i v jiných zemích. Nenechte datum uplynout, zatímco se teprve rozhodujete.`,
      },
      { h2: `Horní hranice ${F.stayMaxInTwelveMonths} měsíců platí i nadále` },
      {
        p: `I návštěvnické vízum podléhá celkovému limitu pro návštěvníky. Podle pravidel Immigration New Zealand smějí návštěvníci pobývat na Novém Zélandu nejvýše ${F.stayMaxInTwelveMonths} měsíců během ${2 * F.stayMaxInTwelveMonths} měsíců; delší pobyt je třeba zvlášť zdůvodnit.`,
      },
      { h2: "Co návštěvnické vízum vyžaduje, ale NZeTA ne" },
      {
        ul: [
          `Doklady o dostatku finančních prostředků na celé prodloužené období.`,
          `Důvod delšího pobytu, který odpovídá charakteru návštěvy.`,
          `Doklady o tom, že ze země opět vycestujete — vazby na vaši domovskou zemi.`,
          `V některých případech lékařské doklady nebo doklady o bezúhonnosti.`,
        ],
      },
      { h2: "Co vám prodloužení nepřinese" },
      {
        ul: [
          `Právo pracovat pro novozélandského zaměstnavatele.`,
          `Neomezené studium — jako návštěvník smíte studovat nejvýše ${F.studyMonthsInTwelveMonths} měsíce během ${2 * F.stayMaxInTwelveMonths} měsíců.`,
          `Právo k trvalému pobytu (Residence) ani cestu k němu.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Žádosti se podávají výhradně u Immigration New Zealand. Žádná třetí strana za vás pobyt prodloužit nemůže a žádná placená služba rozhodnutí neurychlí.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "platnost-pasu",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Platnost pasu",
    title: "Jak dlouho musí být váš pas platný pro cestu na Nový Zéland?",
    description: `Váš pas musí být platný ještě nejméně ${F.passportValidityMonths} měsíce po plánovaném odjezdu z Nového Zélandu — nikoli od příjezdu. Nový pas znamená, že NZeTA přestává platit.`,
    related: ["platnost", "dvoji-obcanstvi", "deti-a-kojenci", "delka-pobytu"],
    blocks: [
      {
        p: `Immigration New Zealand požaduje, aby byl váš cestovní pas platný ještě nejméně ${F.passportValidityMonths} měsíce po datu, kdy chcete Nový Zéland opustit. Čtěte to pozorně: počítá se od odjezdu, nikoli od příjezdu. Pas, jehož platnost končí čtyři měsíce po přistání, nemusí stačit, pokud zůstanete tři měsíce.`,
      },
      { h2: "Počítejte od konce cesty" },
      {
        ul: [
          `Vezměte plánované datum odjezdu z Nového Zélandu.`,
          `Připočtěte ${F.passportValidityMonths} měsíce.`,
          `K tomuto datu musí být váš pas stále platný.`,
        ],
      },
      { h2: "Nový pas znamená novou NZeTA" },
      {
        p: `NZeTA je elektronicky propojena s pasem, se kterým jste o ni žádali. Pokud si pas obnovíte, povolení se na nový pas nepřenáší — i když by jeho ${F.validYears} roky platnosti ještě neuplynuly. Před cestou musíte požádat o novou.`,
      },
      { h2: "Cestujte s pasem, se kterým jste žádali" },
      {
        p: `Máte-li více než jedno státní občanství, musí být pas, který předložíte při odbavení, tím, se kterým je vaše NZeTA propojena. Pokud předložíte jiný pas, systém žádné povolení nenajde a do letadla nenastoupíte.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Poškozené pasy představují samostatné riziko. Stránka s osobními údaji poškozená vodou nebo natržená může být odmítnuta, i když datum platnosti vyhovuje, a čip možná nepůjde v aplikaci NZeTA načíst.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "celni-limity",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Celní limity",
    title: "Celní limity na Novém Zélandu: zboží, alkohol, tabák a hotovost",
    description: `Zboží v hodnotě nad ${F.customsGoodsAllowance}, více než ${F.customsCigarettes} cigaret a hotovost od ${F.customsCashThreshold} musíte při příletu přihlásit.`,
    related: ["biologicka-bezpecnost", "prijezdove-prohlaseni", "leky", "penize-a-spropitne"],
    blocks: [
      {
        p: `Celní a biosekuritní kontrola jsou dvě samostatné kontroly s vlastními pravidly. Biologická bezpečnost se týká všeho, co by mohlo poškodit přírodu Nového Zélandu; clo se týká poplatků, GST a zakázaného zboží. Jednou kontrolou můžete projít a u druhé být zadrženi.`,
      },
      { h2: "Zboží zakoupené v zahraničí" },
      {
        p: `Zboží v celkové hodnotě vyšší než ${F.customsGoodsAllowance}, které jste získali v zahraničí nebo koupili v bezcelním prodeji, musíte přihlásit — včetně dárků. Spolucestující nemohou své limity sčítat do vyšší částky.`,
      },
      { h2: "Alkohol a tabák" },
      {
        ul: [
          `Osvobození pro alkohol a tabák platí až od ${F.customsAlcoholAgeMin} let.`,
          `Alkohol: více než ${F.customsSpiritsBottles} láhve lihovin (každá do 1,125 litru) a ${F.customsWineBeerLitres} litru vína nebo piva je nutné přihlásit.`,
          `Tabák: více než ${F.customsCigarettes} cigaret nebo ${F.customsCigarettes} gramů tabákových výrobků je nutné přihlásit.`,
        ],
      },
      { h2: "Hotovost" },
      {
        p: `Kdo má u sebe ${F.customsCashThreshold} nebo více — případně ekvivalent v jiné měně —, musí to přihlásit. Patří sem i cestovní šeky, bankovní šeky a peněžní poukázky, nejen bankovky. Samotné přihlášení problém není; jeho opomenutí ano.`,
      },
      { h2: "Kolik stojí chyba" },
      {
        p: `Nepravdivé nebo nesprávné přiznání stojí okamžitě ${F.biosecurityInstantFine} — stejnou částku jako nepřihlášené rizikové zboží v rámci biologické bezpečnosti.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Do limitu pro zboží se započítávají i nákupy v duty free na cestě na Nový Zéland. Na tom nic nemění, že jste je koupili v zabezpečené zóně letiště.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "leky",
    enSlug: "medicines",
    added: ADDED,
    nav: "Léky",
    title: "Léky na předpis s sebou na Nový Zéland",
    description: `Povolena je zásoba léků na předpis až na ${F.medsMonthsPrescription} měsíce, u omamných látek jen na ${F.medsMonthsControlled} měsíc. V obou případech jsou nutné doklady a přihlášení.`,
    related: ["celni-limity", "prijezdove-prohlaseni", "zdravotni-pece", "tekutiny-prirucni-zavazadlo"],
    blocks: [
      {
        p: `Nový Zéland považuje léky pro vlastní potřebu za dovoz a pravidla se liší podle toho, o jaký lék jde. Chyba v tomto bodě je jedním z mála způsobů, jak se z jinak bezproblémového příletu stane dlouhý rozhovor na hranici.`,
      },
      { h2: "Dva limity" },
      {
        ul: [
          `Léky na předpis: zásoba až na ${F.medsMonthsPrescription} měsíce.`,
          `Perorální antikoncepce: zásoba až na ${F.medsMonthsContraceptive} měsíců.`,
          `Léky, které jsou zároveň omamnými látkami (controlled drugs): zásoba jen na ${F.medsMonthsControlled} měsíc.`,
        ],
      },
      {
        p: `Právě u omamných látek je situace choulostivá. Patří mezi ně silné léky proti bolesti, některé léky na ADHD a některé léky na spaní, i když se doma předepisují zcela běžně.`,
      },
      { h2: "Co musíte mít u sebe" },
      {
        ul: [
          `Kopii receptu nebo lékařské potvrzení, že se tímto lékem léčíte.`,
          `Lék v originálním označeném balení — nikoli v dávkovači.`,
          `U omamných látek by potvrzení mělo uvádět název a sílu léku.`,
        ],
      },
      { h2: "Přihlášení" },
      {
        p: `Léky uvádíte v New Zealand Traveller Declaration. Omamné látky je nutné přihlásit. Přihlášení problém není; přicestovat s nepřihlášenou omamnou látkou ano.`,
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
        note: `Pokud vaše cesta potrvá déle, než na kolik vystačí povolené množství, zajistěte si léčbu na Novém Zélandu, místo abyste vezli víc. Co přesahuje povolené množství, se považuje za dovoz, a ne již za vlastní potřebu.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "plavby",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Plavby",
    title: "Cestující na výletních lodích potřebují NZeTA — bez ohledu na státní občanství",
    description:
      "Při příjezdu výletní lodí nehraje seznam zemí s bezvízovým stykem žádnou roli: každý cestující potřebuje NZeTA, i kojenci.",
    related: ["platnost", "deti-a-kojenci", "jak-podat-zadost", "prijezdove-prohlaseni"],
    blocks: [
      {
        p: `Toto pravidlo funguje jinak, než mnozí očekávají. U letecké dopravy je NZeTA určena jen pro pasy zemí s bezvízovým stykem. U plaveb platí pro všechny — bez ohledu na to, jaký pas máte. Pro vás jako držitele českého pasu se ve výsledku nic nemění: NZeTA potřebujete v obou případech.`,
      },
      { h2: "Proč je to jinak" },
      {
        p: `Výletní loď během několika dní připluje do více přístavů. Místo aby Nový Zéland kontroloval každého cestujícího v každém přístavu zvlášť, vyžaduje povolení předem od všech cestujících a příjezd lodi odbavuje jako celek.`,
      },
      { h2: "Co to znamená v praxi" },
      {
        ul: [
          `Každý cestující potřebuje vlastní NZeTA, i kojenci.`,
          `Státní občanství od povinnosti neosvobozuje — seznam zemí s bezvízovým stykem zde není měřítkem.`,
          `Požádejte o NZeTA ještě před naloděním, ne až v prvním novozélandském přístavu.`,
        ],
      },
      { h2: "Nespoléhejte na lodní společnost" },
      {
        p: `Některé lodní společnosti své cestující upozorní, jiné ne — odpovědnost však nesete v každém případě vy. Pokud vás na začátku plavby nepustí na palubu, je to horší než odmítnutí na letišti, protože loď odpluje bez vás.`,
      },
      { source: INZ_NZETA },
      {
        note: `Povolení platí ${F.validYears} roky. Jedna žádost tedy pokryje i další plavby v tomto období — pokud máte stále stejný cestovní pas.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-zamitnuta",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA zamítnuta",
    title: "Co se stane, když je vaše NZeTA zamítnuta",
    description:
      "Zamítnutá NZeTA neznamená konec cesty. Nová žádost se stejnými údaji však na výsledku nic nezmění. Co následuje dál.",
    related: ["doba-vyrizeni", "nzeta-nebo-viza", "kontrola-stavu", "caste-chyby"],
    blocks: [
      {
        p: `Většina žádostí o NZeTA je schválena automaticky. Pokud některá schválena není, buď je předána k ručnímu posouzení — což jednoduše trvá déle —, nebo je zamítnuta. To jsou dvě odlišné situace a každá vyžaduje jinou reakci.`,
      },
      { h2: "Nejprve si ujasněte, o kterou situaci jde" },
      {
        ul: [
          `Stále se vyřizuje: rozhodnutí obvykle trvá ${DECISION}, někdy déle. Vyčkejte, místo abyste žádali znovu.`,
          `Zamítnuto: vaše žádost byla posouzena a zamítnuta. Další NZeTA se stejnými údaji povede ke stejnému výsledku.`,
        ],
      },
      { h2: "Proč bývají NZeTA zamítnuty" },
      {
        ul: [
          `Váš pas nespadá pod bezvízový styk.`,
          `Zadané údaje neodpovídají údajům v pasu.`,
          `Otázky týkající se trestní minulosti nebo imigrační historie, které vyžadují úplné posouzení.`,
          `Již jste vyčerpali svůj limit času pro návštěvníky.`,
        ],
      },
      { h2: "Co můžete udělat místo toho" },
      {
        p: `Pokud jde o chybu při zadávání, je zcela v pořádku ji opravit a požádat znovu. Pokud pro vás NZeTA nepřichází v úvahu, vede cesta přes návštěvnické vízum — podrobnější žádost, kterou posuzuje člověk. Nepodávejte jednu žádost o NZeTA za druhou v naději na jiný výsledek: tento vzorec se sám stane součástí vašeho spisu.`,
      },
      { h2: "Nenechte si to „opravovat“ třetími stranami" },
      {
        p: `Žádný zprostředkovatel nemá na rozhodnutí vliv a žádný za vás nemůže podat odvolání. Žádosti se podávají výhradně u Immigration New Zealand: ${F.feeApp} v aplikaci nebo ${F.feeWeb} přes webové stránky.`,
      },
      { source: INZ_NZETA },
      {
        note: `Ani schválená NZeTA nezaručuje vstup do země. O něm rozhoduje hraniční orgán při příletu a odmítnutí na hranici je něco jiného než zamítnutá NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dvoji-obcanstvi",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dvojí občanství",
    title: "Dvojí občanství: s jakým pasem žádat o NZeTA?",
    description:
      "NZeTA je vázána na jediný pas a s tím musíte cestovat. Druhé státní občanství problém není — nesprávný pas při odbavení ano.",
    related: ["platnost-pasu", "platnost", "caste-chyby", "jak-podat-zadost"],
    blocks: [
      {
        p: `Pravidlo je krátké: NZeTA je elektronicky propojena s pasem, se kterým jste o ni žádali, a právě s tímto pasem musíte cestovat. Vše ostatní z toho vyplývá.`,
      },
      { h2: "Jaký pas zvolit" },
      {
        ul: [
          `Musí jít o pas země nebo území s bezvízovým stykem — jinak NZeTA na tento doklad získat nelze. Český pas tuto podmínku splňuje.`,
          `Je-li oprávněný jen jeden z vašich pasů, použijte ten.`,
          `Jsou-li oprávněné oba, použijte ten, který budete skutečně mít u sebe a předložíte při odbavení.`,
        ],
      },
      { h2: "Kde se to pokazí" },
      {
        p: `Letecká společnost porovnává pas ve vaší ruce s registrem. Pokud je NZeTA propojena s vaším druhým pasem, systém nic nenajde — a právě podle toho se řídí personál u odbavovací přepážky.`,
      },
      { h2: "Pokud si jeden z pasů obnovíte" },
      {
        p: `Nový pas znamená novou NZeTA, i když by povolení jinak platilo ${F.validYears} roky. Platí to pro pas, se kterým je NZeTA propojena.`,
      },
      { h2: "Novozélandské občanství" },
      {
        p: `Je-li jedno z vašich občanství novozélandské, cestujete s novozélandským pasem a NZeTA vůbec nepotřebujete. Žádost s vaším druhým pasem na tom nic nemění.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "deti-a-kojenci",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Děti a kojenci",
    title: "Potřebují děti a kojenci vlastní NZeTA?",
    description:
      "Ano. Každá cestující osoba potřebuje NZeTA na vlastní jméno — i kojenci, kteří letí na klíně rodičů bez vlastního sedadla.",
    related: ["cena", "potrebne-doklady", "platnost-pasu", "plavby"],
    blocks: [
      {
        p: `Ano — potřebuje ji každá cestující osoba, i kojenci. Rodinná žádost neexistuje a dítě nelze zapsat do povolení rodiče. Každá osoba má vlastní pas, a tedy i vlastní NZeTA.`,
      },
      { h2: "Platí to i pro" },
      {
        ul: [
          `Kojence, kteří letí na klíně rodiče bez vlastního sedadla.`,
          `Děti uvedené v rezervaci rodičů, které však mají vlastní pas.`,
          `Cestující na výletních lodích všech věkových kategorií.`,
        ],
      },
      { h2: "Žádost za dítě" },
      {
        ul: [
          `Použijte údaje z pasu dítěte, nikoli z pasu rodiče.`,
          `Požadavky na fotografii platí i pro děti — u kojenců na ně dbejte obzvlášť.`,
          `Každá žádost stojí ${F.feeApp} v aplikaci nebo ${F.feeWeb} přes webové stránky, k tomu poplatek ${F.ivl}, pokud se uplatňuje.`,
        ],
      },
      { h2: "Počítejte za celou rodinu" },
      {
        p: `Čtyřčlenná rodina podává čtyři samostatné žádosti a platí poplatek čtyřikrát. Kdo podá každou žádost přes aplikaci, ušetří na každé osobě rozdíl mezi ${F.feeApp} a ${F.feeWeb} — a to se sečte.`,
      },
      { h2: "Dětské pasy končí dříve" },
      {
        p: `Dětské pasy se vydávají na kratší dobu než pasy pro dospělé. NZeTA platí ${F.validYears} roky, ale pas dítěte může skončit dříve — a pak už nelze použít ani NZeTA. Než budete předpokládat, že povolení z minulého roku pokryje i letošní cestu, zkontrolujte datum platnosti.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australsti-obcane-a-rezidenti",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Bydliště v Austrálii",
    title: "Australští občané NZeTA nepotřebují, držitelé trvalého pobytu ano",
    description:
      "Australští občané nepotřebují na Nový Zéland vízum ani NZeTA. Kdo má v Austrálii pouze trvalý pobyt, potřebuje ji před odletem.",
    related: ["dvoji-obcanstvi", "co-je-nzeta", "jak-podat-zadost", "jake-cestovni-povoleni"],
    blocks: [
      {
        p: `Tato stránka se vás týká, pokud žijete v Austrálii nebo máte vedle českého i australské státní občanství. Nový Zéland zachází s australským občanstvím a australským trvalým pobytem (Permanent Residence) odlišně — to byste měli vědět ještě před rezervací.`,
      },
      { h2: "Pokud jste australským občanem" },
      {
        p: `Nepotřebujete vízum ani NZeTA. Immigration New Zealand řadí australské občany mezi cestující, kteří nepotřebují ani jedno. Přesto cestujete se svým australským pasem a stejně jako všichni ostatní vyplňujete příjezdové prohlášení. Pokud máte i český pas, záleží na tom, s jakým pasem cestujete — viz stránka o dvojím občanství.`,
      },
      { h2: "Pokud máte v Austrálii trvalý pobyt" },
      {
        p: `Potřebujete NZeTA. Trvalý pobyt v Austrálii s sebou nenese stejné právo vstupu jako občanství a letecké společnosti před nástupem kontrolují, zda povolení máte. S českým pasem o ni žádáte jako kterýkoli jiný cestující — před cestou, ne na letišti.`,
      },
      {
        note: `Australské vízum není totéž co australský trvalý pobyt. Nejste-li si jisti, co máte, ověřte si to v rozhodnutí o udělení (grant letter) od Department of Home Affairs, než se na to budete spoléhat.`,
      },
      { h2: "Pokračování cesty do Austrálie" },
      {
        p: `Pokud cestujete přes Nový Zéland do Austrálie nebo z ní, potřebujete pro vstup do Austrálie platné vízum vydané australskou vládou. Nový Zéland ho nevydává a NZeTA ho nenahrazuje.`,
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
    slug: "lekarske-osetreni",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Lékařské ošetření",
    title: "Za lékařským ošetřením na Nový Zéland? NZeTA nestačí",
    description:
      "Je-li účelem cesty lékařské ošetření, vyžaduje Immigration New Zealand Medical Treatment Visitor Visa. NZeTA tento účel nepokrývá.",
    related: ["zdravotni-pece", "nzeta-nebo-viza", "prodlouzeni-pobytu", "leky"],
    blocks: [
      {
        p: `NZeTA pokrývá běžné návštěvy — dovolenou, návštěvy rodiny, obchodní jednání. Kdo přijíždí cíleně proto, aby se nechal léčit, spadá pod jiná pravidla.`,
      },
      { h2: "Co je potřeba místo toho" },
      {
        p: `Immigration New Zealand odkazuje cestující, kteří přijíždějí za lékařským ošetřením, na Medical Treatment Visitor Visa. Jde o žádost o vízum s vlastními požadavky, nikoli o něco, k čemu lze použít NZeTA.`,
      },
      { h2: "Pokud onemocníte během cesty" },
      {
        p: `To je jiná situace. Ošetření kvůli něčemu, co se stane během vaší návštěvy, není totéž jako cesta za účelem léčby. Pokud kvůli tomu musíte zůstat déle, než váš pobyt dovoluje, jde o prodloužení — a to byste měli řešit dříve, než váš současný pobyt skončí.`,
      },
      {
        note: `Veřejný zdravotní systém Nového Zélandu většinu návštěvníků nepokrývá. Cestovní pojištění s krytím léčebných výloh byste si měli sjednat před odjezdem, bez ohledu na to, proč cestujete.`,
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
    slug: "nzeta-nebo-viza",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA, nebo vízum?",
    title: "NZeTA, nebo návštěvnické vízum: co skutečně potřebujete?",
    description: `NZeTA pokrývá krátké návštěvy s pasem země s bezvízovým stykem. Delší pobyty, práce, studium delší než ${F.studyMonthsInTwelveMonths} měsíce a lékařské ošetření vyžadují vízum.`,
    related: ["co-je-nzeta", "delka-pobytu", "prace-a-studium", "lekarske-osetreni"],
    blocks: [
      {
        p: `Většina cestujících musí odpovědět jen na dvě otázky: Spadá můj pas pod bezvízový styk a odpovídá moje cesta rámci návštěvnického pobytu? Pokud je odpověď na obě ano, je NZeTA správnou cestou. Česká republika je na oficiálním seznamu zemí s bezvízovým stykem uvedena bez jakýchkoli podmínek — ve vašem případě tedy rozhoduje druhá otázka.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA stačí, pokud" },
      {
        ul: [
          `máte pas země nebo území s bezvízovým stykem;`,
          `zůstáváte vždy nejvýše ${F.stayMonths} měsíce (${F.stayUkMonths} měsíců platí jen pro cestující s britským pasem);`,
          `nepracujete a případné studium netrvá déle než ${F.studyMonthsInTwelveMonths} měsíce.`,
        ],
      },
      { h2: "Místo toho potřebujete návštěvnické vízum, pokud" },
      {
        ul: [
          `váš pas není na seznamu zemí s bezvízovým stykem;`,
          `chcete zůstat déle, než bezvízový styk dovoluje;`,
          `jste v posledních 12 měsících již strávili v zemi ${F.stayMaxInTwelveMonths} měsíců;`,
          `cestujete za lékařským ošetřením;`,
          `přestupujete na jiném letišti než v Aucklandu.`,
        ],
      },
      { h2: "Cenový rozdíl je velký" },
      {
        p: `NZeTA stojí ${F.feeApp} přes oficiální aplikaci plus poplatek ${F.ivl}, dohromady tedy ${F.totalApp}. Návštěvnické vízum stojí výrazně více a rozhoduje se o něm pomaleji. Další důvod, proč si před zaplacením ověřit, co pro vás platí.`,
      },
      {
        note: `Immigration New Zealand nabízí ověřovací nástroj, který tuto otázku přesně zodpoví pro váš pas a vaši cestu. Použijte jej, místo abyste vycházeli ze shrnutí — včetně tohoto.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (anglický pages-guides.ts, ověřeno 15 November 2026) ── */
  {
    slug: "caste-chyby",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Časté chyby",
    title: "Typické chyby u NZeTA — a jak se jim vyhnout",
    description:
      "Nesprávný pas, neshodující se údaje, příliš pozdní žádost, zapomenuté NZTD: chyby, které vás mohou stát nástup do letadla, vždy podle oficiálních pokynů.",
    related: ["jak-podat-zadost", "dvoji-obcanstvi", "prijezdove-prohlaseni", "aplikace-nzeta"],
    blocks: [
      {
        p: `Každý z následujících bodů vychází z toho, co zveřejňuje Immigration New Zealand a novozélandská celní správa (New Zealand Customs). Většině z nich se snadno vyhnete, pokud je znáte ještě před podáním žádosti.`,
      },
      { h2: "1. Žádost o NZeTA s jiným pasem" },
      {
        p: `Podle Immigration New Zealand musíte o NZeTA žádat s cestovním pasem, a to se stejným, se kterým cestujete. Máte-li více než jeden pas, žádejte s tím, který předložíte při odbavení.`,
      },
      { h2: "2. Údaje, které neodpovídají pasu" },
      {
        p: `Údaje ve vaší NZeTA se musí vždy shodovat s údaji v pasu, se kterým cestujete na Nový Zéland. Před odesláním porovnejte jméno, číslo pasu a data přímo s pasem.`,
      },
      { h2: "3. Žádost podaná příliš krátce před odletem" },
      {
        p: `Immigration New Zealand žádá, abyste počítali s ${DECISION}. Posouzení může podle jeho vlastních údajů trvat až 3 dny, a déle, pokud je nutné podrobnější prověření. Požádejte o NZeTA s dostatečným předstihem před odletem.`,
      },
      { h2: "4. Předpoklad, že jedna žádost platí pro celou rodinu" },
      {
        p: `Na webových stránkách je pro každou cestující osobu nutná samostatná žádost. V oficiální aplikaci můžete požádat o NZeTA až pro 10 osob najednou.`,
      },
      { h2: "5. Příchod k odbavení bez potvrzení" },
      {
        p: `Podle Immigration New Zealand musíte mít při odbavení u sebe potvrzovací e-mail k vaší NZeTA. Uložte si jej tak, abyste jej mohli na letišti otevřít.`,
      },
      { h2: "6. Použití neoficiálního kanálu" },
      {
        p: `Immigration New Zealand doporučuje žádat o NZeTA přes oficiální webové stránky nebo oficiální aplikaci. Adresy obou kanálů najdete na naší stránce o oficiálním webu a aplikaci.`,
      },
      { h2: "7. Zapomenutá New Zealand Traveller Declaration" },
      {
        p: `NZeTA a New Zealand Traveller Declaration (NZTD) jsou dvě samostatné věci. Podle New Zealand Customs musí NZTD vyplnit každý, kdo vstupuje na Nový Zéland.`,
      },
      { h2: "8. Záměna tranzitu s mezipřistáním" },
      {
        ul: [
          `Tranzit přes Nový Zéland je možný pouze přes mezinárodní letiště Auckland International Airport.`,
          `Musíte zůstat v tranzitním prostoru letiště.`,
          `V tranzitu smíte zůstat až 24 hodin. Kdo musí zůstat déle než 24 hodin, není tranzitním cestujícím.`,
        ],
      },
      { h2: "9. Přehlížení dvanáctiměsíčního limitu" },
      {
        p: `Podle Immigration New Zealand smíte na Novém Zélandu během 12 měsíců pobývat nejvýše ${F.stayMaxInTwelveMonths} měsíců. Než naplánujete další cestu, sečtěte proto své předchozí pobyty. Kromě toho musíte mít k dispozici nejméně ${F.fundsPerMonth} na měsíc, nebo ${F.fundsPerMonthPrepaid} na měsíc, pokud je vaše ubytování již zaplacené.`,
      },
      {
        note: `Pokud si nejste jisti, zda se některý z těchto bodů týká vaší cesty, podívejte se před odjezdem na stránku NZeTA Immigration New Zealand.`,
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
    slug: "aplikace-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Aplikace NZeTA",
    title: "Oficiální aplikace NZeTA: co umí a kdo ji vydává",
    description:
      "Bezplatnou aplikaci NZeTA vydává novozélandské ministerstvo MBIE. Pro iOS i Android, až 10 osob v jedné platbě, levnější než webové stránky.",
    related: ["jak-podat-zadost", "oficialni-web", "deti-a-kojenci", "caste-chyby"],
    blocks: [
      {
        p: `Immigration New Zealand nabízí dva způsoby, jak o NZeTA požádat: webové stránky a mobilní aplikaci. Vydavatelem aplikace je novozélandské Ministry of Business, Innovation and Employment (MBIE), které ji popisuje jako bezplatnou oficiální aplikaci novozélandské vlády.`,
      },
      { h2: "Kde ji získáte" },
      {
        ul: [
          `Apple App Store (iOS): uvedena jako NZeTA, vývojář Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): vývojář Ministry Of Business, Innovation & Employment, název balíčku nz.govt.mbie.eta.`,
          `Odkazy do obou obchodů najdete na stránce NZeTA Immigration New Zealand.`,
        ],
      },
      {
        p: `Stažení je zdarma. Žádost i úhradu poplatků, včetně International Visitor Conservation and Tourism Levy (IVL), vyřídíte v aplikaci.`,
      },
      { h2: "Co aplikace umí" },
      {
        ul: [
          `Naskenuje váš cestovní pas a převezme tak vaše údaje.`,
          `Naskenuje vaši kreditní nebo debetní kartu k platbě.`,
          `V jediné platbě můžete požádat o až 10 NZeTA pro rodinu nebo skupinu a zaplatit je.`,
          `MBIE označuje aplikaci za nejrychlejší cestu k NZeTA; žádost má trvat méně než 5 minut.`,
        ],
      },
      { h2: "Proč aplikace, a ne webové stránky" },
      {
        p: `Podle Immigration New Zealand je aplikace levnější než webové stránky a můžete v ní žádat až pro 10 osob najednou. Na webových stránkách potřebuje každá osoba samostatnou žádost. Immigration New Zealand uvádí cenu jako „od ${F.feeApp}“.`,
      },
      { h2: "Novinky podle MBIE" },
      {
        ul: [
          `Verze 1.6.0 (26. října 2025): Od 3. listopadu 2025 mohou cestující z Číny a ze zemí Pacific Islands Forum s oprávňujícím australským vízem žádat o NZeTA pro cestu z Austrálie na Nový Zéland.`,
          `Verze 1.7.8: Obrazovka pro zadání údajů z pasu byla vylepšena a přibylo informací o tom, jak Immigration New Zealand shromažďuje a uchovává údaje, zejména biometrické údaje.`,
        ],
      },
      {
        note: `Stav žádosti můžete ověřit na stránce Immigration New Zealand na adrese nzeta.immigration.govt.nz/check-status.`,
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
    slug: "oficialni-web",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Oficiální web",
    title: "Oficiální web a aplikace NZeTA: jak je poznáte",
    description:
      "Dvě oficiální cesty k NZeTA: webové stránky Immigration New Zealand a jeho aplikace. Na jaké adresy dbát a které stránky jsou oficiální.",
    related: ["jak-podat-zadost", "aplikace-nzeta", "kontrola-stavu", "prijezdove-prohlaseni"],
    blocks: [
      {
        p: `Immigration New Zealand doporučuje žádat o NZeTA přes oficiální webové stránky nebo oficiální aplikaci. Na této stránce najdete adresy těchto kanálů, abyste si mohli ověřit, kde se nacházíte, ještě předtím, než zadáte údaje z pasu nebo z platební karty.`,
      },
      { h2: "Oficiální kanály" },
      {
        ul: [
          `Informace: immigration.govt.nz — stránka NZeTA odkazuje na formulář žádosti i na aplikaci.`,
          `Formulář žádosti: nzeta.immigration.govt.nz`,
          `Ověření stavu: nzeta.immigration.govt.nz/check-status`,
          `Aplikace: NZeTA, vývojář Ministry of Business, Innovation and Employment v App Store, balíček nz.govt.mbie.eta v Google Play.`,
        ],
      },
      { h2: "Oficiální cena" },
      {
        p: `Immigration New Zealand uvádí cenu jako „od ${F.feeApp}“ a upozorňuje, že aplikace je levnější než webové stránky. Z čeho se skládá poplatek za žádost a odvod, vysvětluje naše stránka o ceně.`,
      },
      { h2: "Další oficiální stránky pro vaši cestu" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Podle New Zealand Customs musí každý, kdo vstupuje na Nový Zéland, podat prohlášení, a jeho podání je zdarma.`,
      },
      {
        note: `Tento web je nezávislý průvodce. Nepřijímá žádosti ani platby. Žádosti o NZeTA se podávají výhradně přes výše uvedené oficiální webové stránky a aplikaci.`,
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
    slug: "novinky",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Novinky",
    title: "Novinky o NZeTA a hranicích: datované změny z oficiálních zdrojů",
    description:
      "Změny týkající se NZeTA, bran eGate a letištní dopravy, které se dotýkají návštěvníků Nového Zélandu — vždy s datem a oficiálním zdrojem.",
    related: ["egate-novy-zeland", "co-je-nzeta", "verejna-doprava", "aplikace-nzeta"],
    blocks: [
      {
        p: `Zde uvádíme změny, které jsme ověřili na oficiálních stránkách novozélandské vlády a dopravních podniků, od nejnovějších. Seznam není úplný: zařazujeme pouze to, co se nám podařilo potvrdit na oficiální stránce.`,
      },
      { h2: "23. listopadu 2026 — Christchurch Metro přestává přijímat karty Metrocard a hotovost" },
      {
        p: `V autobusech Metro v Christchurchi se karty Metrocard a hotovost zatím přijímají. Podle letiště Christchurch Airport však budou 23. listopadu 2026 zrušeny. Od tohoto data již nebude možné platit jízdy Metrem kartou Metrocard ani v hotovosti. Metro nyní pro platby a jízdenky používá Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Do září 2027 — výměna bran eGate" },
      {
        p: `New Zealand Customs do září 2027 celostátně vyměňuje brány eGate a upozorňuje, že kvůli tomu může docházet k delším čekacím dobám než obvykle. Kdo v tomto období vycestovává, má si podle celní správy vyhradit dostatek času navíc na odlet a celní odbavení.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3. listopadu 2025 — NZeTA pro státní příslušníky Číny a zemí Pacific Islands Forum při cestě z Austrálie" },
      {
        p: `Státní příslušníci Číny nebo některé ze zemí Pacific Islands Forum, kteří cestují z Austrálie na Nový Zéland s oprávňujícím australským vízem, mohou žádat o NZeTA. Podle poznámek MBIE k verzi 1.6.0 aplikace NZeTA to platí pro cesty od 3. listopadu 2025. Která australská víza jsou oprávňující, stanoví Immigration New Zealand; před podáním žádosti si to ověřte na jeho stránce NZeTA. Pro cestující s českým pasem se tím nic nemění.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13. října 2025 — brány eGate pro dalších 11 zemí a území" },
      {
        p: `Celní správa zpřístupnila brány eGate držitelům pasů z Argentiny, Brazílie, Chile, Mexika, Hongkongu, Malajsie, Tchaj-wanu, Thajska, Filipín, Seychel a San Marina.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Květen 2025 — brány eGate pro dalších 11 zemí a území" },
      {
        p: `Celní správa zařadila na seznam eGate Andorru, Island, Lichtenštejnsko, Monako, Norsko, Vatikán, Macao, Omán, Kuvajt, Bahrajn a Spojené arabské emiráty.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23. září 2024 — brány eGate pro všech 27 členských států EU" },
      {
        p: `Od 23. září 2024 mohou držitelé biometrických pasů ze všech 27 členských států Evropské unie — tedy i z České republiky — používat novozélandské brány eGate při příletu i odletu.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27. května 2024 — minimální věk pro brány eGate snížen z 12 na ${F.egateMinAge} let` },
      {
        p: `Celní správa snížila minimální věk pro používání bran eGate z 12 na ${F.egateMinAge} let a zpřístupnila brány dalším šesti zemím.`,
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
