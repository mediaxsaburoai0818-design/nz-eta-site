import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Hrvatska verzija vodiča (2026-12-19) prema modelu de-guides.ts.
 * Čitatelji: nositelji hrvatske putovnice — Hrvatska je bez ikakvih uvjeta na popisu zemalja
 * s bezviznim režimom (NZeTA, bez vize) i na popisu eGate (izvor: nzeta-eligibility.md).
 * ⚠️ Brojevi se uzimaju iz F (data/facts.ts). Ne upisivati ih ručno u tekst.
 * ⚠️ Boravak: 3 mjeseca po ulasku (6 mjeseci vrijedi samo za britanske putovnice).
 * ⚠️ Stranice preuzete iz engleskog pages-guides.ts (ceste-pogreske / aplikacija-nzeta / sluzbena-stranica / novosti)
 *    ne navode iznos NZ$23 (web) ni iznos IVL-a, kao ni engleska verzija.
 */

/* Datum provjere stranica iz pages-guides.ts (= "15 November 2026") */
const CHECKED = "15. studenoga 2026.";
/* = F.decisionTypical ("72 hours"). ⚠️ Promijeniti ako se promijeni F */
const DECISION = "72 sata";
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

export const hrGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "potrebni-dokumenti",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Potrebni dokumenti",
    title: "Što Vam je potrebno za zahtjev za NZeTA",
    description:
      "Valjana putovnica, fotografija lica, adresa e-pošte i platna kartica. Kakva mora biti fotografija i što se još pita u zahtjevu.",
    related: ["kako-podnijeti-zahtjev", "valjanost-putovnice", "djeca-i-bebe", "vrijeme-obrade"],
    blocks: [
      { p: `Zahtjev za NZeTA je kratak. Većini putnika dovoljno je unaprijed pripremiti četiri stvari navedene u nastavku.` },
      {
        p: `Hrvatska se nalazi na službenom popisu zemalja i područja s bezviznim režimom bez ikakvih uvjeta. S hrvatskom putovnicom stoga podnosite zahtjev za NZeTA, a ne za vizu.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Četiri najvažnije stvari" },
      {
        ul: [
          `Putovnicu koja je valjana za Vaše putovanje — odobrenje je vezano uz nju.`,
          `Fotografiju lica, koja se snima tijekom podnošenja zahtjeva.`,
          `Adresu e-pošte kojoj možete pristupiti i na putovanju.`,
          `Kreditnu ili debitnu karticu za plaćanje.`,
        ],
      },
      { h2: "O fotografiji" },
      {
        p: `Aplikacija fotografiju snima izravno. Gledajte ravno u kameru, osigurajte ravnomjerno osvjetljenje, skinite šešir i sunčane naočale te pazite na mirnu pozadinu. Prije svega izbjegavajte sjene na licu.`,
      },
      { h2: "Pitanja na koja morate odgovoriti" },
      {
        ul: [
          `Kaznena osuđivanost, čak i ako je kazna davno izrečena.`,
          `Jeste li bili protjerani iz neke zemlje ili Vam je bio zabranjen ulazak.`,
          `Svrha putovanja i — kod putnika na kruzerima — naziv broda.`,
        ],
      },
      {
        note: `Odgovarajte istinito. Podatak koji treba provjeriti odgađa odluku. Netočan podatak, međutim, može dovesti do odbijanja i utječe na buduće zahtjeve.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "provjera-statusa",
    enSlug: "status-check",
    added: ADDED,
    nav: "Provjera statusa",
    title: "Kako provjeriti status Vaše NZeTA",
    description:
      "Kamo se šalje potvrda, kako provjeriti postojeću NZeTA i što učiniti ako e-poruka ne stigne.",
    related: ["vrijeme-obrade", "sluzbena-stranica", "valjanost", "nzeta-odbijena"],
    blocks: [
      {
        p: `Odluka se šalje e-poštom na adresu koju ste naveli u zahtjevu. Ništa ne morate ispisivati — odobrenje je elektronički povezano s Vašom putovnicom.`,
      },
      { h2: "Ako e-poruka nije stigla" },
      {
        ul: [
          `Najprije provjerite mapu neželjene pošte ili promotivnih poruka.`,
          `Provjerite sadrži li adresa koju ste unijeli u zahtjev pogrešku u pisanju.`,
          `Immigration New Zealand ima posebnu stranicu za provjeru statusa: nzeta.immigration.govt.nz/check-status.`,
          `Pričekajte da prođe cijelo vrijeme obrade prije nego što zaključite da je nešto pošlo po zlu.`,
        ],
      },
      { h2: "Provjera starije NZeTA" },
      {
        p: `Ako ste zahtjev podnijeli prije više od ${F.validYears} godine, Vaša je NZeTA istekla. Ako niste sigurni vrijedi li Vaša još uvijek, najsigurnije je to provjeriti putem službenog kanala Immigration New Zealand — a ne na stranici treće strane koja traži broj Vaše putovnice.`,
      },
      {
        note: `Pazite gdje unosite podatke iz putovnice. Pravi kanali su isključivo immigration.govt.nz i službena aplikacija.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "sest-mjeseci-od-dvanaest",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} mjeseci u 12 mjeseci`,
    title: `Pravilo koje stvarno ograničava Vaš boravak: ${F.stayMaxInTwelveMonths} mjeseci u 12 mjeseci`,
    description: `${F.stayMonths} mjeseca po ulasku nisu sve: ukupno smijete provesti najviše ${F.stayMaxInTwelveMonths} mjeseci unutar 12 mjeseci na Novom Zelandu, bez obzira na broj putovanja.`,
    related: ["trajanje-boravka", "izlazak-i-povratak", "produljenje-boravka", "nzeta-ili-viza"],
    blocks: [
      {
        p: `Mnogi vodiči završavaju na rečenici „${F.stayMonths} mjeseca po ulasku”. To je točno, ali to nije granica na kojoj putnici zapravo zapnu. Immigration New Zealand ograničava i ukupno trajanje: unutar ${2 * F.stayMaxInTwelveMonths} mjeseci smijete Novi Zeland posjećivati najviše ${F.stayMaxInTwelveMonths} mjeseci.`,
      },
      { h2: "Zašto postoje dva broja" },
      {
        p: `Ograničenje po ulasku određuje koliko smije trajati pojedini boravak: s hrvatskom putovnicom ${F.stayMonths} mjeseca (${F.stayUkMonths} mjeseci vrijedi samo za britanske putovnice). Pravilo „${F.stayMaxInTwelveMonths} mjeseci u ${2 * F.stayMaxInTwelveMonths}” određuje koliko godine ukupno smijete provesti u zemlji. Morate poštovati obje granice.`,
      },
      { h2: "Što to znači u praksi" },
      {
        ul: [
          `Dva odvojena boravka od po ${F.stayMonths} mjeseca u jednoj godini dovode Vas do gornje granice od ${F.stayMaxInTwelveMonths} mjeseci.`,
          `Razdoblje je klizno, a ne kalendarska godina — računa se unatrag od dana kada želite ući u zemlju.`,
        ],
      },
      { h2: `Ako ste već iskoristili svojih ${F.stayMaxInTwelveMonths} mjeseci` },
      {
        p: `Immigration New Zealand je ovdje jasan: tko je unutar 12 mjeseci već proveo ${F.stayMaxInTwelveMonths} mjeseci na Novom Zelandu, mora prije putovanja zatražiti turističku vizu (Visitor Visa). Dolazak s NZeTA tada nije moguć, a odluka pada prije nego što se ukrcate.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Odobrena NZeTA ne ukida ovo pravilo. Ona Vam omogućuje dolazak; ne potvrđuje da još niste iskoristili svoju kvotu od ${F.stayMaxInTwelveMonths} mjeseci.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "izlazak-i-povratak",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Izlazak i povratak",
    title: `Počinju li Vaša ${F.stayMonths} mjeseca ispočetka ako nakratko izađete iz zemlje?`,
    description: `Izlet u Australiju i natrag ne donosi Vam nova ${F.stayMonths} mjeseca. Što počinje ispočetka, što ne i zašto ponovljeni ulasci izazivaju pitanja.`,
    related: ["sest-mjeseci-od-dvanaest", "trajanje-boravka", "produljenje-boravka", "valjanost-putovnice"],
    blocks: [
      {
        p: `Kod bezviznog ulaska na Novi Zeland ova se točka često pogrešno shvaća. Kratak odgovor glasi: ne. Izlet u Australiju ili na neki pacifički otok s povratkom ne donosi Vam nova ${F.stayMonths} mjeseca.`,
      },
      { h2: "Što počinje ispočetka, a što ne" },
      {
        ul: [
          `Rok po ulasku doista počinje ispočetka — svaki novi ulazak novi je boravak od najviše ${F.stayMonths} mjeseca.`,
          `Ukupna granica ne — i dalje vrijedi najviše ${F.stayMaxInTwelveMonths} mjeseci unutar ${2 * F.stayMaxInTwelveMonths} mjeseci.`,
          `Na Vašu NZeTA to ni na koji način ne utječe: ona vrijedi ${F.validYears} godine i za više ulazaka.`,
        ],
      },
      {
        p: `Izlazak iz zemlje dakle ne stvara novo vrijeme. On samo raspoređuje vrijeme koje ionako imate na više boravaka. Ako ste iskoristili 4 od svojih ${F.stayMaxInTwelveMonths} mjeseci, nakon izlaska i ponovnog ulaska ostaju Vam još 2.`,
      },
      { h2: "Obrazac je jednako važan kao i računica" },
      {
        p: `Granični službenici promatraju Vaše putovanje kao cjelinu, a ne svaki ulazak zasebno. Tko svaka tri mjeseca izađe na tri dana, a ostatak godine provodi na Novom Zelandu, ondje živi — bez obzira na to što kažu pečati. Računajte s pitanjima o Vašim vezama s Hrvatskom, o Vašem poslu i o tome kako financirate dugi boravak.`,
      },
      { h2: "Što trebate imati pri ponovnom ulasku" },
      {
        ul: [
          `Kartu za nastavak putovanja ili povratnu kartu.`,
          `Dokaz o dostatnim sredstvima — ${F.fundsPerMonth} mjesečno, odnosno ${F.fundsPerMonthPrepaid} mjesečno ako je smještaj već plaćen.`,
          `Nešto što pokazuje da se vraćate: zaposlenje, ugovor o najmu, upis na studij, obiteljske obveze.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Ako Vaš plan doista zahtijeva više od ${F.stayMaxInTwelveMonths} mjeseci godišnje, prije putovanja zatražite turističku vizu umjesto da se oslanjate na ponovljene ulaske.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "produljenje-boravka",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Produljenje boravka",
    title: "Može li se bezvizni boravak na Novom Zelandu produljiti?",
    description:
      "Sama NZeTA ne može se produljiti. Moguće je s Novog Zelanda zatražiti turističku vizu — a pritom je ključno kada to učinite.",
    related: ["sest-mjeseci-od-dvanaest", "trajanje-boravka", "nzeta-ili-viza", "medicinsko-lijecenje"],
    blocks: [
      {
        p: `NZeTA nije viza i nema postupak produljenja. Vaše odobrenje s valjanošću od ${F.validYears} godine odnosi se na dopuštenje za ukrcaj — ne na dopuštenje za dulji boravak. Tko želi ostati dulje nego što dopušta bezvizni boravak, treba drugi boravišni status: turističku vizu (Visitor Visa).`,
      },
      { h2: "Podnesite zahtjev prije nego što Vaš boravak istekne" },
      {
        p: `Zahtjev koji podnesete dok još zakonito boravite na Novom Zelandu razmatra se sasvim drukčije od zahtjeva podnesenog nakon isteka dopuštenog boravka. Čim prekoračite rok, u zemlji boravite nezakonito. To utječe na buduće zahtjeve na Novom Zelandu i može imati posljedice i u drugim zemljama. Ne dopustite da datum prođe dok se još premišljate.`,
      },
      { h2: `Gornja granica od ${F.stayMaxInTwelveMonths} mjeseci i dalje vrijedi` },
      {
        p: `I turistička viza podliježe ukupnom ograničenju za posjetitelje. Prema pravilima Immigration New Zealand posjetitelji smiju boraviti na Novom Zelandu najviše ${F.stayMaxInTwelveMonths} mjeseci unutar ${2 * F.stayMaxInTwelveMonths} mjeseci; dulji boravak mora se posebno obrazložiti.`,
      },
      { h2: "Što traži turistička viza, a NZeTA ne" },
      {
        ul: [
          `Dokaz o dostatnim sredstvima za cijelo produljeno razdoblje.`,
          `Razlog duljeg boravka koji odgovara posjetu.`,
          `Dokaze da ćete ponovno otputovati — veze s Vašom domovinom.`,
          `U nekim slučajevima medicinsku dokumentaciju ili dokaze o nekažnjavanju.`,
        ],
      },
      { h2: "Što Vam produljenje ne daje" },
      {
        ul: [
          `Pravo na rad za novozelandskog poslodavca.`,
          `Neograničeno studiranje — kao posjetitelj obrazovanje Vam je ograničeno na ${F.studyMonthsInTwelveMonths} mjeseca unutar ${2 * F.stayMaxInTwelveMonths} mjeseci.`,
          `Pravo boravka (Residence) ni put do njega.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Zahtjevi se podnose isključivo Immigration New Zealandu. Nijedna treća strana ne može Vam produljiti boravak i nijedna plaćena usluga ne ubrzava odluku.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "valjanost-putovnice",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Valjanost putovnice",
    title: "Koliko još dugo mora vrijediti Vaša putovnica za Novi Zeland?",
    description: `Putovnica mora vrijediti još najmanje ${F.passportValidityMonths} mjeseca nakon planiranog odlaska s Novog Zelanda — ne od dolaska. Nova putovnica poništava NZeTA.`,
    related: ["valjanost", "dvojno-drzavljanstvo", "djeca-i-bebe", "trajanje-boravka"],
    blocks: [
      {
        p: `Immigration New Zealand zahtijeva da Vaša putovnica vrijedi još najmanje ${F.passportValidityMonths} mjeseca nakon datuma na koji namjeravate napustiti Novi Zeland. Pažljivo pročitajte: računa se od odlaska, a ne od dolaska. Putovnica koja istječe četiri mjeseca nakon slijetanja možda ipak neće biti dovoljna ako ostajete tri mjeseca.`,
      },
      { h2: "Računajte od kraja putovanja" },
      {
        ul: [
          `Uzmite planirani datum odlaska s Novog Zelanda.`,
          `Dodajte mu ${F.passportValidityMonths} mjeseca.`,
          `Na taj datum Vaša putovnica mora još vrijediti.`,
        ],
      },
      { h2: "Nova putovnica znači novu NZeTA" },
      {
        p: `NZeTA je elektronički povezana s putovnicom s kojom ste podnijeli zahtjev. Ako obnovite putovnicu, odobrenje ne prelazi na novu — čak i ako njegove ${F.validYears} godine zapravo još nisu istekle. Prije putovanja morate zatražiti novu.`,
      },
      { h2: "Putujte s putovnicom s kojom ste podnijeli zahtjev" },
      {
        p: `Ako imate više od jednog državljanstva, putovnica koju predočite pri prijavi na let mora biti ona s kojom je povezana Vaša NZeTA. Ako predočite drugu putovnicu, sustav ne pronalazi odobrenje i ne možete se ukrcati.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Oštećene putovnice zaseban su rizik. Stranica s osobnim podacima oštećena vodom ili poderana može biti odbijena čak i ako datum isteka odgovara, a čip se u aplikaciji NZeTA možda neće moći očitati.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "carinske-kvote",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Carinske kvote",
    title: "Carinske kvote na Novom Zelandu: roba, alkohol, duhan i gotovina",
    description: `Robu vrijednu više od ${F.customsGoodsAllowance}, više od ${F.customsCigarettes} cigareta i gotovinu od ${F.customsCashThreshold} naviše morate prijaviti pri dolasku.`,
    related: ["biosigurnost", "izjava-pri-dolasku", "lijekovi", "novac-i-napojnica"],
    blocks: [
      {
        p: `Carina i biosigurnost dvije su odvojene kontrole s vlastitim pravilima. Biosigurnost se odnosi na sve što bi moglo naštetiti prirodi Novog Zelanda; carina na davanja, GST i zabranjenu robu. Možete proći jednu kontrolu, a zapeti na drugoj.`,
      },
      { h2: "Roba kupljena u inozemstvu" },
      {
        p: `Robu ukupne vrijednosti veće od ${F.customsGoodsAllowance} koju ste nabavili u inozemstvu ili kupili u bescarinskoj prodaji morate prijaviti — uključujući darove. Suputnici ne mogu zbrojiti svoje kvote u veći iznos.`,
      },
      { h2: "Alkohol i duhan" },
      {
        ul: [
          `Kvote za alkohol i duhan vrijede tek od navršenih ${F.customsAlcoholAgeMin} godina.`,
          `Alkohol: više od ${F.customsSpiritsBottles} boce žestokih pića (svaka do 1,125 litre) i ${F.customsWineBeerLitres} litara vina ili piva mora se prijaviti.`,
          `Duhan: više od ${F.customsCigarettes} cigareta ili ${F.customsCigarettes} grama duhanskih proizvoda mora se prijaviti.`,
        ],
      },
      { h2: "Gotovina" },
      {
        p: `Tko sa sobom nosi ${F.customsCashThreshold} ili više — ili protuvrijednost u drugoj valuti — mora to prijaviti. U to se ubrajaju i putnički čekovi, bankovni čekovi i novčane uputnice, a ne samo novčanice. Sama prijava nije problem; propust prijave jest.`,
      },
      { h2: "Koliko stoji pogreška" },
      {
        p: `Pogrešna ili netočna prijava odmah stoji ${F.biosecurityInstantFine} — isti iznos kao za neprijavljenu rizičnu robu u biosigurnosnoj kontroli.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Bescarinske kupnje na putu prema Novom Zelandu također se ubrajaju u kvotu za robu. To što ste ih kupili u zoni sigurnosne kontrole ništa ne mijenja.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "lijekovi",
    enSlug: "medicines",
    added: ADDED,
    nav: "Lijekovi",
    title: "Unos lijekova na recept na Novi Zeland",
    description: `Dopuštena je zaliha lijekova na recept za najviše ${F.medsMonthsPrescription} mjeseca, a kod lijekova s opojnim drogama samo za ${F.medsMonthsControlled} mjesec. Za oboje su potrebni dokazi i prijava.`,
    related: ["carinske-kvote", "izjava-pri-dolasku", "zdravstvena-skrb", "tekucine-rucna-prtljaga"],
    blocks: [
      {
        p: `Novi Zeland lijekove za osobnu uporabu tretira kao uvoz, a pravila ovise o tome o kojem je lijeku riječ. Pogreška ovdje jedan je od rijetkih načina na koje se nekompliciran dolazak pretvara u dug razgovor na granici.`,
      },
      { h2: "Dvije granice" },
      {
        ul: [
          `Lijekovi na recept: zaliha za najviše ${F.medsMonthsPrescription} mjeseca.`,
          `Oralna kontracepcija: zaliha za najviše ${F.medsMonthsContraceptive} mjeseci.`,
          `Lijekovi koji su ujedno kontrolirane tvari (controlled drugs): zaliha za samo ${F.medsMonthsControlled} mjesec.`,
        ],
      },
      {
        p: `Kod kontroliranih tvari stvari postaju osjetljive. U tu skupinu spadaju jaki analgetici, neki lijekovi za ADHD i neki lijekovi za spavanje, čak i ako se kod kuće sasvim uobičajeno propisuju.`,
      },
      { h2: "Što morate imati sa sobom" },
      {
        ul: [
          `Presliku recepta ili liječničku potvrdu da se liječite tim lijekom.`,
          `Lijek u izvornom, označenom pakiranju — ne u kutijici za tablete.`,
          `Kod kontroliranih tvari potvrda bi trebala navoditi naziv i jačinu lijeka.`,
        ],
      },
      { h2: "Prijava" },
      {
        p: `Lijekove navodite u izjavi New Zealand Traveller Declaration. Kontrolirane tvari moraju se prijaviti. Prijava nije problem; dolazak s neprijavljenom kontroliranom tvari jest.`,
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
        note: `Ako Vaše putovanje traje dulje nego što dopuštena količina pokriva, organizirajte liječenje na Novom Zelandu umjesto da ponesete više. Sve što prelazi dopuštenu količinu smatra se uvozom, a ne više osobnom uporabom.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "krstarenja",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Krstarenja",
    title: "Putnici na kruzerima trebaju NZeTA — bez obzira na državljanstvo",
    description:
      "Pri dolasku kruzerom popis zemalja s bezviznim režimom nije važan: svaki putnik treba NZeTA, uključujući dojenčad.",
    related: ["valjanost", "djeca-i-bebe", "kako-podnijeti-zahtjev", "izjava-pri-dolasku"],
    blocks: [
      {
        p: `Ovo pravilo funkcionira drukčije nego što mnogi očekuju. Kod putovanja zrakoplovom NZeTA je namijenjena samo putovnicama zemalja s bezviznim režimom. Kod krstarenja vrijedi za sve — bez obzira na to koju putovnicu imate. Za Vas kao nositelje hrvatske putovnice u konačnici se ništa ne mijenja: u oba slučaja trebate NZeTA.`,
      },
      { h2: "Zašto je drukčije" },
      {
        p: `Kruzer u nekoliko dana pristaje u više luka. Umjesto da svakog putnika pojedinačno provjerava u svakoj luci, Novi Zeland unaprijed traži odobrenje od svih putnika i dolazak broda obrađuje kao cjelinu.`,
      },
      { h2: "Što to znači u praksi" },
      {
        ul: [
          `Svaki putnik treba vlastitu NZeTA, uključujući dojenčad.`,
          `Državljanstvo ne oslobađa obveze — popis zemalja s bezviznim režimom ovdje nije mjerilo.`,
          `Zatražite NZeTA prije ukrcaja na brod, a ne tek u prvoj novozelandskoj luci.`,
        ],
      },
      { h2: "Ne oslanjajte se na brodara" },
      {
        p: `Neki brodari podsjećaju svoje goste, neki ne — odgovornost je u svakom slučaju Vaša. Ako Vas na početku krstarenja ne puste na brod, to je gore od odbijanja u zračnoj luci, jer brod isplovljava bez Vas.`,
      },
      { source: INZ_NZETA },
      {
        note: `Odobrenje vrijedi ${F.validYears} godine. Jedan zahtjev stoga pokriva i druga krstarenja u tom razdoblju — sve dok imate istu putovnicu.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-odbijena",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA odbijena",
    title: "Što se događa ako Vam NZeTA bude odbijena",
    description:
      "Odbijena NZeTA nije kraj putovanja. Novi zahtjev s istim podacima, međutim, neće promijeniti ishod. Što slijedi.",
    related: ["vrijeme-obrade", "nzeta-ili-viza", "provjera-statusa", "ceste-pogreske"],
    blocks: [
      {
        p: `Većina zahtjeva za NZeTA odobrava se automatski. Ako zahtjev ne bude odobren, on se ili upućuje na ručnu provjeru — što jednostavno traje dulje — ili se odbija. To su dvije različite stvari i zahtijevaju različite reakcije.`,
      },
      { h2: "Najprije utvrdite o kojem je slučaju riječ" },
      {
        ul: [
          `Još u obradi: odluka obično stiže za ${DECISION}, ponekad i kasnije. Pričekajte umjesto da podnosite novi zahtjev.`,
          `Odbijeno: Vaš je zahtjev razmotren i odbijen. Nova NZeTA s istim podacima dovest će do istog ishoda.`,
        ],
      },
      { h2: "Zašto se NZeTA odbija" },
      {
        ul: [
          `Vaša putovnica nije obuhvaćena bezviznim režimom.`,
          `Uneseni podaci ne odgovaraju putovnici.`,
          `Pitanja o kaznenoj osuđivanosti ili imigracijskoj prošlosti koja zahtijevaju potpunu provjeru.`,
          `Već ste iskoristili svoju kvotu vremena za posjete.`,
        ],
      },
      { h2: "Što možete učiniti umjesto toga" },
      {
        p: `Ako je posrijedi pogreška pri unosu, legitimno ju je ispraviti i ponovno podnijeti zahtjev. Ako NZeTA za Vas ne dolazi u obzir, put vodi preko turističke vize — opsežnijeg zahtjeva koji razmatra službenik. Ne podnosite zahtjev za NZeTA jedan za drugim u nadi da ćete dobiti drukčiji ishod: taj obrazac i sam postaje dio Vašeg spisa.`,
      },
      { h2: "Ne prepuštajte „popravak” trećima" },
      {
        p: `Nijedan posrednik ne utječe na odluku i nijedan ne može za Vas uložiti prigovor. Zahtjevi se podnose isključivo Immigration New Zealandu: ${F.feeApp} u aplikaciji ili ${F.feeWeb} putem web-stranice.`,
      },
      { source: INZ_NZETA },
      {
        note: `Ni odobrena NZeTA ne jamči ulazak. O tome odlučuje granična služba pri dolasku, a odbijanje na granici nešto je drugo od odbijene NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dvojno-drzavljanstvo",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dvojno državljanstvo",
    title: "Dvojno državljanstvo: s kojom putovnicom podnosite zahtjev za NZeTA?",
    description:
      "NZeTA je vezana uz točno jednu putovnicu i s njom morate putovati. Drugo državljanstvo nije problem — pogrešna putovnica pri prijavi na let jest.",
    related: ["valjanost-putovnice", "valjanost", "ceste-pogreske", "kako-podnijeti-zahtjev"],
    blocks: [
      {
        p: `Pravilo je kratko: NZeTA je elektronički povezana s putovnicom s kojom ste podnijeli zahtjev i s tom točno putovnicom morate putovati. Sve ostalo proizlazi iz toga.`,
      },
      { h2: "Koju putovnicu odabrati" },
      {
        ul: [
          `Mora biti riječ o putovnici zemlje ili područja s bezviznim režimom — inače NZeTA s tim dokumentom nije moguća. Hrvatska putovnica taj uvjet ispunjava.`,
          `Ako samo jedna od Vaših putovnica ispunjava uvjete, odaberite nju.`,
          `Ako obje ispunjavaju uvjete, odaberite onu koju zaista nosite sa sobom i predočujete pri prijavi na let.`,
        ],
      },
      { h2: "Gdje nastaje problem" },
      {
        p: `Zrakoplovna tvrtka uspoređuje putovnicu u Vašoj ruci s registrom. Ako je NZeTA povezana s Vašom drugom putovnicom, sustav ne pronalazi ništa — a upravo se prema tome ravna osoblje na šalteru za prijavu.`,
      },
      { h2: "Ako obnovite jednu od putovnica" },
      {
        p: `Nova putovnica znači novu NZeTA, čak i ako bi odobrenje inače vrijedilo ${F.validYears} godine. To se odnosi na putovnicu s kojom je NZeTA povezana.`,
      },
      { h2: "Novozelandsko državljanstvo" },
      {
        p: `Ako je jedno od Vaših državljanstava novozelandsko, putujete s novozelandskom putovnicom i NZeTA Vam uopće nije potrebna. Zahtjev s Vašom drugom putovnicom tu ništa ne mijenja.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "djeca-i-bebe",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Djeca i bebe",
    title: "Trebaju li djeca i bebe vlastitu NZeTA?",
    description:
      "Da. Svaka osoba koja putuje treba NZeTA na svoje ime — uključujući dojenčad koja putuju u krilu roditelja i nemaju vlastito sjedalo.",
    related: ["cijena", "potrebni-dokumenti", "valjanost-putovnice", "krstarenja"],
    blocks: [
      {
        p: `Da — svaka osoba koja putuje treba je, uključujući dojenčad. Ne postoji obiteljski zahtjev i dijete se ne može upisati u odobrenje roditelja. Svaka osoba ima vlastitu putovnicu, a time i vlastitu NZeTA.`,
      },
      { h2: "To vrijedi i za" },
      {
        ul: [
          `Bebe koje putuju u krilu roditelja bez vlastitog sjedala.`,
          `Djecu koja su na rezervaciji roditelja, ali imaju vlastitu putovnicu.`,
          `Putnike na kruzerima bilo koje dobi.`,
        ],
      },
      { h2: "Zahtjev za dijete" },
      {
        ul: [
          `Upotrijebite podatke iz djetetove putovnice, a ne roditeljeve.`,
          `Zahtjevi za fotografiju vrijede i za djecu — kod dojenčadi na to posebno pazite.`,
          `Svaki zahtjev stoji ${F.feeApp} u aplikaciji ili ${F.feeWeb} putem web-stranice, uz pristojbu od ${F.ivl} ondje gdje se naplaćuje.`,
        ],
      },
      { h2: "Računajte za cijelu obitelj" },
      {
        p: `Četveročlana obitelj podnosi četiri zasebna zahtjeva i četiri puta plaća pristojbu. Tko svaki zahtjev podnese putem aplikacije, po osobi štedi razliku između ${F.feeApp} i ${F.feeWeb} — a to se zbraja.`,
      },
      { h2: "Dječje putovnice ističu ranije" },
      {
        p: `Dječje putovnice izdaju se na kraća razdoblja od putovnica za odrasle. NZeTA vrijedi ${F.validYears} godine, ali djetetova putovnica može isteći ranije — i tada se ni NZeTA više ne može koristiti. Provjerite datum isteka prije nego što pretpostavite da odobrenje od prošle godine pokriva i ovogodišnje putovanje.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australski-drzavljani-i-rezidenti",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Prebivalište u Australiji",
    title: "Australski državljani ne trebaju NZeTA, a osobe sa stalnim boravkom trebaju",
    description:
      "Australski državljani za Novi Zeland ne trebaju ni vizu ni NZeTA. Tko u Australiji ima samo pravo stalnog boravka, mora je ishoditi prije polaska.",
    related: ["dvojno-drzavljanstvo", "sto-je-nzeta", "kako-podnijeti-zahtjev", "koja-putna-dozvola"],
    blocks: [
      {
        p: `Ova je stranica važna za Vas ako živite u Australiji ili uz hrvatsko imate i australsko državljanstvo. Novi Zeland različito tretira australsko državljanstvo i australski stalni boravak (Permanent Residence) — to biste trebali znati prije rezervacije.`,
      },
      { h2: "Ako ste australski državljanin" },
      {
        p: `Ne trebate ni vizu ni NZeTA. Immigration New Zealand australske državljane navodi među putnicima kojima nije potrebno ni jedno ni drugo. Ipak putujete s australskom putovnicom i kao i svi ostali ispunjavate izjavu pri dolasku. Ako imate i hrvatsku putovnicu, ovisi o tome s kojom putovnicom putujete — pogledajte stranicu o dvojnom državljanstvu.`,
      },
      { h2: "Ako imate stalni boravak u Australiji" },
      {
        p: `Trebate NZeTA. Stalni boravak u Australiji ne donosi isto pravo ulaska kao državljanstvo, a zrakoplovne tvrtke prije ukrcaja provjeravaju postoji li odobrenje. S hrvatskom putovnicom zahtjev podnosite kao i svaki drugi putnik — prije putovanja, a ne u zračnoj luci.`,
      },
      {
        note: `Australska viza nije isto što i australski stalni boravak. Ako niste sigurni što imate, provjerite rješenje o odobrenju (grant letter) Department of Home Affairs prije nego što se na to oslonite.`,
      },
      { h2: "Nastavak putovanja u Australiju" },
      {
        p: `Ako putujete preko Novog Zelanda u Australiju ili iz nje, za ulazak u Australiju trebate valjanu vizu australske vlade. Novi Zeland je ne izdaje, a NZeTA je ne zamjenjuje.`,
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
    slug: "medicinsko-lijecenje",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Medicinsko liječenje",
    title: "Na Novi Zeland radi liječenja? NZeTA nije dovoljna",
    description:
      "Ako je svrha putovanja liječenje, Immigration New Zealand zahtijeva Medical Treatment Visitor Visa. NZeTA to ne pokriva.",
    related: ["zdravstvena-skrb", "nzeta-ili-viza", "produljenje-boravka", "lijekovi"],
    blocks: [
      {
        p: `NZeTA pokriva uobičajene posjete — godišnji odmor, posjete obitelji, poslovne sastanke. Tko dolazi s ciljem da se liječi, podliježe drugim pravilima.`,
      },
      { h2: "Što je potrebno umjesto toga" },
      {
        p: `Immigration New Zealand putnike koji dolaze radi liječenja upućuje na Medical Treatment Visitor Visa. Riječ je o zahtjevu za vizu s vlastitim uvjetima, a ne o nečemu za što se može upotrijebiti NZeTA.`,
      },
      { h2: "Ako se razbolite tijekom putovanja" },
      {
        p: `To je druga situacija. Liječenje zbog nečega što se dogodi tijekom posjeta nije isto što i putovanje radi liječenja. Ako zbog toga morate ostati dulje nego što Vam boravak dopušta, riječ je o produljenju — a to biste trebali riješiti prije nego što Vaš trenutačni boravak istekne.`,
      },
      {
        note: `Javni zdravstveni sustav Novog Zelanda ne pokriva većinu posjetitelja. Putno osiguranje sa zdravstvenim pokrićem trebali biste ugovoriti prije polaska, bez obzira na razlog putovanja.`,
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
    slug: "nzeta-ili-viza",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA ili viza?",
    title: "NZeTA ili turistička viza: što Vam je zaista potrebno?",
    description: `NZeTA pokriva kratke posjete s putovnicom zemlje s bezviznim režimom. Dulji boravci, rad, studij dulji od ${F.studyMonthsInTwelveMonths} mjeseca i liječenje zahtijevaju vizu.`,
    related: ["sto-je-nzeta", "trajanje-boravka", "rad-i-studij", "medicinsko-lijecenje"],
    blocks: [
      {
        p: `Većina putnika mora odgovoriti na samo dva pitanja: je li moja putovnica obuhvaćena bezviznim režimom i uklapa li se moje putovanje u okvir turističkog posjeta? Ako je odgovor na oba pitanja potvrdan, NZeTA je pravi put. Hrvatska je na službenom popisu zemalja s bezviznim režimom navedena bez ikakvih uvjeta — u Vašem slučaju stoga odlučuje drugo pitanje.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA je dovoljna ako" },
      {
        ul: [
          `imate putovnicu zemlje ili područja s bezviznim režimom;`,
          `ostajete najviše ${F.stayMonths} mjeseca odjednom (${F.stayUkMonths} mjeseci vrijedi samo za putnike s britanskom putovnicom);`,
          `ne radite, a eventualni studij ne traje dulje od ${F.studyMonthsInTwelveMonths} mjeseca.`,
        ],
      },
      { h2: "Umjesto toga trebate turističku vizu ako" },
      {
        ul: [
          `Vaša putovnica nije na popisu zemalja s bezviznim režimom;`,
          `želite ostati dulje nego što bezvizni režim dopušta;`,
          `ste u posljednjih 12 mjeseci već proveli ${F.stayMaxInTwelveMonths} mjeseci u zemlji;`,
          `putujete radi liječenja;`,
          `presjedate u nekoj drugoj zračnoj luci osim u Aucklandu.`,
        ],
      },
      { h2: "Razlika u cijeni je velika" },
      {
        p: `NZeTA stoji ${F.feeApp} putem službene aplikacije uz pristojbu od ${F.ivl}, dakle ukupno ${F.totalApp}. Turistička viza znatno je skuplja i o njoj se odlučuje sporije. Još jedan razlog da prije plaćanja provjerite što vrijedi za Vas.`,
      },
      {
        note: `Immigration New Zealand nudi alat za provjeru koji na to pitanje točno odgovara za Vašu putovnicu i Vaše putovanje. Koristite ga umjesto da zaključujete na temelju sažetka — uključujući i ovaj.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (engleski pages-guides.ts, provjereno 15. studenoga 2026.) ── */
  {
    slug: "ceste-pogreske",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Česte pogreške",
    title: "Tipične pogreške kod NZeTA — i kako ih izbjeći",
    description:
      "Pogrešna putovnica, neusklađeni podaci, prekasno podnesen zahtjev, zaboravljena NZTD: pogreške koje Vas mogu stajati ukrcaja, svaka prema službenim uputama.",
    related: ["kako-podnijeti-zahtjev", "dvojno-drzavljanstvo", "izjava-pri-dolasku", "aplikacija-nzeta"],
    blocks: [
      {
        p: `Svaka od sljedećih točaka temelji se na onome što objavljuju Immigration New Zealand i novozelandska carina (New Zealand Customs). Većinu je lako izbjeći ako ih poznajete prije podnošenja zahtjeva.`,
      },
      { h2: "1. Zahtjev za NZeTA s drugom putovnicom" },
      {
        p: `Prema Immigration New Zealandu zahtjev za NZeTA morate podnijeti s putovnicom, i to s onom s kojom putujete. Ako imate više putovnica, podnesite zahtjev s onom koju ćete predočiti pri prijavi na let.`,
      },
      { h2: "2. Podaci koji ne odgovaraju putovnici" },
      {
        p: `Podaci u Vašoj NZeTA uvijek se moraju podudarati s podacima u putovnici s kojom putujete na Novi Zeland. Prije slanja usporedite ime, broj putovnice i datume sa samom putovnicom.`,
      },
      { h2: "3. Zahtjev podnesen prekratko prije leta" },
      {
        p: `Immigration New Zealand moli da predvidite ${DECISION}. Prema vlastitim navodima obrada može trajati do 3 dana, a i dulje ako je potrebna detaljnija provjera. Podnesite zahtjev za NZeTA znatno prije leta.`,
      },
      { h2: "4. Pretpostavka da jedan zahtjev vrijedi za cijelu obitelj" },
      {
        p: `Na web-stranici za svaku osobu koja putuje potreban je zaseban zahtjev. U službenoj aplikaciji možete istodobno podnijeti zahtjev za NZeTA za najviše 10 osoba.`,
      },
      { h2: "5. Dolazak na prijavu za let bez potvrde" },
      {
        p: `Prema Immigration New Zealandu pri prijavi na let morate imati e-poruku s potvrdom svoje NZeTA. Spremite je tako da je u zračnoj luci možete otvoriti.`,
      },
      { h2: "6. Korištenje neslužbenog kanala" },
      {
        p: `Immigration New Zealand preporučuje da zahtjev za NZeTA podnesete putem službene web-stranice ili službene aplikacije. Adrese obaju kanala pronaći ćete na našoj stranici o službenoj web-stranici i aplikaciji.`,
      },
      { h2: "7. Zaboravljena New Zealand Traveller Declaration" },
      {
        p: `NZeTA i New Zealand Traveller Declaration (NZTD) dvije su odvojene stvari. Prema New Zealand Customsu svatko tko ulazi na Novi Zeland mora ispuniti NZTD.`,
      },
      { h2: "8. Zamjena tranzita i usputnog zaustavljanja" },
      {
        ul: [
          `Tranzit kroz Novi Zeland moguć je samo preko zračne luke Auckland International Airport.`,
          `Morate ostati u tranzitnom prostoru zračne luke.`,
          `U tranzitu smijete ostati do 24 sata. Tko mora ostati dulje od 24 sata, nije tranzitni putnik.`,
        ],
      },
      { h2: "9. Zanemarivanje granice od 12 mjeseci" },
      {
        p: `Prema Immigration New Zealandu unutar 12 mjeseci smijete na Novom Zelandu boraviti najviše ${F.stayMaxInTwelveMonths} mjeseci. Zato zbrojite svoje prethodne boravke prije nego što planirate sljedeće putovanje. Osim toga, morate raspolagati s najmanje ${F.fundsPerMonth} mjesečno, odnosno ${F.fundsPerMonthPrepaid} mjesečno ako je Vaš smještaj već plaćen.`,
      },
      {
        note: `Ako niste sigurni odnosi li se neka od ovih točaka na Vaše putovanje, prije polaska pogledajte stranicu o NZeTA na web-mjestu Immigration New Zealand.`,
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
    slug: "aplikacija-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Aplikacija NZeTA",
    title: "Službena aplikacija NZeTA: što može i tko je izdaje",
    description:
      "Besplatnu aplikaciju NZeTA izdaje novozelandsko ministarstvo MBIE. Za iOS i Android, do 10 osoba po plaćanju, povoljnija od web-stranice.",
    related: ["kako-podnijeti-zahtjev", "sluzbena-stranica", "djeca-i-bebe", "ceste-pogreske"],
    blocks: [
      {
        p: `Immigration New Zealand nudi dva načina podnošenja zahtjeva za NZeTA: web-stranicu i mobilnu aplikaciju. Izdavač aplikacije je novozelandsko Ministry of Business, Innovation and Employment (MBIE), koje je opisuje kao besplatnu, službenu aplikaciju novozelandske vlade.`,
      },
      { h2: "Gdje je možete preuzeti" },
      {
        ul: [
          `Apple App Store (iOS): navedena kao NZeTA, razvojni programer Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): razvojni programer Ministry Of Business, Innovation & Employment, naziv paketa nz.govt.mbie.eta.`,
          `Poveznice na obje trgovine nalaze se na stranici o NZeTA na web-mjestu Immigration New Zealand.`,
        ],
      },
      {
        p: `Preuzimanje je besplatno. Zahtjev i plaćanje naknada, uključujući International Visitor Conservation and Tourism Levy (IVL), obavljate u aplikaciji.`,
      },
      { h2: "Što aplikacija može" },
      {
        ul: [
          `Skenira Vašu putovnicu i tako preuzima Vaše podatke.`,
          `Skenira Vašu kreditnu ili debitnu karticu za plaćanje.`,
          `Možete podnijeti zahtjev i platiti do 10 NZeTA za obitelj ili skupinu jednim plaćanjem.`,
          `MBIE aplikaciju opisuje kao najbrži put do NZeTA; zahtjev bi trebao trajati manje od 5 minuta.`,
        ],
      },
      { h2: "Zašto aplikacija umjesto web-stranice" },
      {
        p: `Prema Immigration New Zealandu aplikacija je povoljnija od web-stranice, a njome možete istodobno podnijeti zahtjev za najviše 10 osoba. Na web-stranici svaka osoba treba zaseban zahtjev. Immigration New Zealand cijenu navodi kao „od ${F.feeApp}”.`,
      },
      { h2: "Novosti prema MBIE-u" },
      {
        ul: [
          `Inačica 1.6.0 (26. listopada 2025.): od 3. studenoga 2025. putnici iz Kine i iz zemalja Pacific Islands Foruma s odgovarajućom australskom vizom mogu zatražiti NZeTA za putovanje iz Australije na Novi Zeland.`,
          `Inačica 1.7.8: zaslon za unos podataka iz putovnice je poboljšan, a dodano je i više informacija o tome kako Immigration New Zealand prikuplja i pohranjuje podatke, posebno biometrijske.`,
        ],
      },
      {
        note: `Status zahtjeva možete provjeriti na stranici Immigration New Zealand na adresi nzeta.immigration.govt.nz/check-status.`,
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
    slug: "sluzbena-stranica",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Službena stranica",
    title: "Službena web-stranica i aplikacija za NZeTA: kako ih prepoznati",
    description:
      "Dva službena puta do NZeTA: web-stranica Immigration New Zealand i njegova aplikacija. Na koje adrese obratiti pozornost i koje su stranice službene.",
    related: ["kako-podnijeti-zahtjev", "aplikacija-nzeta", "provjera-statusa", "izjava-pri-dolasku"],
    blocks: [
      {
        p: `Immigration New Zealand preporučuje da zahtjev za NZeTA podnesete putem službene web-stranice ili službene aplikacije. Na ovoj su stranici navedene adrese tih kanala kako biste mogli provjeriti gdje se nalazite prije nego što unesete podatke iz putovnice ili s kartice.`,
      },
      { h2: "Službeni kanali" },
      {
        ul: [
          `Informacije: immigration.govt.nz — stranica o NZeTA upućuje na obrazac zahtjeva i na aplikaciju.`,
          `Obrazac zahtjeva: nzeta.immigration.govt.nz`,
          `Provjera statusa: nzeta.immigration.govt.nz/check-status`,
          `Aplikacija: NZeTA, razvojni programer Ministry of Business, Innovation and Employment u App Storeu, paket nz.govt.mbie.eta na Google Playu.`,
        ],
      },
      { h2: "Službena cijena" },
      {
        p: `Immigration New Zealand cijenu navodi kao „od ${F.feeApp}” i napominje da je aplikacija povoljnija od web-stranice. Kako se sastoje naknada za zahtjev i pristojba, objašnjava naša stranica o cijeni.`,
      },
      { h2: "Ostale službene stranice za Vaše putovanje" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Prema New Zealand Customsu svatko tko ulazi na Novi Zeland mora podnijeti izjavu, a njezino je podnošenje besplatno.`,
      },
      {
        note: `Ova web-stranica neovisan je vodič. Ne zaprima ni zahtjeve ni plaćanja. Zahtjevi za NZeTA podnose se isključivo putem gore navedene službene web-stranice i aplikacije.`,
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
    slug: "novosti",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Novosti",
    title: "Novosti o NZeTA i granici: datirane promjene iz službenih izvora",
    description:
      "Promjene u vezi s NZeTA, vratima eGate i prometom u zračnim lukama koje se tiču posjetitelja Novog Zelanda — svaka s datumom i službenim izvorom.",
    related: ["egate-novi-zeland", "sto-je-nzeta", "javni-prijevoz", "aplikacija-nzeta"],
    blocks: [
      {
        p: `Ovdje se nalaze promjene koje smo potvrdili na službenim stranicama novozelandske vlade i prijevoznika, najnovije na vrhu. Popis nije potpun: uvrštava se samo ono što smo mogli potvrditi na nekoj službenoj stranici.`,
      },
      { h2: "23. studenoga 2026. — Christchurch Metro više ne prima Metrocard kartice ni gotovinu" },
      {
        p: `U autobusima Metro u Christchurchu Metrocard kartice i gotovina još se primaju. Prema navodima zračne luke Christchurch Airport, međutim, bit će ukinute 23. studenoga 2026. Od tog datuma vožnje Metroom više nećete moći plaćati Metrocard karticom ni gotovinom. Metro za plaćanje i karte sada koristi Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Do rujna 2027. — zamjena vrata eGate" },
      {
        p: `New Zealand Customs do rujna 2027. diljem zemlje zamjenjuje vrata eGate i upozorava da zbog toga može doći do duljeg čekanja nego inače. Tko u tom razdoblju putuje iz zemlje, prema carini svakako treba predvidjeti dodatno vrijeme za odlazak i carinsko postupanje.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3. studenoga 2025. — NZeTA za državljane Kine i zemalja Pacific Islands Foruma pri dolasku iz Australije" },
      {
        p: `Državljani Kine ili neke od zemalja Pacific Islands Foruma koji s odgovarajućom australskom vizom putuju iz Australije na Novi Zeland mogu zatražiti NZeTA. Prema bilješkama MBIE-a uz inačicu 1.6.0 aplikacije NZeTA to vrijedi za putovanja od 3. studenoga 2025. Koje australske vize ispunjavaju uvjete određuje Immigration New Zealand; provjerite to prije podnošenja zahtjeva na njegovoj stranici o NZeTA. Za putnike s hrvatskom putovnicom time se ništa ne mijenja.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13. listopada 2025. — vrata eGate za još 11 zemalja i područja" },
      {
        p: `Carina je otvorila vrata eGate za nositelje putovnica Argentine, Brazila, Čilea, Meksika, Hong Konga, Malezije, Tajvana, Tajlanda, Filipina, Sejšela i San Marina.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Svibanj 2025. — vrata eGate za još 11 zemalja i područja" },
      {
        p: `Carina je na popis eGate uvrstila Andoru, Island, Lihtenštajn, Monako, Norvešku, Vatikan, Makao, Oman, Kuvajt, Bahrein i Ujedinjene Arapske Emirate.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23. rujna 2024. — vrata eGate za sve 27 država članica EU-a" },
      {
        p: `Od 23. rujna 2024. nositelji biometrijskih putovnica iz svih 27 država članica Europske unije — dakle i iz Hrvatske — mogu koristiti novozelandska vrata eGate pri dolasku i odlasku.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27. svibnja 2024. — najniža dob za vrata eGate snižena s 12 na ${F.egateMinAge} godina` },
      {
        p: `Carina je najnižu dob za korištenje vrata eGate snizila s 12 na ${F.egateMinAge} godina i otvorila vrata za još šest zemalja.`,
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
