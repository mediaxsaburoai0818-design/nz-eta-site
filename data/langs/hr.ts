import { FACTS as F, type LangContent } from "./_schema";
import { HR_PRACTICAL } from "./hr-practical";

/* F.decisionTypical ("72 hours") na hrvatskom. Ako se F promijeni, promijeniti i ovdje. */
const DECISION = "72 sata"; // = F.decisionTypical

/*
 * Hrvatski (/hr/). Čitatelji = nositelji hrvatskih putovnica.
 *
 * Hrvatska je na službenom popisu zemalja s bezviznim režimom bez ikakvih uvjeta
 * (nzeta-eligibility.md) → dovoljna je NZeTA, viza nije potrebna. Hrvatske putovnice su na popisu eGate.
 * Boravak: 3 mjeseca po ulasku (6 mjeseci vrijedi samo za britanske putovnice),
 * ukupno najviše 6 mjeseci u razdoblju od 12 mjeseci.
 * Iznosi uvijek iz F (data/facts.ts), nikada ručno.
 */
export const hr: LangContent = {
  code: "hr",
  htmlLang: "hr",
  label: "Hrvatski",
  audience: "Putnici s hrvatskom putovnicom",
  siteName: "NZeTA vodič",
  tagline: "Putna dozvola za Novi Zeland objašnjena korak po korak",
  homeTitle: `NZeTA za hrvatske državljane: ukupno ${F.totalApp}, valjanost ${F.validYears} godine`,
  homeDescription: `Vodič za NZeTA na hrvatskom: naknada za zahtjev ${F.feeApp} uz pristojbu IVL od ${F.ivl}, ukupno ${F.totalApp}. Valjanost ${F.validYears} godine, boravak do ${F.stayMonths} mjeseca pri svakom ulasku.`,
  homeLead: `S hrvatskom putovnicom za Novi Zeland ne trebate vizu, ali trebate NZeTA. Hrvatska je na službenom popisu zemalja s bezviznim režimom navedena bez ikakvih uvjeta. NZeTA stoji ${F.feeApp} u službenoj aplikaciji, a uz to se plaća pristojba od ${F.ivl} — ukupno ${F.totalApp}. Odluka obično stiže u roku od ${DECISION}.`,
  officialLinkLabel: "Podnesite zahtjev na službenim stranicama Novog Zelanda",
  sticky: {
    title: `Zahtjev za NZeTA — ${F.totalApp} uključujući pristojbu IVL`,
    sub: "Službena aplikacija i stranice Immigration New Zealand · neovisni vodič",
    button: "Podnesite zahtjev",
  },
  disclaimer:
    "Ovo je neovisni vodič. Nismo dio vlade Novog Zelanda, ne primamo zahtjeve i ne naplaćujemo nikakve naknade.",
  ui: {
    updated: "Ažurirano",
    pages: "Sve teme",
    backToTop: "Na vrh",
    languages: "Jezik",
    years: "godine valjanosti",
    monthsPerEntry: "mjeseca po ulasku",
    decision: "Odluka obično u roku od",
    faq: "Česta pitanja",
  },
  pages: [
    {
      slug: "sto-je-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Što je NZeTA",
      title: "Što je NZeTA? Putna dozvola, a ne viza",
      description:
        "NZeTA je prethodno odobrenje za nositelje putovnica zemalja s bezviznim režimom. Što obuhvaća, tko je treba i što ona sigurno nije.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) dozvola je koju morate imati prije polaska. Odnosi se na putnike s putovnicom zemlje s bezviznim režimom — Hrvatska je na tom popisu bez ikakvih uvjeta — kao i na putnike na kruzerima i osobe u tranzitu kroz Auckland.`,
        },
        { h2: "Nije riječ o vizi" },
        {
          p: `To je najvažnija točka. NZeTA Vam omogućuje ukrcaj u zrakoplov i pristup graničnoj kontroli. O samom ulasku u zemlju odlučuje granična služba na Novom Zelandu, a ne NZeTA.`,
        },
        {
          ul: [
            `Elektronički je povezana s Vašom putovnicom — ništa se ne ispisuje.`,
            `Vrijedi ${F.validYears} godine i omogućuje višekratne ulaske.`,
            `Dopušta boravak do ${F.stayMonths} mjeseca pri svakom ulasku.`,
          ],
        },
        {
          note: `Boravak od šest mjeseci vrijedi samo za britanske putovnice. S hrvatskom putovnicom to je ${F.stayMonths} mjeseca — čak i ako negdje drugdje pročitate drukčije.`,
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
      slug: "cijena",
      enSlug: "cost",
      nav: "Cijena",
      title: `Koliko stoji NZeTA? ${F.totalApp} — u dva dijela`,
      description: `Naknada za zahtjev iznosi ${F.feeApp} u službenoj aplikaciji (${F.feeWeb} u pregledniku). Tomu se pribraja pristojba IVL od ${F.ivl}.`,
      blocks: [
        {
          p: `Cijena se često navodi pogrešno jer se sastoji od dva dijela i razlikuje se ovisno o načinu podnošenja zahtjeva.`,
        },
        { h2: "Dvije sastavnice cijene" },
        {
          ul: [
            `Naknada za zahtjev: ${F.feeApp} u službenoj aplikaciji, ${F.feeWeb} na internetskim stranicama.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Ukupno: ${F.totalApp} putem aplikacije, ${F.totalWeb} putem internetskih stranica.`,
          ],
        },
        { h2: "Zašto druge stranice naplaćuju više" },
        {
          p: `Komercijalni posrednici ispunjavaju isti obrazac i dodaju svoju naknadu za uslugu. Oni ne odlučuju o zahtjevu niti ga mogu ubrzati. U oba slučaja odlučuje isto tijelo.`,
        },
        {
          note: `Aplikacija je jeftinija od zahtjeva podnesenog u pregledniku. To nije popust neke agencije, nego službena razlika u cijeni.`,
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
      slug: "trajanje-boravka",
      enSlug: "length-of-stay",
      nav: "Trajanje boravka",
      title: `Koliko dugo možete ostati s NZeTA? ${F.stayMonths} mjeseca`,
      description: `S hrvatskom putovnicom do ${F.stayMonths} mjeseca pri svakom ulasku — i ukupno najviše ${F.stayMaxInTwelveMonths} mjeseci u razdoblju od 12 mjeseci.`,
      blocks: [
        {
          p: `Pri svakom ulasku možete ostati do ${F.stayMonths} mjeseca. Iza toga se, međutim, krije i drugo ograničenje koje mnogi previđaju.`,
        },
        { h2: `Najviše ${F.stayMaxInTwelveMonths} mjeseci u razdoblju od 12 mjeseci` },
        {
          p: `Novi Zeland računa unatrag od planiranog datuma odlaska. U tom razdoblju od dvanaest mjeseci ne smijete u zemlji provesti ukupno više od ${F.stayMaxInTwelveMonths} mjeseci. Ponovni izlazak i novi ulazak ne poništavaju to ograničenje.`,
        },
        { h2: "Što još traži granična služba" },
        {
          ul: [
            `Putovnicu koja će na dan odlaska vrijediti još najmanje ${F.passportValidityMonths} mjeseca.`,
            `Dokaz o nastavku putovanja ili povratnu kartu.`,
            `Sredstva za boravak: približno ${F.fundsPerMonth} mjesečno ili ${F.fundsPerMonthPrepaid} ako je smještaj već plaćen.`,
          ],
        },
        {
          note: `Valjanost putovnice računa se od planiranog dana odlaska, a ne od dana dolaska.`,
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
      slug: "rad-i-studij",
      enSlug: "work-and-study",
      nav: "Rad i studij",
      title: `Smijete li raditi s NZeTA? Ne — studirati do ${F.studyMonthsInTwelveMonths} mjeseca`,
      description: `Boravak u svojstvu posjetitelja dopušta tečajeve u trajanju do ${F.studyMonthsInTwelveMonths} mjeseca. Rad nije dopušten, a pojam rada širi je nego što mnogi misle.`,
      blocks: [
        {
          p: `NZeTA Vas u zemlju dovodi kao posjetitelja. Što ondje smijete raditi, određuju uvjeti posjetiteljskog boravka — a oni su uski.`,
        },
        { h2: "Rad nije dopušten" },
        {
          p: `To vrijedi i kada je aktivnost kratka, naizgled neplaćena ili je plaća poslodavac izvan Novog Zelanda. Ako je zarada dio svrhe putovanja, potrebna Vam je radna viza.`,
        },
        { h2: `Studij do ${F.studyMonthsInTwelveMonths} mjeseca` },
        {
          p: `Kratki tečajevi su mogući. Ograničenje iznosi ${F.studyMonthsInTwelveMonths} mjeseca studija u razdoblju od 12 mjeseci. Za dulje programe potrebna je studentska viza; na tome ništa ne mijenja ni činjenica da ste već upisani.`,
        },
        {
          ul: [
            `Sudjelovanje na konferenciji u pravilu je dopušteno — plaćeno izlaganje na njoj više nije.`,
            `Volontiranje se može smatrati radom ako zamjenjuje plaćeno radno mjesto.`,
            `Rad na daljinu za inozemnog poslodavca nije automatski bez rizika.`,
          ],
        },
        {
          note: `Ako niste sigurni, prije putovanja se obratite Immigration New Zealand. Odbijanje na granici stajat će Vas mnogo više od upita.`,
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
      slug: "kako-podnijeti-zahtjev",
      enSlug: "how-to-apply",
      nav: "Kako podnijeti zahtjev",
      title: "Kako zatražiti NZeTA — i gdje",
      description: `Zahtjev se podnosi u službenoj aplikaciji ili na službenim stranicama Novog Zelanda. Odluka obično stiže u roku od ${DECISION}.`,
      blocks: [
        {
          p: `Postoje točno dva službena načina: aplikacija Immigration New Zealand i njezine internetske stranice. Sve ostalo su posrednici.`,
        },
        {
          p: `Hrvatska je na službenom popisu zemalja s bezviznim režimom navedena bez ikakvih uvjeta. S hrvatskom putovnicom stoga podnosite zahtjev za NZeTA, a ne za vizu.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: "Što trebate imati pri ruci" },
        {
          ul: [
            `Putovnicu s kojom ćete doista putovati.`,
            `Sredstvo plaćanja za ${F.totalApp} (aplikacija) odnosno ${F.totalWeb} (internetske stranice).`,
            `Adresu e-pošte kojoj možete pristupiti i tijekom putovanja.`,
          ],
        },
        { h2: "Kada podnijeti zahtjev" },
        {
          p: `Odluka obično stiže u roku od ${DECISION}, ali može potrajati i dulje. Ne podnosite zahtjev tek na dan leta. Zrakoplovne tvrtke provjeravaju status dozvole pri prijavi za let.`,
        },
        {
          note: `Ime, broj putovnice i datum rođenja upišite točno onako kako su navedeni u putovnici. Neusklađenost je najčešći uzrok problema pri ukrcaju.`,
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
      slug: "izjava-pri-dolasku",
      enSlug: "traveller-declaration",
      nav: "Izjava pri dolasku",
      title: "New Zealand Traveller Declaration: obvezna, besplatna, digitalna",
      description: `Uz NZeTA svi putnici moraju ispuniti izjavu pri dolasku. Besplatna je i može se podnijeti od ${F.nztdHoursBefore} sata prije polaska.`,
      blocks: [
        {
          p: `NZeTA nije jedini dokument. Prije dolaska svi putnici moraju ispuniti New Zealand Traveller Declaration (NZTD) — uključujući djecu.`,
        },
        { h2: "Besplatna i odvojena od NZeTA" },
        {
          p: `Izjava ništa ne stoji. Može se podnijeti od ${F.nztdHoursBefore} sata prije polaska i zamjenjuje nekadašnju papirnatu karticu.`,
        },
        { h2: "Zašto je važna" },
        {
          p: `U izjavi, među ostalim, navodite koju hranu te biljne ili životinjske proizvode nosite sa sobom. Netočni ili nepotpuni podaci sankcioniraju se prema pravilima o biosigurnosti — prekršaj se odmah kažnjava s ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Izjavu ispunite prije leta, a ne u zrakoplovu. Bez internetske veze to je nepotrebno stresno.`,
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
      slug: "biosigurnost",
      enSlug: "biosecurity",
      nav: "Biosigurnost",
      title: `Biosigurnost na Novom Zelandu: ${F.biosecurityInstantFine} odmah za netočan podatak`,
      description: `Novi Zeland strogo kontrolira hranu i prirodne proizvode. Neprijavljeni suvenir stoji ${F.biosecurityInstantFine} — čak i bez namjere.`,
      blocks: [
        {
          p: `Novi Zeland je otočna država čija poljoprivreda ovisi o tome da se ondje ne pojavljuju određeni štetnici. Kontrole pri ulasku stoga su stroge i dosljedno se provode.`,
        },
        { h2: "Kazna slijedi odmah" },
        {
          ul: [
            `Neprijavljena rizična roba: ${F.biosecurityInstantFine} kao trenutačna novčana kazna.`,
            `Teži slučajevi: do ${F.biosecurityMaxFine} ili do ${F.biosecurityMaxPrisonYears} godina zatvora.`,
            `Nepažnja Vas ne štiti — odlučujuće je jeste li predmet prijavili.`,
          ],
        },
        { h2: "Što redovito stvara probleme" },
        {
          p: `Voće iz zrakoplova, orašasti plodovi i sušeno voće u ručnoj prtljazi, med, suhomesnati proizvodi, planinarska obuća s ostacima zemlje, drveni suveniri. U slučaju dvojbe: prijavite. Sama prijava ništa ne stoji, a u najgorem slučaju predmet će Vam biti oduzet.`,
        },
        {
          note: `Prije kontrole postavljeni su spremnici namijenjeni biosigurnosti. Baciti predmet u njih je besplatno, zadržati ga i ne prijaviti nije.`,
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
      slug: "vrijeme-obrade",
      enSlug: "processing-time",
      nav: "Vrijeme obrade",
      title: `Koliko traje obrada zahtjeva za NZeTA? Računajte s rokom od ${DECISION}`,
      description: `Većina zahtjeva obradi se u nekoliko minuta. Immigration New Zealand ipak navodi orijentacijski rok od ${DECISION} — i s njim biste trebali planirati.`,
      blocks: [
        {
          p: `Službeni podatak glasi: do ${DECISION}. U praksi se velik dio zahtjeva automatski odobri u nekoliko minuta. Na to se, međutim, pri planiranju ne biste trebali oslanjati.`,
        },
        { h2: "Što odgađa odluku" },
        {
          ul: [
            `Navedena kaznena evidencija ili ranije protjerivanje.`,
            `Podaci koji ne odgovaraju točno putovnici.`,
            `Fotografija koja se ne može obraditi.`,
            `Zahtjev podnesen neposredno prije praznika, kada istodobno podnosi mnogo ljudi.`,
          ],
        },
        { h2: "Kada biste trebali podnijeti zahtjev" },
        {
          p: `Čim je putovanje sigurno — i prije nego što rezervirate bilo što nepovratno. Zrakoplovne tvrtke pri prijavi za let elektronički provjeravaju dozvolu. Dok nemate odluku, ne možete otputovati.`,
        },
        {
          note: `Nijedan službeni kanal ne nudi plaćenu ubrzanu obradu. Posrednici koji uz doplatu obećavaju bržu obradu ne mogu promijeniti redoslijed zahtjeva.`,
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
      slug: "valjanost",
      enSlug: "validity",
      nav: "Valjanost",
      title: `Koliko dugo vrijedi NZeTA? ${F.validYears} godine, višekratni ulasci`,
      description: `Odobrena NZeTA vrijedi ${F.validYears} godine od izdavanja — ili do isteka Vaše putovnice, ovisno o tome što nastupi ranije.`,
      blocks: [
        {
          p: `Odobrena NZeTA vrijedi ${F.validYears} godine od dana izdavanja ili do isteka putovnice uz koju je vezana. Mjerodavan je raniji od ta dva datuma.`,
        },
        { h2: "Višekratni ulasci" },
        {
          p: `U tom razdoblju možete ući koliko god puta želite. Za svaki boravak vrijedi dopušteno trajanje boravka, a o svakom ulasku granična služba odlučuje iznova.`,
        },
        { h2: "Nova putovnica znači novu NZeTA" },
        {
          p: `Dozvola je vezana uz putovnicu s kojom ste podnijeli zahtjev. Ako obnovite putovnicu, promijenite ime ili putujete s putovnicom drugog državljanstva, morate ponovno podnijeti zahtjev. Prijenos dozvole nije moguć.`,
        },
        { h2: "Putnici na kruzerima" },
        {
          p: `Putnici na kruzerima trebaju NZeTA bez obzira na državljanstvo i za njih vrijedi isto razdoblje valjanosti. Ako se Vaše putovanje približava datumu isteka, provjerite ga prije isplovljavanja.`,
        },
        {
          note: `Valjanost se računa od datuma izdavanja, a ne od Vašeg putovanja. NZeTA koju ste zatražili prije dvije godine za neki drugi odmor možda je upravo istekla.`,
        },
      ],
    },
    {
      slug: "tranzit-auckland",
      enSlug: "transit",
      nav: "Tranzit kroz Auckland",
      title: "Trebate li NZeTA ako samo presjedate u Aucklandu?",
      description:
        "Uglavnom da. Kod tranzita se dozvola najčešće previdi — iako zgradu zračne luke uopće ne napuštate.",
      blocks: [
        {
          p: `U većini slučajeva da. Tranzit je upravo onaj zahtjev koji se previđa, jer u mnogim zemljama presjedanje ne zahtijeva ništa. Novi Zeland nije među njima: većina putnika koji presjedaju u međunarodnoj zračnoj luci Auckland treba NZeTA.`,
        },
        { h2: "Zašto to tako često pođe po zlu" },
        {
          ul: [
            `Ne ulazite u zemlju — ne čini Vam se kao nešto za što je potrebna dozvola.`,
            `Provjera se obavlja u zračnoj luci polaska, a ne pri dolasku.`,
            `Bez dozvole zrakoplovna tvrtka odbit će Vas prevesti. Putovanje završava prije nego što je počelo.`,
          ],
        },
        { h2: "Što učiniti" },
        {
          p: `Zatražite NZeTA prije polaska kao i svaki drugi putnik: ${F.feeApp} u službenoj aplikaciji ili ${F.feeWeb} putem internetskih stranica, i računajte s time da odluka obično traje do ${DECISION}.`,
        },
        {
          note: `Ako se Vaša ruta promijeni i presjedanje se pretvori u dulji boravak izvan zračne luke, više niste putnik u tranzitu, nego posjetitelj — i tada vrijede uvjeti posjetiteljskog boravka.`,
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
      slug: "cesta-pitanja",
      enSlug: "faq",
      nav: "Česta pitanja",
      title: "NZeTA: često postavljana pitanja",
      description:
        "Kratki odgovori na najčešća pitanja o putnoj dozvoli za Novi Zeland.",
      blocks: [
        { h2: "Trebam li vizu s hrvatskom putovnicom?" },
        {
          p: `Ne. Hrvatska je na službenom popisu zemalja s bezviznim režimom navedena bez ikakvih uvjeta. Za turistički boravak trebate NZeTA, a ne vizu.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Stoji li NZeTA doista ${F.totalApp}?` },
        {
          p: `Naknada za zahtjev iznosi ${F.feeApp} u aplikaciji ili ${F.feeWeb} u pregledniku, a pristojba od ${F.ivl} naplaćuje se istodobno. Većina putnika tako plaća ukupno od ${F.totalApp} do ${F.totalWeb}.`,
        },
        { h2: "Je li aplikacija doista jeftinija od internetskih stranica?" },
        { p: `Da, za NZ$6 — za potpuno istu dozvolu.` },
        { h2: "Trebaju li djeca vlastitu NZeTA?" },
        {
          p: `Da. Svaka osoba koja putuje treba vlastitu dozvolu, uključujući dojenčad, i to uvijek uz vlastitu putovnicu.`,
        },
        { h2: "Trebam li NZeTA ako samo presjedam?" },
        {
          p: `Većina putnika koji presjedaju u Aucklandu treba je — čak i ako ne napuste zračnu luku.`,
        },
        { h2: "Imam novu putovnicu. Vrijedi li moja NZeTA i dalje?" },
        { p: `Ne. Vezana je uz staru putovnicu. Podnesite novi zahtjev s novom putovnicom.` },
        { h2: "Jamči li NZeTA ulazak u zemlju?" },
        {
          p: `Ne. Omogućuje Vam da otputujete. O ulasku odlučuje granična služba pri dolasku.`,
        },
        { h2: "Smijem li s NZeTA raditi na Novom Zelandu?" },
        {
          p: `Ne. Poslovni posjeti, poput sastanaka i konferencija, dopušteni su, ali zaposlenje kod novozelandskog poslodavca nije.`,
        },
        { h2: `Koliko dugo mogu ostati?` },
        {
          p: `S hrvatskom putovnicom do ${F.stayMonths} mjeseca pri svakom ulasku i ukupno najviše ${F.stayMaxInTwelveMonths} mjeseci u razdoblju od 12 mjeseci. Često spominjanih šest mjeseci po ulasku vrijedi samo za britanske putovnice.`,
        },
      ],
    },
    {
      slug: "koja-putna-dozvola",
      enSlug: "travel-authorisations-compared",
      nav: "Koja dozvola?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: koju dozvolu trebate i za što?",
      description:
        "Slični nazivi, vrlo različita pravila. Koji sustav vrijedi za koje odredište — i koje zabune doista stoje novca.",
      blocks: [
        {
          p: `Elektroničke putne dozvole izvana izgledaju zamjenjivo. Nisu. Svaka zemlja ima vlastiti sustav s vlastitim popisom zemalja, vlastitom cijenom i vlastitim shvaćanjem toga što je taj dokument uopće — neke su vize, a neke izričito nisu.`,
        },
        { h2: "Novi Zeland — NZeTA" },
        {
          p: `S hrvatskom putovnicom vrijedi: NZeTA, a ne viza. Ukupno ${F.totalApp} (${F.feeApp} za zahtjev uz pristojbu od ${F.ivl}), valjanost ${F.validYears} godine.`,
        },
        { h2: "Australija — eVisitor ili ETA" },
        {
          p: `Australija primjenjuje dva sustava, ovisno o putovnici. eVisitor (subclass 651) je viza i besplatan je. ETA (subclass 601) plaćena je alternativa za koju se zahtjev podnosi u službenoj aplikaciji.`,
        },
        { h2: "Južna Koreja — K-ETA" },
        {
          p: `⚠️ Mnoga su državljanstva trenutačno privremeno izuzeta od obveze K-ETA. Prvo pitanje stoga nije kako je zatražiti, nego trebate li je uopće. Prije plaćanja provjerite to na službenim stranicama K-ETA.`,
        },
        { h2: "Ujedinjeno Kraljevstvo — ETA" },
        {
          p: `Za boravke do 6 mjeseci u Ujedinjenom Kraljevstvu, na Jerseyju, Guernseyju i Otoku Man. GOV.UK navodi cijenu od £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Sjedinjene Američke Države — ESTA, Kanada — eTA" },
        {
          p: `Obje zemlje imaju slične sustave za putnike u bezviznom režimu. Njihove naknade ovdje ne navodimo jer pri pisanju ove stranice nismo mogli provjeriti aktualne iznose u službenim izvorima. Provjerite ih izravno na službenim stranicama — i samo ondje: esta.cbp.dhs.gov za SAD, canada.ca za Kanadu.`,
        },
        { h2: "Zabune koje stoje novca" },
        {
          ul: [
            `Pretpostavka da jedna dozvola pokriva putovanje kroz više zemalja. Svako je odredište zasebno — uključujući presjedanje pri kojem napuštate zračnu luku.`,
            `Pretpostavka da je riječ o vizi. Neke dozvole jesu vize, neke nisu, a o tome ovisi što na odredištu smijete raditi.`,
            `Pretpostavka da je navedena cijena konačna. Nekoliko sustava naplaćuje zasebnu pristojbu.`,
            `Podnošenje zahtjeva preko plaćenog posrednika u uvjerenju da će biti brže. Riječ je o istom obrascu i istoj odluci.`,
          ],
        },
      ],
    },
    /* Praktične stranice nakon dolaska (hr-practical.ts) */
    ...HR_PRACTICAL,
  ],
};
