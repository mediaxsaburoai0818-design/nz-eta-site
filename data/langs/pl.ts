import { FACTS as F, type LangContent } from "./_schema";
import { PL_PRACTICAL } from "./pl-practical";

/* F.decisionTypical ("72 hours") po polsku. Jeśli F się zmieni, zmienić także tutaj. */
const DECISION = "72 godziny"; // = F.decisionTypical

/*
 * Polski (/pl/). Czytelnicy = posiadacze polskich paszportów.
 *
 * Polska figuruje bez żadnych warunków na oficjalnej liście krajów zwolnionych z obowiązku wizowego
 * (nzeta-eligibility.md) → wystarczy NZeTA, wiza nie jest potrzebna. Polskie paszporty są na liście eGate.
 * Pobyt: 3 miesiące na jeden wjazd (6 miesięcy dotyczy wyłącznie paszportów brytyjskich),
 * łącznie najwyżej 6 miesięcy w ciągu 12 miesięcy.
 * Kwoty zawsze z F (data/facts.ts), nigdy wpisywane ręcznie.
 */
export const pl: LangContent = {
  code: "pl",
  htmlLang: "pl",
  label: "Polski",
  audience: "Podróżni z polskim paszportem",
  siteName: "NZeTA Przewodnik",
  tagline: "Zezwolenie na podróż do Nowej Zelandii wyjaśnione krok po kroku",
  homeTitle: `NZeTA dla Polaków: łącznie ${F.totalApp}, ważna ${F.validYears} lata`,
  homeDescription: `Przewodnik po NZeTA w języku polskim: opłata za wniosek ${F.feeApp} plus opłata IVL ${F.ivl}, razem ${F.totalApp}. Ważna ${F.validYears} lata, pobyt do ${F.stayMonths} miesięcy przy każdym wjeździe.`,
  homeLead: `Z polskim paszportem nie potrzebuje Pan/Pani wizy do Nowej Zelandii, ale potrzebna jest NZeTA. Polska figuruje bez żadnych warunków na oficjalnej liście krajów zwolnionych z obowiązku wizowego. NZeTA kosztuje ${F.feeApp} w oficjalnej aplikacji, do czego dochodzi opłata ${F.ivl} — razem ${F.totalApp}. Decyzja zapada zwykle w ciągu ${DECISION}.`,
  officialLinkLabel: "Złóż wniosek na oficjalnej stronie Nowej Zelandii",
  sticky: {
    title: `Wniosek o NZeTA — ${F.totalApp} łącznie z opłatą IVL`,
    sub: "Oficjalna aplikacja i strona Immigration New Zealand · niezależny przewodnik",
    button: "Złóż wniosek",
  },
  disclaimer:
    "To jest niezależny przewodnik. Nie jesteśmy powiązani z rządem Nowej Zelandii, nie przyjmujemy wniosków i nie pobieramy żadnych opłat.",
  ui: {
    updated: "Aktualizacja",
    pages: "Wszystkie tematy",
    backToTop: "Do góry",
    languages: "Język",
    years: "lata ważności",
    monthsPerEntry: "miesiące na jeden wjazd",
    decision: "Decyzja zwykle w ciągu",
    faq: "Najczęstsze pytania",
  },
  pages: [
    {
      slug: "czym-jest-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Czym jest NZeTA",
      title: "Czym jest NZeTA? Zezwolenie na podróż, a nie wiza",
      description:
        "NZeTA to zezwolenie wydawane z wyprzedzeniem posiadaczom paszportów zwolnionych z obowiązku wizowego. Co obejmuje, kto jej potrzebuje i czym wyraźnie nie jest.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) to zezwolenie, które trzeba uzyskać przed wylotem. Dotyczy podróżnych z paszportem kraju zwolnionego z obowiązku wizowego — Polska znajduje się na tej liście bez żadnych warunków — a także pasażerów rejsów wycieczkowych i osób w tranzycie przez Auckland.`,
        },
        { h2: "To nie jest wiza" },
        {
          p: `To najważniejsza kwestia. NZeTA pozwala wejść na pokład samolotu i stawić się do kontroli po przylocie. O samym wjeździe decyduje służba graniczna Nowej Zelandii, a nie NZeTA.`,
        },
        {
          ul: [
            `Jest powiązana elektronicznie z paszportem — niczego nie trzeba drukować.`,
            `Jest ważna ${F.validYears} lata i uprawnia do wielokrotnego wjazdu.`,
            `Pozwala na pobyt do ${F.stayMonths} miesięcy przy każdym wjeździe.`,
          ],
        },
        {
          note: `Pobyt do sześciu miesięcy dotyczy wyłącznie paszportów brytyjskich. Z polskim paszportem są to ${F.stayMonths} miesiące — nawet jeśli w innych źródłach można przeczytać coś innego.`,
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
      slug: "koszt",
      enSlug: "cost",
      nav: "Koszt",
      title: `Ile kosztuje NZeTA? ${F.totalApp} — w dwóch częściach`,
      description: `Opłata za wniosek wynosi ${F.feeApp} w oficjalnej aplikacji (${F.feeWeb} przez przeglądarkę). Do tego dochodzi opłata IVL w wysokości ${F.ivl}.`,
      blocks: [
        {
          p: `Cena bywa często podawana błędnie, ponieważ składa się z dwóch części i zależy od sposobu złożenia wniosku.`,
        },
        { h2: "Dwa składniki" },
        {
          ul: [
            `Opłata za wniosek: ${F.feeApp} w oficjalnej aplikacji, ${F.feeWeb} na stronie internetowej.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Razem: ${F.totalApp} przez aplikację, ${F.totalWeb} przez stronę internetową.`,
          ],
        },
        { h2: "Dlaczego inne strony żądają więcej" },
        {
          p: `Komercyjni pośrednicy wypełniają ten sam formularz i doliczają własną opłatę za usługę. Nie rozpatrują wniosku i nie mogą go przyspieszyć. W obu przypadkach decyzję wydaje ten sam urząd.`,
        },
        {
          note: `Aplikacja jest tańsza niż wniosek składany przez przeglądarkę. To nie jest rabat pośrednika, lecz oficjalna różnica w cenie.`,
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
      slug: "dlugosc-pobytu",
      enSlug: "length-of-stay",
      nav: "Długość pobytu",
      title: `Jak długo można przebywać w kraju z NZeTA? ${F.stayMonths} miesiące`,
      description: `Z polskim paszportem jest to do ${F.stayMonths} miesięcy przy każdym wjeździe — i łącznie najwyżej ${F.stayMaxInTwelveMonths} miesięcy w ciągu 12 miesięcy.`,
      blocks: [
        {
          p: `Przy każdym wjeździe można przebywać w kraju do ${F.stayMonths} miesięcy. Obowiązuje jednak także drugi limit, o którym wiele osób zapomina.`,
        },
        { h2: `Najwyżej ${F.stayMaxInTwelveMonths} miesięcy w ciągu 12 miesięcy` },
        {
          p: `Nowa Zelandia liczy wstecz od planowanej daty wyjazdu. W tym okresie 12 miesięcy łączny pobyt w kraju nie może przekroczyć ${F.stayMaxInTwelveMonths} miesięcy. Wielokrotne wyjazdy i ponowne wjazdy nie znoszą tego limitu.`,
        },
        { h2: "Czego jeszcze oczekuje służba graniczna" },
        {
          ul: [
            `Paszportu ważnego jeszcze co najmniej ${F.passportValidityMonths} miesiące od dnia wyjazdu.`,
            `Dowodu dalszej podróży.`,
            `Środków na pobyt: około ${F.fundsPerMonth} miesięcznie lub ${F.fundsPerMonthPrepaid}, jeśli zakwaterowanie jest już opłacone.`,
          ],
        },
        {
          note: `Ważność paszportu liczy się od planowanej daty wyjazdu, a nie od dnia wjazdu.`,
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
      slug: "praca-i-nauka",
      enSlug: "work-and-study",
      nav: "Praca i nauka",
      title: `Czy z NZeTA można pracować? Nie — nauka do ${F.studyMonthsInTwelveMonths} miesięcy`,
      description: `Pobyt w charakterze odwiedzającego pozwala na kursy trwające do ${F.studyMonthsInTwelveMonths} miesięcy. Praca jest niedozwolona, a pojęcie pracy jest szersze, niż wielu osobom się wydaje.`,
      blocks: [
        {
          p: `NZeTA pozwala wjechać do kraju jako odwiedzający. To warunki pobytu odwiedzającego określają, co wolno tam robić — a są one wąskie.`,
        },
        { h2: "Praca jest niedozwolona" },
        {
          p: `Dotyczy to również sytuacji, w których zajęcie jest krótkie, wydaje się nieodpłatne albo jest opłacane przez pracodawcę spoza Nowej Zelandii. Jeśli zarobek jest częścią celu podróży, potrzebna jest wiza pracownicza.`,
        },
        { h2: `Nauka do ${F.studyMonthsInTwelveMonths} miesięcy` },
        {
          p: `Krótkie kursy są dopuszczalne. Limit wynosi ${F.studyMonthsInTwelveMonths} miesiące nauki w ciągu 12 miesięcy. Na dłuższe programy potrzebna jest wiza studencka; wcześniejsze zapisanie się na studia niczego tu nie zmienia.`,
        },
        {
          ul: [
            `Udział w konferencji jest z reguły dozwolony — płatne wystąpienie na niej już nie.`,
            `Wolontariat może zostać uznany za pracę, jeśli zastępuje płatne stanowisko.`,
            `Praca zdalna dla zagranicznego pracodawcy nie jest automatycznie dozwolona.`,
          ],
        },
        {
          note: `W razie wątpliwości warto zapytać Immigration New Zealand przed podróżą. Odmowa wjazdu na granicy kosztuje znacznie więcej niż samo pytanie.`,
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
      slug: "jak-zlozyc-wniosek",
      enSlug: "how-to-apply",
      nav: "Jak złożyć wniosek",
      title: "Jak złożyć wniosek o NZeTA — i gdzie",
      description: `Wniosek składa się w oficjalnej aplikacji lub na oficjalnej stronie Nowej Zelandii. Decyzja zapada zwykle w ciągu ${DECISION}.`,
      blocks: [
        {
          p: `Istnieją dokładnie dwie oficjalne drogi: aplikacja Immigration New Zealand i strona internetowa tego urzędu. Wszystko inne to pośrednicy.`,
        },
        {
          p: `Polska figuruje bez żadnych warunków na oficjalnej liście krajów zwolnionych z obowiązku wizowego. Z polskim paszportem składa się więc wniosek o NZeTA, a nie o wizę.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: "Co warto mieć pod ręką" },
        {
          ul: [
            `Paszport, z którym faktycznie będzie Pan/Pani podróżować.`,
            `Środek płatności na kwotę ${F.totalApp} (aplikacja) lub ${F.totalWeb} (strona internetowa).`,
            `Adres e-mail, do którego ma Pan/Pani dostęp także w podróży.`,
          ],
        },
        { h2: "Termin" },
        {
          p: `Decyzja zapada zwykle w ciągu ${DECISION}, ale może to potrwać dłużej. Nie należy składać wniosku w dniu wylotu. Linie lotnicze sprawdzają status zezwolenia podczas odprawy.`,
        },
        {
          note: `Imię i nazwisko, numer paszportu oraz datę urodzenia należy wpisać dokładnie tak, jak w paszporcie. Rozbieżności są najczęstszą przyczyną problemów przy wejściu na pokład.`,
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
      slug: "deklaracja-przyjazdu",
      enSlug: "traveller-declaration",
      nav: "Deklaracja przyjazdu",
      title: "New Zealand Traveller Declaration: obowiązkowa, bezpłatna, elektroniczna",
      description: `Oprócz NZeTA każdy podróżny musi złożyć deklarację przyjazdu. Jest bezpłatna i można ją złożyć od ${F.nztdHoursBefore} godzin przed wylotem.`,
      blocks: [
        {
          p: `NZeTA nie jest jedynym dokumentem. Przed przylotem wszyscy podróżni muszą wypełnić New Zealand Traveller Declaration (NZTD) — także dzieci.`,
        },
        { h2: "Bezpłatna i niezależna od NZeTA" },
        {
          p: `Deklaracja nic nie kosztuje. Można ją złożyć od ${F.nztdHoursBefore} godzin przed wylotem; zastępuje dawną papierową kartę przylotu.`,
        },
        { h2: "Dlaczego jest ważna" },
        {
          p: `W deklaracji podaje się m.in., jakie produkty spożywcze, roślinne lub zwierzęce się przewozi. Fałszywe lub pominięte informacje są karane na podstawie przepisów o bezpieczeństwie biologicznym — naruszenie oznacza natychmiastową karę ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Deklarację najlepiej wypełnić przed lotem, a nie w samolocie. Bez dostępu do sieci robi się niepotrzebnie nerwowo.`,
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
      slug: "bezpieczenstwo-biologiczne",
      enSlug: "biosecurity",
      nav: "Bezpieczeństwo biologiczne",
      title: `Bezpieczeństwo biologiczne w Nowej Zelandii: ${F.biosecurityInstantFine} od razu za błędną deklarację`,
      description: `Nowa Zelandia ściśle kontroluje żywność i produkty naturalne. Niezgłoszona pamiątka kosztuje ${F.biosecurityInstantFine} — nawet bez złych zamiarów.`,
      blocks: [
        {
          p: `Nowa Zelandia to państwo wyspiarskie, którego rolnictwo zależy od braku określonych szkodników. Kontrole przy wjeździe są więc surowe i rzeczywiście egzekwowane.`,
        },
        { h2: "Kara jest natychmiastowa" },
        {
          ul: [
            `Niezgłoszone towary podwyższonego ryzyka: ${F.biosecurityInstantFine} jako natychmiastowa kara pieniężna.`,
            `Poważniejsze przypadki: do ${F.biosecurityMaxFine} lub do ${F.biosecurityMaxPrisonYears} lat pozbawienia wolności.`,
            `Pomyłka nie chroni przed karą — liczy się to, czy towar został zgłoszony.`,
          ],
        },
        { h2: "Co regularnie sprawia problemy" },
        {
          p: `Owoce z samolotu, orzechy i suszone owoce w bagażu podręcznym, miód, wędliny, buty trekkingowe z resztkami ziemi, drewniane pamiątki. W razie wątpliwości: zgłosić. Samo zgłoszenie nic nie kosztuje, a w najgorszym razie przedmiot zostanie zatrzymany.`,
        },
        {
          note: `Przed kontrolą stoją specjalne pojemniki na odpady biologiczne. Wyrzucenie czegoś do nich jest bezpłatne — zatrzymanie tego i niezgłoszenie już nie.`,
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
      slug: "czas-rozpatrzenia",
      enSlug: "processing-time",
      nav: "Czas rozpatrzenia",
      title: `Ile trwa rozpatrzenie NZeTA? Należy liczyć się z ${DECISION}`,
      description: `Większość wniosków jest rozpatrywana w kilka minut. Immigration New Zealand podaje jednak ${DECISION} jako orientacyjny czas — i na tej podstawie warto planować.`,
      blocks: [
        {
          p: `Oficjalnie podawany czas to do ${DECISION}. W praktyce duża część wniosków jest zatwierdzana automatycznie w ciągu kilku minut. Nie należy jednak na to liczyć przy planowaniu.`,
        },
        { h2: "Co opóźnia decyzję" },
        {
          ul: [
            `Zadeklarowana karalność lub wcześniejsza deportacja.`,
            `Dane, które nie zgadzają się dokładnie z paszportem.`,
            `Zdjęcie, którego nie da się przetworzyć.`,
            `Wniosek złożony tuż przed sezonem wakacyjnym, gdy wiele osób składa wnioski jednocześnie.`,
          ],
        },
        { h2: "Kiedy złożyć wniosek" },
        {
          p: `Gdy tylko podróż jest pewna — i zanim zarezerwuje Pan/Pani cokolwiek bezzwrotnego. Linie lotnicze sprawdzają zezwolenie elektronicznie podczas odprawy. Dopóki nie ma decyzji, nie można polecieć.`,
        },
        {
          note: `Żaden oficjalny kanał nie oferuje płatnego trybu ekspresowego. Pośrednicy, którzy za dopłatą obiecują szybsze rozpatrzenie, nie mają wpływu na kolejkę.`,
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
      slug: "waznosc",
      enSlug: "validity",
      nav: "Ważność",
      title: `Jak długo ważna jest NZeTA? ${F.validYears} lata, wielokrotny wjazd`,
      description: `Zatwierdzona NZeTA jest ważna ${F.validYears} lata od wydania — albo do upływu ważności paszportu, w zależności od tego, co nastąpi wcześniej.`,
      blocks: [
        {
          p: `Zatwierdzona NZeTA jest ważna ${F.validYears} lata od daty wydania albo do wygaśnięcia powiązanego z nią paszportu. Obowiązuje wcześniejsza z tych dat.`,
        },
        { h2: "Wielokrotny wjazd" },
        {
          p: `W tym okresie można wjeżdżać do kraju dowolną liczbę razy. Przy każdym pobycie obowiązuje dopuszczalna długość pobytu, a o każdym wjeździe służba graniczna decyduje od nowa.`,
        },
        { h2: "Nowy paszport oznacza nową NZeTA" },
        {
          p: `Zezwolenie jest przypisane do paszportu, na podstawie którego złożono wniosek. Po wymianie paszportu, zmianie nazwiska lub w przypadku podróży na paszporcie drugiego obywatelstwa trzeba złożyć nowy wniosek. Przeniesienie zezwolenia nie jest przewidziane.`,
        },
        { h2: "Pasażerowie rejsów wycieczkowych" },
        {
          p: `Pasażerowie rejsów wycieczkowych potrzebują NZeTA niezależnie od obywatelstwa, a okres ważności jest taki sam. Jeśli rejs przypada blisko daty wygaśnięcia, warto to sprawdzić przed wypłynięciem.`,
        },
        {
          note: `Ważność liczy się od daty wydania, a nie od podróży. NZeTA, o którą wystąpił Pan/Pani dwa lata temu przed innym urlopem, mogła właśnie wygasnąć.`,
        },
      ],
    },
    {
      slug: "tranzyt-auckland",
      enSlug: "transit",
      nav: "Tranzyt przez Auckland",
      title: "Czy NZeTA jest potrzebna tylko do przesiadki w Auckland?",
      description:
        "Najczęściej tak. Przy tranzycie o zezwoleniu zapomina się najczęściej — choć nie opuszcza się budynku lotniska.",
      blocks: [
        {
          p: `W większości przypadków tak. Tranzyt to właśnie ten wymóg, który się przeocza, bo w wielu krajach przesiadka nie wymaga niczego. Nowa Zelandia do nich nie należy: większość pasażerów przesiadających się na Auckland International Airport potrzebuje NZeTA.`,
        },
        { h2: "Dlaczego tak często coś idzie nie tak" },
        {
          ul: [
            `Nie wjeżdża się do kraju — nie wydaje się, że potrzebne jest na to jakiekolwiek zezwolenie.`,
            `Kontrola odbywa się na lotnisku wylotu, a nie po przylocie.`,
            `Bez zezwolenia linia lotnicza odmówi przewozu. Podróż kończy się, zanim się zaczęła.`,
          ],
        },
        { h2: "Co należy zrobić" },
        {
          p: `Złożyć wniosek o NZeTA przed wylotem, tak jak każdy inny podróżny: ${F.feeApp} w oficjalnej aplikacji lub ${F.feeWeb} na stronie internetowej, z uwzględnieniem ${DECISION}, których zwykle potrzeba na decyzję.`,
        },
        {
          note: `Jeśli plan podróży się zmieni i przesiadka zamieni się w dłuższy pobyt poza lotniskiem, nie jest Pan/Pani już pasażerem tranzytowym, lecz odwiedzającym — wtedy obowiązują warunki pobytu odwiedzającego.`,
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
      slug: "czeste-pytania",
      enSlug: "faq",
      nav: "Częste pytania",
      title: "NZeTA: najczęściej zadawane pytania",
      description:
        "Krótkie odpowiedzi na najczęstsze pytania dotyczące nowozelandzkiego zezwolenia na podróż.",
      blocks: [
        { h2: "Czy z polskim paszportem potrzebuję wizy?" },
        {
          p: `Nie. Polska figuruje bez żadnych warunków na oficjalnej liście krajów zwolnionych z obowiązku wizowego. Na pobyt turystyczny potrzebna jest NZeTA, a nie wiza.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Czy NZeTA naprawdę kosztuje ${F.totalApp}?` },
        {
          p: `Opłata za wniosek wynosi ${F.feeApp} w aplikacji lub ${F.feeWeb} przez przeglądarkę, a opłata ${F.ivl} jest pobierana jednocześnie. Łącznie większość podróżnych płaci od ${F.totalApp} do ${F.totalWeb}.`,
        },
        { h2: "Czy aplikacja jest naprawdę tańsza niż strona internetowa?" },
        { p: `Tak, o NZ$6 — za dokładnie to samo zezwolenie.` },
        { h2: "Czy dzieci potrzebują własnej NZeTA?" },
        {
          p: `Tak. Każda podróżująca osoba potrzebuje własnej, także niemowlęta — każda na swój paszport.`,
        },
        { h2: "Czy NZeTA jest potrzebna tylko do przesiadki?" },
        {
          p: `Większość pasażerów przesiadających się w Auckland jej potrzebuje — nawet jeśli nie opuszczają lotniska.`,
        },
        { h2: "Mam nowy paszport. Czy moja NZeTA nadal jest ważna?" },
        { p: `Nie. Jest przypisana do starego paszportu. Należy złożyć nowy wniosek na nowy paszport.` },
        { h2: "Czy NZeTA gwarantuje wjazd?" },
        {
          p: `Nie. Pozwala dotrzeć do kraju. O wjeździe decyduje służba graniczna po przylocie.`,
        },
        { h2: "Czy z NZeTA mogę pracować w Nowej Zelandii?" },
        {
          p: `Nie. Wizyty służbowe, takie jak spotkania i konferencje, są dozwolone, zatrudnienie u nowozelandzkiego pracodawcy — nie.`,
        },
        { h2: `Jak długo mogę zostać?` },
        {
          p: `Z polskim paszportem do ${F.stayMonths} miesięcy przy każdym wjeździe i łącznie najwyżej ${F.stayMaxInTwelveMonths} miesięcy w ciągu 12 miesięcy. Często przytaczane sześć miesięcy na jeden wjazd dotyczy wyłącznie paszportów brytyjskich.`,
        },
      ],
    },
    {
      slug: "jakie-zezwolenie-na-podroz",
      enSlug: "travel-authorisations-compared",
      nav: "Jakie zezwolenie?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: jakiego zezwolenia potrzebujesz i do czego?",
      description:
        "Podobne nazwy, bardzo różne zasady. Który system dotyczy którego kierunku — i jakie pomyłki naprawdę kosztują.",
      blocks: [
        {
          p: `Elektroniczne zezwolenia na podróż z zewnątrz wydają się wymienne. Tak nie jest. Każdy kraj prowadzi własny system, z własną listą krajów, własną ceną i własnym rozumieniem tego, czym ten dokument w ogóle jest — niektóre są wizami, inne wyraźnie nie.`,
        },
        { h2: "Nowa Zelandia — NZeTA" },
        {
          p: `Z polskim paszportem obowiązuje NZeTA, a nie wiza. Łącznie ${F.totalApp} (${F.feeApp} za wniosek plus opłata ${F.ivl}), ważna ${F.validYears} lata.`,
        },
        { h2: "Australia — eVisitor lub ETA" },
        {
          p: `Australia stosuje dwa systemy, w zależności od paszportu. eVisitor (subclass 651) jest wizą i jest bezpłatny. ETA (subclass 601) to płatna alternatywa, o którą wnioskuje się w oficjalnej aplikacji.`,
        },
        { h2: "Korea Południowa — K-ETA" },
        {
          p: `⚠️ Wiele narodowości jest obecnie tymczasowo zwolnionych z obowiązku K-ETA. Pierwsze pytanie brzmi więc nie „jak złożyć wniosek”, lecz „czy w ogóle jest potrzebna”. Warto to sprawdzić na oficjalnej stronie K-ETA przed dokonaniem płatności.`,
        },
        { h2: "Wielka Brytania — ETA" },
        {
          p: `Na pobyty do 6 miesięcy w Wielkiej Brytanii, na Jersey, Guernsey i Wyspie Man. GOV.UK podaje cenę £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Stany Zjednoczone — ESTA, Kanada — eTA" },
        {
          p: `Oba kraje prowadzą podobne systemy dla podróżnych zwolnionych z obowiązku wizowego. Nie podajemy tu ich opłat, ponieważ w trakcie pisania tej strony nie mogliśmy potwierdzić aktualnych kwot w oficjalnych źródłach. Należy sprawdzić je bezpośrednio na stronach oficjalnych — i tylko tam: esta.cbp.dhs.gov dla Stanów Zjednoczonych, canada.ca dla Kanady.`,
        },
        { h2: "Pomyłki, które kosztują" },
        {
          ul: [
            `Założenie, że jedno zezwolenie obejmuje podróż przez kilka krajów. Każdy kierunek jest odrębny — także międzylądowanie, podczas którego opuszcza się lotnisko.`,
            `Założenie, że chodzi o wizę. Niektóre zezwolenia są wizami, inne nie, i od tego zależy, co wolno robić na miejscu.`,
            `Założenie, że podana cena jest ceną końcową. Kilka systemów pobiera osobną opłatę.`,
            `Składanie wniosku przez płatnego pośrednika w przekonaniu, że tak będzie szybciej. To ten sam formularz i ta sama decyzja.`,
          ],
        },
      ],
    },
    /* Strony praktyczne po przylocie (pl-practical.ts) */
    ...PL_PRACTICAL,
  ],
};
