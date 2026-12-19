import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Polska wersja stron praktycznych po przylocie (odpowiednik 12+2 stron z data/pages-practical.ts).
 * Fakty = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * Nie dodawać faktów, których nie ma w wersji angielskiej ani w arkuszu faktów.
 * Pobyt: paszport polski = 3 miesiące (6 miesięcy tylko paszporty brytyjskie).
 * Polska jest na liście eGate (nzeta-eligibility.md).
 * Czy polskie prawo jazdy uznaje się za „w języku angielskim” — niepotwierdzone, nie przesądzać.
 * Liczby wyłącznie przez F.
 */
/* Strony sprawdzone w źródłach oficjalnych 2026-10-12 (data wyświetlana) */
const CHECKED = "12 października 2026";
/* Strony sprawdzone 2026-11-15 (lotniska-nowej-zelandii / transport-publiczny = angielskie major-airports / public-transport) */
const CHECKED_NOV = "15 listopada 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "przylot-do-nowej-zelandii",
    enSlug: "arriving-in-new-zealand",
    nav: "Przylot do Nowej Zelandii",
    title: "Przylot do Nowej Zelandii: praktyczny przewodnik po uzyskaniu NZeTA",
    description:
      "NZeTA pozwala wejść na pokład samolotu. Co liczy się potem: eGate, bezpieczeństwo biologiczne, pieniądze, jazda samochodem, telefon, zdrowie i dni wolne.",
    related: ["deklaracja-przyjazdu", "bezpieczenstwo-biologiczne", "egate-nowa-zelandia"],
    blocks: [
      {
        p: `NZeTA decyduje wyłącznie o tym, czy może Pan/Pani wejść na pokład samolotu. Po wylądowaniu obowiązują już inne zasady — od kontroli granicznej i bezpieczeństwa biologicznego po jazdę samochodem, pieniądze i opiekę zdrowotną. Każda z poniższych stron została porównana z informacjami właściwego nowozelandzkiego urzędu.`,
      },
      { h2: "Na granicy" },
      {
        links: [
          { href: "/pl/deklaracja-przyjazdu/", label: "Deklaracja przyjazdu (NZTD)" },
          { href: "/pl/egate-nowa-zelandia/", label: "eGate przy wjeździe" },
          { href: "/pl/bezpieczenstwo-biologiczne/", label: "Bezpieczeństwo biologiczne" },
          { href: "/pl/limity-celne/", label: "Limity bezcłowe" },
          { href: "/pl/leki/", label: "Przewóz leków" },
        ],
      },
      { h2: "W trakcie pobytu" },
      {
        links: [
          { href: "/pl/plyny-bagaz-podreczny/", label: "Płyny w bagażu podręcznym" },
          { href: "/pl/pieniadze-i-napiwki/", label: "Pieniądze, karty i napiwki" },
          { href: "/pl/brak-zwrotu-gst/", label: "Brak zwrotu GST" },
          { href: "/pl/telefon-i-karta-sim/", label: "Telefon i karta SIM" },
          { href: "/pl/gniazdka-i-prad/", label: "Gniazdka i prąd" },
          { href: "/pl/dni-wolne/", label: "Dni wolne 2026–2027" },
          { href: "/pl/numery-alarmowe-i-bezpieczenstwo/", label: "Numery alarmowe i bezpieczeństwo" },
          { href: "/pl/opieka-medyczna/", label: "Zdrowie i ACC" },
          { href: "/pl/prowadzenie-samochodu/", label: "Jazda samochodem w Nowej Zelandii" },
          { href: "/pl/tyton-i-alkohol/", label: "Palenie, e-papierosy i alkohol" },
          { href: "/pl/lotniska-nowej-zelandii/", label: "Lotniska międzynarodowe" },
          { href: "/pl/transport-publiczny/", label: "Transport publiczny" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nowa-zelandia",
    enSlug: "egate-new-zealand",
    nav: "eGate przy wjeździe",
    title: `eGate w Nowej Zelandii: od ${F.egateMinAge} lat, także z polskim paszportem`,
    description: `Bramki eGate w Auckland, Wellington, Christchurch i Queenstown: e-paszporty z ${F.egateCountries} krajów, od ${F.egateMinAge} lat. NZTD nadal obowiązuje.`,
    related: ["deklaracja-przyjazdu", "bezpieczenstwo-biologiczne", "plyny-bagaz-podreczny"],
    blocks: [
      {
        p: `Nowozelandzka służba celna (New Zealand Customs) obsługuje automatyczne bramki eGate na czterech lotniskach — w Auckland, Wellington, Christchurch i Queenstown — zarówno przy wjeździe, jak i przy wyjeździe. Bramka odczytuje paszport elektroniczny i biometrycznie porównuje twarz podróżnego ze zdjęciem w paszporcie.`,
      },
      { h2: "Kto może korzystać z eGate" },
      {
        ul: [
          `Trzeba mieć ukończone ${F.egateMinAge} lat.`,
          `Potrzebny jest e-paszport (z symbolem chipa na okładce) wydany przez jeden z ${F.egateCountries} uprawnionych krajów i terytoriów.`,
          `Polska jest na tej liście — podobnie jak pozostałe państwa UE, Wielka Brytania, Irlandia, USA, Kanada, Australia, Japonia i Korea Południowa.`,
          `Rodziny z dziećmi poniżej 10. roku życia są kierowane do stanowiska obsługiwanego przez funkcjonariuszy straży granicznej.`,
        ],
      },
      {
        note: `NZeTA i eGate to dwie różne sprawy. NZeTA pozwala wejść na pokład samolotu, a eGate to jedynie sposób sprawdzenia paszportu po przylocie. Jedno nie wynika z drugiego.`,
      },
      { h2: "Deklaracja przyjazdu nadal obowiązuje" },
      {
        p: `Wszyscy przylatujący muszą przed kontrolą paszportową wypełnić New Zealand Traveller Declaration (NZTD) — także osoby korzystające z eGate. Deklaracja jest bezpłatna. Jest powiązana z paszportem i sprawdzana automatycznie podczas skanowania w bramce, więc nie trzeba jej drukować.`,
      },
      { h2: "Przy bramce" },
      {
        ul: [
          `Proszę przygotować paszport do zeskanowania.`,
          `Należy zdjąć kapelusz, szal lub zasłonę, które zakrywają część twarzy.`,
          `Okulary można zostawić, jeśli są na zdjęciu w paszporcie, a oprawki są cienkie.`,
          `Przy wyjeździe należy mieć przygotowany paszport i kartę pokładową.`,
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
          label: "New Zealand Customs Service — jedenaście kolejnych krajów i terytoriów z dostępem do eGate (paźdz. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Czy podróżni z polskim paszportem mogą korzystać z eGate?",
        a: `Tak. Polska jest na liście eGate nowozelandzkiej służby celnej — pod warunkiem posiadania e-paszportu i ukończenia ${F.egateMinAge} lat.`,
      },
      {
        q: "Czy muszę wypełnić deklarację przyjazdu, jeśli korzystam z eGate?",
        a: "Tak. Wszyscy podróżni muszą wypełnić NZTD przed kontrolą paszportową. Bramka eGate sprawdza ją automatycznie podczas skanowania paszportu.",
      },
      {
        q: "Czy moje ośmioletnie dziecko może przejść przez eGate?",
        a: `Nie. Minimalny wiek to ${F.egateMinAge} lat, a rodziny z dziećmi poniżej 10. roku życia są kierowane do stanowiska z funkcjonariuszami.`,
      },
    ],
  },

  /* ── Płyny ── */
  {
    slug: "plyny-bagaz-podreczny",
    enSlug: "airport-security-liquids",
    nav: "Płyny w bagażu podręcznym",
    title: `Płyny w bagażu podręcznym w Nowej Zelandii: ${F.liquidsContainerMl} ml, tylko na lotach międzynarodowych`,
    description: `Loty międzynarodowe z Nowej Zelandii: płyny w bagażu podręcznym w pojemnikach do ${F.liquidsContainerMl} ml, jedna torebka ${F.liquidsBagLitres} l. Loty krajowe: bez limitu.`,
    related: ["tranzyt-auckland", "egate-nowa-zelandia", "bezpieczenstwo-biologiczne"],
    blocks: [
      {
        p: `Kontrolę bezpieczeństwa na nowozelandzkich lotniskach prowadzi Aviation Security Service (AvSec). Jego zasady dotyczące proszków, płynów, aerozoli i żeli obejmują bagaż podręczny na lotach międzynarodowych — nie dotyczą lotów krajowych ani bagażu rejestrowanego.`,
      },
      { h2: "Loty międzynarodowe: limity" },
      {
        ul: [
          `Każdy pojemnik może mieć pojemność najwyżej ${F.liquidsContainerMl} ml — liczy się wielkość pojemnika, a nie to, ile w nim zostało.`,
          `Wszystkie pojemniki muszą zmieścić się w jednej zamykanej plastikowej torebce o wymiarach ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (około ${F.liquidsBagLitres} l).`,
          `Jeśli na pojemniku podano mililitry i gramy, liczą się mililitry.`,
          `Pojemniki z aerozolem muszą mieć nasadkę lub blokadę.`,
          `Wszystko, co jest większe, należy nadać w bagażu rejestrowanym.`,
        ],
      },
      { h2: "Osobny limit dla proszków" },
      {
        p: `Nowa Zelandia ogranicza ponadto proszki nieorganiczne (np. niektóre kosmetyki lub sole do kąpieli) do ${F.powdersMl} ml lub ${F.powdersMl} g na osobę — mniej więcej tyle, ile mieści puszka napoju. Proszków nie trzeba wkładać do plastikowej torebki.`,
      },
      { h2: "Wyjątki" },
      {
        ul: [
          `Leki na receptę potrzebne w trakcie lotu: w oryginalnym opakowaniu, wystawione na Pana/Pani nazwisko (zgodne z dokumentem podróży), z zaświadczeniem lekarskim, jeśli potrzeba nie jest oczywista.`,
          `Jedzenie, napoje, mleko modyfikowane, mleko i jedzenie dla małego dziecka w ilości odpowiedniej do długości lotu.`,
          `Specjalne produkty dietetyczne, z zaświadczeniem od lekarza.`,
          `Towary bezcłowe kupione w Nowej Zelandii po przejściu kontroli bezpieczeństwa.`,
        ],
      },
      {
        note: `Mrożona żywność nadal jest traktowana jak płyn, jeśli w temperaturze pokojowej jest płynna lub da się ją rozsmarować. Jeśli podróż prowadzi przez inne kraje, AvSec zaleca sprawdzenie zasad na każdym lotnisku na trasie — także w odniesieniu do zakupów bezcłowych z Nowej Zelandii.`,
      },
      { h2: "Loty krajowe" },
      {
        p: `Na lotach wewnątrz Nowej Zelandii nie ma ograniczeń dotyczących płynów, a leki można przewozić bez ograniczeń. Na niektórych lotach regionalnych samolotami mającymi mniej niż 90 miejsc w ogóle nie ma kontroli bezpieczeństwa.`,
      },
      {
        p: `AvSec zaleca przybycie na lotnisko 90 minut przed lotem krajowym i trzy godziny przed lotem międzynarodowym.`,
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
        q: "Czy na lotach krajowych w Nowej Zelandii obowiązuje limit płynów?",
        a: "Nie. Limity AvSec dotyczą wyłącznie bagażu podręcznego na lotach międzynarodowych.",
      },
      {
        q: "Czy mogę przenieść przez kontrolę mleko dla dziecka?",
        a: "Tak. Mleko modyfikowane, mleko, jedzenie i napoje dla małego dziecka są dozwolone ponad limit, w ilości odpowiedniej do długości lotu.",
      },
      {
        q: "Czy w porządku jest do połowy pusta butelka 200 ml?",
        a: `Nie zostanie przepuszczona. Decyduje wielkość pojemnika — każdy pojemnik powyżej ${F.liquidsContainerMl} ml zostanie odrzucony, nawet jeśli zawiera mniej.`,
      },
    ],
  },

  /* ── Pieniądze ── */
  {
    slug: "pieniadze-i-napiwki",
    enSlug: "money-and-tipping",
    nav: "Pieniądze, karty i napiwki",
    title: "Pieniądze w Nowej Zelandii: gotówka, karty, GST i napiwki",
    description: `Płaci się w dolarach nowozelandzkich. Ceny zawierają ${F.gstRate} GST albo to wyraźnie zaznaczają, napiwki nie są zwyczajem, gotówkę od ${F.customsCashThreshold} trzeba zgłosić.`,
    related: ["brak-zwrotu-gst", "koszt", "deklaracja-przyjazdu"],
    blocks: [
      {
        p: `Walutą jest dolar nowozelandzki (NZD). Najczęściej akceptowane są karty Visa i Mastercard, a wiele sklepów w większych miastach przyjmuje Apple Pay. Czeki podróżne nie są już akceptowane.`,
      },
      { h2: "Banknoty, monety i zaokrąglanie" },
      {
        ul: [
          `Banknoty: 5, 10, 20, 50 i 100 dolarów.`,
          `Monety: 10, 20 i 50 centów oraz 1 i 2 dolary — nie ma monet 1-, 2- ani 5-centowych.`,
          `Przy płatności gotówką kwoty są zaokrąglane: większość sklepów zaokrągla kwoty kończące się na 1–4 centy w dół, a na 6–9 centów w górę. Sposób postępowania z 5 centami ustala sklep.`,
        ],
      },
      { h2: `GST wynosi ${F.gstRate}` },
      {
        p: `Od towarów i usług pobierany jest podatek Goods and Services Tax (GST) w wysokości ${F.gstRate}. Według Commerce Commission ceny muszą zawierać GST albo jasno informować, że go nie zawierają. Można rozsądnie oczekiwać, że cena z półki będzie obowiązywać również przy kasie. Informacja drobnym drukiem, że GST zostanie doliczony, z reguły nie wystarcza.`,
      },
      {
        note: `Osoby odwiedzające nie mogą odzyskać GST przy wyjeździe. Kto chce go uniknąć przy większym zakupie, musi to załatwić w chwili zakupu — zob. stronę o zwrocie GST.`,
      },
      { h2: "Dopłaty za płatność kartą" },
      {
        p: `Niektóre sklepy pobierają dopłatę za płatność kartą. Musi być ona wtedy wyraźnie oznaczona — na tabliczce przy terminalu lub w koszyku internetowym. Od przedsiębiorców oczekuje się, że zaoferują co najmniej jedną formę płatności bez dopłaty; na miejscu oznacza to zazwyczaj włożenie karty debetowej do terminala lub przeciągnięcie jej zamiast płatności zbliżeniowej.`,
      },
      { h2: "Napiwki" },
      {
        p: `Napiwki w Nowej Zelandii nie są obowiązkowe, także w restauracjach i barach. Hotele i restauracje nie doliczają opłaty serwisowej do rachunku. Napiwek za dobrą obsługę to wyłącznie Pana/Pani decyzja.`,
      },
      { h2: `Gotówka od ${F.customsCashThreshold}` },
      {
        p: `Gotówkę w kwocie ${F.customsCashThreshold} lub większej (albo jej równowartość w obcej walucie) trzeba zgłosić służbie celnej — przy wjeździe i przy wyjeździe. Przy wyjeździe służy do tego Border Cash Report, w wersji papierowej lub online w ciągu 72 godzin przed podróżą.`,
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
        q: "Czy w Nowej Zelandii daje się napiwki?",
        a: "Nie jest to oczekiwane. Według Tourism New Zealand napiwki nie są obowiązkowe nawet w restauracjach i barach, a rachunek nie zawiera opłaty serwisowej.",
      },
      {
        q: "Czy ceny są podawane z podatkiem?",
        a: `Z reguły tak. Ceny muszą zawierać ${F.gstRate} GST albo wyraźnie informować, że go nie zawierają.`,
      },
      {
        q: "Ile gotówki mogę wwieźć do Nowej Zelandii?",
        a: `Nie ma górnego limitu, ale kwotę ${F.customsCashThreshold} lub większą (albo równowartość w obcej walucie) trzeba zgłosić służbie celnej przy wjeździe i przy wyjeździe.`,
      },
    ],
  },

  /* ── Zwrot GST ── */
  {
    slug: "brak-zwrotu-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Brak zwrotu GST",
    title: "Zwrot GST dla turystów w Nowej Zelandii? Nie istnieje — oto co można zrobić",
    description: `Nowa Zelandia nie zwraca GST osobom odwiedzającym. ${F.gstRate} można uniknąć tylko przy zakupie: strefa bezcłowa, wysyłka za granicę lub odbiór w strefie zastrzeżonej lotniska.`,
    related: ["pieniadze-i-napiwki", "plyny-bagaz-podreczny", "deklaracja-przyjazdu"],
    blocks: [
      {
        p: `Wiele krajów zwraca wyjeżdżającym podróżnym podatek od sprzedaży. Nowa Zelandia tego nie robi. Nowozelandzka służba celna mówi to jednoznacznie: od towarów kupionych w Nowej Zelandii zwrot GST nie przysługuje. Na lotnisku nie ma punktu zwrotu podatku ani formularza do złożenia później.`,
      },
      { h2: "Jak kupić bez GST" },
      {
        p: `GST można uniknąć tylko wtedy, gdy załatwi się to już przy zakupie. Służba celna wymienia trzy możliwości:`,
      },
      {
        ul: [
          `Zakup w sklepie bezcłowym.`,
          `Zlecenie sprzedawcy wysyłki towaru za granicę.`,
          `Zlecenie sprzedawcy dostarczenia towaru do strefy zastrzeżonej — np. do punktu odbioru w terminalu międzynarodowym za kontrolą celną i kontrolą bezpieczeństwa — gdzie odbiera go Pan/Pani przy wylocie.`,
        ],
      },
      {
        p: `Urząd skarbowy Inland Revenue traktuje taką sprzedaż jako zwolnioną z GST (zero-rated): sprzedawca wysyła towar za granicę albo przesyła go na lotnisko, gdzie odbiera go Pan/Pani przy wylocie. Przed zapłatą warto zapytać, czy sklep oferuje taką możliwość — nie każdy sprzedawca to robi.`,
      },
      {
        note: `Towary kupione w ten sposób opuszczają Nową Zelandię razem z Panem/Panią lub są wysyłane za granicę. W kraju docelowym mogą wówczas obowiązywać cła lub podatki, zgodnie z tamtejszymi limitami zwolnień.`,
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
        q: "Czy mogę odzyskać GST na lotnisku w Auckland?",
        a: "Nie. Nowa Zelandia nie ma procedury zwrotu GST dla osób odwiedzających. GST można uniknąć tylko przy zakupie — w sklepach bezcłowych, przez wysyłkę towaru przez sprzedawcę albo dostawę do strefy zastrzeżonej lotniska.",
      },
      {
        q: "Czy cena w sklepie bezcłowym jest już bez GST?",
        a: "Sprzedaż w sklepach bezcłowych na rzecz wyjeżdżających podróżnych międzynarodowych jest zwolniona z GST (zero-rated) — dlatego sprzedaje się tam bez GST.",
      },
    ],
  },

  /* ── Telefon ── */
  {
    slug: "telefon-i-karta-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Telefon i karta SIM",
    title: "Telefon w Nowej Zelandii: karta SIM, zasięg i Wi-Fi",
    description: `Aby korzystać z lokalnej sieci, potrzebna jest nowozelandzka karta SIM. W miastach dobry zasięg, poza nimi luki. Numer ${F.emergencyNumber} jest bezpłatny także bez środków na koncie.`,
    related: ["numery-alarmowe-i-bezpieczenstwo", "prowadzenie-samochodu", "gniazdka-i-prad"],
    blocks: [
      {
        p: `Rada Tourism New Zealand jest prosta: kto chce korzystać z zagranicznego telefonu do rozmów i mobilnej transmisji danych w nowozelandzkiej sieci, powinien kupić kartę SIM u jednego z lokalnych operatorów — zalecana jest oferta na kartę (prepaid).`,
      },
      { h2: "Przed zakupem" },
      {
        ul: [
          `Jeśli zamiast tego chce Pan/Pani korzystać z roamingu na swojej dotychczasowej karcie SIM, proszę przed podróżą zapytać własnego operatora o ceny — opłaty roamingowe ustala operator, a nie Nowa Zelandia.`,
          `Pakiety prepaid różnią się przede wszystkim ilością danych; oferty najlepiej porównać bezpośrednio na stronach operatorów.`,
        ],
      },
      { h2: "Zasięg sieci" },
      {
        p: `Większe miasta i miejscowości mają silny zasięg sieci komórkowej, dostępne jest 5G. Poza nimi zasięg jest bardzo zróżnicowany. Na niektórych obszarach wiejskich i odludnych zasięgu nie ma wcale. W terenie nie należy zakładać, że uda się wezwać pomoc telefonem komórkowym.`,
      },
      { h2: "Bezpłatne Wi-Fi" },
      {
        p: `Duże lotniska i niektóre lotniska regionalne oferują w terminalach bezpłatne Wi-Fi, podobnie jak biblioteki publiczne w całym kraju.`,
      },
      { h2: "Połączenia alarmowe" },
      {
        p: `Połączenia z numerem ${F.emergencyNumber} są bezpłatne i działają z telefonu komórkowego nawet bez środków na koncie. Wybranie numeru 112 z telefonu komórkowego w Nowej Zelandii również łączy z numerem ${F.emergencyNumber}.`,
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
        q: "Czy numer 112 działa w Nowej Zelandii?",
        a: `Tak. Według nowozelandzkiej policji połączenie z numerem 112 z telefonu komórkowego w Nowej Zelandii jest przekierowywane na ${F.emergencyNumber}.`,
      },
      {
        q: "Czy na szlakach turystycznych jest zasięg?",
        a: "Często nie. Na niektórych obszarach wiejskich i odludnych nie ma zasięgu sieci. W teren warto zabrać osobisty nadajnik ratunkowy (Personal Locator Beacon), zamiast polegać na telefonie.",
      },
    ],
  },

  /* ── Gniazdka ── */
  {
    slug: "gniazdka-i-prad",
    enSlug: "power-plugs",
    nav: "Gniazdka i prąd",
    title: `Gniazdka w Nowej Zelandii: typ I, ${F.voltage} ${F.frequency} — potrzebny adapter`,
    description: `Nowa Zelandia używa wtyczek typu I z dwoma ukośnymi płaskimi bolcami, sieć ${F.voltage}, ${F.frequency}. Wtyczki europejskie wymagają adaptera.`,
    related: ["telefon-i-karta-sim", "pieniadze-i-napiwki", "czym-jest-nzeta"],
    blocks: [
      {
        p: `W Nowej Zelandii stosuje się wtyczkę typu I — taką samą jak w Australii i na wielu wyspach Pacyfiku. Ma ona trzy płaskie bolce: dwa ustawione ukośnie jak odwrócona litera V i jeden pionowy pod nimi. Napięcie w sieci wynosi ${F.voltage} przy ${F.frequency}.`,
      },
      { h2: "Adapter czy przetwornica napięcia?" },
      {
        ul: [
          `Adapter zmienia jedynie kształt wtyczki. Jest potrzebny, jeśli urządzenie nie ma już wtyczki typu I — wtyczki europejskie (typ C/F) nie pasują do nowozelandzkich gniazdek.`,
          `Przetwornica napięcia (transformator) zmienia napięcie. Jest potrzebna tylko wtedy, gdy urządzenie nie jest przystosowane do nowozelandzkiego napięcia.`,
          `Proszę sprawdzić tabliczkę znamionową urządzenia lub ładowarki: Tourism New Zealand radzi upewnić się, że wyraźnie podano na niej, iż urządzenie może bezpiecznie pracować przy napięciu do 240 V.`,
          `Jeśli nie — jak w przypadku niektórych urządzeń przeznaczonych dla krajów o niższym napięciu, takich jak USA, Kanada czy Japonia — potrzebna jest dodatkowo przetwornica napięcia.`,
        ],
      },
      {
        note: `W wielu łazienkach hotelowych i motelowych jest gniazdko 110 V. Jest ono przeznaczone wyłącznie do golarek elektrycznych (obciążenie do 20 W) — nie należy podłączać do niego niczego innego.`,
      },
      {
        p: `Urządzenia elektryczne sprzedawane w Nowej Zelandii muszą być przystosowane do standardowej sieci ${F.voltage} ${F.frequency} i odpowiednio oznaczone.`,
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
        q: "Czy wtyczki europejskie pasują do gniazdek w Nowej Zelandii?",
        a: "Nie. Wtyczki europejskie (typ C/F) wymagają adaptera do nowozelandzkich gniazdek typu I.",
      },
      {
        q: "Czy australijska wtyczka zadziała w Nowej Zelandii?",
        a: "Tak. Oba kraje stosują wtyczkę typu I.",
      },
    ],
  },

  /* ── Dni wolne ── */
  {
    slug: "dni-wolne",
    enSlug: "public-holidays",
    nav: "Dni wolne 2026–2027",
    title: "Dni wolne od pracy w Nowej Zelandii w latach 2026 i 2027 (oraz kiedy sklepy są zamknięte)",
    description:
      "Oficjalne dni wolne od pracy w Nowej Zelandii w latach 2026 i 2027, regionalne Anniversary Days oraz trzy i pół dnia, w które zamknięte są niemal wszystkie sklepy.",
    related: ["dlugosc-pobytu", "pieniadze-i-napiwki", "prowadzenie-samochodu"],
    blocks: [
      {
        p: `Poniższe daty to dni wolne od pracy opublikowane przez Employment New Zealand. Jeśli święto przypada w weekend, często przenosi się je na następny poniedziałek („Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Nowy Rok (New Year's Day) — czwartek, 1 stycznia; dzień po Nowym Roku — piątek, 2 stycznia`,
          `Waitangi Day — piątek, 6 lutego`,
          `Wielki Piątek — 3 kwietnia; Poniedziałek Wielkanocny — 6 kwietnia`,
          `Anzac Day — sobota, 25 kwietnia (dla większości pracowników poniedziałek, 27 kwietnia)`,
          `King's Birthday (urodziny króla) — poniedziałek, 1 czerwca`,
          `Matariki — piątek, 10 lipca`,
          `Labour Day — poniedziałek, 26 października`,
          `Boże Narodzenie (Christmas Day) — piątek, 25 grudnia; Boxing Day — sobota, 26 grudnia (dla większości pracowników poniedziałek, 28 grudnia)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Nowy Rok — piątek, 1 stycznia; dzień po Nowym Roku — sobota, 2 stycznia (poniedziałek, 4 stycznia)`,
          `Waitangi Day — sobota, 6 lutego (poniedziałek, 8 lutego)`,
          `Wielki Piątek — 26 marca; Poniedziałek Wielkanocny — 29 marca`,
          `Anzac Day — niedziela, 25 kwietnia (poniedziałek, 26 kwietnia)`,
          `King's Birthday — poniedziałek, 7 czerwca`,
          `Matariki — piątek, 25 czerwca`,
          `Labour Day — poniedziałek, 25 października`,
          `Boże Narodzenie — sobota, 25 grudnia (poniedziałek, 27 grudnia); Boxing Day — niedziela, 26 grudnia (wtorek, 28 grudnia)`,
        ],
      },
      {
        note: `W tabeli Employment New Zealand na rok 2027 Anzac Day figuruje jako „Saturday 25 April”. 25 kwietnia 2027 r. przypada jednak w niedzielę; nie wpływa to na wolny poniedziałek 26 kwietnia.`,
      },
      { h2: "Regionalne Anniversary Days" },
      {
        p: `Każdy region ma dodatkowo własny dzień rocznicowy (Anniversary Day), zwykle w poniedziałek najbliższy historycznej dacie. Przykłady:`,
      },
      {
        ul: [
          `Wellington — poniedziałek, 19 stycznia 2026 / poniedziałek, 25 stycznia 2027`,
          `Auckland — poniedziałek, 26 stycznia 2026 / poniedziałek, 1 lutego 2027`,
          `Otago — poniedziałek, 23 marca 2026 / poniedziałek, 22 marca 2027`,
          `Canterbury — piątek, 13 listopada 2026 / piątek, 12 listopada 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand zaznacza, że lista regionalna może zawierać błędy, a najbardziej wiarygodnym źródłem jest miejscowy samorząd (council).`,
      },
      { h2: "Kiedy niemal wszystkie sklepy są zamknięte" },
      {
        ul: [
          `Boże Narodzenie (25 grudnia)`,
          `Wielki Piątek`,
          `Niedziela Wielkanocna (nie jest dniem wolnym od pracy, ale sklepy są zamknięte — niektóre councils zezwalają lokalnie na otwarcie)`,
          `Anzac Day do godziny 13:00`,
        ],
      },
      {
        p: `W te dni niektóre sklepy mogą jednak być otwarte, np. sprzedające żywność i napoje lub gotowe posiłki. Niektóre miejscowości turystyczne, takie jak Queenstown i Taupō, mają szczególne wyjątki.`,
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
        q: "Kiedy przypada Matariki?",
        a: "W piątek, 10 lipca 2026 r., oraz w piątek, 25 czerwca 2027 r.",
      },
      {
        q: "Czy sklepy w Nowej Zelandii są otwarte w Boże Narodzenie?",
        a: "Niemal wszystkie sklepy muszą być zamknięte w Boże Narodzenie, Wielki Piątek, Niedzielę Wielkanocną oraz w Anzac Day do godziny 13:00. Wyjątki dotyczą m.in. sklepów z żywnością i napojami oraz niektórych miejscowości turystycznych.",
      },
    ],
  },

  /* ── Numery alarmowe ── */
  {
    slug: "numery-alarmowe-i-bezpieczenstwo",
    enSlug: "emergency-and-safety",
    nav: "Numery alarmowe i bezpieczeństwo",
    title: `Numery alarmowe w Nowej Zelandii: ${F.emergencyNumber}, ${F.policeNonEmergency} i bezpieczeństwo na szlaku`,
    description: `${F.emergencyNumber} — policja, straż pożarna i pogotowie, ${F.policeNonEmergency} — policja w sprawach niepilnych. Co robić w razie trzęsienia ziemi, tsunami i przed wyjściem na szlak.`,
    related: ["opieka-medyczna", "telefon-i-karta-sim", "prowadzenie-samochodu"],
    blocks: [
      { h2: "Ważne numery" },
      {
        ul: [
          `${F.emergencyNumber} — policja, straż pożarna lub pogotowie ratunkowe. Bezpłatny, działa także z telefonu komórkowego bez środków na koncie. Numer 112 wybrany z telefonu komórkowego również jest przekierowywany na ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — policja w sprawach, które nie są nagłe, całodobowo (lub zgłoszenie online).`,
          `${F.roadIncidentMobile} — pilne, ale niezagrażające życiu zdarzenia drogowe, bezpłatnie z telefonu komórkowego (nie z telefonu stacjonarnego).`,
          `Healthline ${F.healthline} — bezpłatne całodobowe porady zdrowotne, z pomocą tłumaczy.`,
        ],
      },
      {
        p: `Jeśli nie ma Pan/Pani pewności, czy to rzeczywiście nagły wypadek, i jest Pan/Pani zaniepokojony/zaniepokojona, nowozelandzka policja radzi: proszę zadzwonić pod ${F.emergencyNumber} i zapytać dyspozytora.`,
      },
      { h2: "Trzęsienie ziemi: Drop, Cover, Hold" },
      {
        p: `Cała Nowa Zelandia jest zagrożona trzęsieniami ziemi. Gdy ziemia się trzęsie: należy paść na ręce i kolana, osłonić głowę i kark (pod solidnym stołem, jeśli jest w odległości kilku kroków) i trzymać się, aż wstrząsy ustaną. Nie należy wybiegać na zewnątrz ani stawać w drzwiach.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Zagrożony może być każdy odcinek wybrzeża. Jeśli przebywa Pan/Pani w pobliżu wybrzeża, a trzęsienie ziemi trwa dłużej niż minutę lub utrudnia utrzymanie się na nogach, należy natychmiast udać się na wyżej położony teren lub jak najdalej w głąb lądu — najlepiej pieszo lub rowerem. Nie należy czekać na oficjalne ostrzeżenie i nigdy nie należy iść oglądać tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Władze mogą wysyłać ostrzeżenia na telefony komórkowe znajdujące się na zagrożonym obszarze. Komunikatowi towarzyszy głośny sygnał; należy przerwać to, co się robi, i postępować zgodnie z instrukcjami. Rejestracja nie jest potrzebna. Większość telefonów kupionych po 2017 r. może odbierać te ostrzeżenia.`,
      },
      { h2: "Przed wyjściem na szlak" },
      {
        ul: [
          `Proszę wybrać trasę odpowiednią do swojej kondycji i doświadczenia oraz sprawdzić prognozę pogody — w górach pogoda zmienia się szybko.`,
          `Należy zabrać ciepłą odzież i dodatkowe jedzenie.`,
          `Plan wycieczki warto zostawić zaufanej osobie, z godziną, po której ma ona zaalarmować służby, jeśli Pan/Pani nie wróci.`,
          `Należy mieć możliwość wezwania pomocy. Zasięg sieci komórkowej jest niepełny; osobisty nadajnik ratunkowy (Personal Locator Beacon, PLB) działa także tam, gdzie telefony zawodzą. PLB można wypożyczyć m.in. w kilku centrach dla odwiedzających Department of Conservation.`,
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
        q: "Jaki jest numer alarmowy w Nowej Zelandii?",
        a: `${F.emergencyNumber}. Obsługuje policję, straż pożarną i pogotowie ratunkowe, jest bezpłatny i działa z telefonu komórkowego nawet bez środków na koncie. Numer 112 wybrany z komórki jest przekierowywany na ${F.emergencyNumber}.`,
      },
      {
        q: "Co zrobić, gdy na plaży poczuję silne trzęsienie ziemi?",
        a: "Drop, Cover, Hold, aż wstrząsy ustaną — a potem natychmiast na wyżej położony teren lub w głąb lądu. Długie lub silne trzęsienie ziemi samo w sobie jest ostrzeżeniem przed tsunami.",
      },
    ],
  },

  /* ── Zdrowie ── */
  {
    slug: "opieka-medyczna",
    enSlug: "healthcare-for-visitors",
    nav: "Zdrowie i ACC",
    title: "Opieka medyczna w Nowej Zelandii dla odwiedzających: ACC, koszty, ubezpieczenie",
    description:
      "ACC może pokryć leczenie urazów powypadkowych u odwiedzających, ale nie choroby. Umowy o opiece zdrowotnej istnieją tylko z Wielką Brytanią i Australią, nie z Polską.",
    related: ["numery-alarmowe-i-bezpieczenstwo", "telefon-i-karta-sim", "dlugosc-pobytu"],
    blocks: [
      {
        p: `Publiczna opieka zdrowotna w Nowej Zelandii dla większości odwiedzających nie jest bezpłatna. To, ile Pan/Pani zapłaci, zależy od dwóch odrębnych kwestii: czy doznał(a) Pan/Pani urazu w wypadku oraz czy przysługuje Panu/Pani prawo do opieki finansowanej ze środków publicznych.`,
      },
      { h2: "Wypadki: ACC" },
      {
        p: `Nowa Zelandia ma system ubezpieczenia od następstw wypadków niezależny od winy, prowadzony przez Accident Compensation Corporation (ACC). Może on pokryć leczenie urazów powypadkowych niezależnie od statusu rezydenta — a więc także u osób odwiedzających. O złożeniu wniosku decyduje lekarz lub szpital; formularz wniosku wypełnia się w trakcie leczenia, a ACC musi przyjąć wniosek, zanim dokona płatności.`,
      },
      {
        note: `ACC dotyczy urazów spowodowanych wypadkami. Nie jest to ubezpieczenie zdrowotne: choroba nie jest wypadkiem, a nawet w przypadku urazów ACC nie pokrywa wszystkiego. Według informacji rządowych część kosztów może Pan/Pani ponieść samodzielnie.`,
      },
      { h2: "Choroba: z reguły płaci się samemu" },
      {
        p: `Odwiedzający bez prawa do opieki finansowanej ze środków publicznych mogą korzystać z usług publicznych, ale zwykle muszą za nie zapłacić. Przychodnie lekarzy rodzinnych (GP) są prywatnymi przedsiębiorstwami, same ustalają opłaty i od niezapisanych pacjentów pobierają zazwyczaj wyższą stawkę („casual rate”). Zapisać się mogą tylko osoby uprawnione do opieki finansowanej ze środków publicznych. Przed wizytą warto zapytać o cenę.`,
      },
      { h2: "Umowy tylko z Wielką Brytanią i Australią" },
      {
        ul: [
          `Wielka Brytania: obywatele brytyjscy mający zwykłe miejsce zamieszkania w Wielkiej Brytanii otrzymują pilne leczenie dolegliwości, które pojawiły się lub nasiliły po przyjeździe, na takich samych zasadach jak Nowozelandczycy. Nie obejmuje to osób z prawem stałego pobytu w Wielkiej Brytanii bez obywatelstwa brytyjskiego.`,
          `Australia: Australijczycy przebywający z czasową wizytą otrzymują niezbędne bezpośrednio leczenie, w tym szpitalne i refundowane leki — ale bez refundowanych wizyt u lekarza rodzinnego i bez bezpłatnego transportu sanitarnego.`,
          `Z żadnym innym krajem taka umowa nie obowiązuje — także z Polską.`,
        ],
      },
      {
        p: `Health New Zealand zaznacza, że żadna z tych dwóch umów nie obejmuje wszystkiego oraz że od 1 grudnia 2026 r. zmieniają się zasady określające, komu przysługuje opieka zdrowotna finansowana ze środków publicznych.`,
      },
      { h2: "Ubezpieczenie podróżne" },
      {
        p: `Rząd Nowej Zelandii stanowczo zaleca odwiedzającym wykupienie kompleksowego ubezpieczenia podróżnego z pełnym ubezpieczeniem kosztów leczenia — zwłaszcza jeśli nie przysługuje im prawo do opieki finansowanej ze środków publicznych. Ponieważ z Polską nie ma umowy, dotyczy to bezpośrednio podróżnych z polskim paszportem.`,
      },
      { h2: "Gdzie szukać pomocy" },
      {
        ul: [
          `Nagły wypadek: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — bezpłatne całodobowe porady, dostępni tłumacze. Wskaże także dyżurującego lekarza rodzinnego lub aptekę.`,
          `Interwencje karetki są bezpłatne w regionie Wellington; gdzie indziej St John pobiera opłaty za niektóre przyjazdy.`,
          `W większych miejscowościach działają apteki dyżurne.`,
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
        q: "Czy ACC płaci także za turystów?",
        a: "ACC może pokryć leczenie urazów powypadkowych niezależnie od statusu rezydenta, o ile przyjmie wniosek. ACC nie obejmuje chorób, a część kosztów może Pan/Pani ponieść samodzielnie.",
      },
      {
        q: "Czy leczenie jest bezpłatne dla odwiedzających z Polski?",
        a: "Nie. Nowa Zelandia ma umowy o opiece zdrowotnej tylko z Wielką Brytanią i Australią. Pozostali odwiedzający zwykle płacą sami — dlatego rząd zaleca ubezpieczenie podróżne z pełnym ubezpieczeniem kosztów leczenia.",
      },
    ],
  },

  /* ── Jazda samochodem ── */
  {
    slug: "prowadzenie-samochodu",
    enSlug: "driving-in-new-zealand",
    nav: "Jazda samochodem w Nowej Zelandii",
    title: "Jazda samochodem w Nowej Zelandii z zagranicznym prawem jazdy: czego potrzebują odwiedzający",
    description:
      "Ruch lewostronny, prawo jazdy zawsze przy sobie, a jeśli nie jest po angielsku — dodatkowo tłumaczenie lub IDP. Limity alkoholu i zmiana z listopada 2026 r.",
    related: ["numery-alarmowe-i-bezpieczenstwo", "dlugosc-pobytu", "tyton-i-alkohol", "telefon-i-karta-sim"],
    blocks: [
      {
        p: `Odwiedzający mogą prowadzić w Nowej Zelandii na podstawie zagranicznego prawa jazdy, o ile jest ono aktualne i ważne, a uprawnienia do kierowania nie zostały im w Nowej Zelandii odebrane ani zawieszone. NZeTA nie ma z tym nic wspólnego — nie zastępuje prawa jazdy ani go nie ogranicza.`,
      },
      { h2: "Jak długo ważne jest zagraniczne prawo jazdy" },
      {
        ul: [
          `Do 31 października 2026 r.: z zagranicznym prawem jazdy na samochód osobowy do 18 miesięcy od ostatniego wjazdu, z prawem jazdy na motocykl lub samochód ciężarowy — 12 miesięcy.`,
          `Od 1 listopada 2026 r.: dla praw jazdy na samochód osobowy okres ten skraca się do 12 miesięcy od dnia ostatniego wjazdu.`,
          `Jeśli wjechał(a) Pan/Pani między 1 listopada 2024 r. a 31 października 2026 r., nadal obowiązuje Pana/Panią okres 18 miesięcy.`,
        ],
      },
      {
        p: `Z polskim paszportem może Pan/Pani przebywać jako odwiedzający do ${F.stayMonths} miesięcy podczas jednego pobytu (${F.stayUkMonths} miesięcy dotyczy wyłącznie paszportów brytyjskich). Te terminy mają więc znaczenie tylko wtedy, gdy zostaje Pan/Pani na znacznie dłużej na podstawie innej wizy.`,
      },
      { h2: "Jeśli prawo jazdy nie jest w języku angielskim" },
      {
        p: `Wówczas potrzebne jest dodatkowo dokładne tłumaczenie na język angielski lub międzynarodowe prawo jazdy (IDP) — i zawsze także oryginał prawa jazdy. Tłumaczenie musi pochodzić od biura tłumaczeń zatwierdzonego przez NZ Transport Agency (NZTA), od ambasady, konsulatu lub wysokiej komisji albo od urzędu, który wydał prawo jazdy. IDP wydane na podstawie konwencji ONZ o ruchu drogowym jest uznawane za tłumaczenie; w przypadku praw jazdy na samochód osobowy może być ważne lub nieważne od nie więcej niż sześciu miesięcy.`,
      },
      {
        note: `Władze Nowej Zelandii nie określają, czy prawo jazdy danego kraju uznaje się za wydane „w języku angielskim”. Zasada brzmi jedynie: jeśli nie jest w języku angielskim, potrzebne są uznane tłumaczenie lub IDP oraz oryginał. Jeśli planuje Pan/Pani wynająć samochód, NZTA zaleca, aby przed podpisaniem umowy sprawdzić u wypożyczalni, czy prawo jazdy jest odpowiednie dla danego pojazdu. Minimalny wiek i inne warunki ustala każda firma samodzielnie.`,
      },
      { h2: "Przepisy, które często zaskakują odwiedzających" },
      {
        ul: [
          `Jazda lewą stroną — także na każdym skrzyżowaniu i przy wjeździe na drogę należy trzymać się lewej strony.`,
          `Przy znaku stop należy całkowicie się zatrzymać, a następnie ustąpić pierwszeństwa wszystkim pojazdom. Na rondzie jeździ się zgodnie z ruchem wskazówek zegara i ustępuje pierwszeństwa pojazdom z prawej.`,
          `Na mostach jednopasowych mała czerwona strzałka na znaku wskazuje, który kierunek musi czekać.`,
          `Ciągła żółta linia po Pana/Pani stronie linii środkowej oznacza zakaz wyprzedzania.`,
          `Wszyscy w pojeździe muszą mieć zapięte pasy; dzieci poniżej 7 lat potrzebują atestowanego fotelika.`,
          `Trzymanie telefonu w ręku podczas jazdy jest zabronione — mandat NZ$150 i 20 punktów karnych.`,
          `Ograniczenia prędkości podaje się w km/h i są widoczne na znakach. Pojazdy powyżej 3500 kg lub z przyczepą (także kempingową) mogą jechać najwyżej 90 km/h, nawet tam, gdzie dozwolone jest 100.`,
        ],
      },
      { h2: "Alkohol, narkotyki i przekroczenie prędkości" },
      {
        ul: [
          `Kierowcy od 20. roku życia: limit 250 mikrogramów alkoholu na litr wydychanego powietrza (50 mg na 100 ml krwi).`,
          `Kierowcy poniżej 20 lat: limit wynosi zero.`,
          `Policja może w każdej chwili przeprowadzić badanie wydychanego powietrza i test śliny na obecność narkotyków.`,
          `Mandaty za przekroczenie prędkości wynoszą od NZ$30 (mniej niż 10 km/h ponad limit) do NZ$630 (do 50 km/h ponad limit); przy przekroczeniu o ponad 40 km/h grozi dodatkowo 28-dniowy zakaz prowadzenia pojazdów.`,
        ],
      },
      {
        p: `Gdy policja chce zatrzymać pojazd, jedzie za nim z czerwonymi i niebieskimi światłami oraz syreną. Proszę jak najszybciej bezpiecznie zatrzymać się na poboczu i zaczekać w samochodzie. Pilne, ale niezagrażające życiu zdarzenia drogowe zgłasza się z telefonu komórkowego pod numerem ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA publikuje broszurę „Driving in New Zealand” dla odwiedzających w wielu językach, a pełny New Zealand Road Code jest dostępny online.`,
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
        q: "Czy mogę prowadzić w Nowej Zelandii na podstawie zagranicznego prawa jazdy?",
        a: "Tak, jeśli jest aktualne i ważne. Jeśli nie jest w języku angielskim, należy mieć przy sobie uznane tłumaczenie na język angielski lub międzynarodowe prawo jazdy razem z oryginałem.",
      },
      {
        q: "Jaki limit alkoholu obowiązuje w Nowej Zelandii?",
        a: "250 mikrogramów na litr wydychanego powietrza (50 mg na 100 ml krwi) dla kierowców od 20. roku życia, zero dla kierowców poniżej 20 lat.",
      },
      {
        q: "Którą stroną drogi się jeździ?",
        a: "Lewą. Na każdym skrzyżowaniu i przy wjeździe na drogę należy trzymać się lewej strony.",
      },
    ],
  },

  /* ── Tytoń i alkohol ── */
  {
    slug: "tyton-i-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Palenie, e-papierosy i alkohol",
    title: "Palenie, e-papierosy i alkohol w Nowej Zelandii: zasady",
    description:
      "Alkohol, wyroby tytoniowe i e-papierosy od 18 lat, a dokumentem tożsamości dla odwiedzających jest paszport. Zakaz palenia w barach i lokalne zakazy spożywania alkoholu.",
    related: ["prowadzenie-samochodu", "dni-wolne", "deklaracja-przyjazdu"],
    blocks: [
      { h2: "Zakup alkoholu: od 18 lat, z paszportem" },
      {
        p: `Ustawowy minimalny wiek zakupu to 18 lat. Osoby wyglądające na 25 lat lub młodziej mogą zostać poproszone o dokument potwierdzający wiek. Uznawane są wyłącznie: paszport, nowozelandzkie prawo jazdy lub Kiwi Access Card. Zagraniczne prawo jazdy nie znajduje się na tej liście — jeśli chce Pan/Pani napić się alkoholu, proszę zabrać ze sobą paszport.`,
      },
      {
        ul: [
          `Bary, puby i kluby muszą być zamknięte najpóźniej o 4:00; supermarkety i sklepy monopolowe sprzedają alkohol w godzinach 7:00–23:00 (councils mogą ustalić inne godziny).`,
          `Osobom nietrzeźwym nie wolno podawać alkoholu ani wpuszczać ich do lokali z licencją.`,
          `Za posłużenie się fałszywym dokumentem potwierdzającym wiek grozi mandat NZ$250.`,
          `Osobom poniżej 18 lat alkohol mogą podawać wyłącznie rodzice lub opiekunowie prawni albo inne osoby za ich wyraźną zgodą.`,
        ],
      },
      { h2: "Strefy zakazu spożywania alkoholu" },
      {
        p: `W większości miast obowiązują zakazy spożywania alkoholu w określonych miejscach publicznych, np. w centrum lub w okolicy stadionów. Za picie tam lub posiadanie otwartego pojemnika grozi mandat NZ$250 lub zatrzymanie — a strefa zakazu może obejmować także parkingi, nie tylko ulice i parki. Picie alkoholu w środkach transportu publicznego, w tym w taksówkach, również może skutkować mandatem.`,
      },
      {
        p: `Każdy council sam ustala swoje strefy i godziny. Na przykład w Hamilton picie alkoholu w miejscach publicznych w centrum jest zakazane całodobowo, a we wszystkich pozostałych miejscach publicznych w godzinach 22:00–6:00. Proszę sprawdzić stronę internetową councilu miasta, w którym Pan/Pani przebywa.`,
      },
      { h2: "Palenie i e-papierosy" },
      {
        ul: [
          `Palenie i używanie e-papierosów są zawsze zakazane w pomieszczeniach zakładów pracy, lokali z licencją i niektórych zamkniętych przestrzeni publicznych — bary, restauracje, kawiarnie, kasyna i kluby są wewnątrz wolne od dymu od 2004 r.`,
          `Na całym terenie szkół i placówek opieki nad dziećmi oba są zakazane, zarówno wewnątrz, jak i na zewnątrz.`,
          `Palenie i używanie e-papierosów w samochodzie, w którym są dzieci, jest zabronione.`,
          `Wiele councils wprowadziło strefy wolne od dymu w parkach, na placach zabaw lub podczas wydarzeń.`,
          `Wyroby tytoniowe i e-papierosy można kupić dopiero od 18. roku życia.`,
        ],
      },
      {
        p: `Od 17 czerwca 2025 r. nie wolno sprzedawać jednorazowych e-papierosów. Ustawa o „pokoleniu wolnym od dymu”, która zakazywałaby sprzedaży tytoniu wszystkim urodzonym od określonego rocznika, nigdy nie weszła w życie; uchylono ją w 2024 r., więc minimalny wiek pozostaje na poziomie 18 lat.`,
      },
      { h2: "Własne zapasy" },
      {
        p: `Podróżni, którzy ukończyli ${F.customsAlcoholAgeMin} lat, mogą wwieźć bez cła do ${F.customsWineBeerLitres} l wina lub piwa, ${F.customsSpiritsBottles} butelki wyrobów spirytusowych lub likieru (każda do 1,125 l) oraz ${F.customsCigarettes} papierosów lub 50 g wyrobów tytoniowych. Wszystko ponad te ilości trzeba zgłosić.`,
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
        q: "Od jakiego wieku można kupić alkohol w Nowej Zelandii?",
        a: "Ustawowy minimalny wiek zakupu to 18 lat. Osobom poniżej 18 lat alkohol mogą podawać tylko rodzice lub opiekunowie prawni albo inne osoby za ich zgodą.",
      },
      {
        q: "Czy w barze mogę pokazać zagraniczne prawo jazdy jako dokument tożsamości?",
        a: "Nie. Jako dokument potwierdzający wiek uznawane są wyłącznie paszport, nowozelandzkie prawo jazdy lub Kiwi Access Card.",
      },
      {
        q: "Czy mogę palić na tarasie restauracji?",
        a: "Przepisy zakazują palenia i używania e-papierosów w pomieszczeniach. Na zewnątrz jest to prawnie dozwolone, ale lokal może tego zakazać, a niektóre councils wyznaczyły strefy wolne od dymu na zewnątrz.",
      },
    ],
  },

  /* ── 2026-11-15: dodane (angielskie major-airports / public-transport, data sprawdzenia 15 listopada 2026).
        Tak jak w wersji angielskiej nie podajemy udogodnień lotniska w Auckland, SkyBus, cen AirportLink
        ani cen w Christchurch i Queenstown (niepotwierdzone). ── */
  {
    slug: "lotniska-nowej-zelandii",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Lotniska międzynarodowe",
    title: "Międzynarodowe lotniska Nowej Zelandii: Auckland, Wellington, Christchurch i Queenstown",
    description:
      "Cztery lotniska z bramkami eGate służby celnej, co dzieje się po przylocie i jak dostać się z każdego z nich do miasta transportem publicznym.",
    related: ["transport-publiczny", "egate-nowa-zelandia", "deklaracja-przyjazdu", "bezpieczenstwo-biologiczne"],
    blocks: [
      {
        p: `New Zealand Customs obsługuje bramki eGate na czterech lotniskach — w Auckland, Wellington, Christchurch i Queenstown — zarówno dla przylatujących, jak i wylatujących podróżnych. Z tych czterech tylko Auckland obsługuje pasażerów tranzytowych.`,
      },
      { h2: "Po przylocie" },
      {
        ul: [
          `Proszę wypełnić New Zealand Traveller Declaration (NZTD) przed dotarciem do kontroli paszportowej. Według służby celnej jest ona sprawdzana automatycznie, gdy skanuje Pan/Pani paszport w bramce eGate lub gdy paszport sprawdza funkcjonariusz; nie trzeba niczego drukować.`,
          `Służba celna zaznacza, że kontrola celna, odbiór bagażu i kontrola bezpieczeństwa biologicznego mogą trwać dłużej niż zwykle, a kolejki są częste.`,
          `Wszyscy przylatujący z zagranicy przechodzą ocenę ryzyka w zakresie bezpieczeństwa biologicznego.`,
        ],
      },
      { h2: "Bramki eGate będą wymieniane do września 2027 r." },
      {
        p: `Służba celna do września 2027 r. wymienia bramki eGate w całym kraju i uprzedza, że może to wydłużyć czas oczekiwania. Osoby wylatujące z Nowej Zelandii w tym okresie powinny według służby celnej koniecznie zarezerwować dodatkowy czas na odlot i odprawę celną.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport to jedyne lotnisko, przez które można podróżować tranzytem przez Nową Zelandię, a pasażerowie tranzytowi muszą pozostać w strefie tranzytowej. Transport publiczny między lotniskiem a miastem obsługuje Auckland Transport: pomarańczowy autobus AirportLink odjeżdża z przystanku A przy terminalu międzynarodowym i z przystanku B przy terminalu krajowym. Trasy i sposoby płatności opisujemy na stronie o transporcie publicznym.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express kursuje siedem dni w tygodniu między lotniskiem w Wellington a dworcem kolejowym (Wellington Railway Station).`,
          `Przejazd trwa, w zależności od ruchu, około 25–35 minut.`,
          `Należy opuścić terminal na parterze przez drzwi E i kierować się oznaczeniami Airport Express.`,
          `Według Wellington Airport karty Snapper za NZ$10 można kupić lub doładować w kiosku Snapper na parterze przy drzwiach E (w pobliżu International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Autobusy odjeżdżają z północnego końca hali International Arrivals, obok hotelu Novotel (wyjście drzwiami nr 9).`,
          `Linia 3 kursuje z lotniska przez Avonhead i centrum miasta do Sumner. Christchurch Airport opisuje ją jako regularne połączenie co 10 minut w dni robocze i co 15 minut w weekendy.`,
          `Linia 29 kursuje z lotniska przez Fendalton do miasta, co 30 minut, siedem dni w tygodniu.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Po przylocie międzynarodowym najpierw przechodzi się kontrolę paszportową, a następnie odbiera bagaż.`,
          `Przystanki autobusów publicznych znajdują się przed terminalem i są dobrze oznakowane; autobusy zatrzymują się mniej więcej co 15 minut w pobliżu strefy przylotów i odlotów.`,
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
    slug: "transport-publiczny",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Transport publiczny",
    title: "Transport publiczny w Nowej Zelandii: Auckland, Wellington, Christchurch i Queenstown",
    description:
      "Jak odwiedzający płacą za autobusy i pociągi w poszczególnych miastach, połączenia z lotniskami, limity opłat i prom Interislander — według informacji przewoźników.",
    related: ["lotniska-nowej-zelandii", "prowadzenie-samochodu", "pieniadze-i-napiwki", "telefon-i-karta-sim"],
    blocks: [
      {
        p: `Każdy region prowadzi własny transport publiczny z własną kartą. W kilku miastach można płacić zbliżeniowo kartą płatniczą, ale zasady różnią się w zależności od miejsca. Poniżej podajemy informacje przekazywane przez poszczególnych przewoźników.`,
      },
      { h2: "Auckland: z lotniska do miasta" },
      {
        ul: [
          `Pomarańczowy autobus AirportLink łączy lotnisko w Auckland ze stacją Puhinui i dworcem autobusowym Manukau.`,
          `Ze stacji Puhinui kursuje co 10 minut od 4:30 do 0:40, siedem dni w tygodniu.`,
          `Ze stacji Puhinui do terminalu międzynarodowego jedzie się 18–20 minut, do terminalu krajowego 13–17 minut.`,
          `W Puhinui odjeżdżają pociągi linii East West Line i South City Line do Karanga-a-Hape, Te Waihorotiu i Waitematā.`,
          `Alternatywnie linia 38 kursuje między lotniskiem a Onehunga przez Māngere Town Centre; z Onehunga na lotnisko jedzie się 30–35 minut.`,
          `Gdy z powodu prac budowlanych pociągi nie kursują, do Puhinui jedzie się autobusem zastępczym.`,
        ],
      },
      { h2: "Auckland: płatność" },
      {
        p: `Auckland Transport akceptuje kartę AT HOP, zbliżeniowe karty debetowe i kredytowe (Visa, Mastercard, American Express, UnionPay) oraz smartfon lub smartwatch.`,
      },
      {
        ul: [
          `Karta AT HOP kosztuje przy zakupie osobistym NZ$5 (z doładowaniem co najmniej NZ$1 przy zakupie) lub w automacie NZ$25, w tym NZ$20 środków na przejazdy. Można ją kupić w terminalu krajowym i międzynarodowym lotniska w Auckland.`,
          `Płatności zbliżeniowe rozlicza się według taryfy HOP dla dorosłych.`,
          `Każda osoba musi rozpocząć i zakończyć przejazd własną kartą zbliżeniową lub własnym urządzeniem; płacąc zbliżeniowo, nie można zapłacić za inne osoby.`,
          `Z kartą AT HOP płaci się w ciągu 7 dni najwyżej NZ$50. Przy płatności zbliżeniowej nie ma tego 7-dniowego limitu, obowiązuje natomiast limit dzienny NZ$20.`,
          `Przy przesiadce należy ponownie odbić kartę w ciągu 30 minut od zakończenia poprzedniego przejazdu, a całą podróż zakończyć w ciągu 4 godzin.`,
          `Prom Fullers360 na Waiheke i promy turystyczne są wyłączone z płatności zbliżeniowych.`,
          `Bilety papierowe są dostępne tylko na pociągi i promy, nie na autobusy.`,
          `Jeśli przejazdy zbliżeniowe w danym dniu przekroczą NZ$35, mogą pojawić się na wyciągu jako 2 transakcje.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Airport Express (AX) przewoźnika Metlink kursuje siedem dni w tygodniu co 10–20 minut, z wyjątkiem pierwszych kursów rano i ostatnich wieczorem.`,
          `Z dworca kolejowego w Wellington na lotnisko jedzie się około 25–35 minut.`,
          `Płaci się na pokładzie kartą Snapper, gotówką lub zbliżeniowo.`,
          `Dorośli: NZ$12,00 gotówką lub zbliżeniowo, NZ$9,23 kartą Snapper. Dzieci: NZ$6,00 gotówką lub zbliżeniowo, NZ$4,62 kartą Snapper.`,
          `Airport Express ma własny system płatności zbliżeniowych: przy wsiadaniu należy jeden raz przyłożyć kartę do czytnika z przodu autobusu; przy wysiadaniu nie trzeba jej odbijać.`,
          `Zniżki poza godzinami szczytu i bezpłatne przesiadki nie obowiązują w Airport Express.`,
          `Jedną kartą Snapper może odbić przejazd do 5 osób.`,
        ],
      },
      {
        p: `Metlink zaznacza, że zagraniczne odpowiedniki karty SuperGold nie uprawniają do bezpłatnych przejazdów poza godzinami szczytu.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Autobusy i promy Metro w Christchurch, Selwyn i Waimakariri korzystają z systemu płatności i biletów Motu Move.`,
          `Można płacić zbliżeniowo kartą kredytową lub debetową, także przez Apple Pay i Google Pay — ale tylko za jedną osobę na kartę lub urządzenie.`,
          `Jeśli nie przebywa Pan/Pani w Christchurch, karty Motu Move można zamówić online za NZ$10 za kartę, z minimalnym doładowaniem NZ$5.`,
          `Wszystkie formy płatności Motu Move obejmują limity opłat i do dwóch bezpłatnych przesiadek w ciągu 2 godzin.`,
        ],
      },
      {
        note: `Według Christchurch Airport karty Metrocard i gotówka są jeszcze akceptowane w autobusach Metro, ale zostaną wycofane 23 listopada 2026 r. Od tego dnia za przejazdy Metro nie można już płacić kartą Metrocard ani gotówką.`,
      },
      { h2: "Queenstown: Orbus i karta Bee Card" },
      {
        ul: [
          `Sieć Orbus prowadzi Otago Regional Council.`,
          `Zarejestrowana karta Bee Card zapewnia najniższe ceny; na pokładzie przyjmowana jest także gotówka.`,
          `Dla niezarejestrowanych kart obowiązuje taryfa dla dorosłych.`,
          `Kartę Bee Card można otrzymać online, w sklepie PaperPlus w terminalu lotniska lub w godzinach pracy w biurze Otago Regional Council we Frankton.`,
          `Przesiadka w ciągu 45 minut z użyciem tej samej karty Bee Card jest bezpłatna.`,
        ],
      },
      { h2: "Między wyspami i koleją" },
      {
        p: `Great Journeys New Zealand, należące do KiwiRail, obsługuje prom Interislander przez Cieśninę Cooka między Wellington a Picton — przeprawę o długości 93 kilometrów, która trwa trzy i pół godziny — oraz trzy trasy kolejowe: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) i Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Ceny, rozkłady jazdy i zmiany publikuje każdy przewoźnik samodzielnie. Proszę sprawdzić stronę danego przewoźnika na dzień swojej podróży.`,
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

export const PL_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
