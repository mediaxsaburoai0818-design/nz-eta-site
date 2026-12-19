import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Pagini practice în limba română pentru perioada de după sosire (corespund paginilor din data/pages-practical.ts; structura după de-practical.ts).
 * - Fără fapte care nu apar în versiunea engleză sau în fișa de fapte.
 * - Ședere: cu pașaport românesc 3 luni (6 luni doar pentru pașapoartele britanice).
 * - România figurează pe lista eGate (nzeta-eligibility.md).
 * - Dacă permisul de conducere românesc contează drept „în limba engleză” nu este confirmat — nu afirmăm.
 * - Cifrele vin din F.
 */
/* Paginile verificate pe sursele oficiale la 2026-10-12 (data de verificare afișată) */
const CHECKED = "12 octombrie 2026";
/* Paginile verificate la 2026-11-15 (aeroporturi-noua-zeelanda / transport-public = engleză major-airports / public-transport) */
const CHECKED_NOV = "15 noiembrie 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "sosirea-in-noua-zeelanda",
    enSlug: "arriving-in-new-zealand",
    nav: "Sosirea în Noua Zeelandă",
    title: "Sosirea în Noua Zeelandă: ghidul practic de după NZeTA",
    description:
      "NZeTA vă permite să vă îmbarcați. Ce contează după aceea: eGate, biosecuritate, bani, condus, telefon, sănătate și sărbători legale.",
    related: ["declaratia-de-sosire", "biosecuritate", "egate-noua-zeelanda"],
    blocks: [
      {
        p: `NZeTA stabilește doar dacă aveți voie să vă îmbarcați în avion. După aterizare se aplică alte reguli — de la controlul la frontieră și biosecuritate până la condus, bani și asistență medicală. Fiecare dintre paginile de mai jos a fost verificată pe baza informațiilor autorității neozeelandeze competente.`,
      },
      { h2: "La frontieră" },
      {
        links: [
          { href: "/ro/declaratia-de-sosire/", label: "Declarația de sosire (NZTD)" },
          { href: "/ro/egate-noua-zeelanda/", label: "eGate la sosire" },
          { href: "/ro/biosecuritate/", label: "Biosecuritate" },
          { href: "/ro/limite-vamale/", label: "Limite vamale" },
          { href: "/ro/medicamente/", label: "Medicamente în bagaj" },
        ],
      },
      { h2: "Pe durata șederii" },
      {
        links: [
          { href: "/ro/lichide-bagaj-de-mana/", label: "Lichide în bagajul de mână" },
          { href: "/ro/bani-si-bacsis-nzeta/", label: "Bani, carduri și bacșiș" },
          { href: "/ro/fara-rambursare-gst/", label: "Fără rambursare GST" },
          { href: "/ro/telefon-si-cartela-sim/", label: "Telefon și cartelă SIM" },
          { href: "/ro/prize-si-curent/", label: "Prize și curent electric" },
          { href: "/ro/sarbatori-legale/", label: "Sărbători legale 2026–2027" },
          { href: "/ro/urgente-si-siguranta/", label: "Urgențe și siguranță" },
          { href: "/ro/asistenta-medicala/", label: "Sănătate și ACC" },
          { href: "/ro/condusul-in-noua-zeelanda/", label: "Condusul în Noua Zeelandă" },
          { href: "/ro/fumat-si-alcool/", label: "Fumat, vaping și alcool" },
          { href: "/ro/aeroporturi-noua-zeelanda/", label: "Aeroporturi internaționale" },
          { href: "/ro/transport-public/", label: "Transport public" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-noua-zeelanda",
    enSlug: "egate-new-zealand",
    nav: "eGate la sosire",
    title: `eGate în Noua Zeelandă: de la ${F.egateMinAge} ani, inclusiv cu pașaport românesc`,
    description: `eGate în Auckland, Wellington, Christchurch și Queenstown: pașapoarte electronice din ${F.egateCountries} de țări și teritorii, de la ${F.egateMinAge} ani. NZTD rămâne obligatorie.`,
    related: ["declaratia-de-sosire", "biosecuritate", "lichide-bagaj-de-mana"],
    blocks: [
      {
        p: `Serviciul vamal neozeelandez (New Zealand Customs) operează porți automate eGate în patru aeroporturi — Auckland, Wellington, Christchurch și Queenstown —, atât la intrarea, cât și la ieșirea din țară. Poarta citește pașaportul electronic și compară biometric fața dumneavoastră cu fotografia din pașaport.`,
      },
      { h2: "Cine poate folosi eGate" },
      {
        ul: [
          `Trebuie să aveți cel puțin ${F.egateMinAge} ani.`,
          `Aveți nevoie de un pașaport electronic (cu simbolul cipului pe copertă) emis de una dintre cele ${F.egateCountries} de țări și teritorii admise.`,
          `România figurează pe listă — la fel ca toate celelalte state membre ale UE, Regatul Unit, Irlanda, Statele Unite, Canada, Australia, Japonia și Coreea de Sud.`,
          `Familiile cu copii sub 10 ani sunt îndrumate către un ghișeu deservit de ofițeri de frontieră.`,
        ],
      },
      {
        note: `NZeTA și eGate sunt două lucruri diferite. NZeTA vă permite să vă îmbarcați în avion; eGate este doar modul în care vi se verifică pașaportul la sosire. Una nu decurge din cealaltă.`,
      },
      { h2: "Declarația de sosire rămâne obligatorie" },
      {
        p: `Toți cei care sosesc trebuie să completeze New Zealand Traveller Declaration (NZTD) înainte de controlul pașapoartelor — inclusiv cei care folosesc eGate. Declarația este gratuită. Ea este legată de pașaportul dumneavoastră și se verifică automat atunci când îl scanați la poartă, așa că nu trebuie să tipăriți nimic.`,
      },
      { h2: "La poartă" },
      {
        ul: [
          `Țineți pașaportul pregătit pentru scanare.`,
          `Scoateți pălăriile, eșarfele sau voalurile care acoperă o parte a feței.`,
          `Puteți rămâne cu ochelarii, dacă îi purtați și în fotografia din pașaport și rama este subțire.`,
          `La plecare, țineți pregătite pașaportul și cartea de îmbarcare.`,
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
          label: "New Zealand Customs Service — încă unsprezece țări și teritorii admise la eGate (oct. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Pot folosi eGate călătorii cu pașaport românesc?",
        a: `Da. România figurează pe lista eGate a serviciului vamal neozeelandez — cu condiția să aveți un pașaport electronic și cel puțin ${F.egateMinAge} ani.`,
      },
      {
        q: "Am nevoie de declarația de sosire dacă folosesc eGate?",
        a: "Da. Toți călătorii trebuie să completeze NZTD înainte de controlul pașapoartelor. eGate o verifică automat atunci când vă scanați pașaportul.",
      },
      {
        q: "Copilul meu de opt ani poate folosi eGate?",
        a: `Nu. Vârsta minimă este de ${F.egateMinAge} ani, iar familiile cu copii sub 10 ani sunt îndrumate către un ghișeu deservit de ofițeri de frontieră.`,
      },
    ],
  },

  /* ── Lichide ── */
  {
    slug: "lichide-bagaj-de-mana",
    enSlug: "airport-security-liquids",
    nav: "Lichide în bagajul de mână",
    title: `Lichide în bagajul de mână în Noua Zeelandă: ${F.liquidsContainerMl} ml, doar pe zborurile internaționale`,
    description: `Zboruri internaționale din Noua Zeelandă: lichide în bagajul de mână în recipiente de cel mult ${F.liquidsContainerMl} ml, o pungă de ${F.liquidsBagLitres} litru. Zboruri interne: fără limită.`,
    related: ["tranzit-auckland", "egate-noua-zeelanda", "biosecuritate"],
    blocks: [
      {
        p: `Controlul de securitate în aeroporturile neozeelandeze este efectuat de Aviation Security Service (AvSec). Regulile sale privind pulberile, lichidele, aerosolii și gelurile se aplică bagajului de mână pe zborurile internaționale — nu și zborurilor interne sau bagajului de cală.`,
      },
      { h2: "Zboruri internaționale: limitele" },
      {
        ul: [
          `Fiecare recipient poate avea cel mult ${F.liquidsContainerMl} ml — contează capacitatea recipientului, nu cât a mai rămas în el.`,
          `Toate recipientele trebuie să încapă într-o pungă de plastic resigilabilă de ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (aproximativ ${F.liquidsBagLitres} litru).`,
          `Dacă pe un recipient sunt indicați atât mililitri, cât și grame, contează mililitrii.`,
          `Spray-urile trebuie să aibă capacul pus sau un sistem de blocare.`,
          `Tot ce depășește aceste limite se pune în bagajul de cală.`,
        ],
      },
      { h2: "Limită separată pentru pulberi" },
      {
        p: `Noua Zeelandă limitează și pulberile anorganice (de exemplu, unele produse cosmetice sau sărurile de baie) la ${F.powdersMl} ml, respectiv ${F.powdersMl} g de persoană — cam cât o doză de băutură. Pulberile nu trebuie puse în punga de plastic.`,
      },
      { h2: "Excepții" },
      {
        ul: [
          `Medicamentele eliberate pe bază de rețetă de care aveți nevoie în timpul zborului: în ambalajul original, emise pe numele dumneavoastră (ca în documentul de călătorie), cu dovadă de la medic dacă necesitatea nu este evidentă.`,
          `Mâncare, băuturi, formulă de lapte pentru sugari, lapte și piure pentru un copil mic, într-o cantitate potrivită pentru zbor.`,
          `Produse dietetice speciale, cu dovadă de la medic.`,
          `Produsele duty-free cumpărate în Noua Zeelandă după controlul de securitate.`,
        ],
      },
      {
        note: `Alimentele congelate contează totuși drept lichid dacă la temperatura camerei sunt lichide sau tartinabile. Dacă itinerarul trece prin alte țări, AvSec recomandă să verificați regulile fiecărui aeroport de pe traseu — inclusiv pentru produsele duty-free cumpărate în Noua Zeelandă.`,
      },
      { h2: "Zboruri interne" },
      {
        p: `Pe zborurile din interiorul Noii Zeelande nu există nicio restricție pentru lichide, iar medicamentele pot fi luate fără limitare. Unele zboruri regionale cu aeronave de sub 90 de locuri nu au deloc control de securitate.`,
      },
      {
        p: `AvSec recomandă să ajungeți la aeroport cu 90 de minute înainte de un zbor intern și cu trei ore înainte de un zbor internațional.`,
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
        q: "Există o limită pentru lichide pe zborurile interne din Noua Zeelandă?",
        a: "Nu. Limitele AvSec se aplică doar bagajului de mână pe zborurile internaționale.",
      },
      {
        q: "Pot trece cu lapte pentru bebeluș prin control?",
        a: "Da. Formula de lapte pentru sugari, laptele, piureul și băuturile pentru un copil mic sunt permise peste limite, într-o cantitate potrivită pentru zbor.",
      },
      {
        q: "Contează o sticlă de 200 ml pe jumătate goală?",
        a: `Nu va fi acceptată. Decisivă este capacitatea recipientului — orice recipient de peste ${F.liquidsContainerMl} ml este respins, chiar dacă în el a rămas mai puțin.`,
      },
    ],
  },

  /* ── Bani ── */
  {
    slug: "bani-si-bacsis-nzeta",
    enSlug: "money-and-tipping",
    nav: "Bani, carduri și bacșiș",
    title: "Bani în Noua Zeelandă: numerar, carduri, GST și bacșiș",
    description: `Se plătește în dolari neozeelandezi. Prețurile includ GST de ${F.gstRate} sau o menționează, bacșișul nu este obișnuit, numerarul de la ${F.customsCashThreshold} se declară.`,
    related: ["fara-rambursare-gst", "cost", "declaratia-de-sosire"],
    blocks: [
      {
        p: `Moneda este dolarul neozeelandez (NZD). Visa și Mastercard sunt acceptate cel mai des, iar multe magazine din orașele mari acceptă Apple Pay. Cecurile de călătorie nu mai sunt acceptate.`,
      },
      { h2: "Bancnote, monede și rotunjire" },
      {
        ul: [
          `Bancnote: 5, 10, 20, 50 și 100 de dolari.`,
          `Monede: 10, 20 și 50 de cenți, 1 și 2 dolari — nu există monede de 1, 2 sau 5 cenți.`,
          `La plata în numerar se rotunjește: majoritatea magazinelor rotunjesc în jos sumele care se termină în 1–4 cenți și în sus pe cele care se termină în 6–9 cenți. Ce se întâmplă cu 5 cenți decide magazinul.`,
        ],
      },
      { h2: `GST este de ${F.gstRate}` },
      {
        p: `Bunurile și serviciile sunt supuse unei taxe Goods and Services Tax (GST) de ${F.gstRate}. Potrivit Commerce Commission, prețurile trebuie să includă GST sau să precizeze clar că nu o includ. Prețul de pe raft vă puteți aștepta, în mod rezonabil, să îl regăsiți și la casă. O mențiune scrisă cu litere mici că se adaugă GST nu este, de regulă, suficientă.`,
      },
      {
        note: `Vizitatorii nu pot recupera GST la plecare. Cine vrea să o evite la o achiziție mai mare trebuie să rezolve acest lucru în momentul cumpărării — vedeți pagina despre rambursarea GST.`,
      },
      { h2: "Suprataxe la plata cu cardul" },
      {
        p: `Unele magazine percep o suprataxă pentru plata cu cardul. În acest caz, ea trebuie afișată clar — pe un anunț lângă terminal sau în coșul de cumpărături online. De la comercianți se așteaptă să ofere cel puțin o metodă de plată fără suprataxă; în magazin, aceasta înseamnă de obicei să introduceți sau să glisați cardul de debit, în loc să plătiți contactless.`,
      },
      { h2: "Bacșiș" },
      {
        p: `Bacșișul nu este obligatoriu în Noua Zeelandă, nici în restaurante și baruri. Hotelurile și restaurantele nu adaugă taxă de serviciu pe notă. Un bacșiș pentru un serviciu bun este în întregime decizia dumneavoastră.`,
      },
      { h2: `Numerar de la ${F.customsCashThreshold}` },
      {
        p: `Numerarul de ${F.customsCashThreshold} sau mai mult (ori echivalentul în valută) trebuie declarat la vamă — la intrare și la ieșire. La plecare, declararea se face printr-un Border Cash Report, pe hârtie sau online, în cele 72 de ore dinaintea călătoriei.`,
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
        q: "Se lasă bacșiș în Noua Zeelandă?",
        a: "Nu se așteaptă. Potrivit Tourism New Zealand, bacșișul nu este obligatoriu nici în restaurante și baruri, iar pe notă nu apare taxă de serviciu.",
      },
      {
        q: "Prețurile sunt afișate cu taxe incluse?",
        a: `De regulă, da. Prețurile trebuie să includă GST de ${F.gstRate} sau să precizeze clar că nu o includ.`,
      },
      {
        q: "Cât numerar pot aduce în Noua Zeelandă?",
        a: `Nu există o limită maximă, dar sumele de ${F.customsCashThreshold} sau mai mult (ori echivalentul în valută) trebuie declarate la vamă, la intrare și la ieșire.`,
      },
    ],
  },

  /* ── Rambursare GST ── */
  {
    slug: "fara-rambursare-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Fără rambursare GST",
    title: "Rambursarea GST pentru turiști în Noua Zeelandă? Nu există — ce puteți face în schimb",
    description: `Noua Zeelandă nu rambursează GST vizitatorilor. Cei ${F.gstRate} pot fi evitați doar la cumpărare: duty-free, expediere în străinătate sau ridicare în zona airside.`,
    related: ["bani-si-bacsis-nzeta", "lichide-bagaj-de-mana", "declaratia-de-sosire"],
    blocks: [
      {
        p: `Multe țări rambursează taxa pe vânzări vizitatorilor care pleacă. Noua Zeelandă nu. Serviciul vamal neozeelandez o spune fără echivoc: pentru bunurile cumpărate în Noua Zeelandă nu există rambursare a GST. În aeroport nu există un ghișeu de rambursare și nici un formular pentru mai târziu.`,
      },
      { h2: "Cum cumpărați fără GST" },
      {
        p: `GST poate fi evitată numai dacă rezolvați acest lucru încă de la cumpărare. Vama indică trei posibilități:`,
      },
      {
        ul: [
          `Cumpărați dintr-un magazin duty-free.`,
          `Cereți comerciantului să expedieze marfa în străinătate.`,
          `Cereți comerciantului să livreze marfa în zona securizată — de exemplu, la un punct de ridicare din terminalul internațional, după vamă și controlul de securitate —, de unde o ridicați la plecare.`,
        ],
      },
      {
        p: `Autoritatea fiscală Inland Revenue tratează aceste vânzări ca fiind scutite de GST (zero-rated): comerciantul expediază marfa în străinătate sau o trimite la aeroport, unde o ridicați la plecare. Întrebați înainte de plată dacă magazinul oferă această variantă — nu toți comercianții o oferă.`,
      },
      {
        note: `Bunurile cumpărate astfel părăsesc Noua Zeelandă odată cu dumneavoastră sau sunt trimise în străinătate. În țara de origine se pot aplica atunci taxe vamale sau impozite, în funcție de limitele de scutire de acolo.`,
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
        q: "Pot recupera GST la aeroportul din Auckland?",
        a: "Nu. Noua Zeelandă nu are o procedură de rambursare a GST pentru vizitatori. GST poate fi evitată doar la cumpărare — prin magazinele duty-free, prin expedierea de către comerciant sau prin livrarea în zona securizată.",
      },
      {
        q: "Prețul din magazinul duty-free este deja fără GST?",
        a: "Vânzările magazinelor duty-free către călătorii internaționali care pleacă sunt scutite de GST (zero-rated) — de aceea acolo se vinde fără GST.",
      },
    ],
  },

  /* ── Telefon ── */
  {
    slug: "telefon-si-cartela-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Telefon și cartelă SIM",
    title: "Telefonul în Noua Zeelandă: cartelă SIM, acoperire și Wi-Fi",
    description: `Pentru rețeaua locală aveți nevoie de o cartelă SIM neozeelandeză. Acoperire bună în orașe, goluri la țară. ${F.emergencyNumber} este gratuit și fără credit.`,
    related: ["urgente-si-siguranta", "condusul-in-noua-zeelanda", "prize-si-curent"],
    blocks: [
      {
        p: `Recomandarea Tourism New Zealand este simplă: cine vrea să folosească un telefon străin pentru apeluri și date mobile în rețeaua neozeelandeză își cumpără o cartelă SIM de la unul dintre operatorii locali — se recomandă un abonament preplătit.`,
      },
      { h2: "Înainte de cumpărare" },
      {
        ul: [
          `Dacă preferați să folosiți roamingul cu cartela SIM românească, întrebați-vă operatorul înainte de călătorie cât costă — tarifele de roaming le stabilește el, nu Noua Zeelandă.`,
          `Pachetele preplătite diferă mai ales prin volumul de date; comparați ofertele direct pe site-urile operatorilor.`,
        ],
      },
      { h2: "Acoperire" },
      {
        p: `Orașele și localitățile mai mari au o acoperire mobilă bună, iar 5G este disponibil. În afara lor, acoperirea variază mult. În unele zone rurale și izolate nu există semnal deloc. În zonele sălbatice nu vă bazați pe faptul că veți putea chema ajutor cu telefonul.`,
      },
      { h2: "Wi-Fi gratuit" },
      {
        p: `Aeroporturile mari și unele aeroporturi regionale oferă Wi-Fi gratuit în terminale, la fel ca bibliotecile publice din întreaga țară.`,
      },
      { h2: "Apeluri de urgență" },
      {
        p: `Apelurile la ${F.emergencyNumber} sunt gratuite și funcționează de pe mobil chiar și fără credit. Cine formează 112 de pe un telefon mobil în Noua Zeelandă este conectat tot la ${F.emergencyNumber}.`,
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
        q: "Funcționează 112 în Noua Zeelandă?",
        a: `Da. Potrivit poliției neozeelandeze, un apel la 112 de pe un telefon mobil din Noua Zeelandă este redirecționat către ${F.emergencyNumber}.`,
      },
      {
        q: "Am semnal pe traseele de drumeție?",
        a: "Adesea, nu. În unele zone rurale și izolate nu există acoperire. În zonele sălbatice luați cu dumneavoastră un dispozitiv de localizare în caz de urgență (Personal Locator Beacon), în loc să vă bazați pe telefon.",
      },
    ],
  },

  /* ── Prize ── */
  {
    slug: "prize-si-curent",
    enSlug: "power-plugs",
    nav: "Prize și curent electric",
    title: `Prizele din Noua Zeelandă: tip I, ${F.voltage} ${F.frequency} — este nevoie de adaptor`,
    description: `Noua Zeelandă folosește ștechere de tip I cu doi pini plați înclinați, rețea de ${F.voltage}, ${F.frequency}. Ștecherele folosite în România au nevoie de adaptor.`,
    related: ["telefon-si-cartela-sim", "bani-si-bacsis-nzeta", "ce-este-nzeta"],
    blocks: [
      {
        p: `În Noua Zeelandă se folosește ștecherul de tip I — același ca în Australia și în multe insule din Pacific. Are trei pini plați: doi înclinați ca un V întors și unul vertical dedesubt. Tensiunea rețelei este de ${F.voltage} la ${F.frequency}.`,
      },
      { h2: "Adaptor sau transformator de tensiune?" },
      {
        ul: [
          `Un adaptor schimbă doar forma ștecherului. Aveți nevoie de el dacă aparatul nu are deja un ștecher de tip I — ștecherele europene, inclusiv cele folosite în România (tip C/F), nu se potrivesc în prizele neozeelandeze.`,
          `Un transformator de tensiune modifică tensiunea. Aveți nevoie de el numai dacă aparatul nu este proiectat pentru tensiunea din Noua Zeelandă.`,
          `Uitați-vă pe eticheta aparatului sau a încărcătorului: Tourism New Zealand recomandă să verificați dacă scrie clar că poate funcționa în siguranță până la 240 de volți.`,
          `Dacă nu — de exemplu, la unele aparate făcute pentru țări cu tensiune mai mică, precum SUA, Canada sau Japonia —, aveți nevoie și de un transformator de tensiune.`,
        ],
      },
      {
        note: `În multe băi de hotel și motel există o priză de 110 V. Ea este destinată exclusiv aparatelor electrice de ras (proiectată pentru 20 de wați) — nu conectați nimic altceva la ea.`,
      },
      {
        p: `Aparatele electrice vândute în Noua Zeelandă trebuie să fie proiectate pentru rețeaua obișnuită de ${F.voltage} ${F.frequency} și marcate corespunzător.`,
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
        q: "Se potrivesc ștecherele din România în Noua Zeelandă?",
        a: "Nu. Ștecherele europene, inclusiv cele din România (tip C/F), au nevoie de un adaptor pentru prizele neozeelandeze de tip I.",
      },
      {
        q: "Funcționează un ștecher australian în Noua Zeelandă?",
        a: "Da. Ambele țări folosesc ștecherul de tip I.",
      },
    ],
  },

  /* ── Sărbători legale ── */
  {
    slug: "sarbatori-legale",
    enSlug: "public-holidays",
    nav: "Sărbători legale 2026–2027",
    title: "Sărbătorile legale din Noua Zeelandă în 2026 și 2027 (și când se închid magazinele)",
    description:
      "Sărbătorile legale oficiale din Noua Zeelandă în 2026 și 2027, zilele regionale Anniversary Day și cele trei zile și jumătate în care aproape toate magazinele sunt închise.",
    related: ["durata-sederii", "bani-si-bacsis-nzeta", "condusul-in-noua-zeelanda"],
    blocks: [
      {
        p: `Datele de mai jos sunt sărbătorile legale publicate de Employment New Zealand. Dacă o sărbătoare cade în weekend, ea este adesea mutată în lunea următoare („Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Anul Nou (New Year's Day) — joi, 1 ianuarie; ziua de după Anul Nou — vineri, 2 ianuarie`,
          `Waitangi Day — vineri, 6 februarie`,
          `Vinerea Mare (Good Friday) — 3 aprilie; a doua zi de Paște (Easter Monday) — 6 aprilie`,
          `Anzac Day — sâmbătă, 25 aprilie (pentru majoritatea angajaților, luni, 27 aprilie)`,
          `King's Birthday (ziua de naștere a regelui) — luni, 1 iunie`,
          `Matariki — vineri, 10 iulie`,
          `Labour Day — luni, 26 octombrie`,
          `Crăciunul (Christmas Day) — vineri, 25 decembrie; Boxing Day — sâmbătă, 26 decembrie (pentru majoritatea angajaților, luni, 28 decembrie)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Anul Nou — vineri, 1 ianuarie; ziua de după Anul Nou — sâmbătă, 2 ianuarie (luni, 4 ianuarie)`,
          `Waitangi Day — sâmbătă, 6 februarie (luni, 8 februarie)`,
          `Vinerea Mare — 26 martie; a doua zi de Paște — 29 martie`,
          `Anzac Day — duminică, 25 aprilie (luni, 26 aprilie)`,
          `King's Birthday — luni, 7 iunie`,
          `Matariki — vineri, 25 iunie`,
          `Labour Day — luni, 25 octombrie`,
          `Crăciunul — sâmbătă, 25 decembrie (luni, 27 decembrie); Boxing Day — duminică, 26 decembrie (marți, 28 decembrie)`,
        ],
      },
      {
        note: `În tabelul Employment New Zealand pentru 2027, Anzac Day apare ca „Saturday 25 April”. Însă 25 aprilie 2027 este o duminică; ziua liberă de luni, 26 aprilie, nu este afectată.`,
      },
      { h2: "Zilele regionale Anniversary Day" },
      {
        p: `Fiecare regiune are, în plus, propria zi aniversară (Anniversary Day), de obicei în lunea cea mai apropiată de data istorică. Exemple:`,
      },
      {
        ul: [
          `Wellington — luni, 19 ianuarie 2026 / luni, 25 ianuarie 2027`,
          `Auckland — luni, 26 ianuarie 2026 / luni, 1 februarie 2027`,
          `Otago — luni, 23 martie 2026 / luni, 22 martie 2027`,
          `Canterbury — vineri, 13 noiembrie 2026 / vineri, 12 noiembrie 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand precizează că lista regională poate conține erori și că administrația locală (council) este sursa cea mai sigură.`,
      },
      { h2: "Când sunt închise aproape toate magazinele" },
      {
        ul: [
          `Crăciunul (25 decembrie)`,
          `Vinerea Mare`,
          `Duminica Paștelui (nu este sărbătoare legală, dar magazinele sunt închise — unele councils permit deschiderea la nivel local)`,
          `Anzac Day până la ora 13:00`,
        ],
      },
      {
        p: `În aceste zile, unele magazine pot fi totuși deschise, de exemplu cele care vând alimente și băuturi sau mâncare gata de consum. Anumite localități turistice, precum Queenstown și Taupō, au regimuri de excepție.`,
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
        q: "Când este Matariki?",
        a: "Vineri, 10 iulie 2026, și vineri, 25 iunie 2027.",
      },
      {
        q: "Sunt deschise magazinele din Noua Zeelandă de Crăciun?",
        a: "Aproape toate magazinele trebuie să fie închise de Crăciun (25 decembrie), în Vinerea Mare, în Duminica Paștelui și în dimineața de Anzac Day. Există excepții, de exemplu pentru alimente și băuturi, precum și în unele localități turistice.",
      },
    ],
  },

  /* ── Urgențe ── */
  {
    slug: "urgente-si-siguranta",
    enSlug: "emergency-and-safety",
    nav: "Urgențe și siguranță",
    title: `Numerele de urgență din Noua Zeelandă: ${F.emergencyNumber}, ${F.policeNonEmergency} și siguranța în aer liber`,
    description: `${F.emergencyNumber} pentru poliție, pompieri și ambulanță, ${F.policeNonEmergency} pentru poliție în situații care nu sunt urgențe. Ce faceți la cutremur, tsunami și înainte de o drumeție.`,
    related: ["asistenta-medicala", "telefon-si-cartela-sim", "condusul-in-noua-zeelanda"],
    blocks: [
      { h2: "Numere importante" },
      {
        ul: [
          `${F.emergencyNumber} — poliție, pompieri sau ambulanță. Gratuit, funcționează și de pe mobil fără credit. Apelul la 112 de pe mobil este redirecționat tot către ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — poliția, atunci când nu este o urgență, non-stop (sau sesizare online).`,
          `${F.roadIncidentMobile} — incidente rutiere urgente, dar care nu pun viața în pericol, gratuit de pe mobil (nu de pe telefonul fix).`,
          `Healthline ${F.healthline} — consiliere medicală gratuită non-stop, cu interpreți.`,
        ],
      },
      {
        p: `Dacă nu sunteți sigur că este o urgență reală și sunteți îngrijorat, poliția neozeelandeză recomandă: sunați la ${F.emergencyNumber} și întrebați dispeceratul.`,
      },
      { h2: "Cutremur: Drop, Cover, Hold" },
      {
        p: `Întreaga Noua Zeelandă este expusă cutremurelor. Când pământul se cutremură: lăsați-vă pe mâini și genunchi, protejați-vă capul și gâtul (sub o masă solidă, dacă se află la doar câțiva pași) și țineți-vă bine până se oprește cutremurul. Nu fugiți afară și nu vă așezați într-un cadru de ușă.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Orice porțiune de coastă poate fi afectată. Dacă vă aflați aproape de coastă și un cutremur durează mai mult de un minut sau vă este greu să stați în picioare, mergeți imediat pe un teren mai înalt sau cât mai departe în interiorul uscatului — de preferință pe jos sau cu bicicleta. Nu așteptați o avertizare oficială și nu mergeți niciodată să priviți un tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Autoritățile pot trimite avertizări pe telefoanele mobile dintr-o zonă afectată. Mesajul vine cu un semnal sonor puternic; întrerupeți ce faceți și urmați instrucțiunile. Nu este nevoie de înregistrare. Majoritatea telefoanelor cumpărate după 2017 pot primi aceste avertizări.`,
      },
      { h2: "Înainte de o drumeție" },
      {
        ul: [
          `Alegeți un traseu potrivit condiției fizice și experienței dumneavoastră și verificați vremea — la munte se schimbă repede.`,
          `Luați haine groase și mâncare suplimentară.`,
          `Lăsați planurile la o persoană de încredere, împreună cu momentul în care trebuie să dea alarma dacă nu v-ați întors.`,
          `Luați cu dumneavoastră un mijloc de a chema ajutor. Acoperirea mobilă are goluri; un dispozitiv de localizare în caz de urgență (Personal Locator Beacon, PLB) funcționează și acolo unde telefoanele nu au semnal. PLB-urile pot fi închiriate, printre altele în mai multe centre de vizitatori ale Department of Conservation.`,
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
        q: "Care este numărul de urgență în Noua Zeelandă?",
        a: `${F.emergencyNumber}. Este valabil pentru poliție, pompieri și ambulanță, este gratuit și funcționează de pe mobil chiar și fără credit. Apelul la 112 de pe mobil este redirecționat către ${F.emergencyNumber}.`,
      },
      {
        q: "Ce fac dacă simt un cutremur puternic pe plajă?",
        a: "Drop, Cover, Hold până se oprește cutremurul — apoi imediat spre un teren mai înalt sau spre interiorul uscatului. Un cutremur lung sau puternic este el însuși avertizarea de tsunami.",
      },
    ],
  },

  /* ── Sănătate ── */
  {
    slug: "asistenta-medicala",
    enSlug: "healthcare-for-visitors",
    nav: "Sănătate și ACC",
    title: "Asistența medicală în Noua Zeelandă pentru vizitatori: ACC, costuri, asigurare",
    description:
      "ACC poate acoperi rănile vizitatorilor cauzate de accidente, dar nu și bolile. Acorduri există doar cu Regatul Unit și Australia, nu și cu România.",
    related: ["urgente-si-siguranta", "telefon-si-cartela-sim", "durata-sederii"],
    blocks: [
      {
        p: `Sistemul public de sănătate din Noua Zeelandă nu este gratuit pentru majoritatea vizitatorilor. Cât plătiți depinde de două întrebări separate: dacă ați fost rănit într-un accident și dacă aveți dreptul la asistență finanțată din fonduri publice.`,
      },
      { h2: "Accidente: ACC" },
      {
        p: `Noua Zeelandă are o asigurare pentru accidente care nu ține cont de vină, administrată de Accident Compensation Corporation (ACC). Ea poate acoperi tratamentul rănilor cauzate de accidente indiferent de statutul de rezidență — deci și în cazul vizitatorilor. Dacă se depune o cerere decide medicul sau spitalul; completați formularul de cerere în timpul tratamentului, iar ACC trebuie să accepte cererea înainte de a plăti.`,
      },
      {
        note: `ACC se aplică rănilor cauzate de accidente. Nu este o asigurare de sănătate: boala nu este un accident și nici în cazul rănilor ACC nu acoperă totul. Potrivit guvernului, este posibil să trebuiască să suportați o parte din costuri.`,
      },
      { h2: "Boală: de regulă plătiți singur" },
      {
        p: `Vizitatorii fără drept la asistență finanțată din fonduri publice pot folosi totuși serviciile publice, dar de obicei trebuie să le plătească. Cabinetele de medicină de familie (GP) sunt firme private, își stabilesc singure tarifele și percep de la pacienții neînscriși de obicei un tarif mai mare („casual rate”). Se pot înscrie doar persoanele cu drept la asistență finanțată din fonduri publice. Întrebați de preț înainte de programare.`,
      },
      { h2: "Acorduri doar cu Regatul Unit și Australia" },
      {
        ul: [
          `Regatul Unit: cetățenii britanici cu reședința obișnuită în Regatul Unit primesc tratament prompt pentru afecțiunile apărute sau agravate după sosire, în aceleași condiții ca neozeelandezii. Rezidenții permanenți din Regatul Unit care nu sunt cetățeni britanici nu sunt acoperiți.`,
          `Australia: australienii aflați în vizită temporară primesc tratamentul imediat necesar, inclusiv spitalizare și medicamente subvenționate — dar nu și consultații subvenționate la medicul de familie sau transport gratuit cu ambulanța.`,
          `Cu nicio altă țară nu există un acord — nici cu România.`,
        ],
      },
      {
        p: `Health New Zealand precizează că niciunul dintre cele două acorduri nu acoperă totul și că de la 1 decembrie 2026 se schimbă cine are dreptul la servicii de sănătate finanțate din fonduri publice.`,
      },
      { h2: "Asigurarea de călătorie" },
      {
        p: `Guvernul neozeelandez recomandă insistent vizitatorilor o asigurare de călătorie completă, cu acoperire medicală integrală — mai ales dacă nu aveți dreptul la asistență finanțată din fonduri publice. Deoarece nu există un acord cu România, acest lucru îi privește direct pe călătorii cu pașaport românesc.`,
      },
      { h2: "Unde găsiți ajutor" },
      {
        ul: [
          `Urgență: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — consiliere gratuită non-stop, interpreți disponibili. Vă poate indica și un cabinet de gardă sau o farmacie.`,
          `Intervențiile ambulanței sunt gratuite în regiunea Wellington; în alte părți, St John percepe taxe pentru unele intervenții.`,
          `În localitățile mai mari există farmacii cu program de gardă.`,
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
        q: "ACC plătește și pentru turiști?",
        a: "ACC poate acoperi tratamentul rănilor cauzate de accidente indiferent de statutul de rezidență, din momentul în care acceptă cererea. ACC nu acoperă bolile, iar o parte din costuri este posibil să trebuiască să o plătiți singur.",
      },
      {
        q: "Este tratamentul gratuit pentru vizitatorii din România?",
        a: "Nu. Noua Zeelandă are acorduri în domeniul sănătății doar cu Regatul Unit și Australia. Ceilalți vizitatori plătesc, de regulă, singuri — de aceea guvernul recomandă o asigurare de călătorie cu acoperire medicală integrală.",
      },
    ],
  },

  /* ── Condus ── */
  {
    slug: "condusul-in-noua-zeelanda",
    enSlug: "driving-in-new-zealand",
    nav: "Condusul în Noua Zeelandă",
    title: "Condusul în Noua Zeelandă cu permis străin: de ce au nevoie vizitatorii",
    description:
      "Circulație pe stânga, permisul mereu la dumneavoastră, dacă nu este în engleză și traducere sau IDP. Limite de alcoolemie și schimbarea din noiembrie 2026.",
    related: ["urgente-si-siguranta", "durata-sederii", "fumat-si-alcool", "telefon-si-cartela-sim"],
    blocks: [
      {
        p: `Vizitatorii pot conduce în Noua Zeelandă cu permisul de conducere străin, atât timp cât acesta este actual și valabil și nu vi s-a retras sau suspendat dreptul de a conduce în Noua Zeelandă. NZeTA nu are legătură cu acest lucru — nu înlocuiește permisul de conducere și nici nu îl restrânge.`,
      },
      { h2: "Cât timp este valabil un permis străin" },
      {
        ul: [
          `Până la 31 octombrie 2026: cu un permis străin pentru autoturism, până la 18 luni de la ultima intrare; cu permis pentru motocicletă sau camion, 12 luni.`,
          `De la 1 noiembrie 2026: pentru permisele de autoturism, termenul scade la 12 luni de la data ultimei intrări.`,
          `Dacă ați intrat în țară între 1 noiembrie 2024 și 31 octombrie 2026, pentru dumneavoastră rămâne valabil termenul de 18 luni.`,
        ],
      },
      {
        p: `Cu pașaport românesc puteți rămâne ca vizitator până la ${F.stayMonths} luni pentru fiecare intrare (cele ${F.stayUkMonths} luni sunt valabile doar pentru pașapoartele britanice). Aceste termene contează, așadar, doar dacă rămâneți mult mai mult cu o altă viză.`,
      },
      { h2: "Dacă permisul dumneavoastră nu este în limba engleză" },
      {
        p: `În acest caz aveți nevoie și de o traducere exactă în limba engleză sau de un permis de conducere internațional (IDP) — și întotdeauna de permisul original. Traducerea trebuie să provină de la un serviciu de traduceri aprobat de NZ Transport Agency (NZTA), de la o ambasadă, un consulat sau o High Commission ori de la autoritatea care v-a eliberat permisul. Un IDP eliberat în baza unei convenții ONU privind circulația rutieră este recunoscut ca traducere; pentru permisele de autoturism, el poate fi valabil sau expirat de cel mult șase luni.`,
      },
      {
        note: `Dacă permisul de conducere românesc contează drept „în limba engleză”, autoritățile neozeelandeze nu precizează în mod explicit. Regula spune doar atât: dacă nu este în engleză, trebuie însoțit de o traducere recunoscută sau de un IDP, împreună cu originalul. Dacă doriți să închiriați o mașină, NZTA recomandă să clarificați cu firma de închirieri, înainte de semnarea contractului, dacă permisul dumneavoastră este potrivit pentru vehiculul dorit. Vârsta minimă și celelalte condiții le stabilește fiecare firmă.`,
      },
      { h2: "Reguli care îi surprind adesea pe vizitatori" },
      {
        ul: [
          `Se circulă pe stânga — și la fiecare intersecție și la intrarea pe un drum păstrați partea stângă.`,
          `La semnul de stop, opriți complet, apoi lăsați să treacă tot traficul. În sensul giratoriu circulați în sensul acelor de ceasornic și acordați prioritate traficului din dreapta.`,
          `Pe podurile cu o singură bandă, săgeata roșie mică de pe indicator arată care sens trebuie să aștepte.`,
          `O linie galbenă continuă pe partea dumneavoastră a liniei mediane înseamnă interdicție de depășire.`,
          `Toți ocupanții vehiculului trebuie să poarte centura; copiii sub 7 ani au nevoie de un scaun auto omologat.`,
          `Folosirea telefonului ținut în mână în timpul condusului este interzisă — amendă de NZ$150 și 20 de puncte de penalizare.`,
          `Vitezele sunt indicate în km/h, pe indicatoare. Vehiculele de peste 3.500 kg sau cu remorcă (inclusiv rulote) pot circula cu cel mult 90 km/h, chiar și acolo unde sunt permiși 100.`,
        ],
      },
      { h2: "Alcool, droguri și viteză excesivă" },
      {
        ul: [
          `Șoferi de la 20 de ani în sus: limita este de 250 de micrograme de alcool pe litru de aer expirat (50 mg la 100 ml de sânge).`,
          `Șoferi sub 20 de ani: limita este zero.`,
          `Poliția poate efectua oricând teste de alcoolemie și teste salivare pentru droguri.`,
          `Amenzile pentru viteză excesivă variază de la NZ$30 (sub 10 km/h peste limită) la NZ$630 (până la 50 km/h peste limită); la peste 40 km/h peste limită riscați în plus suspendarea dreptului de a conduce pentru 28 de zile.`,
        ],
      },
      {
        p: `Dacă poliția vrea să vă oprească, vă urmează cu lumini roșii și albastre și cu sirena. Opriți cât mai curând în siguranță pe marginea drumului și așteptați în mașină. Incidentele rutiere urgente, dar care nu pun viața în pericol, le raportați de pe mobil la ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA publică broșura pentru vizitatori „Driving in New Zealand” în numeroase limbi, iar întregul New Zealand Road Code este disponibil online.`,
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
        q: "Pot conduce în Noua Zeelandă cu permisul meu românesc?",
        a: "Da, dacă este actual și valabil. Dacă nu este în limba engleză, aveți la dumneavoastră o traducere recunoscută în engleză sau un permis de conducere internațional, împreună cu originalul.",
      },
      {
        q: "Care este limita de alcoolemie în Noua Zeelandă?",
        a: "250 de micrograme pe litru de aer expirat (50 mg la 100 ml de sânge) pentru șoferii de la 20 de ani în sus, zero pentru șoferii sub 20 de ani.",
      },
      {
        q: "Pe ce parte a drumului se circulă?",
        a: "Pe stânga. Păstrați partea stângă la fiecare intersecție și la intrarea pe un drum.",
      },
    ],
  },

  /* ── Fumat și alcool ── */
  {
    slug: "fumat-si-alcool",
    enSlug: "smoking-and-alcohol",
    nav: "Fumat, vaping și alcool",
    title: "Fumat, vaping și alcool în Noua Zeelandă: regulile",
    description:
      "Alcool, tutun și țigări electronice de la 18 ani; ca act de identitate, vizitatorii folosesc pașaportul. Fumatul interzis în interiorul barurilor, plus interdicții locale privind alcoolul.",
    related: ["condusul-in-noua-zeelanda", "sarbatori-legale", "declaratia-de-sosire"],
    blocks: [
      { h2: "Cumpărarea de alcool: de la 18 ani, cu pașaportul" },
      {
        p: `Vârsta minimă legală pentru cumpărare este de 18 ani. Cine pare să aibă 25 de ani sau mai puțin poate fi rugat să prezinte o dovadă a vârstei. Sunt acceptate doar pașaportul, permisul de conducere neozeelandez sau Kiwi Access Card. Permisul de conducere străin nu figurează pe listă — așadar, luați pașaportul cu dumneavoastră dacă doriți să consumați alcool.`,
      },
      {
        ul: [
          `Barurile, pub-urile și cluburile trebuie să se închidă cel târziu la ora 4:00; supermarketurile și magazinele de băuturi alcoolice vând alcool între orele 7:00 și 23:00 (councils pot stabili alte ore).`,
          `Persoanele în stare de ebrietate nu pot fi servite și nu pot fi primite în localurile cu licență.`,
          `Cine folosește o dovadă falsă a vârstei riscă o amendă de NZ$250.`,
          `Persoanelor sub 18 ani li se poate da alcool doar de către părinți sau tutori ori cu acordul expres al acestora.`,
        ],
      },
      { h2: "Zone cu interdicție de consum de alcool" },
      {
        p: `În majoritatea orașelor există interdicții privind consumul de alcool în anumite locuri publice, de exemplu în centrul orașului sau în jurul stadioanelor. Cine bea acolo sau are asupra sa un recipient deschis riscă o amendă de NZ$250 sau arestarea — iar o zonă cu interdicție poate include și parcări, nu doar străzi și parcuri. Și consumul de alcool în mijloacele de transport public, inclusiv în taxiuri, poate atrage o amendă.`,
      },
      {
        p: `Fiecare council își stabilește singur zonele și orele. În Hamilton, de exemplu, consumul de alcool în public este interzis non-stop în centrul orașului, iar în toate celelalte locuri publice între orele 22:00 și 6:00. Consultați site-ul council-ului din orașul în care vă aflați.`,
      },
      { h2: "Fumat și vaping" },
      {
        ul: [
          `Fumatul și vapingul sunt interzise în orice moment în spațiile închise ale locurilor de muncă, ale localurilor cu licență și ale unor zone publice închise — barurile, restaurantele, cafenelele, cazinourile și cluburile sunt fără fum în interior din 2004.`,
          `Pe întreg terenul școlilor și al creșelor ambele sunt interzise, atât în interior, cât și în exterior.`,
          `Fumatul și vapingul în mașină în prezența copiilor sunt interzise.`,
          `Multe councils au parcuri, locuri de joacă sau evenimente fără fum.`,
          `Tutunul și produsele de vaping pot fi cumpărate doar de la 18 ani.`,
        ],
      },
      {
        p: `Țigările electronice de unică folosință nu mai pot fi vândute din 17 iunie 2025. Legea privind „generația fără fum”, care ar fi interzis vânzarea de tutun tuturor celor născuți după un anumit an, nu a intrat niciodată în vigoare; a fost abrogată în 2024, așa că vârsta minimă rămâne 18 ani.`,
      },
      { h2: "Ce aduceți cu dumneavoastră" },
      {
        p: `Călătorii de la ${F.customsAlcoholAgeMin} ani în sus pot introduce fără taxe până la ${F.customsWineBeerLitres} litri de vin sau bere, ${F.customsSpiritsBottles} sticle de băuturi spirtoase sau lichior (fiecare de cel mult 1,125 litri) și ${F.customsCigarettes} de țigări sau 50 g de produse din tutun. Ce depășește aceste cantități trebuie declarat.`,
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
        q: "De la ce vârstă se poate cumpăra alcool în Noua Zeelandă?",
        a: "Vârsta minimă legală pentru cumpărare este de 18 ani. Persoanelor sub 18 ani le pot da alcool doar părinții sau tutorii ori alte persoane cu acordul acestora.",
      },
      {
        q: "Pot folosi permisul de conducere românesc ca act de identitate în bar?",
        a: "Nu. Ca dovadă a vârstei sunt acceptate doar pașaportul, permisul de conducere neozeelandez sau Kiwi Access Card.",
      },
      {
        q: "Pot fuma pe terasa restaurantului?",
        a: "Legea interzice fumatul și vapingul în spații închise. Afară este permis prin lege, dar localul îl poate interzice și acolo, iar unele councils au zone exterioare fără fum.",
      },
    ],
  },

  /* ── Adăugate la 2026-11-15 (engleză major-airports / public-transport, verificate la 15 noiembrie 2026).
        Ca în versiunea engleză, nu descriem facilitățile aeroportului Auckland, SkyBus, tarifele AirportLink
        și tarifele din Christchurch și Queenstown (neconfirmate). ── */
  {
    slug: "aeroporturi-noua-zeelanda",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Aeroporturi internaționale",
    title: "Aeroporturile internaționale ale Noii Zeelande: Auckland, Wellington, Christchurch și Queenstown",
    description:
      "Cele patru aeroporturi cu eGate vamal, ce se întâmplă la sosire și cum ajungeți de la fiecare aeroport în oraș cu transportul public.",
    related: ["transport-public", "egate-noua-zeelanda", "declaratia-de-sosire", "biosecuritate"],
    blocks: [
      {
        p: `New Zealand Customs operează eGate în patru aeroporturi — Auckland, Wellington, Christchurch și Queenstown —, atât pentru călătorii care sosesc, cât și pentru cei care pleacă. Dintre acestea patru, doar Auckland preia pasageri în tranzit.`,
      },
      { h2: "La sosire" },
      {
        ul: [
          `Completați New Zealand Traveller Declaration (NZTD) înainte de a ajunge la controlul pașapoartelor. Potrivit vămii, declarația se verifică automat atunci când vă scanați pașaportul la eGate sau când un ofițer de frontieră vă controlează pașaportul; nu trebuie să tipăriți nimic.`,
          `Vama atrage atenția că procedurile vamale, ridicarea bagajelor și controlul de biosecuritate pot dura mai mult decât de obicei și că se formează adesea cozi.`,
          `Toate sosirile internaționale trec printr-o evaluare a riscului de biosecuritate.`,
        ],
      },
      { h2: "Porțile eGate sunt înlocuite până în septembrie 2027" },
      {
        p: `Vama înlocuiește porțile eGate la nivel național până în septembrie 2027 și atrage atenția că din acest motiv pot apărea timpi de așteptare mai lungi decât de obicei. Celor care pleacă din Noua Zeelandă în această perioadă, vama le recomandă insistent să își rezerve timp suplimentar pentru plecare și formalitățile vamale.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport este singurul aeroport prin care puteți tranzita Noua Zeelandă, iar pasagerii în tranzit trebuie să rămână în zona de tranzit. Transportul public dintre aeroport și oraș este operat de Auckland Transport: autobuzul portocaliu AirportLink pleacă de la terminalul internațional din stația A și de la terminalul intern din stația B. Traseele și modul de plată sunt explicate pe pagina noastră despre transportul public.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express circulă șapte zile pe săptămână între aeroportul Wellington și gara centrală (Wellington Railway Station).`,
          `Călătoria durează, în funcție de trafic, aproximativ 25–35 de minute.`,
          `Ieșiți din terminal la parter, prin ușa E, și urmați indicatoarele către Airport Express.`,
          `Potrivit Wellington Airport, puteți cumpăra carduri Snapper cu NZ$10 sau le puteți reîncărca la chioșcul Snapper de la parter, lângă ușa E (aproape de International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Autobuzele pleacă de la capătul nordic al International Arrivals, lângă hotelul Novotel (ieșire prin ușa 9).`,
          `Linia 3 circulă de la aeroport prin Avonhead și centrul orașului până la Sumner. Christchurch Airport o descrie ca o legătură regulată la fiecare 10 minute în timpul săptămânii și la fiecare 15 minute în weekend.`,
          `Linia 29 circulă de la aeroport prin Fendalton spre oraș, la fiecare 30 de minute, șapte zile pe săptămână.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `La o sosire internațională treceți mai întâi prin controlul pașapoartelor și apoi vă ridicați bagajele.`,
          `Stațiile autobuzelor publice se află în fața terminalului și sunt bine semnalizate; autobuzele opresc aproximativ la fiecare 15 minute în apropierea zonei de sosiri și plecări.`,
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
    slug: "transport-public",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Transport public",
    title: "Transportul public în Noua Zeelandă: Auckland, Wellington, Christchurch și Queenstown",
    description:
      "Cum plătesc vizitatorii autobuzul și trenul în fiecare oraș, legăturile cu aeroportul, plafoanele tarifare și feribotul Interislander — potrivit operatorilor de transport.",
    related: ["aeroporturi-noua-zeelanda", "condusul-in-noua-zeelanda", "bani-si-bacsis-nzeta", "telefon-si-cartela-sim"],
    blocks: [
      {
        p: `Fiecare regiune își operează propriul transport public, cu propriul card. În mai multe orașe puteți plăti contactless cu cardul bancar, dar regulile diferă de la un loc la altul. Mai jos găsiți ce indică fiecare operator.`,
      },
      { h2: "Auckland: de la aeroport în oraș" },
      {
        ul: [
          `Autobuzul portocaliu AirportLink leagă aeroportul Auckland de Puhinui Station și de Manukau Bus Station.`,
          `De la Puhinui Station circulă la fiecare 10 minute, între orele 4:30 și 0:40, șapte zile pe săptămână.`,
          `De la Puhinui Station până la terminalul internațional durează 18–20 de minute, iar până la terminalul intern 13–17 minute.`,
          `La Puhinui, trenurile liniilor East West Line și South City Line circulă spre Karanga-a-Hape, Te Waihorotiu și Waitematā.`,
          `Alternativ, linia 38 circulă între aeroport și Onehunga prin Māngere Town Centre; de la Onehunga la aeroport durează 30–35 de minute.`,
          `Dacă din cauza lucrărilor nu circulă trenuri, luați un autobuz înlocuitor până la Puhinui.`,
        ],
      },
      { h2: "Auckland: plata" },
      {
        p: `Auckland Transport acceptă cardul AT HOP, cardurile de debit sau de credit contactless (Visa, Mastercard, American Express, UnionPay) ori un smartphone sau un smartwatch.`,
      },
      {
        ul: [
          `Un card AT HOP costă NZ$5 dacă îl cumpărați personal (cu o încărcare de cel puțin NZ$1 la cumpărare) sau NZ$25 la automat, inclusiv NZ$20 credit. Se vinde la terminalul intern și la cel internațional ale aeroportului Auckland.`,
          `Plățile contactless sunt taxate la tariful HOP pentru adulți.`,
          `Fiecare persoană trebuie să valideze la urcare și la coborâre cu propriul card contactless sau propriul dispozitiv; nu puteți plăti contactless pentru altcineva.`,
          `Cu cardul AT HOP plătiți cel mult NZ$50 în 7 zile. La plata contactless acest plafon de 7 zile nu există; în schimb, se aplică un plafon zilnic de NZ$20.`,
          `La schimbarea mijlocului de transport trebuie să validați din nou în cel mult 30 de minute de la coborâre și să încheiați călătoria în cel mult 4 ore.`,
          `Fullers360 spre Waiheke și feriboturile turistice nu acceptă plata contactless.`,
          `Bilete de hârtie există doar pentru trenuri și feriboturi, nu și pentru autobuze.`,
          `Dacă într-o zi călătoriile contactless depășesc NZ$35, ele pot apărea pe extrasul de cont ca 2 tranzacții.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Airport Express (AX) al Metlink circulă șapte zile pe săptămână, la fiecare 10–20 de minute, cu excepția primelor curse de dimineață și de seară.`,
          `De la gara Wellington la aeroport durează aproximativ 25–35 de minute.`,
          `Plata se face la bord cu Snapper, în numerar sau contactless.`,
          `Adulți: NZ$12,00 în numerar sau contactless, NZ$9,23 cu cardul Snapper. Copii: NZ$6,00 în numerar sau contactless, NZ$4,62 cu cardul Snapper.`,
          `Airport Express are propriul sistem contactless: la urcare apropiați cardul o singură dată de terminalul din fața autobuzului; nu trebuie să validați la coborâre.`,
          `Reducerile din afara orelor de vârf și transferul gratuit nu se aplică pentru Airport Express.`,
          `Cu un singur card Snapper pot valida până la 5 persoane.`,
        ],
      },
      {
        p: `Metlink precizează că echivalentele străine ale cardului SuperGold nu dau dreptul la călătorii gratuite în afara orelor de vârf.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Autobuzele și feriboturile Metro din Christchurch, Selwyn și Waimakariri folosesc Motu Move pentru plată și bilete.`,
          `Puteți plăti contactless cu cardul de credit sau de debit, inclusiv cu Apple Pay și Google Pay — dar doar pentru o persoană per card sau dispozitiv.`,
          `Dacă nu vă aflați în Christchurch, puteți comanda online carduri Motu Move cu NZ$10 bucata, cu o încărcare minimă de NZ$5.`,
          `Toate metodele de plată Motu Move beneficiază de plafoane tarifare și de până la două transferuri gratuite în 2 ore.`,
        ],
      },
      {
        note: `Potrivit Christchurch Airport, cardurile Metrocard și numerarul mai sunt acceptate în autobuzele Metro, dar vor fi eliminate la 23 noiembrie 2026. De la această dată nu mai puteți plăti călătoriile Metro cu Metrocard sau în numerar.`,
      },
      { h2: "Queenstown: Orbus și Bee Card" },
      {
        ul: [
          `Rețeaua Orbus este administrată de Otago Regional Council.`,
          `Un Bee Card înregistrat oferă cele mai mici tarife; la bord se acceptă și numerar.`,
          `Pentru cardurile neînregistrate se aplică tariful pentru adulți.`,
          `Un Bee Card puteți obține online, la magazinul PaperPlus din terminalul aeroportului sau, în timpul programului de lucru, la biroul Otago Regional Council din Frankton.`,
          `Cine schimbă autobuzul în cel mult 45 de minute folosind același Bee Card beneficiază de un transfer gratuit.`,
        ],
      },
      { h2: "Între insule și cu trenul" },
      {
        p: `Great Journeys New Zealand, al KiwiRail, operează feribotul Interislander peste strâmtoarea Cook, între Wellington și Picton — o traversare de 93 de kilometri care durează trei ore și jumătate —, precum și trei rute feroviare: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) și Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Tarifele, orarele și modificările sunt publicate de fiecare operator în parte. Verificați pentru ziua călătoriei pagina operatorului respectiv.`,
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

export const RO_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
