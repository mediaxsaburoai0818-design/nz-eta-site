import { FACTS as F, type LangContent } from "./_schema";
import { CS_PRACTICAL } from "./cs-practical";

/* F.decisionTypical ("72 hours") česky. Pokud se F změní, změnit i zde. */
const DECISION = "72 hodin"; // = F.decisionTypical

/*
 * Čeština (/cs/). Čtenáři = držitelé českých cestovních pasů.
 *
 * Česká republika je na oficiálním seznamu zemí s bezvízovým stykem bez jakékoli podmínky
 * (nzeta-eligibility.md) → stačí NZeTA, vízum není potřeba. České pasy jsou na seznamu eGate.
 * Pobyt: 3 měsíce na jeden vstup (6 měsíců platí jen pro britské pasy),
 * celkem nejvýše 6 měsíců během 12 měsíců.
 * Částky vždy z F (data/facts.ts), nikdy ručně.
 */
export const cs: LangContent = {
  code: "cs",
  htmlLang: "cs",
  label: "Čeština",
  audience: "Cestující s českým cestovním pasem",
  siteName: "NZeTA Průvodce",
  tagline: "Cestovní povolení na Nový Zéland vysvětlené krok za krokem",
  homeTitle: `NZeTA pro Čechy: celkem ${F.totalApp}, platnost ${F.validYears} roky`,
  homeDescription: `Průvodce NZeTA v češtině: poplatek za žádost ${F.feeApp} plus poplatek IVL ${F.ivl}, dohromady ${F.totalApp}. Platnost ${F.validYears} roky, pobyt až ${F.stayMonths} měsíce při každém vstupu.`,
  homeLead: `S českým cestovním pasem na Nový Zéland vízum nepotřebujete, potřebujete však NZeTA. Česká republika je na oficiálním seznamu zemí s bezvízovým stykem uvedena bez jakýchkoli podmínek. NZeTA stojí ${F.feeApp} v oficiální aplikaci, k tomu se platí poplatek ${F.ivl} — celkem ${F.totalApp}. Rozhodnutí obvykle přichází do ${DECISION}.`,
  officialLinkLabel: "Podat žádost na oficiálních stránkách Nového Zélandu",
  sticky: {
    title: `Žádost o NZeTA — ${F.totalApp} včetně poplatku IVL`,
    sub: "Oficiální aplikace a web Immigration New Zealand · nezávislý průvodce",
    button: "Podat žádost",
  },
  disclaimer:
    "Toto je nezávislý průvodce. Nejsme součástí novozélandské vlády, nepřijímáme žádosti a nevybíráme žádné poplatky.",
  ui: {
    updated: "Aktualizováno",
    pages: "Všechna témata",
    backToTop: "Nahoru",
    languages: "Jazyk",
    years: "roky platnosti",
    monthsPerEntry: "měsíce na jeden vstup",
    decision: "Rozhodnutí obvykle do",
    faq: "Časté dotazy",
  },
  pages: [
    {
      slug: "co-je-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Co je NZeTA",
      title: "Co je NZeTA? Cestovní povolení, nikoli vízum",
      description:
        "NZeTA je předběžné povolení pro držitele pasů ze zemí s bezvízovým stykem. Co pokrývá, kdo ho potřebuje a čím rozhodně není.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) je povolení, které musíte mít před odletem. Týká se cestujících s pasem země s bezvízovým stykem — Česká republika je na tomto seznamu bez jakýchkoli podmínek — a dále cestujících na výletních lodích a osob v tranzitu přes Auckland.`,
        },
        { h2: "Nejde o vízum" },
        {
          p: `To je nejdůležitější bod. NZeTA vám umožňuje nastoupit do letadla a dostavit se k hraniční kontrole. O samotném vstupu rozhoduje hraniční služba na Novém Zélandu, nikoli NZeTA.`,
        },
        {
          ul: [
            `Je elektronicky propojena s vaším pasem — nic se netiskne.`,
            `Platí ${F.validYears} roky a opravňuje k opakovaným vstupům.`,
            `Umožňuje pobyt až ${F.stayMonths} měsíce při každém vstupu.`,
          ],
        },
        {
          note: `Pobyt v délce šesti měsíců platí pouze pro britské pasy. S českým pasem jsou to ${F.stayMonths} měsíce — i když se jinde můžete dočíst něco jiného.`,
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
      slug: "cena",
      enSlug: "cost",
      nav: "Cena",
      title: `Kolik stojí NZeTA? ${F.totalApp} — ve dvou částech`,
      description: `Poplatek za žádost činí ${F.feeApp} v oficiální aplikaci (${F.feeWeb} v prohlížeči). K tomu se připočítává poplatek IVL ve výši ${F.ivl}.`,
      blocks: [
        {
          p: `Cena se často uvádí nesprávně, protože se skládá ze dvou částí a liší se podle způsobu podání žádosti.`,
        },
        { h2: "Dvě složky ceny" },
        {
          ul: [
            `Poplatek za žádost: ${F.feeApp} v oficiální aplikaci, ${F.feeWeb} na webových stránkách.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Celkem: ${F.totalApp} přes aplikaci, ${F.totalWeb} přes web.`,
          ],
        },
        { h2: "Proč jiné weby účtují víc" },
        {
          p: `Komerční zprostředkovatelé vyplní stejný formulář a připočtou si servisní poplatek. O žádosti nerozhodují a nedokážou ji ani urychlit. V obou případech rozhoduje tentýž úřad.`,
        },
        {
          note: `Aplikace je levnější než žádost podaná v prohlížeči. Nejde o slevu nějaké agentury, ale o oficiální cenový rozdíl.`,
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
      slug: "delka-pobytu",
      enSlug: "length-of-stay",
      nav: "Délka pobytu",
      title: `Jak dlouho můžete s NZeTA zůstat? ${F.stayMonths} měsíce`,
      description: `S českým cestovním pasem až ${F.stayMonths} měsíce při každém vstupu — a celkem nejvýše ${F.stayMaxInTwelveMonths} měsíců během 12 měsíců.`,
      blocks: [
        {
          p: `Při každém vstupu můžete zůstat až ${F.stayMonths} měsíce. Za tím se však skrývá ještě druhý limit, který mnoho lidí přehlíží.`,
        },
        { h2: `Nejvýše ${F.stayMaxInTwelveMonths} měsíců během 12 měsíců` },
        {
          p: `Nový Zéland počítá zpětně od plánovaného data odjezdu. V tomto dvanáctiměsíčním období nesmíte v zemi strávit celkem více než ${F.stayMaxInTwelveMonths} měsíců. Opakované vycestování a nový vstup tento limit neruší.`,
        },
        { h2: "Co dále požaduje hraniční služba" },
        {
          ul: [
            `Cestovní pas, který bude v den odjezdu platný ještě nejméně ${F.passportValidityMonths} měsíce.`,
            `Doklad o pokračování cesty nebo zpáteční letenku.`,
            `Prostředky na pobyt: přibližně ${F.fundsPerMonth} na měsíc, nebo ${F.fundsPerMonthPrepaid}, pokud již máte ubytování zaplacené.`,
          ],
        },
        {
          note: `Platnost pasu se počítá od plánovaného dne odjezdu, nikoli ode dne příjezdu.`,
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
      slug: "prace-a-studium",
      enSlug: "work-and-study",
      nav: "Práce a studium",
      title: `Můžete s NZeTA pracovat? Ne — studovat až ${F.studyMonthsInTwelveMonths} měsíce`,
      description: `Pobyt v roli návštěvníka umožňuje kurzy v délce až ${F.studyMonthsInTwelveMonths} měsíce. Pracovat není dovoleno a pojem práce je širší, než si mnozí myslí.`,
      blocks: [
        {
          p: `NZeTA vás do země přivede jako návštěvníka. Co tam smíte dělat, určují podmínky návštěvnického pobytu — a ty jsou úzké.`,
        },
        { h2: "Pracovat není dovoleno" },
        {
          p: `To platí i tehdy, když je činnost krátká, zdánlivě neplacená nebo ji hradí zaměstnavatel mimo Nový Zéland. Pokud je výdělek součástí účelu cesty, potřebujete pracovní vízum.`,
        },
        { h2: `Studium až ${F.studyMonthsInTwelveMonths} měsíce` },
        {
          p: `Krátké kurzy jsou možné. Limit činí ${F.studyMonthsInTwelveMonths} měsíce studia během 12 měsíců. Na delší programy je nutné studentské vízum; na tom nic nemění ani to, že jste již zapsáni.`,
        },
        {
          ul: [
            `Účast na konferenci je zpravidla v pořádku — placené vystoupení na ní už ne.`,
            `Dobrovolnická činnost se může považovat za práci, pokud nahrazuje placené místo.`,
            `Práce na dálku pro zahraničního zaměstnavatele není automaticky bez rizika.`,
          ],
        },
        {
          note: `Pokud si nejste jisti, obraťte se před cestou na Immigration New Zealand. Odmítnutí na hranici vás vyjde mnohem dráž než dotaz.`,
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
      slug: "jak-podat-zadost",
      enSlug: "how-to-apply",
      nav: "Jak podat žádost",
      title: "Jak požádat o NZeTA — a kde",
      description: `Žádost se podává v oficiální aplikaci nebo na oficiálních stránkách Nového Zélandu. Rozhodnutí obvykle přichází do ${DECISION}.`,
      blocks: [
        {
          p: `Existují přesně dvě oficiální cesty: aplikace Immigration New Zealand a její webové stránky. Vše ostatní jsou zprostředkovatelé.`,
        },
        {
          p: `Česká republika je na oficiálním seznamu zemí s bezvízovým stykem uvedena bez jakýchkoli podmínek. S českým pasem tedy žádáte o NZeTA, nikoli o vízum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: "Co byste měli mít připraveno" },
        {
          ul: [
            `Cestovní pas, se kterým skutečně pojedete.`,
            `Platební prostředek na ${F.totalApp} (aplikace), případně ${F.totalWeb} (web).`,
            `E-mailovou adresu, do které se dostanete i na cestách.`,
          ],
        },
        { h2: "Kdy žádat" },
        {
          p: `Rozhodnutí obvykle přichází do ${DECISION}, může ale trvat i déle. Nežádejte o povolení až v den odletu. Letecké společnosti kontrolují stav povolení při odbavení.`,
        },
        {
          note: `Jméno, číslo pasu a datum narození zadejte přesně tak, jak jsou uvedeny v pasu. Nesoulad je nejčastější příčinou potíží při nástupu do letadla.`,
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
      slug: "prijezdove-prohlaseni",
      enSlug: "traveller-declaration",
      nav: "Příjezdové prohlášení",
      title: "New Zealand Traveller Declaration: povinné, bezplatné, digitální",
      description: `Kromě NZeTA musí všichni cestující vyplnit příjezdové prohlášení. Je bezplatné a lze ho podat od ${F.nztdHoursBefore} hodin před odletem.`,
      blocks: [
        {
          p: `NZeTA není jediný doklad. Před příletem musí všichni cestující vyplnit New Zealand Traveller Declaration (NZTD) — včetně dětí.`,
        },
        { h2: "Bezplatné a oddělené od NZeTA" },
        {
          p: `Prohlášení nic nestojí. Lze ho podat od ${F.nztdHoursBefore} hodin před odletem a nahrazuje dřívější papírovou kartu.`,
        },
        { h2: "Proč je důležité" },
        {
          p: `V prohlášení mimo jiné uvádíte, jaké potraviny, rostlinné nebo živočišné produkty s sebou vezete. Nepravdivé nebo chybějící údaje se postihují podle pravidel biologické bezpečnosti — porušení stojí okamžitě ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Prohlášení vyplňte před letem, ne v letadle. Bez připojení k internetu je to zbytečně stresující.`,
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
      slug: "biologicka-bezpecnost",
      enSlug: "biosecurity",
      nav: "Biologická bezpečnost",
      title: `Biologická bezpečnost na Novém Zélandu: ${F.biosecurityInstantFine} ihned za nesprávný údaj`,
      description: `Nový Zéland přísně kontroluje potraviny a přírodní produkty. Nepřihlášený suvenýr stojí ${F.biosecurityInstantFine} — i bez úmyslu.`,
      blocks: [
        {
          p: `Nový Zéland je ostrovní stát, jehož zemědělství závisí na tom, že se v něm určití škůdci nevyskytují. Kontroly při vstupu jsou proto přísné a skutečně se vymáhají.`,
        },
        { h2: "Pokuta přichází okamžitě" },
        {
          ul: [
            `Nepřihlášené rizikové zboží: ${F.biosecurityInstantFine} jako okamžitá pokuta.`,
            `Závažnější případy: až ${F.biosecurityMaxFine} nebo až ${F.biosecurityMaxPrisonYears} let odnětí svobody.`,
            `Nedopatření vás neochrání — rozhoduje, zda jste věc přihlásili.`,
          ],
        },
        { h2: "Co pravidelně způsobuje potíže" },
        {
          p: `Ovoce z letadla, ořechy a sušené ovoce v příručním zavazadle, med, uzeniny, turistická obuv se zbytky hlíny, dřevěné suvenýry. V případě pochybností: přihlaste. Samotné přihlášení nic nestojí a v nejhorším případě vám věc zadrží.`,
        },
        {
          note: `Před kontrolou jsou k dispozici koše určené pro biologickou bezpečnost. Vyhodit věc do nich je zdarma, ponechat si ji a nepřihlásit ji zdarma není.`,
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
      slug: "doba-vyrizeni",
      enSlug: "processing-time",
      nav: "Doba vyřízení",
      title: `Jak dlouho trvá vyřízení NZeTA? Počítejte s lhůtou ${DECISION}`,
      description: `Většina žádostí je vyřízena během několika minut. Immigration New Zealand přesto uvádí jako orientační hodnotu ${DECISION} — a s tou byste měli plánovat.`,
      blocks: [
        {
          p: `Oficiální údaj zní: až ${DECISION}. V praxi je velká část žádostí schválena automaticky během několika minut. Na to byste se však při plánování spoléhat neměli.`,
        },
        { h2: "Co rozhodnutí zdržuje" },
        {
          ul: [
            `Uvedený záznam v trestním rejstříku nebo dřívější vyhoštění.`,
            `Údaje, které přesně neodpovídají cestovnímu pasu.`,
            `Fotografie, kterou nelze zpracovat.`,
            `Žádost podaná těsně před prázdninami, kdy žádá mnoho lidí současně.`,
          ],
        },
        { h2: "Kdy byste měli žádat" },
        {
          p: `Jakmile je cesta jistá — a dříve, než zarezervujete cokoli nevratného. Letecké společnosti ověřují povolení při odbavení elektronicky. Dokud rozhodnutí nemáte, nemůžete odletět.`,
        },
        {
          note: `Žádný oficiální kanál nenabízí placené expresní vyřízení. Zprostředkovatelé, kteří za příplatek slibují rychlejší vyřízení, na pořadí žádostí nic nezmění.`,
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
      slug: "platnost",
      enSlug: "validity",
      nav: "Platnost",
      title: `Jak dlouho platí NZeTA? ${F.validYears} roky, opakované vstupy`,
      description: `Schválená NZeTA platí ${F.validYears} roky od vydání — nebo do skončení platnosti vašeho pasu, podle toho, co nastane dříve.`,
      blocks: [
        {
          p: `Schválená NZeTA platí ${F.validYears} roky ode dne vydání, nebo do skončení platnosti pasu, ke kterému je přiřazena. Rozhodující je dřívější z obou dat.`,
        },
        { h2: "Opakované vstupy" },
        {
          p: `V tomto období můžete vstoupit tolikrát, kolikrát chcete. Pro každý pobyt platí povolená délka pobytu a o každém vstupu rozhoduje hraniční služba znovu.`,
        },
        { h2: "Nový pas znamená novou NZeTA" },
        {
          p: `Povolení je vázáno na pas, se kterým jste žádali. Pokud si pas obnovíte, změníte jméno nebo cestujete na pas druhého státního občanství, musíte požádat znovu. Převod povolení není možný.`,
        },
        { h2: "Cestující na výletních lodích" },
        {
          p: `Cestující na výletních lodích potřebují NZeTA bez ohledu na státní občanství a platí pro ně stejná doba platnosti. Pokud se vaše cesta blíží datu skončení platnosti, ověřte si ho před vyplutím.`,
        },
        {
          note: `Platnost se odvíjí od data vydání, nikoli od vaší cesty. NZeTA, o kterou jste požádali před dvěma lety kvůli jiné dovolené, mohla právě vypršet.`,
        },
      ],
    },
    {
      slug: "tranzit-auckland",
      enSlug: "transit",
      nav: "Tranzit v Aucklandu",
      title: "Potřebujete NZeTA, jen když přestupujete v Aucklandu?",
      description:
        "Většinou ano. U tranzitu se povolení přehlíží nejčastěji — přestože budovu letiště vůbec neopustíte.",
      blocks: [
        {
          p: `Ve většině případů ano. Tranzit je přesně ten požadavek, který se přehlíží, protože v mnoha zemích přestup nevyžaduje vůbec nic. Nový Zéland mezi ně nepatří: většina cestujících, kteří přestupují na mezinárodním letišti v Aucklandu, potřebuje NZeTA.`,
        },
        { h2: "Proč se to tak často nepovede" },
        {
          ul: [
            `Do země nevstupujete — nepřipadá vám to jako něco, k čemu je potřeba povolení.`,
            `Kontrola probíhá na letišti odletu, ne při příletu.`,
            `Bez povolení vás letecká společnost odmítne přepravit. Cesta skončí dřív, než začne.`,
          ],
        },
        { h2: "Co dělat" },
        {
          p: `Požádejte o NZeTA před odletem stejně jako každý jiný cestující: ${F.feeApp} v oficiální aplikaci nebo ${F.feeWeb} přes web, a počítejte s tím, že rozhodnutí obvykle trvá až ${DECISION}.`,
        },
        {
          note: `Pokud se vaše trasa změní a z přestupu se stane delší pobyt mimo letiště, už nejste tranzitním cestujícím, ale návštěvníkem — a pak platí podmínky návštěvnického pobytu.`,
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
      slug: "caste-dotazy",
      enSlug: "faq",
      nav: "Časté dotazy",
      title: "NZeTA: často kladené dotazy",
      description:
        "Stručné odpovědi na nejčastější otázky k novozélandskému cestovnímu povolení.",
      blocks: [
        { h2: "Potřebuji s českým pasem vízum?" },
        {
          p: `Ne. Česká republika je na oficiálním seznamu zemí s bezvízovým stykem uvedena bez jakýchkoli podmínek. Pro turistický pobyt potřebujete NZeTA, nikoli vízum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Stojí NZeTA opravdu ${F.totalApp}?` },
        {
          p: `Poplatek za žádost činí ${F.feeApp} v aplikaci nebo ${F.feeWeb} v prohlížeči a poplatek ${F.ivl} se vybírá současně. Většina cestujících tak zaplatí celkem ${F.totalApp} až ${F.totalWeb}.`,
        },
        { h2: "Je aplikace opravdu levnější než web?" },
        { p: `Ano, o NZ$6 — za úplně stejné povolení.` },
        { h2: "Potřebují děti vlastní NZeTA?" },
        {
          p: `Ano. Každá cestující osoba potřebuje vlastní povolení, včetně kojenců, vždy na vlastní cestovní pas.`,
        },
        { h2: "Potřebuji NZeTA, i když jen přestupuji?" },
        {
          p: `Většina cestujících, kteří přestupují v Aucklandu, ji potřebuje — i když letiště neopustí.`,
        },
        { h2: "Mám nový pas. Platí moje NZeTA dál?" },
        { p: `Ne. Je vázána na starý pas. Požádejte o ni znovu s novým pasem.` },
        { h2: "Zaručuje NZeTA vstup do země?" },
        {
          p: `Ne. Umožňuje vám přicestovat. O vstupu rozhoduje hraniční služba při příletu.`,
        },
        { h2: "Mohu s NZeTA na Novém Zélandu pracovat?" },
        {
          p: `Ne. Služební návštěvy, jako jsou jednání a konference, jsou povoleny, zaměstnání u novozélandského zaměstnavatele nikoli.`,
        },
        { h2: `Jak dlouho mohu zůstat?` },
        {
          p: `S českým pasem až ${F.stayMonths} měsíce při každém vstupu a celkem nejvýše ${F.stayMaxInTwelveMonths} měsíců během 12 měsíců. Často zmiňovaných šest měsíců na jeden vstup platí pouze pro britské pasy.`,
        },
      ],
    },
    {
      slug: "jake-cestovni-povoleni",
      enSlug: "travel-authorisations-compared",
      nav: "Jaké povolení?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: jaké povolení potřebujete a k čemu?",
      description:
        "Podobné názvy, velmi odlišná pravidla. Který systém platí pro kterou destinaci — a které záměny skutečně stojí peníze.",
      blocks: [
        {
          p: `Elektronická cestovní povolení zvenku vypadají zaměnitelně. Nejsou. Každá země provozuje vlastní systém s vlastním seznamem zemí, vlastní cenou a vlastním pojetím toho, čím tento doklad vůbec je — některá jsou víza, jiná výslovně ne.`,
        },
        { h2: "Nový Zéland — NZeTA" },
        {
          p: `S českým pasem platí: NZeTA, nikoli vízum. Celkem ${F.totalApp} (${F.feeApp} za žádost plus poplatek ${F.ivl}), platnost ${F.validYears} roky.`,
        },
        { h2: "Austrálie — eVisitor nebo ETA" },
        {
          p: `Austrálie používá dva systémy podle toho, jaký máte pas. eVisitor (subclass 651) je vízum a je bezplatný. ETA (subclass 601) je placená alternativa, o kterou se žádá v oficiální aplikaci.`,
        },
        { h2: "Jižní Korea — K-ETA" },
        {
          p: `⚠️ Řada státních příslušností je v současnosti od povinnosti K-ETA dočasně osvobozena. První otázkou proto není, jak o ni požádat, ale zda ji vůbec potřebujete. Než zaplatíte, ověřte si to na oficiálních stránkách K-ETA.`,
        },
        { h2: "Spojené království — ETA" },
        {
          p: `Na pobyty do 6 měsíců ve Spojeném království, na Jersey, Guernsey a ostrově Man. GOV.UK uvádí cenu £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Spojené státy — ESTA, Kanada — eTA" },
        {
          p: `Obě země provozují obdobné systémy pro cestující v režimu bezvízového styku. Jejich poplatky zde neuvádíme, protože jsme při psaní této stránky nemohli aktuální částky ověřit v oficiálních zdrojích. Ověřte si je přímo na oficiálních stránkách — a pouze tam: esta.cbp.dhs.gov pro Spojené státy, canada.ca pro Kanadu.`,
        },
        { h2: "Záměny, které stojí peníze" },
        {
          ul: [
            `Předpoklad, že jedno povolení pokryje cestu přes více zemí. Každá destinace je samostatná — včetně mezipřistání, při kterém opustíte letiště.`,
            `Předpoklad, že jde o vízum. Některá povolení víza jsou, jiná ne, a na tom závisí, co smíte na místě dělat.`,
            `Předpoklad, že uvedená cena je konečná. Několik systémů vybírá samostatný poplatek.`,
            `Podání žádosti přes placeného zprostředkovatele v domnění, že to bude rychlejší. Jde o stejný formulář a stejné rozhodnutí.`,
          ],
        },
      ],
    },
    /* Praktické stránky po příletu (cs-practical.ts) */
    ...CS_PRACTICAL,
  ],
};
