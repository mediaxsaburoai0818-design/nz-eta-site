import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Polska wersja poradników (2026-12-19), według modelu de-guides.ts.
 * Czytelnicy: posiadacze polskiego paszportu — Polska jest bez warunków na liście krajów
 * objętych zwolnieniem z obowiązku wizowego (NZeTA, bez wizy) i na liście eGate (źródło: nzeta-eligibility.md).
 * ⚠️ Liczby pochodzą z F (data/facts.ts). Nie wpisywać ich ręcznie w tekst.
 * ⚠️ Pobyt: 3 miesiące na jeden wjazd (6 miesięcy dotyczy wyłącznie paszportów brytyjskich).
 */

/* Data weryfikacji stron z pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 listopada 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Zmienić, jeśli zmieni się F */
const DECISION = "72 godziny";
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

export const plGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "wymagane-dokumenty",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Wymagane dokumenty",
    title: "Co jest potrzebne do złożenia wniosku o NZeTA",
    description:
      "Ważny paszport, zdjęcie twarzy, adres e-mail i karta płatnicza. Jakie wymagania musi spełniać zdjęcie i o co jeszcze pyta formularz.",
    related: ["jak-zlozyc-wniosek", "waznosc-paszportu", "dzieci-i-niemowleta", "czas-rozpatrzenia"],
    blocks: [
      { p: `Wniosek o NZeTA jest krótki. Większości podróżnych wystarczy przygotować cztery rzeczy wymienione poniżej.` },
      {
        p: `Polska znajduje się bez żadnych warunków na oficjalnej liście krajów i terytoriów objętych zwolnieniem z obowiązku wizowego. Z polskim paszportem składa się więc wniosek o NZeTA, a nie o wizę.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Cztery najważniejsze rzeczy" },
      {
        ul: [
          `Paszport ważny na czas podróży — zezwolenie jest z nim powiązane.`,
          `Zdjęcie twarzy, wykonywane w trakcie składania wniosku.`,
          `Adres e-mail, do którego ma Pan/Pani dostęp także w podróży.`,
          `Karta kredytowa lub debetowa do zapłaty.`,
        ],
      },
      { h2: "Zdjęcie" },
      {
        p: `Aplikacja wykonuje zdjęcie bezpośrednio. Należy patrzeć prosto w obiektyw, zadbać o równomierne oświetlenie, zdjąć kapelusz i okulary przeciwsłoneczne oraz wybrać spokojne tło. Przede wszystkim należy unikać cieni na twarzy.`,
      },
      { h2: "Pytania, na które trzeba odpowiedzieć" },
      {
        ul: [
          `Karalność, również jeśli wyrok zapadł dawno temu.`,
          `Czy kiedykolwiek deportowano Pana/Panią z jakiegoś kraju lub odmówiono wjazdu.`,
          `Cel podróży oraz — w przypadku pasażerów rejsów wycieczkowych — nazwę statku.`,
        ],
      },
      {
        note: `Należy odpowiadać zgodnie z prawdą. Odpowiedź wymagająca weryfikacji opóźnia decyzję, natomiast nieprawdziwa informacja może skutkować odmową i wpływa na kolejne wnioski.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "sprawdzenie-statusu",
    enSlug: "status-check",
    added: ADDED,
    nav: "Sprawdzenie statusu",
    title: "Jak sprawdzić status NZeTA",
    description:
      "Dokąd trafia potwierdzenie, jak sprawdzić posiadaną NZeTA i co zrobić, jeśli e-mail nie dotarł.",
    related: ["czas-rozpatrzenia", "oficjalna-strona", "waznosc", "odmowa-nzeta"],
    blocks: [
      {
        p: `Decyzja jest wysyłana e-mailem na adres podany we wniosku. Nie trzeba niczego drukować — zezwolenie jest elektronicznie powiązane z paszportem.`,
      },
      { h2: "Jeśli e-mail nie dotarł" },
      {
        ul: [
          `Najpierw proszę sprawdzić folder spamu lub ofert.`,
          `Warto upewnić się, czy adres wpisany we wniosku nie zawiera literówki.`,
          `Immigration New Zealand udostępnia osobną stronę do sprawdzania statusu: nzeta.immigration.govt.nz/check-status.`,
          `Przed uznaniem, że coś poszło nie tak, należy odczekać pełny czas rozpatrzenia.`,
        ],
      },
      { h2: "Sprawdzenie wcześniejszej NZeTA" },
      {
        p: `Jeśli wniosek złożono ponad ${F.validYears} lata temu, NZeTA wygasła. W razie wątpliwości, czy zezwolenie jest nadal ważne, najbezpieczniej sprawdzić to oficjalnym kanałem Immigration New Zealand — a nie na stronie pośrednika, która prosi o numer paszportu.`,
      },
      {
        note: `Proszę zwracać uwagę, gdzie wpisuje Pan/Pani dane paszportowe. Oficjalne kanały to wyłącznie immigration.govt.nz i oficjalna aplikacja.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "szesc-miesiecy-w-dwunastu",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} miesięcy w ciągu 12`,
    title: `Zasada, która naprawdę ogranicza pobyt: ${F.stayMaxInTwelveMonths} miesięcy w ciągu 12 miesięcy`,
    description: `${F.stayMonths} miesiące na jeden wjazd to nie wszystko: łącznie można spędzić w Nowej Zelandii najwyżej ${F.stayMaxInTwelveMonths} miesięcy w ciągu 12 miesięcy, niezależnie od liczby podróży.`,
    related: ["dlugosc-pobytu", "wyjazd-i-powrot", "przedluzenie-pobytu", "nzeta-czy-wiza"],
    blocks: [
      {
        p: `Wiele poradników kończy na „${F.stayMonths} miesiące na jeden wjazd”. To prawda, ale nie jest to granica, na której podróżni faktycznie się potykają. Immigration New Zealand ogranicza również łączny czas pobytu: w ciągu ${2 * F.stayMaxInTwelveMonths} miesięcy można przebywać w Nowej Zelandii jako gość najwyżej ${F.stayMaxInTwelveMonths} miesięcy.`,
      },
      { h2: "Dlaczego są dwie liczby" },
      {
        p: `Limit na jeden wjazd określa, jak długo może trwać pojedynczy pobyt: z polskim paszportem ${F.stayMonths} miesiące (${F.stayUkMonths} miesięcy dotyczy wyłącznie paszportów brytyjskich). Zasada „${F.stayMaxInTwelveMonths} miesięcy w ciągu ${2 * F.stayMaxInTwelveMonths}” określa, jaką część roku można łącznie spędzić w kraju. Obu limitów trzeba przestrzegać jednocześnie.`,
      },
      { h2: "Co to oznacza w praktyce" },
      {
        ul: [
          `Dwa oddzielne pobyty po ${F.stayMonths} miesiące w ciągu roku wyczerpują limit ${F.stayMaxInTwelveMonths} miesięcy.`,
          `Okres jest kroczący, a nie kalendarzowy — liczy się go wstecz od dnia, w którym chce Pan/Pani wjechać.`,
        ],
      },
      { h2: `Jeśli limit ${F.stayMaxInTwelveMonths} miesięcy został już wykorzystany` },
      {
        p: `Immigration New Zealand stawia sprawę jasno: kto w ciągu 12 miesięcy przebywał już w Nowej Zelandii ${F.stayMaxInTwelveMonths} miesięcy, musi przed podróżą złożyć wniosek o wizę turystyczną (Visitor Visa). Przyjazd na podstawie NZeTA nie wchodzi wtedy w grę, a decyzja zapada, zanim wejdzie Pan/Pani na pokład.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Zatwierdzona NZeTA nie znosi tej zasady. Pozwala odbyć podróż, ale nie potwierdza, że limit ${F.stayMaxInTwelveMonths} miesięcy nie został jeszcze wyczerpany.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "wyjazd-i-powrot",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Wyjazd i powrót",
    title: `Czy krótki wyjazd z kraju „zeruje” ${F.stayMonths} miesiące pobytu?`,
    description: `Wypad do Australii i powrót nie dają nowych ${F.stayMonths} miesięcy. Co liczy się od nowa, co nie i dlaczego wielokrotne wjazdy budzą pytania.`,
    related: ["szesc-miesiecy-w-dwunastu", "dlugosc-pobytu", "przedluzenie-pobytu", "waznosc-paszportu"],
    blocks: [
      {
        p: `Przy wjeździe do Nowej Zelandii bez wizy ten punkt jest często źle rozumiany. Krótka odpowiedź brzmi: nie. Wypad do Australii lub na wyspę Pacyfiku i powrót nie dają nowych ${F.stayMonths} miesięcy.`,
      },
      { h2: "Co liczy się od nowa, a co nie" },
      {
        ul: [
          `Limit na jeden wjazd rzeczywiście liczy się od nowa — każdy kolejny wjazd to nowy pobyt trwający do ${F.stayMonths} miesięcy.`,
          `Limit łączny już nie — nadal obowiązuje maksimum ${F.stayMaxInTwelveMonths} miesięcy w ciągu ${2 * F.stayMaxInTwelveMonths} miesięcy.`,
          `Nie ma to żadnego wpływu na NZeTA: jest ważna ${F.validYears} lata i uprawnia do wielokrotnych wjazdów.`,
        ],
      },
      {
        p: `Wyjazd nie tworzy więc nowego czasu. Dzieli jedynie czas, którym Pan/Pani już dysponuje, na kilka pobytów. Jeśli wykorzystano 4 z ${F.stayMaxInTwelveMonths} miesięcy, po wyjeździe i ponownym wjeździe zostają jeszcze 2.`,
      },
      { h2: "Wzorzec podróży liczy się tak samo jak rachunek" },
      {
        p: `Funkcjonariusze straży granicznej oceniają historię podróży jako całość, a nie każdy wjazd osobno. Kto co trzy miesiące wyjeżdża na trzy dni, a resztę roku spędza w Nowej Zelandii, w praktyce tam mieszka — niezależnie od tego, co mówią stemple. Należy spodziewać się pytań o związki z Polską, o pracę i o to, jak finansowany jest długi pobyt.`,
      },
      { h2: "Co mieć przy sobie przy ponownym wjeździe" },
      {
        ul: [
          `Bilet na dalszą podróż lub bilet powrotny.`,
          `Dowód posiadania wystarczających środków — ${F.fundsPerMonth} na miesiąc albo ${F.fundsPerMonthPrepaid} na miesiąc, jeśli zakwaterowanie jest już opłacone.`,
          `Coś, co pokazuje, że Pan/Pani wróci: zatrudnienie, umowa najmu, zapis na studia, obowiązki rodzinne.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Jeśli plany rzeczywiście wymagają ponad ${F.stayMaxInTwelveMonths} miesięcy w roku, należy przed podróżą złożyć wniosek o wizę turystyczną, zamiast polegać na wielokrotnych wjazdach.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "przedluzenie-pobytu",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Przedłużenie pobytu",
    title: "Czy można przedłużyć bezwizowy pobyt w Nowej Zelandii?",
    description:
      "Samej NZeTA nie można przedłużyć. Można natomiast złożyć wniosek o wizę turystyczną, przebywając w Nowej Zelandii — i wtedy liczy się termin.",
    related: ["szesc-miesiecy-w-dwunastu", "dlugosc-pobytu", "nzeta-czy-wiza", "leczenie"],
    blocks: [
      {
        p: `NZeTA nie jest wizą i nie przewiduje procedury przedłużenia. Zezwolenie ważne przez ${F.validYears} lata dotyczy prawa do wejścia na pokład — nie prawa do dłuższego pobytu. Kto chce zostać dłużej, niż pozwala pobyt bezwizowy, potrzebuje innego statusu: wizy turystycznej (Visitor Visa).`,
      },
      { h2: "Wniosek należy złożyć przed końcem pobytu" },
      {
        p: `Wniosek złożony w czasie legalnego pobytu w Nowej Zelandii jest traktowany zupełnie inaczej niż wniosek złożony po upływie dozwolonego okresu. Po przekroczeniu terminu przebywa się w kraju nielegalnie. Wpływa to na przyszłe wnioski w Nowej Zelandii i może mieć skutki także w innych państwach. Nie warto pozwolić, by termin minął, gdy sprawa jest jeszcze rozważana.`,
      },
      { h2: `Limit ${F.stayMaxInTwelveMonths} miesięcy nadal obowiązuje` },
      {
        p: `Również wiza turystyczna podlega łącznemu limitowi dla gości. Zgodnie z wytycznymi Immigration New Zealand goście mogą przebywać w Nowej Zelandii najwyżej ${F.stayMaxInTwelveMonths} miesięcy w ciągu ${2 * F.stayMaxInTwelveMonths} miesięcy; dłuższy pobyt wymaga osobnego uzasadnienia.`,
      },
      { h2: "Czego wymaga wiza turystyczna, a czego nie wymaga NZeTA" },
      {
        ul: [
          `Dowodu posiadania wystarczających środków na cały przedłużony okres.`,
          `Powodu dłuższego pobytu, który pasuje do charakteru wizyty.`,
          `Dowodów, że Pan/Pani wyjedzie — związków z krajem pochodzenia.`,
          `W niektórych przypadkach dokumentacji medycznej lub dokumentów dotyczących niekaralności.`,
        ],
      },
      { h2: "Czego przedłużenie nie daje" },
      {
        ul: [
          `Prawa do pracy dla nowozelandzkiego pracodawcy.`,
          `Nieograniczonej nauki — jako gość można się uczyć najwyżej ${F.studyMonthsInTwelveMonths} miesiące w ciągu ${2 * F.stayMaxInTwelveMonths} miesięcy.`,
          `Prawa pobytu (Residence) ani drogi do jego uzyskania.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Wnioski składa się wyłącznie w Immigration New Zealand. Żaden pośrednik nie może przedłużyć pobytu w Pana/Pani imieniu, a żadna płatna usługa nie przyspiesza decyzji.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "waznosc-paszportu",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Ważność paszportu",
    title: "Jak długo paszport musi być ważny przy podróży do Nowej Zelandii?",
    description: `Paszport musi być ważny jeszcze co najmniej ${F.passportValidityMonths} miesiące po planowanym wyjeździe z Nowej Zelandii — nie od dnia wjazdu. Nowy paszport oznacza, że NZeTA traci ważność.`,
    related: ["waznosc", "podwojne-obywatelstwo", "dzieci-i-niemowleta", "dlugosc-pobytu"],
    blocks: [
      {
        p: `Immigration New Zealand wymaga, aby paszport był ważny jeszcze co najmniej ${F.passportValidityMonths} miesiące po dacie planowanego wyjazdu z Nowej Zelandii. Warto przeczytać to uważnie: liczy się od wyjazdu, a nie od wjazdu. Paszport, który traci ważność cztery miesiące po przylocie, może nie wystarczyć, jeśli pobyt potrwa trzy miesiące.`,
      },
      { h2: "Proszę liczyć od końca podróży" },
      {
        ul: [
          `Proszę wziąć planowaną datę wyjazdu z Nowej Zelandii.`,
          `Dodać do niej ${F.passportValidityMonths} miesiące.`,
          `W tym dniu paszport musi być nadal ważny.`,
        ],
      },
      { h2: "Nowy paszport to nowa NZeTA" },
      {
        p: `NZeTA jest elektronicznie powiązana z paszportem, na który złożono wniosek. Po wymianie paszportu zezwolenie nie przechodzi na nowy dokument — nawet jeśli jego ${F.validYears} lata jeszcze nie minęły. Przed podróżą trzeba złożyć nowy wniosek.`,
      },
      { h2: "Proszę podróżować z paszportem, na który złożono wniosek" },
      {
        p: `Osoby posiadające więcej niż jedno obywatelstwo muszą przy odprawie okazać ten paszport, z którym powiązana jest NZeTA. Jeśli okaże Pan/Pani inny paszport, system nie znajdzie zezwolenia i nie zostanie Pan/Pani wpuszczony/wpuszczona na pokład.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Uszkodzony paszport to osobne ryzyko. Strona danych zniszczona przez wodę lub naderwana może zostać odrzucona, nawet jeśli data ważności się zgadza, a odczytanie chipu w aplikacji NZeTA może się nie udać.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "limity-celne",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Limity celne",
    title: "Limity celne w Nowej Zelandii: towary, alkohol, tytoń i gotówka",
    description: `Towary o wartości powyżej ${F.customsGoodsAllowance}, więcej niż ${F.customsCigarettes} papierosów i gotówkę od ${F.customsCashThreshold} należy zgłosić po przylocie.`,
    related: ["bezpieczenstwo-biologiczne", "deklaracja-przyjazdu", "leki", "pieniadze-i-napiwki"],
    blocks: [
      {
        p: `Kontrola celna i kontrola bezpieczeństwa biologicznego to dwie odrębne kontrole z własnymi zasadami. Bezpieczeństwo biologiczne dotyczy wszystkiego, co mogłoby zaszkodzić przyrodzie Nowej Zelandii; kontrola celna — ceł, podatku GST i towarów zakazanych. Można bez problemu przejść jedną kontrolę i zostać zatrzymanym na drugiej.`,
      },
      { h2: "Towary kupione za granicą" },
      {
        p: `Towary o łącznej wartości powyżej ${F.customsGoodsAllowance}, nabyte za granicą lub w sklepach wolnocłowych, należy zgłosić — łącznie z prezentami. Współpodróżni nie mogą sumować swoich limitów w jedną większą kwotę.`,
      },
      { h2: "Alkohol i tytoń" },
      {
        ul: [
          `Limity na alkohol i tytoń obowiązują dopiero od ukończenia ${F.customsAlcoholAgeMin} lat.`,
          `Alkohol: należy zgłosić więcej niż ${F.customsSpiritsBottles} butelki napojów spirytusowych (każda do 1,125 litra) oraz ${F.customsWineBeerLitres} litra wina lub piwa.`,
          `Tytoń: należy zgłosić więcej niż ${F.customsCigarettes} papierosów lub ${F.customsCigarettes} gramów wyrobów tytoniowych.`,
        ],
      },
      { h2: "Gotówka" },
      {
        p: `Kto ma przy sobie ${F.customsCashThreshold} lub więcej — albo równowartość w innej walucie — musi to zgłosić. Liczą się również czeki podróżne, czeki bankowe i przekazy pieniężne, nie tylko banknoty. Samo zgłoszenie nie stanowi problemu; problemem jest jego brak.`,
      },
      { h2: "Ile kosztuje błąd" },
      {
        p: `Nieprawdziwe lub błędne zgłoszenie oznacza natychmiastową karę ${F.biosecurityInstantFine} — tyle samo co niezgłoszenie towarów ryzyka w ramach kontroli bezpieczeństwa biologicznego.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Zakupy w strefie wolnocłowej w drodze do Nowej Zelandii również wliczają się do limitu na towary. To, że kupiono je w strefie zastrzeżonej lotniska, niczego nie zmienia.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "leki",
    enSlug: "medicines",
    added: ADDED,
    nav: "Leki",
    title: "Przywóz leków na receptę do Nowej Zelandii",
    description: `Dozwolony jest zapas leków na receptę na maksymalnie ${F.medsMonthsPrescription} miesiące, a leków będących substancjami kontrolowanymi — tylko na ${F.medsMonthsControlled} miesiąc. W obu przypadkach potrzebne są dokumenty i zgłoszenie.`,
    related: ["limity-celne", "deklaracja-przyjazdu", "opieka-medyczna", "plyny-bagaz-podreczny"],
    blocks: [
      {
        p: `Nowa Zelandia traktuje leki na własny użytek jako przywóz, a zasady zależą od rodzaju leku. Błąd w tej kwestii to jeden z niewielu sposobów, by zwykły przylot zamienił się w długą rozmowę na granicy.`,
      },
      { h2: "Dwa limity" },
      {
        ul: [
          `Leki na receptę: zapas na maksymalnie ${F.medsMonthsPrescription} miesiące.`,
          `Doustne środki antykoncepcyjne: zapas na maksymalnie ${F.medsMonthsContraceptive} miesięcy.`,
          `Leki będące jednocześnie substancjami kontrolowanymi (controlled drugs): zapas tylko na ${F.medsMonthsControlled} miesiąc.`,
        ],
      },
      {
        p: `Substancje kontrolowane to obszar wymagający szczególnej ostrożności. Należą do nich silne leki przeciwbólowe, niektóre leki na ADHD i niektóre leki nasenne, nawet jeśli w kraju są przepisywane zupełnie rutynowo.`,
      },
      { h2: "Co trzeba mieć przy sobie" },
      {
        ul: [
          `Kopię recepty lub zaświadczenie lekarskie o leczeniu danym lekiem.`,
          `Lek w oryginalnym, opisanym opakowaniu — nie w pudełku na tabletki.`,
          `W przypadku substancji kontrolowanych zaświadczenie powinno zawierać nazwę i dawkę leku.`,
        ],
      },
      { h2: "Zgłoszenie" },
      {
        p: `Leki podaje się w New Zealand Traveller Declaration. Substancje kontrolowane trzeba zgłosić. Samo zgłoszenie nie stanowi problemu; przylot z niezgłoszoną substancją kontrolowaną — już tak.`,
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
        note: `Jeśli podróż potrwa dłużej, niż wystarczy dozwolona ilość leku, należy zorganizować leczenie na miejscu w Nowej Zelandii, zamiast zabierać więcej. Ilość przekraczająca limit jest traktowana jako przywóz, a nie jako lek na własny użytek.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "rejsy-wycieczkowe",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Rejsy wycieczkowe",
    title: "Pasażerowie rejsów wycieczkowych potrzebują NZeTA — niezależnie od obywatelstwa",
    description:
      "Przy przypłynięciu statkiem wycieczkowym lista krajów bezwizowych nie ma znaczenia: każdy pasażer potrzebuje NZeTA, także niemowlęta.",
    related: ["waznosc", "dzieci-i-niemowleta", "jak-zlozyc-wniosek", "deklaracja-przyjazdu"],
    blocks: [
      {
        p: `Ta zasada działa inaczej, niż wiele osób się spodziewa. Przy podróży samolotem NZeTA jest przewidziana tylko dla paszportów z krajów objętych zwolnieniem z obowiązku wizowego. Przy rejsach dotyczy wszystkich — bez względu na paszport. Dla posiadaczy polskiego paszportu w praktyce nic się nie zmienia: w obu przypadkach potrzebna jest NZeTA.`,
      },
      { h2: "Dlaczego jest inaczej" },
      {
        p: `Statek wycieczkowy w ciągu kilku dni zawija do kilku portów. Zamiast sprawdzać każdego pasażera osobno w każdym porcie, Nowa Zelandia wymaga zezwolenia od wszystkich pasażerów z wyprzedzeniem i odprawia przypłynięcie statku jako całość.`,
      },
      { h2: "Co to oznacza w praktyce" },
      {
        ul: [
          `Każdy pasażer potrzebuje własnej NZeTA, także niemowlęta.`,
          `Obywatelstwo nie zwalnia z tego obowiązku — lista krajów bezwizowych nie jest tu kryterium.`,
          `Wniosek o NZeTA należy złożyć przed wejściem na pokład, a nie dopiero w pierwszym nowozelandzkim porcie.`,
        ],
      },
      { h2: "Nie warto polegać na armatorze" },
      {
        p: `Niektórzy armatorzy przypominają o tym pasażerom, inni nie — odpowiedzialność i tak spoczywa na Panu/Pani. Niewpuszczenie na pokład na początku rejsu jest gorsze niż odmowa na lotnisku, bo statek odpływa bez pasażera.`,
      },
      { source: INZ_NZETA },
      {
        note: `Zezwolenie jest ważne ${F.validYears} lata. Jeden wniosek obejmuje więc również kolejne rejsy w tym okresie — pod warunkiem że ma Pan/Pani nadal ten sam paszport.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "odmowa-nzeta",
    enSlug: "if-declined",
    added: ADDED,
    nav: "Odmowa NZeTA",
    title: "Co się dzieje, gdy wniosek o NZeTA zostanie odrzucony",
    description:
      "Odmowa NZeTA nie oznacza końca planów podróży. Ponowny wniosek z tymi samymi danymi nie zmieni jednak wyniku. Co dalej.",
    related: ["czas-rozpatrzenia", "nzeta-czy-wiza", "sprawdzenie-statusu", "czeste-bledy"],
    blocks: [
      {
        p: `Większość wniosków o NZeTA jest zatwierdzana automatycznie. Jeśli wniosek nie zostanie zatwierdzony, trafia do ręcznej weryfikacji — co po prostu trwa dłużej — albo zostaje odrzucony. To dwie różne sytuacje, które wymagają różnych reakcji.`,
      },
      { h2: "Najpierw proszę ustalić, która sytuacja zachodzi" },
      {
        ul: [
          `Wniosek w trakcie rozpatrywania: decyzja zapada zwykle w ciągu ${DECISION}, czasem później. Należy poczekać zamiast składać nowy wniosek.`,
          `Odmowa: wniosek został rozpatrzony i odrzucony. Kolejny wniosek o NZeTA z tymi samymi danymi da ten sam wynik.`,
        ],
      },
      { h2: "Dlaczego wnioski o NZeTA są odrzucane" },
      {
        ul: [
          `Paszport nie jest objęty zwolnieniem z obowiązku wizowego.`,
          `Wpisane dane nie zgadzają się z paszportem.`,
          `Kwestie karalności lub historii imigracyjnej wymagające pełnej weryfikacji.`,
          `Limit czasu pobytu jako gość został już wykorzystany.`,
        ],
      },
      { h2: "Co można zrobić zamiast tego" },
      {
        p: `Jeśli przyczyną był błąd we wpisanych danych, można go poprawić i złożyć wniosek ponownie. Jeśli NZeTA nie jest dla Pana/Pani dostępna, drogą jest wiza turystyczna — bardziej szczegółowy wniosek, który rozpatruje urzędnik. Nie należy składać kolejnych wniosków o NZeTA w nadziei na inny wynik: taki wzorzec sam staje się częścią Pana/Pani historii.`,
      },
      { h2: "Proszę nie zlecać „naprawy” pośrednikom" },
      {
        p: `Żaden pośrednik nie ma wpływu na decyzję i żaden nie może w Pana/Pani imieniu złożyć odwołania. Wnioski składa się wyłącznie w Immigration New Zealand: ${F.feeApp} w aplikacji lub ${F.feeWeb} na stronie internetowej.`,
      },
      { source: INZ_NZETA },
      {
        note: `Również zatwierdzona NZeTA nie gwarantuje wjazdu. Decyzję podejmuje służba graniczna po przylocie, a odmowa wjazdu na granicy to coś innego niż odrzucony wniosek o NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "podwojne-obywatelstwo",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Podwójne obywatelstwo",
    title: "Podwójne obywatelstwo: na który paszport złożyć wniosek o NZeTA?",
    description:
      "NZeTA jest powiązana z dokładnie jednym paszportem i z nim trzeba podróżować. Drugie obywatelstwo nie stanowi problemu — niewłaściwy paszport przy odprawie już tak.",
    related: ["waznosc-paszportu", "waznosc", "czeste-bledy", "jak-zlozyc-wniosek"],
    blocks: [
      {
        p: `Zasada jest krótka: NZeTA jest elektronicznie powiązana z paszportem, na który złożono wniosek, i właśnie z tym paszportem trzeba podróżować. Wszystko inne z tego wynika.`,
      },
      { h2: "Który paszport wybrać" },
      {
        ul: [
          `Musi to być paszport kraju lub terytorium objętego zwolnieniem z obowiązku wizowego — inaczej NZeTA na ten dokument nie jest możliwa. Polski paszport spełnia ten warunek.`,
          `Jeśli uprawniony jest tylko jeden z paszportów, należy wybrać właśnie ten.`,
          `Jeśli uprawnione są oba, należy wybrać ten, który faktycznie będzie Pan/Pani mieć przy sobie i okaże przy odprawie.`,
        ],
      },
      { h2: "Gdzie pojawiają się problemy" },
      {
        p: `Linia lotnicza porównuje okazany paszport z rejestrem. Jeśli NZeTA jest powiązana z drugim paszportem, system niczego nie znajdzie — a obsługa odprawy kieruje się właśnie tym wynikiem.`,
      },
      { h2: "Wymiana jednego z paszportów" },
      {
        p: `Nowy paszport oznacza nową NZeTA, nawet jeśli zezwolenie byłoby ważne jeszcze przez ${F.validYears} lata. Dotyczy to paszportu, z którym powiązana jest NZeTA.`,
      },
      { h2: "Obywatelstwo nowozelandzkie" },
      {
        p: `Jeśli jednym z Pana/Pani obywatelstw jest nowozelandzkie, podróżuje Pan/Pani na paszporcie nowozelandzkim i NZeTA w ogóle nie jest potrzebna. Wniosek złożony na drugi paszport niczego tu nie zmienia.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "dzieci-i-niemowleta",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Dzieci i niemowlęta",
    title: "Czy dzieci i niemowlęta potrzebują własnej NZeTA?",
    description:
      "Tak. Każda podróżująca osoba potrzebuje NZeTA na własne nazwisko — także niemowlęta lecące na kolanach rodzica bez własnego miejsca.",
    related: ["koszt", "wymagane-dokumenty", "waznosc-paszportu", "rejsy-wycieczkowe"],
    blocks: [
      {
        p: `Tak — każda podróżująca osoba potrzebuje NZeTA, także niemowlęta. Nie ma wniosku rodzinnego i nie można wpisać dziecka do zezwolenia rodzica. Każda osoba ma własny paszport, a więc także własną NZeTA.`,
      },
      { h2: "Dotyczy to również" },
      {
        ul: [
          `Niemowląt lecących na kolanach rodzica bez własnego miejsca.`,
          `Dzieci, które figurują w rezerwacji rodziców, ale mają własny paszport.`,
          `Pasażerów rejsów wycieczkowych w każdym wieku.`,
        ],
      },
      { h2: "Wniosek dla dziecka" },
      {
        ul: [
          `Należy podać dane z paszportu dziecka, a nie rodzica.`,
          `Wymagania dotyczące zdjęcia obowiązują także dzieci — przy niemowlętach warto zwrócić na nie szczególną uwagę.`,
          `Każdy wniosek kosztuje ${F.feeApp} w aplikacji lub ${F.feeWeb} na stronie internetowej, do tego opłata ${F.ivl} tam, gdzie ma zastosowanie.`,
        ],
      },
      { h2: "Proszę policzyć koszt dla całej rodziny" },
      {
        p: `Czteroosobowa rodzina składa cztery osobne wnioski i czterokrotnie płaci opłatę. Składając każdy wniosek przez aplikację, oszczędza się na każdej osobie różnicę między ${F.feeApp} a ${F.feeWeb} — co w sumie daje zauważalną kwotę.`,
      },
      { h2: "Paszporty dzieci wygasają wcześniej" },
      {
        p: `Paszporty dzieci są wydawane na krótszy okres niż paszporty dorosłych. NZeTA jest ważna ${F.validYears} lata, ale paszport dziecka może stracić ważność wcześniej — a wtedy nie można też korzystać z NZeTA. Przed założeniem, że zezwolenie z zeszłego roku obejmuje tegoroczną podróż, proszę sprawdzić datę ważności paszportu.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "obywatele-i-rezydenci-australii",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Mieszkańcy Australii",
    title: "Obywatele Australii nie potrzebują NZeTA, osoby z prawem stałego pobytu — tak",
    description:
      "Obywatele Australii nie potrzebują do Nowej Zelandii ani wizy, ani NZeTA. Kto ma w Australii jedynie prawo stałego pobytu, potrzebuje jej przed wylotem.",
    related: ["podwojne-obywatelstwo", "czym-jest-nzeta", "jak-zlozyc-wniosek", "jakie-zezwolenie-na-podroz"],
    blocks: [
      {
        p: `Ta strona dotyczy Pana/Pani, jeśli mieszka Pan/Pani w Australii lub oprócz polskiego ma również obywatelstwo australijskie. Nowa Zelandia traktuje obywatelstwo australijskie i australijskie prawo stałego pobytu (Permanent Residence) w różny sposób — warto to wiedzieć przed rezerwacją.`,
      },
      { h2: "Obywatele Australii" },
      {
        p: `Nie potrzebuje Pan/Pani ani wizy, ani NZeTA. Immigration New Zealand zalicza obywateli Australii do podróżnych, którzy nie potrzebują żadnego z tych dokumentów. Podróżuje Pan/Pani jednak na paszporcie australijskim i jak wszyscy wypełnia deklarację przyjazdu. Jeśli ma Pan/Pani również paszport polski, wszystko zależy od tego, z którym paszportem Pan/Pani podróżuje — proszę zobaczyć stronę o podwójnym obywatelstwie.`,
      },
      { h2: "Osoby z prawem stałego pobytu w Australii" },
      {
        p: `Potrzebna jest NZeTA. Prawo stałego pobytu w Australii nie daje takiego samego prawa wjazdu jak obywatelstwo, a linie lotnicze sprawdzają przed wejściem na pokład, czy zezwolenie zostało wydane. Z polskim paszportem składa Pan/Pani wniosek tak jak każdy inny podróżny — przed podróżą, a nie na lotnisku.`,
      },
      {
        note: `Wiza australijska to nie to samo co australijskie prawo stałego pobytu. W razie wątpliwości, jaki status Pan/Pani posiada, proszę przed podjęciem decyzji sprawdzić decyzję o przyznaniu (grant letter) wydaną przez Department of Home Affairs.`,
      },
      { h2: "Dalsza podróż do Australii" },
      {
        p: `Jeśli podróżuje Pan/Pani przez Nową Zelandię do lub z Australii, do wjazdu do Australii potrzebna jest ważna wiza wydana przez rząd Australii. Nowa Zelandia jej nie wydaje, a NZeTA jej nie zastępuje.`,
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
    slug: "leczenie",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Leczenie",
    title: "Przyjazd do Nowej Zelandii w celu leczenia? NZeTA nie wystarczy",
    description:
      "Jeśli celem podróży jest leczenie, Immigration New Zealand wymaga wizy Medical Treatment Visitor Visa. NZeTA tego nie obejmuje.",
    related: ["opieka-medyczna", "nzeta-czy-wiza", "przedluzenie-pobytu", "leki"],
    blocks: [
      {
        p: `NZeTA obejmuje zwykłe wizyty — urlop, odwiedziny u rodziny, spotkania służbowe. Kto przyjeżdża specjalnie po to, by się leczyć, podlega innym zasadom.`,
      },
      { h2: "Co jest potrzebne zamiast tego" },
      {
        p: `Immigration New Zealand kieruje osoby przyjeżdżające na leczenie do wizy Medical Treatment Visitor Visa. Jest to wniosek wizowy z własnymi wymaganiami, a nie coś, do czego można wykorzystać NZeTA.`,
      },
      { h2: "Jeśli zachoruje Pan/Pani w trakcie podróży" },
      {
        p: `To inna sytuacja. Leczenie z powodu czegoś, co wydarzyło się w trakcie wizyty, nie jest tym samym co podróż w celu leczenia. Jeśli z tego powodu trzeba zostać dłużej, niż pozwala pobyt, chodzi o przedłużenie — i tę kwestię należy podjąć, zanim obecny pobyt dobiegnie końca.`,
      },
      {
        note: `Publiczny system opieki zdrowotnej Nowej Zelandii nie obejmuje większości gości. Ubezpieczenie podróżne z ochroną zdrowotną warto wykupić przed wyjazdem, bez względu na cel podróży.`,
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
    slug: "nzeta-czy-wiza",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA czy wiza?",
    title: "NZeTA czy wiza turystyczna: czego naprawdę Pan/Pani potrzebuje?",
    description: `NZeTA obejmuje krótkie wizyty z paszportem kraju bezwizowego. Dłuższy pobyt, praca, nauka powyżej ${F.studyMonthsInTwelveMonths} miesięcy i leczenie wymagają wizy.`,
    related: ["czym-jest-nzeta", "dlugosc-pobytu", "praca-i-nauka", "leczenie"],
    blocks: [
      {
        p: `Większość podróżnych musi odpowiedzieć tylko na dwa pytania: czy mój paszport jest objęty zwolnieniem z obowiązku wizowego i czy moja podróż mieści się w ramach pobytu gościa? Jeśli obie odpowiedzi brzmią „tak”, właściwą drogą jest NZeTA. Polska figuruje bez żadnych warunków na oficjalnej liście krajów objętych zwolnieniem z obowiązku wizowego — w Pana/Pani przypadku decyduje więc drugie pytanie.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA wystarczy, jeśli" },
      {
        ul: [
          `Ma Pan/Pani paszport kraju lub terytorium objętego zwolnieniem z obowiązku wizowego.`,
          `Każdy pobyt trwa do ${F.stayMonths} miesięcy (${F.stayUkMonths} miesięcy dotyczy wyłącznie podróżnych z paszportem brytyjskim).`,
          `Nie podejmuje Pan/Pani pracy, a nauka nie trwa dłużej niż ${F.studyMonthsInTwelveMonths} miesiące.`,
        ],
      },
      { h2: "Zamiast NZeTA potrzebna jest wiza turystyczna, jeśli" },
      {
        ul: [
          `Paszport nie figuruje na liście krajów objętych zwolnieniem z obowiązku wizowego.`,
          `Chce Pan/Pani zostać dłużej, niż pozwala pobyt bezwizowy.`,
          `W ciągu ostatnich 12 miesięcy przebywał Pan/przebywała Pani w kraju już ${F.stayMaxInTwelveMonths} miesięcy.`,
          `Celem podróży jest leczenie.`,
          `Przesiadka odbywa się na innym lotnisku niż Auckland.`,
        ],
      },
      { h2: "Różnica w cenie jest duża" },
      {
        p: `NZeTA kosztuje ${F.feeApp} w oficjalnej aplikacji plus opłata ${F.ivl}, łącznie ${F.totalApp}. Wiza turystyczna kosztuje znacznie więcej, a decyzja zapada wolniej. To kolejny powód, by przed zapłatą sprawdzić, co dotyczy Pana/Pani sytuacji.`,
      },
      {
        note: `Immigration New Zealand udostępnia narzędzie, które precyzyjnie odpowiada na to pytanie dla konkretnego paszportu i podróży. Warto z niego skorzystać, zamiast wyciągać wnioski z podsumowania — także z tego.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts, data weryfikacji 15 November 2026) ── */
  {
    slug: "czeste-bledy",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Częste błędy",
    title: "Typowe błędy przy NZeTA — i jak ich uniknąć",
    description:
      "Niewłaściwy paszport, niezgodne dane, zbyt późny wniosek, zapomniana NZTD: błędy, które mogą kosztować wejście na pokład — każdy na podstawie oficjalnych informacji.",
    related: ["jak-zlozyc-wniosek", "podwojne-obywatelstwo", "deklaracja-przyjazdu", "aplikacja-nzeta"],
    blocks: [
      {
        p: `Każdy z poniższych punktów opiera się na informacjach publikowanych przez Immigration New Zealand i nowozelandzką służbę celną (New Zealand Customs). Większości z nich łatwo uniknąć, jeśli zna się je przed złożeniem wniosku.`,
      },
      { h2: "1. Wniosek o NZeTA złożony na inny paszport" },
      {
        p: `Według Immigration New Zealand wniosek o NZeTA składa się na paszport — i to ten sam, z którym się podróżuje. Jeśli ma Pan/Pani więcej niż jeden paszport, wniosek należy złożyć na ten, który okaże Pan/Pani przy odprawie.`,
      },
      { h2: "2. Dane niezgodne z paszportem" },
      {
        p: `Dane w NZeTA muszą zawsze zgadzać się z danymi w paszporcie, z którym podróżuje Pan/Pani do Nowej Zelandii. Przed wysłaniem wniosku proszę porównać imię i nazwisko, numer paszportu oraz daty z samym paszportem.`,
      },
      { h2: "3. Wniosek złożony zbyt krótko przed wylotem" },
      {
        p: `Immigration New Zealand prosi, by zarezerwować na to ${DECISION}. Według urzędu rozpatrzenie może potrwać do 3 dni, a dłużej, jeśli potrzebna jest dokładniejsza weryfikacja. Wniosek o NZeTA należy złożyć z dużym wyprzedzeniem przed wylotem.`,
      },
      { h2: "4. Założenie, że jeden wniosek obejmuje całą rodzinę" },
      {
        p: `Na stronie internetowej każda podróżująca osoba wymaga osobnego wniosku. W oficjalnej aplikacji można złożyć wnioski o NZeTA dla maksymalnie 10 osób jednocześnie.`,
      },
      { h2: "5. Przybycie na odprawę bez potwierdzenia" },
      {
        p: `Według Immigration New Zealand przy odprawie trzeba mieć przy sobie e-mail z potwierdzeniem NZeTA. Proszę go zachować tak, by można było otworzyć go na lotnisku.`,
      },
      { h2: "6. Korzystanie z nieoficjalnego kanału" },
      {
        p: `Immigration New Zealand zaleca składanie wniosku o NZeTA przez oficjalną stronę internetową lub oficjalną aplikację. Adresy obu kanałów znajdują się na naszej stronie o oficjalnej stronie internetowej i aplikacji.`,
      },
      { h2: "7. Zapomniana New Zealand Traveller Declaration" },
      {
        p: `NZeTA i New Zealand Traveller Declaration (NZTD) to dwie odrębne rzeczy. Według New Zealand Customs każda osoba wjeżdżająca do Nowej Zelandii musi wypełnić NZTD.`,
      },
      { h2: "8. Mylenie tranzytu z międzylądowaniem" },
      {
        ul: [
          `Tranzyt przez Nową Zelandię jest możliwy tylko przez Auckland International Airport.`,
          `Trzeba pozostać w strefie tranzytowej lotniska.`,
          `W tranzycie można przebywać do 24 godzin. Kto musi zostać dłużej niż 24 godziny, nie jest pasażerem tranzytowym.`,
        ],
      },
      { h2: "9. Pominięcie limitu w ciągu 12 miesięcy" },
      {
        p: `Według Immigration New Zealand w ciągu 12 miesięcy można przebywać w Nowej Zelandii najwyżej ${F.stayMaxInTwelveMonths} miesięcy. Przed zaplanowaniem kolejnej podróży proszę więc zsumować wcześniejsze pobyty. Ponadto trzeba dysponować co najmniej ${F.fundsPerMonth} na miesiąc albo ${F.fundsPerMonthPrepaid} na miesiąc, jeśli zakwaterowanie jest już opłacone.`,
      },
      {
        note: `W razie wątpliwości, czy któryś z tych punktów dotyczy Pana/Pani podróży, proszę przed wyjazdem sprawdzić stronę NZeTA w serwisie Immigration New Zealand.`,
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
    slug: "aplikacja-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Aplikacja NZeTA",
    title: "Oficjalna aplikacja NZeTA: co potrafi i kto ją wydaje",
    description:
      "Bezpłatną aplikację NZeTA wydaje nowozelandzkie ministerstwo MBIE. Na iOS i Androida, do 10 osób w jednej płatności, taniej niż przez stronę internetową.",
    related: ["jak-zlozyc-wniosek", "oficjalna-strona", "dzieci-i-niemowleta", "czeste-bledy"],
    blocks: [
      {
        p: `Immigration New Zealand oferuje dwa sposoby złożenia wniosku o NZeTA: stronę internetową i aplikację mobilną. Wydawcą aplikacji jest nowozelandzkie Ministry of Business, Innovation and Employment (MBIE), które opisuje ją jako bezpłatną, oficjalną aplikację rządu Nowej Zelandii.`,
      },
      { h2: "Gdzie ją pobrać" },
      {
        ul: [
          `Apple App Store (iOS): pod nazwą NZeTA, deweloper Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): deweloper Ministry Of Business, Innovation & Employment, nazwa pakietu nz.govt.mbie.eta.`,
          `Linki do obu sklepów znajdują się na stronie NZeTA w serwisie Immigration New Zealand.`,
        ],
      },
      {
        p: `Pobranie jest bezpłatne. Wniosek i opłaty, w tym International Visitor Conservation and Tourism Levy (IVL), załatwia się w aplikacji.`,
      },
      { h2: "Co potrafi aplikacja" },
      {
        ul: [
          `Skanuje paszport i w ten sposób przejmuje dane.`,
          `Skanuje kartę kredytową lub debetową do płatności.`,
          `Pozwala złożyć wnioski i zapłacić za maksymalnie 10 NZeTA dla rodziny lub grupy w jednej płatności.`,
          `MBIE określa aplikację jako najszybszy sposób uzyskania NZeTA; wypełnienie wniosku ma trwać mniej niż 5 minut.`,
        ],
      },
      { h2: "Dlaczego aplikacja, a nie strona internetowa" },
      {
        p: `Według Immigration New Zealand aplikacja jest tańsza niż strona internetowa i pozwala złożyć wnioski dla maksymalnie 10 osób jednocześnie. Na stronie internetowej każda osoba wymaga osobnego wniosku. Immigration New Zealand podaje cenę jako „od ${F.feeApp}”.`,
      },
      { h2: "Nowości według MBIE" },
      {
        ul: [
          `Wersja 1.6.0 (26 października 2025): od 3 listopada 2025 podróżni z Chin i z krajów Pacific Islands Forum posiadający uprawniającą wizę australijską mogą składać wnioski o NZeTA na podróż z Australii do Nowej Zelandii.`,
          `Wersja 1.7.8: ulepszono ekran wprowadzania danych paszportowych i dodano więcej informacji o tym, jak Immigration New Zealand gromadzi i przechowuje dane, zwłaszcza biometryczne.`,
        ],
      },
      {
        note: `Status wniosku można sprawdzić na stronie Immigration New Zealand pod adresem nzeta.immigration.govt.nz/check-status.`,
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
    slug: "oficjalna-strona",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Oficjalna strona",
    title: "Oficjalna strona i aplikacja NZeTA: jak je rozpoznać",
    description:
      "Dwa oficjalne sposoby uzyskania NZeTA: strona Immigration New Zealand i jej aplikacja. Na jakie adresy zwracać uwagę i które strony są oficjalne.",
    related: ["jak-zlozyc-wniosek", "aplikacja-nzeta", "sprawdzenie-statusu", "deklaracja-przyjazdu"],
    blocks: [
      {
        p: `Immigration New Zealand zaleca składanie wniosku o NZeTA przez oficjalną stronę internetową lub oficjalną aplikację. Na tej stronie podajemy adresy tych kanałów, aby przed wpisaniem danych paszportu lub karty mógł Pan/mogła Pani sprawdzić, gdzie się znajduje.`,
      },
      { h2: "Oficjalne kanały" },
      {
        ul: [
          `Informacje: immigration.govt.nz — strona NZeTA zawiera linki do formularza wniosku i do aplikacji.`,
          `Formularz wniosku: nzeta.immigration.govt.nz`,
          `Sprawdzenie statusu: nzeta.immigration.govt.nz/check-status`,
          `Aplikacja: NZeTA, deweloper Ministry of Business, Innovation and Employment w App Store, pakiet nz.govt.mbie.eta w Google Play.`,
        ],
      },
      { h2: "Oficjalna cena" },
      {
        p: `Immigration New Zealand podaje cenę jako „od ${F.feeApp}” i zaznacza, że aplikacja jest tańsza niż strona internetowa. Z czego składa się opłata za wniosek i dodatkowa opłata, wyjaśniamy na naszej stronie o kosztach.`,
      },
      { h2: "Inne oficjalne strony przydatne w podróży" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Według New Zealand Customs każda osoba wjeżdżająca do Nowej Zelandii musi złożyć deklarację, a jej złożenie jest bezpłatne.`,
      },
      {
        note: `Ta strona jest niezależnym poradnikiem. Nie przyjmuje wniosków ani płatności. Wnioski o NZeTA składa się wyłącznie przez wymienioną powyżej oficjalną stronę internetową i aplikację.`,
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
    slug: "aktualnosci",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Aktualności",
    title: "Aktualności o NZeTA i granicy: datowane zmiany z oficjalnych źródeł",
    description:
      "Zmiany dotyczące NZeTA, bramek eGate i komunikacji z lotnisk, istotne dla gości w Nowej Zelandii — każda z datą i oficjalnym źródłem.",
    related: ["egate-nowa-zelandia", "czym-jest-nzeta", "transport-publiczny", "aplikacja-nzeta"],
    blocks: [
      {
        p: `Zamieszczamy tu zmiany, które potwierdziliśmy na oficjalnych stronach rządu Nowej Zelandii i przewoźników, od najnowszych. Lista nie jest pełna: trafia na nią tylko to, co udało się potwierdzić na oficjalnej stronie.`,
      },
      { h2: "23 listopada 2026 — Christchurch Metro przestaje przyjmować Metrocard i gotówkę" },
      {
        p: `W autobusach Metro w Christchurch wciąż przyjmowane są karty Metrocard i gotówka. Według lotniska w Christchurch zostaną one jednak wycofane 23 listopada 2026. Od tej daty za przejazdy Metro nie będzie można płacić kartą Metrocard ani gotówką. Do płatności i biletów Metro używa obecnie systemu Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Do września 2027 — wymiana bramek eGate" },
      {
        p: `New Zealand Customs do września 2027 wymienia bramki eGate w całym kraju i uprzedza, że może to powodować dłuższe niż zwykle oczekiwanie. Według służby celnej osoby wyjeżdżające w tym okresie powinny koniecznie zarezerwować dodatkowy czas na odlot i odprawę celną.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 listopada 2025 — NZeTA dla obywateli Chin i krajów Pacific Islands Forum przylatujących z Australii" },
      {
        p: `Obywatele Chin lub kraju należącego do Pacific Islands Forum, którzy podróżują z Australii do Nowej Zelandii z uprawniającą wizą australijską, mogą składać wnioski o NZeTA. Według informacji MBIE do wersji 1.6.0 aplikacji NZeTA dotyczy to podróży od 3 listopada 2025. O tym, które wizy australijskie są uprawniające, decyduje Immigration New Zealand; przed złożeniem wniosku należy to sprawdzić na jego stronie NZeTA. Dla podróżnych z polskim paszportem nic się w związku z tym nie zmienia.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 października 2025 — bramki eGate dla 11 kolejnych krajów i terytoriów" },
      {
        p: `Służba celna udostępniła bramki eGate posiadaczom paszportów Argentyny, Brazylii, Chile, Meksyku, Hongkongu, Malezji, Tajwanu, Tajlandii, Filipin, Seszeli i San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Maj 2025 — bramki eGate dla 11 kolejnych krajów i terytoriów" },
      {
        p: `Służba celna dodała do listy eGate Andorę, Islandię, Liechtenstein, Monako, Norwegię, Watykan, Makau, Oman, Kuwejt, Bahrajn i Zjednoczone Emiraty Arabskie.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 września 2024 — bramki eGate dla wszystkich 27 państw członkowskich UE" },
      {
        p: `Od 23 września 2024 posiadacze paszportów biometrycznych ze wszystkich 27 państw członkowskich Unii Europejskiej — a więc także z Polski — mogą korzystać z nowozelandzkich bramek eGate przy wjeździe i wyjeździe.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 maja 2024 — minimalny wiek korzystania z eGate obniżony z 12 do ${F.egateMinAge} lat` },
      {
        p: `Służba celna obniżyła minimalny wiek korzystania z bramek eGate z 12 do ${F.egateMinAge} lat i udostępniła je obywatelom sześciu kolejnych krajów.`,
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
