import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Ghiduri în limba română (2026-12-19), după modelul de-guides.ts.
 * Cititori: titularii de pașapoarte românești — România figurează fără nicio condiție pe lista
 * țărilor scutite de viză (NZeTA, fără viză) și pe lista eGate (sursa: nzeta-eligibility.md).
 * ⚠️ Cifrele provin din F (data/facts.ts). Nu scriem manual cifre în text.
 * ⚠️ Șederea: 3 luni la fiecare intrare (cele 6 luni se aplică numai pașapoartelor britanice).
 * ⚠️ Paginile preluate din pages-guides.ts în engleză (greseli-frecvente / aplicatia-nzeta / site-oficial / noutati)
 *    nu menționează, la fel ca versiunea engleză, suma de NZ$23 (web) și valoarea IVL.
 */

/* Data verificării paginilor din pages-guides.ts în engleză (= "15 November 2026") */
const CHECKED = "15 noiembrie 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Dacă F se schimbă, trebuie modificat și aici */
const DECISION = "72 de ore";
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

export const roGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "documente-necesare",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Documente necesare",
    title: "De ce aveți nevoie pentru cererea NZeTA?",
    description:
      "Un pașaport valabil, o fotografie a feței, o adresă de e-mail și un card bancar. Cum trebuie să arate fotografia și ce alte întrebări conține formularul.",
    related: ["cum-aplici", "valabilitatea-pasaportului", "copii-si-bebelusi", "timp-de-procesare"],
    blocks: [
      { p: `Cererea NZeTA este scurtă. Pentru majoritatea călătorilor este suficient să pregătească cele patru elemente de mai jos.` },
      {
        p: `România figurează, fără nicio condiție, pe lista oficială a țărilor și teritoriilor scutite de viză. Cu un pașaport românesc trebuie, așadar, să solicitați o NZeTA, nu o viză.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Cele patru elemente esențiale" },
      {
        ul: [
          `Un pașaport valabil pe durata călătoriei — autorizația este legată de acest pașaport.`,
          `O fotografie a feței, realizată în timpul completării cererii.`,
          `O adresă de e-mail pe care o puteți accesa și în timpul călătoriei.`,
          `Un card de credit sau de debit pentru plată.`,
        ],
      },
      { h2: "Despre fotografie" },
      {
        p: `Aplicația realizează fotografia direct. Priviți drept în cameră, asigurați o iluminare uniformă, scoateți pălăria și ochelarii de soare și alegeți un fundal neutru. Mai presus de toate, evitați umbrele pe față.`,
      },
      { h2: "Întrebări la care trebuie să răspundeți" },
      {
        ul: [
          `Antecedente penale, chiar dacă condamnarea este veche.`,
          `Dacă ați fost expulzat dintr-o țară sau vi s-a refuzat intrarea.`,
          `Scopul călătoriei și — în cazul pasagerilor de croazieră — numele navei.`,
        ],
      },
      {
        note: `Răspundeți conform adevărului. O informație care necesită verificare întârzie decizia, însă o informație falsă poate duce la respingere și vă afectează și cererile ulterioare.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "verificare-status",
    enSlug: "status-check",
    added: ADDED,
    nav: "Verificarea statusului",
    title: "Cum puteți verifica statusul NZeTA?",
    description:
      "Unde primiți confirmarea, cum verificați o NZeTA existentă și ce trebuie să faceți dacă e-mailul nu sosește.",
    related: ["timp-de-procesare", "site-oficial", "valabilitate", "nzeta-respinsa"],
    blocks: [
      {
        p: `Decizia vă este comunicată prin e-mail, la adresa indicată în cerere. Nu trebuie să tipăriți nimic — autorizația este legată electronic de pașaportul dumneavoastră.`,
      },
      { h2: "Dacă e-mailul nu a sosit" },
      {
        ul: [
          `Verificați mai întâi dosarul de spam sau de promoții.`,
          `Verificați dacă adresa indicată în cerere nu conține o greșeală de scriere.`,
          `Immigration New Zealand pune la dispoziție o pagină dedicată verificării statusului: nzeta.immigration.govt.nz/check-status.`,
          `Așteptați întregul termen de procesare înainte de a concluziona că a apărut o problemă.`,
        ],
      },
      { h2: "Verificarea unei NZeTA mai vechi" },
      {
        p: `Dacă ați depus cererea cu mai mult de ${F.validYears} ani în urmă, NZeTA a expirat deja. Dacă nu sunteți sigur că a dumneavoastră mai este valabilă, cel mai sigur este să verificați prin canalul oficial al Immigration New Zealand — nu pe site-ul unui terț care vă solicită numărul pașaportului.`,
      },
      {
        note: `Fiți atent unde introduceți datele pașaportului. Singurele canale autentice sunt immigration.govt.nz și aplicația oficială.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "sase-luni-din-douasprezece",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} luni în 12 luni`,
    title: `Regula care vă limitează cu adevărat șederea: ${F.stayMaxInTwelveMonths} luni în 12 luni`,
    description: `Cele ${F.stayMonths} luni pe intrare nu sunt totul: în 12 luni puteți petrece în Noua Zeelandă cel mult ${F.stayMaxInTwelveMonths} luni în total, indiferent în câte călătorii le împărțiți.`,
    related: ["durata-sederii", "iesire-si-revenire", "prelungirea-sederii", "nzeta-sau-viza"],
    blocks: [
      {
        p: `Multe ghiduri se opresc la regula „${F.stayMonths} luni pe intrare”. Aceasta este corectă, dar nu este limita de care se lovesc, în practică, călătorii. Immigration New Zealand limitează și durata totală: în ${2 * F.stayMaxInTwelveMonths} luni puteți vizita Noua Zeelandă cel mult ${F.stayMaxInTwelveMonths} luni.`,
      },
      { h2: "De ce există două cifre?" },
      {
        p: `Limita pe intrare stabilește cât poate dura fiecare ședere: cu pașaport românesc, ${F.stayMonths} luni (cele ${F.stayUkMonths} luni se aplică exclusiv pașapoartelor britanice). Regula „${F.stayMaxInTwelveMonths} luni în ${2 * F.stayMaxInTwelveMonths} luni” stabilește cât timp puteți petrece în țară, în total, pe parcursul unui an. Trebuie respectate ambele limite.`,
      },
      { h2: "Ce înseamnă acest lucru în practică?" },
      {
        ul: [
          `Două șederi separate, de câte ${F.stayMonths} luni fiecare, în decurs de un an ating limita maximă de ${F.stayMaxInTwelveMonths} luni.`,
          `Perioada este glisantă, nu un an calendaristic — calculul se face retroactiv, începând cu ziua în care doriți să intrați în țară.`,
        ],
      },
      { h2: `Dacă ați epuizat deja cele ${F.stayMaxInTwelveMonths} luni` },
      {
        p: `Immigration New Zealand este clară în această privință: cine a petrecut deja ${F.stayMaxInTwelveMonths} luni în Noua Zeelandă în ultimele 12 luni trebuie să solicite o viză de vizitator (Visitor Visa) înainte de călătorie. În acest caz, intrarea cu NZeTA nu este posibilă, iar acest lucru se decide încă înainte de îmbarcare.`,
      },
      { source: INZ_WAIVER },
      {
        note: `O NZeTA aprobată nu anulează această regulă. Ea vă permite să călătoriți, dar nu dovedește că nu v-ați epuizat deja cele ${F.stayMaxInTwelveMonths} luni.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "iesire-si-revenire",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Ieșire și revenire",
    title: `Se resetează cele ${F.stayMonths} luni dacă părăsiți scurt țara?`,
    description: `O excursie în Australia și înapoi nu vă aduce încă ${F.stayMonths} luni. Ce se reia de la zero, ce nu și de ce intrările repetate ridică întrebări.`,
    related: ["sase-luni-din-douasprezece", "durata-sederii", "prelungirea-sederii", "valabilitatea-pasaportului"],
    blocks: [
      {
        p: `În cazul intrării fără viză în Noua Zeelandă, acest aspect este adesea înțeles greșit. Răspunsul scurt: nu. O excursie în Australia sau pe o insulă din Pacific, urmată de revenire, nu vă aduce încă ${F.stayMonths} luni.`,
      },
      { h2: "Ce se reia de la zero și ce nu?" },
      {
        ul: [
          `Termenul pe intrare se reia într-adevăr — fiecare nouă intrare înseamnă o nouă ședere de cel mult ${F.stayMonths} luni.`,
          `Limita totală nu se reia — rămân în continuare cel mult ${F.stayMaxInTwelveMonths} luni în ${2 * F.stayMaxInTwelveMonths} luni.`,
          `NZeTA nu este afectată în niciun caz: este valabilă ${F.validYears} ani și poate fi folosită pentru mai multe intrări.`,
        ],
      },
      {
        p: `Așadar, ieșirea din țară nu creează timp nou. Ea doar împarte timpul de care dispuneți deja între mai multe șederi. Dacă ați folosit deja 4 din cele ${F.stayMaxInTwelveMonths} luni, după ieșire și revenire vă mai rămân 2.`,
      },
      { h2: "Tiparul contează la fel de mult ca socoteala" },
      {
        p: `Polițiștii de frontieră analizează obiceiurile de călătorie în ansamblu, nu fiecare intrare separat. Cine pleacă la fiecare trei luni pentru trei zile și petrece restul anului în Noua Zeelandă locuiește, de fapt, acolo — indiferent ce arată ștampilele. Așteptați-vă la întrebări despre legăturile dumneavoastră cu România, despre locul de muncă și despre modul în care vă finanțați o ședere lungă.`,
      },
      { h2: "Ce trebuie să aveți asupra dumneavoastră la revenire?" },
      {
        ul: [
          `Biletul pentru continuarea călătoriei sau pentru întoarcerea acasă.`,
          `Dovada unor mijloace financiare suficiente — ${F.fundsPerMonth} pe lună sau ${F.fundsPerMonthPrepaid} pe lună dacă ați plătit deja cazarea.`,
          `Un document care arată că vă întoarceți acasă: loc de muncă, contract de închiriere, înmatriculare la studii, obligații familiale.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Dacă planul dumneavoastră necesită, în mod real, mai mult de ${F.stayMaxInTwelveMonths} luni pe an, solicitați o viză de vizitator înainte de călătorie, în loc să vă bazați pe intrări repetate.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prelungirea-sederii",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prelungirea șederii",
    title: "Poate fi prelungită șederea fără viză în Noua Zeelandă?",
    description:
      "NZeTA în sine nu poate fi prelungită. În Noua Zeelandă puteți solicita o viză de vizitator — iar în acest caz momentul depunerii este decisiv.",
    related: ["sase-luni-din-douasprezece", "durata-sederii", "nzeta-sau-viza", "tratament-medical"],
    blocks: [
      {
        p: `NZeTA nu este o viză și nu are o procedură de prelungire. Autorizația, valabilă ${F.validYears} ani, vă dă dreptul la îmbarcare, nu la o ședere mai lungă. Cine dorește să rămână mai mult decât permite șederea fără viză are nevoie de un alt statut: viza de vizitator (Visitor Visa).`,
      },
      { h2: "Depuneți cererea înainte de expirarea șederii" },
      {
        p: `O cerere depusă cât timp vă aflați încă legal în Noua Zeelandă este tratată cu totul altfel decât una depusă după expirarea șederii permise. Din momentul în care depășiți termenul, vă aflați ilegal în țară. Acest lucru vă afectează cererile ulterioare în Noua Zeelandă și poate avea consecințe și în alte țări. Nu lăsați data să treacă în timp ce încă vă gândiți.`,
      },
      { h2: `Limita maximă de ${F.stayMaxInTwelveMonths} luni rămâne valabilă` },
      {
        p: `Limita totală pentru vizitatori se aplică și vizei de vizitator. Potrivit regulilor Immigration New Zealand, vizitatorii pot petrece în Noua Zeelandă cel mult ${F.stayMaxInTwelveMonths} luni în ${2 * F.stayMaxInTwelveMonths} luni; o ședere mai lungă trebuie justificată separat.`,
      },
      { h2: "Ce cere viza de vizitator, dar nu cere NZeTA" },
      {
        ul: [
          `Dovada unor mijloace financiare suficiente pentru întreaga perioadă prelungită.`,
          `Un motiv pentru șederea mai lungă, compatibil cu o vizită.`,
          `Dovezi că veți părăsi țara — legăturile cu țara de origine.`,
          `În anumite cazuri, documente medicale sau dovada bunei conduite.`,
        ],
      },
      { h2: "Ce nu vă oferă prelungirea" },
      {
        ul: [
          `Dreptul de a lucra pentru un angajator din Noua Zeelandă.`,
          `Studii nelimitate — ca vizitator, studiile sunt limitate la ${F.studyMonthsInTwelveMonths} luni în ${2 * F.stayMaxInTwelveMonths} luni.`,
          `Dreptul de ședere permanentă (Residence) sau o cale către acesta.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Cererea poate fi depusă exclusiv la Immigration New Zealand. Niciun terț nu vă poate prelungi șederea și niciun serviciu contra cost nu grăbește decizia.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "valabilitatea-pasaportului",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Valabilitatea pașaportului",
    title: "Cât timp trebuie să mai fie valabil pașaportul pentru Noua Zeelandă?",
    description: `Pașaportul trebuie să mai fie valabil cel puțin ${F.passportValidityMonths} luni după data plănuită a plecării — nu de la intrare. Cu un pașaport nou, NZeTA își pierde valabilitatea.`,
    related: ["valabilitate", "dubla-cetatenie", "copii-si-bebelusi", "durata-sederii"],
    blocks: [
      {
        p: `Immigration New Zealand cere ca pașaportul să fie valabil cu cel puțin ${F.passportValidityMonths} luni după data la care intenționați să părăsiți Noua Zeelandă. Citiți cu atenție: calculul pornește de la plecare, nu de la intrare. Un pașaport care expiră la patru luni după aterizare nu este neapărat suficient, chiar dacă rămâneți trei luni.`,
      },
      { h2: "Calculați de la sfârșitul călătoriei" },
      {
        ul: [
          `Luați data plănuită a plecării din Noua Zeelandă.`,
          `Adăugați ${F.passportValidityMonths} luni.`,
          `La acea dată, pașaportul trebuie să fie încă valabil.`,
        ],
      },
      { h2: "Pașaport nou, NZeTA nouă" },
      {
        p: `NZeTA este legată electronic de pașaportul cu care ați depus cererea. Dacă vă reînnoiți pașaportul, autorizația nu se transferă pe cel nou — chiar dacă perioada de valabilitate de ${F.validYears} ani nu s-ar fi încheiat încă. Trebuie să solicitați una nouă înainte de călătorie.`,
      },
      { h2: "Călătoriți cu pașaportul cu care ați depus cererea" },
      {
        p: `Dacă aveți mai multe cetățenii, pașaportul prezentat la check-in trebuie să fie cel de care este legată NZeTA. Dacă îl prezentați pe celălalt, sistemul nu găsește nicio autorizație și nu vi se permite îmbarcarea.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Un pașaport deteriorat reprezintă un risc separat. O pagină de date udată sau ruptă poate fi respinsă chiar dacă data expirării este corespunzătoare, iar cipul s-ar putea să nu poată fi citit de aplicația NZeTA.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "limite-vamale",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Limite vamale",
    title: "Limite de scutire vamală în Noua Zeelandă: bunuri, alcool, tutun și numerar",
    description: `Bunurile cu o valoare de peste ${F.customsGoodsAllowance}, mai mult de ${F.customsCigarettes} de țigări și numerarul de ${F.customsCashThreshold} sau mai mult trebuie declarate la sosire.`,
    related: ["biosecuritate", "declaratia-de-sosire", "medicamente", "bani-si-bacsis-nzeta"],
    blocks: [
      {
        p: `Vama și biosecuritatea sunt două controale separate, cu reguli proprii. Biosecuritatea privește tot ceea ce poate afecta natura Noii Zeelande; vama privește taxele vamale, GST și bunurile interzise. Se poate întâmpla să treceți fără probleme de un control și să fiți opriți la celălalt.`,
      },
      { h2: "Bunuri cumpărate în străinătate" },
      {
        p: `Bunurile obținute în străinătate sau cumpărate duty-free, cu o valoare totală de peste ${F.customsGoodsAllowance}, trebuie declarate — inclusiv cadourile. Însoțitorii de călătorie nu își pot cumula limitele de scutire într-o sumă mai mare.`,
      },
      { h2: "Alcool și tutun" },
      {
        ul: [
          `Limitele de scutire pentru alcool și tutun se aplică numai de la vârsta de ${F.customsAlcoholAgeMin} ani.`,
          `Alcool: peste ${F.customsSpiritsBottles} sticle de băuturi spirtoase (de cel mult 1,125 litri fiecare) și peste ${F.customsWineBeerLitres} litri de vin sau bere trebuie declarate.`,
          `Tutun: peste ${F.customsCigarettes} de țigări sau ${F.customsCigarettes} de grame de produse din tutun trebuie declarate.`,
        ],
      },
      { h2: "Numerar" },
      {
        p: `Cine are asupra sa ${F.customsCashThreshold} sau mai mult — ori o sumă echivalentă în altă monedă — trebuie să declare acest lucru. Sunt incluse și cecurile de călătorie, cecurile bancare și mandatele poștale, nu doar bancnotele. Declarația în sine nu creează probleme; omiterea ei, în schimb, da.`,
      },
      { h2: "Cât costă o greșeală?" },
      {
        p: `O declarație falsă sau incorectă atrage o amendă pe loc de ${F.biosecurityInstantFine} — la fel ca bunurile cu risc de biosecuritate nedeclarate.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Produsele duty-free cumpărate în drum spre Noua Zeelandă intră, de asemenea, în limita de scutire pentru bunuri. Faptul că le-ați cumpărat în zona de securitate nu schimbă acest lucru.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicamente",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medicamente",
    title: "Introducerea medicamentelor eliberate pe bază de rețetă în Noua Zeelandă",
    description: `Medicamentele eliberate pe bază de rețetă pot fi introduse pentru cel mult ${F.medsMonthsPrescription} luni de tratament, iar cele care sunt considerate substanțe controlate numai pentru ${F.medsMonthsControlled} lună. Pentru ambele sunt necesare un document justificativ și o declarație.`,
    related: ["limite-vamale", "declaratia-de-sosire", "asistenta-medicala", "lichide-bagaj-de-mana"],
    blocks: [
      {
        p: `Noua Zeelandă tratează medicamentele pentru uz personal drept importuri, iar regulile depind de tipul medicamentului. O greșeală în această privință este unul dintre puținele motive pentru care o sosire fără probleme se transformă într-o discuție lungă la frontieră.`,
      },
      { h2: "Cele două limite" },
      {
        ul: [
          `Medicamente eliberate pe bază de rețetă: cel mult ${F.medsMonthsPrescription} luni de tratament.`,
          `Contraceptive orale: cel mult ${F.medsMonthsContraceptive} luni de tratament.`,
          `Medicamente care sunt și substanțe controlate (controlled drugs): numai ${F.medsMonthsControlled} lună de tratament.`,
        ],
      },
      {
        p: `Substanțele controlate sunt cele care ridică dificultăți. Din această categorie fac parte analgezicele puternice, unele medicamente pentru ADHD și unele somnifere, chiar dacă acasă sunt prescrise în mod obișnuit.`,
      },
      { h2: "Ce trebuie să aveți asupra dumneavoastră?" },
      {
        ul: [
          `O copie a rețetei sau o adeverință medicală care atestă că urmați tratamentul cu medicamentul respectiv.`,
          `Medicamentul în ambalajul original, etichetat — nu într-o cutie pentru pastile.`,
          `Pentru substanțele controlate, adeverința trebuie să menționeze denumirea și concentrația medicamentului.`,
        ],
      },
      { h2: "Declarația" },
      {
        p: `Medicamentele trebuie menționate în New Zealand Traveller Declaration. Substanțele controlate trebuie declarate obligatoriu. Declararea nu creează probleme; sosirea cu substanțe controlate nedeclarate, în schimb, da.`,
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
        note: `Dacă vă aflați în călătorie mai mult decât acoperă cantitatea permisă, organizați continuarea tratamentului în Noua Zeelandă, în loc să luați mai mult cu dumneavoastră. Ceea ce depășește cantitatea permisă este considerat import, nu uz personal.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "croaziere",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Croaziere",
    title: "Pasagerii de croazieră au nevoie de NZeTA indiferent de cetățenie",
    description:
      "Dacă sosiți cu o navă de croazieră, lista țărilor scutite de viză nu contează: fiecare pasager are nevoie de NZeTA, inclusiv bebelușii.",
    related: ["valabilitate", "copii-si-bebelusi", "cum-aplici", "declaratia-de-sosire"],
    blocks: [
      {
        p: `Această regulă funcționează altfel decât cred mulți. La călătoriile cu avionul, NZeTA privește doar pașapoartele țărilor scutite de viză. La croaziere, în schimb, privește pe toată lumea — indiferent de pașaport. Pentru dumneavoastră, ca titular de pașaport românesc, în practică nu se schimbă nimic: în ambele cazuri aveți nevoie de NZeTA.`,
      },
      { h2: "De ce este altfel?" },
      {
        p: `O navă de croazieră face escală în mai multe porturi în doar câteva zile. În loc să verifice fiecare pasager separat în fiecare port, Noua Zeelandă cere autorizația în prealabil de la toți pasagerii și tratează sosirea navei ca pe un întreg.`,
      },
      { h2: "Ce înseamnă acest lucru în practică?" },
      {
        ul: [
          `Fiecare pasager are nevoie de propria NZeTA, inclusiv bebelușii.`,
          `Cetățenia nu oferă scutire — aici criteriul nu este lista țărilor scutite de viză.`,
          `Solicitați NZeTA înainte de îmbarcare, nu abia în primul port din Noua Zeelandă.`,
        ],
      },
      { h2: "Nu vă bazați pe compania de croaziere" },
      {
        p: `Unele companii de croaziere le reamintesc pasagerilor acest lucru, altele nu — responsabilitatea vă aparține în orice caz. Dacă nu vi se permite urcarea la bord la începutul croazierei, situația este mai gravă decât un refuz la aeroport, pentru că nava pleacă fără dumneavoastră.`,
      },
      { source: INZ_NZETA },
      {
        note: `Autorizația este valabilă ${F.validYears} ani. O singură cerere acoperă, așadar, și alte croaziere efectuate în această perioadă — cu condiția să aveți același pașaport.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-respinsa",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA respinsă",
    title: "Ce se întâmplă dacă cererea NZeTA vă este respinsă?",
    description:
      "O NZeTA respinsă nu înseamnă sfârșitul călătoriei. O nouă cerere cu aceleași date nu schimbă însă rezultatul. Care este pasul următor.",
    related: ["timp-de-procesare", "nzeta-sau-viza", "verificare-status", "greseli-frecvente"],
    blocks: [
      {
        p: `Majoritatea cererilor NZeTA sunt aprobate automat. Dacă o cerere nu este aprobată, ea este fie trimisă spre examinare manuală — ceea ce durează pur și simplu mai mult —, fie respinsă. Sunt două situații diferite, care necesită reacții diferite.`,
      },
      { h2: "Clarificați mai întâi în ce situație vă aflați" },
      {
        ul: [
          `Încă în procesare: decizia se ia de obicei în ${DECISION}, uneori durează mai mult. Așteptați, în loc să depuneți o nouă cerere.`,
          `Respinsă: cererea a fost examinată și respinsă. O nouă cerere NZeTA cu aceleași date duce la același rezultat.`,
        ],
      },
      { h2: "De ce sunt respinse cererile NZeTA?" },
      {
        ul: [
          `Pașaportul nu intră sub incidența scutirii de viză.`,
          `Datele introduse nu corespund celor din pașaport.`,
          `Întrebări privind antecedentele penale sau istoricul de imigrare, care necesită o examinare completă.`,
          `Ați epuizat deja timpul pe care îl puteți petrece ca vizitator.`,
        ],
      },
      { h2: "Ce puteți face în schimb?" },
      {
        p: `Dacă este vorba de o greșeală de introducere a datelor, este legitim să o corectați și să depuneți o nouă cerere. Dacă NZeTA nu este o opțiune în cazul dumneavoastră, calea este viza de vizitator — o cerere mai detaliată, examinată de o persoană. Nu depuneți cerere după cerere NZeTA în speranța unui rezultat diferit: acest tipar devine el însuși parte din dosarul dumneavoastră.`,
      },
      { h2: "Nu încredințați „corectarea” unui terț" },
      {
        p: `Niciun intermediar nu are influență asupra deciziei și niciunul nu poate depune o contestație în locul dumneavoastră. Cererea poate fi depusă exclusiv la Immigration New Zealand: taxa este de ${F.feeApp} în aplicație și de ${F.feeWeb} pe site.`,
      },
      { source: INZ_NZETA },
      {
        note: `Nici o NZeTA aprobată nu garantează intrarea. Decizia o ia poliția de frontieră la sosire, iar un refuz la frontieră este altceva decât o NZeTA respinsă.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dubla-cetatenie",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dublă cetățenie",
    title: "Dublă cetățenie: cu ce pașaport solicitați NZeTA?",
    description:
      "NZeTA este legată de un singur pașaport, iar cu acesta trebuie să călătoriți. A doua cetățenie nu este o problemă — pașaportul greșit la check-in, în schimb, da.",
    related: ["valabilitatea-pasaportului", "valabilitate", "greseli-frecvente", "cum-aplici"],
    blocks: [
      {
        p: `Regula este scurtă: NZeTA este legată electronic de pașaportul cu care ați depus cererea și trebuie să călătoriți exact cu acest pașaport. Totul decurge de aici.`,
      },
      { h2: "Ce pașaport să alegeți?" },
      {
        ul: [
          `Trebuie să fie pașaportul unei țări sau al unui teritoriu scutit de viză — altfel nu puteți solicita NZeTA cu acest document. Pașaportul românesc îndeplinește această condiție.`,
          `Dacă doar unul dintre pașapoarte vă dă acest drept, folosiți-l pe acela.`,
          `Dacă ambele vă dau acest drept, alegeți-l pe cel pe care îl aveți efectiv asupra dumneavoastră și îl prezentați la check-in.`,
        ],
      },
      { h2: "Unde apar problemele?" },
      {
        p: `Compania aeriană compară pașaportul pe care îl țineți în mână cu evidențele. Dacă NZeTA este legată de celălalt pașaport, sistemul nu găsește nimic — iar personalul de la check-in se ghidează exact după acest rezultat.`,
      },
      { h2: "Dacă vă reînnoiți unul dintre pașapoarte" },
      {
        p: `Un pașaport nou înseamnă o NZeTA nouă, chiar dacă autorizația ar fi altfel valabilă ${F.validYears} ani. Acest lucru privește pașaportul de care este legată NZeTA.`,
      },
      { h2: "Cetățenia neozeelandeză" },
      {
        p: `Dacă una dintre cetățenii este neozeelandeză, călătoriți cu pașaportul neozeelandez și nu aveți nevoie deloc de NZeTA. Acest lucru nu se schimbă nici dacă depuneți o cerere cu celălalt pașaport.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "copii-si-bebelusi",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Copii și bebeluși",
    title: "Au nevoie copiii și bebelușii de propria NZeTA?",
    description:
      "Da. Fiecare călător are nevoie de o NZeTA pe propriul nume — inclusiv bebelușii care călătoresc în brațele părintelui, fără loc propriu.",
    related: ["cost", "documente-necesare", "valabilitatea-pasaportului", "croaziere"],
    blocks: [
      {
        p: `Da — fiecare călător are nevoie de una, inclusiv bebelușii. Nu există o cerere pentru familie, iar copilul nu poate fi trecut în autorizația părintelui. Fiecare are propriul pașaport și, prin urmare, propria NZeTA.`,
      },
      { h2: "Acest lucru se aplică și în cazurile de mai jos" },
      {
        ul: [
          `Bebelușii care călătoresc în brațele părintelui, fără loc propriu.`,
          `Copiii incluși în rezervarea părinților, dar care au propriul pașaport.`,
          `Pasagerii de croazieră de orice vârstă.`,
        ],
      },
      { h2: "Cererea pentru un copil" },
      {
        ul: [
          `Folosiți datele din pașaportul copilului, nu pe cele ale părintelui.`,
          `Cerințele privind fotografia se aplică și copiilor — la bebeluși, acordați acestui aspect o atenție deosebită.`,
          `Taxa pentru fiecare cerere este de ${F.feeApp} în aplicație sau de ${F.feeWeb} pe site, la care se adaugă — acolo unde se datorează — taxa de ${F.ivl}.`,
        ],
      },
      { h2: "Calculați pentru întreaga familie" },
      {
        p: `O familie de patru persoane depune patru cereri separate și plătește taxa de patru ori. Cine depune toate cererile prin aplicație economisește, pentru fiecare persoană, diferența dintre ${F.feeApp} și ${F.feeWeb} — iar aceasta se adună.`,
      },
      { h2: "Pașapoartele copiilor expiră mai devreme" },
      {
        p: `Pașapoartele pentru copii se eliberează pe o perioadă mai scurtă decât cele pentru adulți. NZeTA este valabilă ${F.validYears} ani, dar pașaportul copilului poate expira mai devreme — iar atunci nici NZeTA nu mai poate fi folosită. Verificați data expirării înainte de a presupune că autorizația de anul trecut acoperă și călătoria din acest an.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "cetateni-si-rezidenti-australieni",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Reședință în Australia",
    title: "Cetățenii australieni nu au nevoie de NZeTA, rezidenții permanenți da",
    description:
      "Cetățenii australieni nu au nevoie pentru Noua Zeelandă nici de viză, nici de NZeTA. Cine are în Australia doar drept de ședere permanentă are nevoie de NZeTA înainte de plecare.",
    related: ["dubla-cetatenie", "ce-este-nzeta", "cum-aplici", "ce-autorizatie-de-calatorie"],
    blocks: [
      {
        p: `Această pagină vă privește dacă locuiți în Australia sau dacă, pe lângă cetățenia română, aveți și cetățenie australiană. Noua Zeelandă tratează diferit cetățenia australiană și șederea permanentă în Australia (Permanent Residence) — merită să știți acest lucru înainte de rezervare.`,
      },
      { h2: "Dacă sunteți cetățean australian" },
      {
        p: `Nu aveți nevoie nici de viză, nici de NZeTA. Immigration New Zealand îi include pe cetățenii australieni printre călătorii care nu au nevoie de niciuna dintre acestea. Cu toate acestea, călătoriți cu pașaportul australian și completați, ca toți ceilalți, declarația de sosire. Dacă aveți și pașaport românesc, contează cu ce pașaport călătoriți — consultați pagina despre dubla cetățenie.`,
      },
      { h2: "Dacă aveți drept de ședere permanentă în Australia" },
      {
        p: `Aveți nevoie de NZeTA. Șederea permanentă în Australia nu conferă aceleași drepturi de intrare ca cetățenia, iar companiile aeriene verifică înainte de îmbarcare dacă aveți autorizația. O puteți solicita cu pașaportul românesc, la fel ca orice alt călător — înainte de călătorie, nu la aeroport.`,
      },
      {
        note: `O viză australiană nu este același lucru cu șederea permanentă în Australia. Dacă nu sunteți sigur ce statut aveți, verificați decizia de acordare (grant letter) emisă de Department of Home Affairs înainte de a vă baza pe ea.`,
      },
      { h2: "Continuarea călătoriei spre Australia" },
      {
        p: `Dacă tranzitați Noua Zeelandă în drum spre sau dinspre Australia, pentru intrarea în Australia aveți nevoie de o viză valabilă, eliberată de guvernul australian. Aceasta nu este eliberată de Noua Zeelandă, iar NZeTA nu o înlocuiește.`,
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
    slug: "tratament-medical",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Tratament medical",
    title: "Călătoriți în Noua Zeelandă pentru tratament medical? NZeTA nu este suficientă",
    description:
      "Dacă scopul călătoriei este un tratament medical, Immigration New Zealand impune Medical Treatment Visitor Visa. NZeTA nu acoperă această situație.",
    related: ["asistenta-medicala", "nzeta-sau-viza", "prelungirea-sederii", "medicamente"],
    blocks: [
      {
        p: `NZeTA acoperă vizitele obișnuite — vacanțe, vizite la familie, întâlniri de afaceri. Pentru cine vine special pentru tratament se aplică alte reguli.`,
      },
      { h2: "De ce aveți nevoie în schimb?" },
      {
        p: `Immigration New Zealand îi îndrumă pe călătorii care vin pentru tratament medical către Medical Treatment Visitor Visa. Aceasta este o cerere de viză cu cerințe proprii, nu o situație pentru care poate fi folosită NZeTA.`,
      },
      { h2: "Dacă vă îmbolnăviți în timpul călătoriei" },
      {
        p: `Aceasta este o altă situație. Tratarea unei probleme apărute în timpul vizitei nu este același lucru cu o călătorie făcută în scopul tratamentului. Dacă din acest motiv trebuie să rămâneți mai mult decât vă permite șederea, este vorba de o prelungire — iar aceasta trebuie solicitată înainte de expirarea șederii actuale.`,
      },
      {
        note: `Sistemul public de sănătate al Noii Zeelande nu acoperă majoritatea vizitatorilor. Înainte de călătorie, încheiați o asigurare de călătorie care include și acoperire medicală, indiferent de scopul călătoriei.`,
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
    slug: "nzeta-sau-viza",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA sau viză?",
    title: "NZeTA sau viză de vizitator: de ce aveți nevoie, de fapt?",
    description: `NZeTA este destinată vizitelor scurte cu un pașaport scutit de viză. Pentru șederi mai lungi, muncă, studii de peste ${F.studyMonthsInTwelveMonths} luni și tratament medical este necesară o viză.`,
    related: ["ce-este-nzeta", "durata-sederii", "munca-si-studii", "tratament-medical"],
    blocks: [
      {
        p: `Majoritatea călătorilor trebuie să răspundă doar la două întrebări: pașaportul meu beneficiază de scutirea de viză și se încadrează călătoria mea într-o ședere de vizitator? Dacă răspunsul la ambele este da, NZeTA este calea corectă. România figurează, fără nicio condiție, pe lista oficială a țărilor scutite de viză — în cazul dumneavoastră, decisivă este, așadar, a doua întrebare.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA este suficientă dacă" },
      {
        ul: [
          `aveți pașaportul unei țări sau al unui teritoriu scutit de viză;`,
          `rămâneți de fiecare dată cel mult ${F.stayMonths} luni (cele ${F.stayUkMonths} luni se aplică doar călătorilor cu pașaport britanic);`,
          `nu lucrați, iar studiile nu durează mai mult de ${F.studyMonthsInTwelveMonths} luni.`,
        ],
      },
      { h2: "Aveți nevoie de o viză de vizitator dacă" },
      {
        ul: [
          `pașaportul nu figurează pe lista țărilor scutite de viză;`,
          `doriți să rămâneți mai mult decât permite scutirea de viză;`,
          `ați petrecut deja ${F.stayMaxInTwelveMonths} luni în țară în ultimele 12 luni;`,
          `călătoriți pentru tratament medical;`,
          `faceți escală pe alt aeroport decât Auckland.`,
        ],
      },
      { h2: "Diferența de preț este mare" },
      {
        p: `Taxa NZeTA este de ${F.feeApp} în aplicația oficială, la care se adaugă taxa de ${F.ivl}, adică ${F.totalApp} în total. Viza de vizitator costă considerabil mai mult, iar decizia se ia mai lent. Acesta este încă un motiv să verificați, înainte de plată, ce vi se aplică.`,
      },
      {
        note: `Immigration New Zealand oferă un instrument de verificare care răspunde exact la această întrebare pentru pașaportul și călătoria dumneavoastră. Folosiți-l, în loc să trageți concluzii dintr-un rezumat — inclusiv din acesta.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts în engleză, verificat: 15 November 2026) ── */
  {
    slug: "greseli-frecvente",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Greșeli frecvente",
    title: "Greșeli tipice la NZeTA — și cum le puteți evita",
    description:
      "Pașaport greșit, date care nu corespund, cerere depusă prea târziu, NZTD uitată: greșeli din cauza cărora nu vă puteți îmbarca, toate pe baza informațiilor oficiale.",
    related: ["cum-aplici", "dubla-cetatenie", "declaratia-de-sosire", "aplicatia-nzeta"],
    blocks: [
      {
        p: `Fiecare dintre punctele de mai jos se bazează pe ceea ce publică Immigration New Zealand și autoritatea vamală neozeelandeză (New Zealand Customs). Majoritatea pot fi evitate cu ușurință dacă le cunoașteți înainte de a depune cererea.`,
      },
      { h2: "1. Solicitarea NZeTA cu alt pașaport" },
      {
        p: `Potrivit Immigration New Zealand, NZeTA trebuie solicitată cu un pașaport, și anume cu același pașaport cu care călătoriți. Dacă aveți mai multe pașapoarte, solicitați-o cu cel pe care îl prezentați la check-in.`,
      },
      { h2: "2. Date care nu corespund pașaportului" },
      {
        p: `Datele din NZeTA trebuie să corespundă întotdeauna celor din pașaportul cu care călătoriți în Noua Zeelandă. Înainte de trimitere, comparați numele, numărul pașaportului și datele cu pașaportul însuși.`,
      },
      { h2: "3. Depunerea cererii cu prea puțin timp înainte de plecare" },
      {
        p: `Immigration New Zealand vă cere să luați în calcul un termen de ${DECISION}. Potrivit propriilor informații, procesarea poate dura până la 3 zile, iar în cazul unei verificări mai amănunțite, mai mult. Solicitați NZeTA cu mult timp înainte de plecare.`,
      },
      { h2: "4. Presupunerea că o cerere acoperă întreaga familie" },
      {
        p: `Pe site, fiecare persoană care călătorește împreună cu dumneavoastră are nevoie de o cerere separată. În aplicația oficială puteți solicita NZeTA pentru cel mult 10 persoane deodată.`,
      },
      { h2: "5. Prezentarea la check-in fără confirmare" },
      {
        p: `Potrivit Immigration New Zealand, trebuie să aveți asupra dumneavoastră la check-in e-mailul de confirmare a NZeTA. Păstrați-l astfel încât să îl puteți deschide la aeroport.`,
      },
      { h2: "6. Folosirea unui canal neoficial" },
      {
        p: `Immigration New Zealand recomandă solicitarea NZeTA pe site-ul oficial sau în aplicația oficială. Adresele ambelor canale le găsiți pe pagina noastră despre site-ul și aplicația oficiale.`,
      },
      { h2: "7. Omiterea New Zealand Traveller Declaration" },
      {
        p: `NZeTA și New Zealand Traveller Declaration (NZTD) sunt două lucruri separate. Potrivit New Zealand Customs, oricine sosește în Noua Zeelandă trebuie să completeze NZTD.`,
      },
      { h2: "8. Confundarea tranzitului cu o escală cu ședere" },
      {
        ul: [
          `Tranzitul prin Noua Zeelandă este posibil numai pe Auckland International Airport.`,
          `Trebuie să rămâneți în zona de tranzit a aeroportului.`,
          `Puteți petrece în tranzit cel mult 24 de ore. Cine trebuie să rămână mai mult de 24 de ore nu mai este pasager în tranzit.`,
        ],
      },
      { h2: "9. Pierderea din vedere a limitei de 12 luni" },
      {
        p: `Potrivit Immigration New Zealand, în 12 luni puteți petrece în Noua Zeelandă cel mult ${F.stayMaxInTwelveMonths} luni. Înainte de a planifica următoarea călătorie, adunați, așadar, șederile anterioare. În plus, trebuie să dispuneți de cel puțin ${F.fundsPerMonth} pe lună sau de ${F.fundsPerMonthPrepaid} pe lună dacă ați plătit deja cazarea.`,
      },
      {
        note: `Dacă nu sunteți sigur că unul dintre aceste puncte vă afectează călătoria, consultați înainte de plecare pagina NZeTA a Immigration New Zealand.`,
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
    slug: "aplicatia-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Aplicația NZeTA",
    title: "Aplicația oficială NZeTA: ce poate face și cine o publică?",
    description:
      "Aplicația gratuită NZeTA este publicată de ministerul neozeelandez MBIE. Pentru iOS și Android, pentru cel mult 10 persoane la o plată, mai ieftină decât site-ul.",
    related: ["cum-aplici", "site-oficial", "copii-si-bebelusi", "greseli-frecvente"],
    blocks: [
      {
        p: `Immigration New Zealand oferă două modalități de a solicita NZeTA: site-ul și aplicația mobilă. Aplicația este publicată de Ministry of Business, Innovation and Employment (MBIE) din Noua Zeelandă, care o descrie drept o aplicație guvernamentală neozeelandeză oficială și gratuită.`,
      },
      { h2: "Unde este disponibilă?" },
      {
        ul: [
          `Apple App Store (iOS): sub numele NZeTA, dezvoltator: Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): dezvoltator: Ministry Of Business, Innovation & Employment, nume de pachet: nz.govt.mbie.eta.`,
          `Linkuri către ambele magazine găsiți pe pagina NZeTA a Immigration New Zealand.`,
        ],
      },
      {
        p: `Descărcarea este gratuită. Cererea și plata taxelor — inclusiv International Visitor Conservation and Tourism Levy (IVL) — le efectuați în aplicație.`,
      },
      { h2: "Ce poate face aplicația?" },
      {
        ul: [
          `Scanează pașaportul și preia astfel datele acestuia.`,
          `Scanează cardul de credit sau de debit pentru plată.`,
          `Cu o singură plată puteți solicita și achita cel mult 10 NZeTA pentru familia sau grupul dumneavoastră.`,
          `MBIE descrie aplicația drept cea mai rapidă cale de a obține NZeTA; completarea cererii durează, în mod normal, mai puțin de 5 minute.`,
        ],
      },
      { h2: "De ce aplicația și nu site-ul?" },
      {
        p: `Potrivit Immigration New Zealand, aplicația este mai ieftină decât site-ul și vă permite să depuneți cereri pentru cel mult 10 persoane deodată. Pe site, fiecare persoană are nevoie de o cerere separată. Immigration New Zealand indică prețul sub forma „de la ${F.feeApp}”.`,
      },
      { h2: "Noutăți potrivit MBIE" },
      {
        ul: [
          `Versiunea 1.6.0 (26 octombrie 2025): din 3 noiembrie 2025, călătorii din China și din țările Pacific Islands Forum care dețin o viză australiană eligibilă pot solicita NZeTA pentru călătoria din Australia în Noua Zeelandă.`,
          `Versiunea 1.7.8: a fost îmbunătățit ecranul de introducere a datelor din pașaport și se oferă informații mai detaliate despre modul în care Immigration New Zealand colectează și stochează datele, în special datele biometrice.`,
        ],
      },
      {
        note: `Statusul cererii îl puteți verifica pe pagina Immigration New Zealand, la adresa nzeta.immigration.govt.nz/check-status.`,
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
    slug: "site-oficial",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Site oficial",
    title: "Site-ul și aplicația oficiale NZeTA: cum le recunoașteți",
    description:
      "Există două căi oficiale către NZeTA: site-ul și aplicația Immigration New Zealand. La ce adrese să fiți atent și ce pagini sunt oficiale.",
    related: ["cum-aplici", "aplicatia-nzeta", "verificare-status", "declaratia-de-sosire"],
    blocks: [
      {
        p: `Immigration New Zealand recomandă solicitarea NZeTA pe site-ul oficial sau în aplicația oficială. Pe această pagină găsiți adresele acestor canale, pentru a putea verifica, înainte de a introduce datele pașaportului sau ale cardului, unde vă aflați.`,
      },
      { h2: "Canalele oficiale" },
      {
        ul: [
          `Informații: immigration.govt.nz — pagina NZeTA trimite atât la formularul de cerere, cât și la aplicație.`,
          `Formularul de cerere: nzeta.immigration.govt.nz`,
          `Verificarea statusului: nzeta.immigration.govt.nz/check-status`,
          `Aplicația: NZeTA, dezvoltator: Ministry of Business, Innovation and Employment în App Store, pachetul nz.govt.mbie.eta în Google Play.`,
        ],
      },
      { h2: "Prețul oficial" },
      {
        p: `Immigration New Zealand indică prețul sub forma „de la ${F.feeApp}” și precizează că aplicația este mai ieftină decât site-ul. Cum se compun taxa de solicitare și taxa suplimentară vă explică pagina noastră despre costuri.`,
      },
      { h2: "Alte pagini oficiale utile pentru călătorie" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Potrivit New Zealand Customs, oricine sosește în Noua Zeelandă trebuie să depună o declarație, iar depunerea declarației este gratuită.`,
      },
      {
        note: `Acest site este un ghid independent. Nu primește nici cereri, nici plăți. Cererea NZeTA poate fi depusă exclusiv pe site-ul și în aplicația oficiale menționate mai sus.`,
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
    slug: "noutati",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Noutăți",
    title: "Noutăți despre NZeTA și frontieră: modificări datate, din surse oficiale",
    description:
      "Modificări privind NZeTA, porțile eGate și transportul de la aeroport care îi afectează pe vizitatorii Noii Zeelande — fiecare cu dată și sursă oficială.",
    related: ["egate-noua-zeelanda", "ce-este-nzeta", "transport-public", "aplicatia-nzeta"],
    blocks: [
      {
        p: `Aici găsiți modificările pe care le-am confirmat pe paginile oficiale ale guvernului Noii Zeelande și ale companiilor de transport, începând cu cele mai recente. Lista nu este completă: includem doar ceea ce am putut confirma pe o pagină oficială.`,
      },
      { h2: "23 noiembrie 2026 — Christchurch Metro nu mai acceptă Metrocard și numerar" },
      {
        p: `În autobuzele Metro din Christchurch se mai acceptă încă Metrocard și numerar. Potrivit informațiilor Christchurch Airport, acestea vor fi însă eliminate la 23 noiembrie 2026. De la această dată nu mai puteți plăti cu Metrocard sau în numerar pe liniile Metro. Pentru plată și bilete, Metro folosește acum sistemul Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Până în septembrie 2027 — Porțile eGate sunt înlocuite" },
      {
        p: `New Zealand Customs înlocuiește porțile eGate în toată țara până în septembrie 2027 și avertizează că, din acest motiv, trebuie luați în calcul timpi de așteptare mai lungi decât de obicei. Potrivit autorității vamale, cine călătorește în această perioadă ar trebui să își rezerve neapărat mai mult timp pentru plecare și pentru formalitățile vamale.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 noiembrie 2025 — NZeTA pentru cetățenii Chinei și ai țărilor Pacific Islands Forum care sosesc din Australia" },
      {
        p: `Cetățenii Chinei sau ai unei țări din Pacific Islands Forum care călătoresc din Australia în Noua Zeelandă cu o viză australiană eligibilă pot solicita NZeTA. Potrivit notelor MBIE la versiunea 1.6.0 a aplicației NZeTA, acest lucru se aplică pentru călătoriile începute de la 3 noiembrie 2025. Ce vize australiene sunt eligibile stabilește Immigration New Zealand; verificați acest lucru pe pagina sa NZeTA înainte de a depune cererea. Pentru călătorii cu pașaport românesc, aceasta nu aduce nicio schimbare.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 octombrie 2025 — eGate pentru încă 11 țări și teritorii" },
      {
        p: `Autoritatea vamală a deschis porțile eGate pentru titularii de pașapoarte din Argentina, Brazilia, Chile, Mexic, Hong Kong, Malaysia, Taiwan, Thailanda, Filipine, Seychelles și San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mai 2025 — eGate pentru încă 11 țări și teritorii" },
      {
        p: `Autoritatea vamală a inclus pe lista eGate Andorra, Islanda, Liechtenstein, Monaco, Norvegia, Vaticanul, Macao, Oman, Kuweit, Bahrain și Emiratele Arabe Unite.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 septembrie 2024 — eGate pentru toate cele 27 de state membre ale UE" },
      {
        p: `Din 23 septembrie 2024, cetățenii tuturor celor 27 de state membre ale Uniunii Europene — inclusiv ai României — care dețin un pașaport biometric pot folosi porțile eGate din Noua Zeelandă atât la intrare, cât și la ieșire.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 mai 2024 — Vârsta minimă pentru folosirea porților eGate a scăzut de la 12 la ${F.egateMinAge} ani` },
      {
        p: `Autoritatea vamală a redus vârsta minimă pentru folosirea porților eGate de la 12 la ${F.egateMinAge} ani și a deschis porțile pentru încă șase țări.`,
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
