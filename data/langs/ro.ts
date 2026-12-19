import { FACTS as F, type LangContent } from "./_schema";
import { RO_PRACTICAL } from "./ro-practical";

/* F.decisionTypical ("72 hours") în limba română. Dacă se schimbă F, se modifică și aici. */
const DECISION = "72 de ore"; // = F.decisionTypical

/*
 * Română (/ro/). Cititori = călători cu pașaport românesc.
 *
 * România figurează fără nicio condiție pe lista oficială a țărilor scutite de viză
 * (nzeta-eligibility.md) → este suficientă NZeTA, nu este nevoie de viză. Pașaportul românesc este pe lista eGate.
 * Ședere: 3 luni pentru fiecare intrare (6 luni numai cu pașaport britanic),
 * cel mult 6 luni în total într-un interval de 12 luni.
 * Sumele se iau întotdeauna din F (data/facts.ts), niciodată scrise de mână.
 */
export const ro: LangContent = {
  code: "ro",
  htmlLang: "ro",
  label: "Română",
  audience: "Călători cu pașaport românesc",
  siteName: "Ghid NZeTA",
  tagline: "Autorizația de călătorie pentru Noua Zeelandă, explicată pas cu pas",
  homeTitle: `NZeTA pentru cetățenii români: ${F.totalApp} în total, valabilă ${F.validYears} ani`,
  homeDescription: `Ghid în limba română despre NZeTA: taxa de solicitare ${F.feeApp} plus taxa IVL de ${F.ivl}, în total ${F.totalApp}. Valabilă ${F.validYears} ani, ședere de până la ${F.stayMonths} luni la fiecare intrare.`,
  homeLead: `Cu pașaport românesc nu aveți nevoie de viză pentru Noua Zeelandă, dar aveți nevoie de o NZeTA. România figurează fără nicio condiție pe lista oficială a țărilor scutite de viză. NZeTA costă ${F.feeApp} prin aplicația oficială, la care se adaugă taxa de ${F.ivl} — în total ${F.totalApp}. Decizia vine de regulă în cel mult ${DECISION}.`,
  officialLinkLabel: "Solicitați pe site-ul oficial al Noii Zeelande",
  sticky: {
    title: `Solicitați NZeTA — ${F.totalApp} cu taxa inclusă`,
    sub: "Aplicația și site-ul oficial Immigration New Zealand · ghid independent",
    button: "Solicitați acum",
  },
  disclaimer:
    "Acesta este un ghid independent. Nu aparținem guvernului Noii Zeelande, nu primim cereri și nu încasăm taxe.",
  ui: {
    updated: "Actualizat",
    pages: "Toate subiectele",
    backToTop: "Sus",
    languages: "Limba",
    years: "ani valabilitate",
    monthsPerEntry: "luni la fiecare intrare",
    decision: "Decizie de regulă în",
    faq: "Întrebări frecvente",
  },
  pages: [
    {
      slug: "ce-este-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Ce este NZeTA",
      title: "Ce este NZeTA? O autorizație de călătorie, nu o viză",
      description:
        "NZeTA este o autorizare prealabilă pentru pașapoartele scutite de viză. Ce acoperă, cine are nevoie de ea și ce anume nu este.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) este o autorizație pe care trebuie să o aveți înainte de plecare. Se aplică celor care călătoresc cu pașaportul unei țări scutite de viză — iar România figurează fără nicio condiție pe lista oficială —, precum și pasagerilor de croazieră și celor aflați în tranzit prin Auckland.`,
        },
        { h2: "Nu este o viză" },
        {
          p: `Acesta este cel mai important aspect. NZeTA vă permite să vă îmbarcați și să vă prezentați la controlul de frontieră. Decizia privind intrarea în țară o ia însă autoritatea de frontieră din Noua Zeelandă, nu NZeTA.`,
        },
        {
          ul: [
            `Este legată electronic de pașaportul dumneavoastră — nu trebuie tipărit nimic.`,
            `Este valabilă ${F.validYears} ani și pentru mai multe intrări.`,
            `Permite șederi de până la ${F.stayMonths} luni la fiecare intrare.`,
          ],
        },
        {
          note: `Șederea de șase luni este permisă numai titularilor de pașaport britanic. Cu pașaport românesc, limita este de ${F.stayMonths} luni — chiar dacă citiți altceva în alte rezumate.`,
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
      slug: "cost",
      enSlug: "cost",
      nav: "Cost",
      title: `Cât costă NZeTA? ${F.totalApp} — în două componente`,
      description: `Taxa de solicitare este de ${F.feeApp} în aplicația oficială (${F.feeWeb} în browser). La aceasta se adaugă taxa IVL de ${F.ivl}.`,
      blocks: [
        {
          p: `Prețul este adesea redat greșit, deoarece are două componente și diferă în funcție de modul în care depuneți cererea.`,
        },
        { h2: "Cele două componente" },
        {
          ul: [
            `Taxa de solicitare: ${F.feeApp} prin aplicația oficială, ${F.feeWeb} prin site.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `În total: ${F.totalApp} prin aplicație, ${F.totalWeb} prin site.`,
          ],
        },
        { h2: "De ce alte site-uri cer mai mult" },
        {
          p: `Furnizorii comerciali completează același formular și adaugă un comision de serviciu. Ei nu decid asupra cererii și nici nu o pot accelera. În ambele cazuri, decizia este luată de aceeași autoritate.`,
        },
        {
          note: `Aplicația este mai ieftină decât cererea depusă din browser. Nu este o reducere oferită de vreo agenție, ci diferența oficială de preț.`,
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
      slug: "durata-sederii",
      enSlug: "length-of-stay",
      nav: "Durata șederii",
      title: `Cât timp puteți rămâne cu o NZeTA? ${F.stayMonths} luni`,
      description: `Cu pașaport românesc, până la ${F.stayMonths} luni la fiecare intrare — și cel mult ${F.stayMaxInTwelveMonths} luni într-un interval de 12 luni.`,
      blocks: [
        {
          p: `La fiecare intrare puteți rămâne până la ${F.stayMonths} luni. Există însă și o a doua limită, pe care mulți o trec cu vederea.`,
        },
        { h2: `Cel mult ${F.stayMaxInTwelveMonths} luni în 12 luni` },
        {
          p: `Noua Zeelandă calculează înapoi pornind de la data plănuită a plecării. În acest interval de 12 luni nu trebuie să fi petrecut în țară, în total, mai mult de ${F.stayMaxInTwelveMonths} luni. Ieșirile și reintrările repetate nu anulează această limită.`,
        },
        { h2: "Ce mai dorește să vadă autoritatea de frontieră" },
        {
          ul: [
            `Un pașaport valabil încă cel puțin ${F.passportValidityMonths} luni la data plecării.`,
            `O dovadă a călătoriei de continuare sau de întoarcere.`,
            `Mijloace de întreținere: aproximativ ${F.fundsPerMonth} pe lună sau ${F.fundsPerMonthPrepaid} dacă cazarea este deja plătită.`,
          ],
        },
        {
          note: `Valabilitatea pașaportului se calculează de la data plănuită a plecării, nu de la data intrării.`,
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
      slug: "munca-si-studii",
      enSlug: "work-and-study",
      nav: "Muncă și studii",
      title: `Puteți lucra cu o NZeTA? Nu — studii de până la ${F.studyMonthsInTwelveMonths} luni`,
      description: `O ședere ca vizitator permite cursuri de până la ${F.studyMonthsInTwelveMonths} luni. Munca nu este permisă, iar noțiunea este mai largă decât cred mulți.`,
      blocks: [
        {
          p: `NZeTA vă permite să intrați în țară ca vizitator. Condițiile unei șederi de vizitator stabilesc ce aveți voie să faceți acolo — și sunt stricte.`,
        },
        { h2: "Munca nu este permisă" },
        {
          p: `Regula se aplică și atunci când activitatea este de scurtă durată, pare neremunerată sau este plătită de un angajator din afara Noii Zeelande. Dacă obținerea unui venit face parte din scopul călătoriei, aveți nevoie de o viză de muncă.`,
        },
        { h2: `Studii de până la ${F.studyMonthsInTwelveMonths} luni` },
        {
          p: `Cursurile scurte sunt posibile. Limita este de ${F.studyMonthsInTwelveMonths} luni de studii într-un interval de 12 luni. Pentru programe mai lungi este necesară o viză de student; o înscriere deja efectuată nu schimbă acest lucru.`,
        },
        {
          ul: [
            `Participarea la o conferință nu ridică, de regulă, probleme — o prezentare plătită acolo, da.`,
            `Voluntariatul poate fi considerat muncă dacă înlocuiește un post plătit.`,
            `Munca la distanță pentru un angajator străin nu este automat fără probleme.`,
          ],
        },
        {
          note: `Dacă aveți îndoieli, întrebați Immigration New Zealand înainte de călătorie. Să fiți întors de la frontieră costă mult mai mult decât o întrebare.`,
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
      slug: "cum-aplici",
      enSlug: "how-to-apply",
      nav: "Cum se solicită",
      title: "Cum solicitați NZeTA — și unde",
      description: `Cererea se depune prin aplicația oficială sau prin site-ul oficial al Noii Zeelande. Decizia vine de regulă în cel mult ${DECISION}.`,
      blocks: [
        {
          p: `Există exact două căi oficiale: aplicația Immigration New Zealand și site-ul acesteia. Orice altceva este un intermediar. Ca titular de pașaport românesc puteți solicita direct NZeTA: România figurează fără nicio condiție pe lista oficială a țărilor scutite de viză.`,
        },
        { h2: "Ce trebuie să aveți pregătit" },
        {
          ul: [
            `Pașaportul cu care veți călători efectiv.`,
            `Un mijloc de plată pentru ${F.totalApp} (aplicație), respectiv ${F.totalWeb} (site).`,
            `O adresă de e-mail pe care o puteți accesa și în timpul călătoriei.`,
          ],
        },
        { h2: "Când să depuneți cererea" },
        {
          p: `Decizia vine de regulă în cel mult ${DECISION}, dar poate dura și mai mult. Nu depuneți cererea în ziua zborului. Companiile aeriene verifică statutul autorizației la check-in.`,
        },
        {
          note: `Introduceți numele, numărul pașaportului și data nașterii exact așa cum apar în pașaport. Neconcordanțele sunt cea mai frecventă cauză a problemelor la îmbarcare.`,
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
      slug: "declaratia-de-sosire",
      enSlug: "traveller-declaration",
      nav: "Declarația de sosire",
      title: "New Zealand Traveller Declaration: obligatorie, gratuită, digitală",
      description: `Pe lângă NZeTA, toți călătorii trebuie să depună o declarație de sosire. Este gratuită și poate fi completată cu ${F.nztdHoursBefore} de ore înainte de zbor.`,
      blocks: [
        {
          p: `NZeTA nu este singurul document. Înainte de sosire, toți călătorii trebuie să completeze New Zealand Traveller Declaration (NZTD) — inclusiv copiii.`,
        },
        { h2: "Gratuită și separată de NZeTA" },
        {
          p: `Declarația nu costă nimic. Poate fi depusă începând cu ${F.nztdHoursBefore} de ore înainte de zbor și înlocuiește fostul formular pe hârtie.`,
        },
        { h2: "De ce este importantă" },
        {
          p: `În declarație indicați, printre altele, ce alimente, produse vegetale sau animale aveți asupra dumneavoastră. Declarațiile false sau omise sunt sancționate conform regulilor de biosecuritate — o abatere costă pe loc ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Completați declarația înainte de zbor, nu în avion. Fără conexiune la internet, totul devine inutil de stresant.`,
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
      slug: "biosecuritate",
      enSlug: "biosecurity",
      nav: "Biosecuritate",
      title: `Biosecuritatea în Noua Zeelandă: ${F.biosecurityInstantFine} pe loc pentru o declarație greșită`,
      description: `Noua Zeelandă controlează strict alimentele și produsele naturale. Un produs nedeclarat costă ${F.biosecurityInstantFine} — chiar și fără intenție.`,
      blocks: [
        {
          p: `Noua Zeelandă este un stat insular cu o agricultură care depinde de absența anumitor dăunători. Controalele la intrare sunt, prin urmare, stricte și sunt aplicate efectiv.`,
        },
        { h2: "Amenda se aplică pe loc" },
        {
          ul: [
            `Bunuri cu risc nedeclarate: ${F.biosecurityInstantFine} amendă aplicată pe loc.`,
            `Cazuri mai grave: până la ${F.biosecurityMaxFine} sau până la ${F.biosecurityMaxPrisonYears} ani de închisoare.`,
            `O scăpare nu vă protejează — contează dacă ați declarat sau nu.`,
          ],
        },
        { h2: "Ce creează frecvent probleme" },
        {
          p: `Fructe luate din avion, nuci și fructe uscate în bagajul de mână, miere, mezeluri, bocanci cu resturi de pământ, suveniruri din lemn. Dacă aveți îndoieli: declarați. Declararea în sine nu costă nimic, iar în cel mai rău caz obiectul este reținut.`,
        },
        {
          note: `Înainte de control există recipiente speciale pentru biosecuritate. Să aruncați ceva acolo este gratuit; să îl păstrați fără să îl declarați, nu.`,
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
      slug: "timp-de-procesare",
      enSlug: "processing-time",
      nav: "Timp de procesare",
      title: `Cât durează NZeTA? Luați în calcul ${DECISION}`,
      description: `Majoritatea cererilor sunt soluționate în câteva minute. Totuși, Immigration New Zealand indică ${DECISION} ca reper — și pe acesta ar trebui să vă bazați planificarea.`,
      blocks: [
        {
          p: `Informația oficială este: până la ${DECISION}. În practică, o mare parte a cererilor sunt aprobate automat în câteva minute. Nu ar trebui însă să vă bazați pe acest lucru.`,
        },
        { h2: "Ce întârzie o decizie" },
        {
          ul: [
            `Un cazier judiciar declarat sau o expulzare anterioară.`,
            `Date care nu corespund exact cu cele din pașaport.`,
            `O fotografie care nu poate fi procesată.`,
            `O cerere depusă chiar înainte de vacanțe, când mulți solicită în același timp.`,
          ],
        },
        { h2: "Când ar trebui să depuneți cererea" },
        {
          p: `De îndată ce călătoria este stabilită — și înainte să rezervați ceva nerambursabil. Companiile aeriene verifică autorizația electronic la check-in. Cât timp nu există o decizie, nu puteți zbura.`,
        },
        {
          note: `Niciun canal oficial nu oferă procesare expres contra cost. Furnizorii care promit, contra unui supliment, o procesare mai rapidă nu pot schimba nimic în ordinea de soluționare.`,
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
      slug: "valabilitate",
      enSlug: "validity",
      nav: "Valabilitate",
      title: `Cât timp este valabilă NZeTA? ${F.validYears} ani, mai multe intrări`,
      description: `O NZeTA aprobată este valabilă ${F.validYears} ani de la emitere — sau până la expirarea pașaportului, oricare dintre aceste date survine mai întâi.`,
      blocks: [
        {
          p: `O NZeTA aprobată este valabilă ${F.validYears} ani de la data emiterii sau până la expirarea pașaportului asociat. Se aplică data care survine mai întâi.`,
        },
        { h2: "Mai multe intrări" },
        {
          p: `În această perioadă puteți intra în țară de câte ori doriți. Pentru fiecare ședere se aplică durata maximă permisă, iar autoritatea de frontieră decide din nou la fiecare intrare.`,
        },
        { h2: "Pașaport nou înseamnă NZeTA nouă" },
        {
          p: `Autorizația este legată de pașaportul cu care ați depus cererea. Dacă vă reînnoiți pașaportul, vă schimbați numele sau călătoriți cu o a doua cetățenie, trebuie să depuneți o cerere nouă. Transferul nu este posibil.`,
        },
        { h2: "Pasagerii de croazieră" },
        {
          p: `Pasagerii de croazieră au nevoie de o NZeTA indiferent de cetățenie, iar valabilitatea este aceeași. Dacă voiajul se apropie de data expirării, verificați-o înainte de îmbarcare.`,
        },
        {
          note: `Expirarea se calculează de la emitere, nu de la călătorie. O NZeTA pe care ați solicitat-o acum doi ani pentru o altă vacanță s-ar putea să fi expirat chiar acum.`,
        },
      ],
    },
    {
      slug: "tranzit-auckland",
      enSlug: "transit",
      nav: "Tranzit prin Auckland",
      title: "Aveți nevoie de NZeTA doar pentru o escală în Auckland?",
      description:
        "De cele mai multe ori, da. În cazul tranzitului, autorizația este trecută cel mai des cu vederea — deși nu părăsiți niciodată aeroportul.",
      blocks: [
        {
          p: `În majoritatea cazurilor, da. Tranzitul este tocmai cerința care se scapă din vedere, pentru că în multe țări o escală nu presupune nimic. Noua Zeelandă nu face parte dintre ele: majoritatea pasagerilor care fac escală pe Auckland International Airport au nevoie de o NZeTA.`,
        },
        { h2: "De ce se greșește atât de des" },
        {
          ul: [
            `Nu intrați în țară — nu pare ceva pentru care să aveți nevoie de o autorizație.`,
            `Verificarea are loc pe aeroportul de plecare, nu la sosire.`,
            `Fără autorizație, compania aeriană refuză îmbarcarea. Călătoria se încheie înainte să înceapă.`,
          ],
        },
        { h2: "Ce trebuie să faceți" },
        {
          p: `Solicitați NZeTA înainte de plecare, exact ca orice alt călător: ${F.feeApp} în aplicația oficială sau ${F.feeWeb} prin site, și luați în calcul cele ${DECISION} de care este de regulă nevoie pentru o decizie.`,
        },
        {
          note: `Dacă itinerarul se schimbă și escala devine o ședere mai lungă în afara aeroportului, nu mai sunteți pasager în tranzit, ci vizitator — atunci se aplică condițiile pentru șederile de vizită.`,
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
      slug: "intrebari-frecvente",
      enSlug: "faq",
      nav: "Întrebări frecvente",
      title: "NZeTA: întrebări frecvente",
      description:
        "Răspunsuri scurte la cele mai frecvente întrebări despre autorizația de călătorie pentru Noua Zeelandă.",
      blocks: [
        { h2: "Am nevoie de viză pentru Noua Zeelandă cu pașaport românesc?" },
        {
          p: `Nu. România figurează fără nicio condiție pe lista oficială a țărilor scutite de viză, așa că este suficientă NZeTA.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Costă NZeTA într-adevăr ${F.totalApp}?` },
        {
          p: `Taxa de solicitare este de ${F.feeApp} în aplicație sau ${F.feeWeb} în browser, iar taxa de ${F.ivl} se încasează în același timp. În total, majoritatea călătorilor plătesc între ${F.totalApp} și ${F.totalWeb}.`,
        },
        { h2: "Este aplicația într-adevăr mai ieftină decât site-ul?" },
        { p: `Da, cu NZ$6 — pentru exact aceeași autorizație.` },
        { h2: "Copiii au nevoie de propria NZeTA?" },
        {
          p: `Da. Fiecare persoană care călătorește are nevoie de propria autorizație, inclusiv sugarii, fiecare pe propriul pașaport.`,
        },
        { h2: "Am nevoie de NZeTA doar pentru o escală?" },
        {
          p: `Majoritatea pasagerilor care fac escală în Auckland au nevoie de una — chiar dacă nu părăsesc aeroportul.`,
        },
        { h2: "Am un pașaport nou. NZeTA mea rămâne valabilă?" },
        { p: `Nu. Este legată de vechiul pașaport. Depuneți o cerere nouă cu pașaportul nou.` },
        { h2: "Garantează NZeTA intrarea în țară?" },
        {
          p: `Nu. Vă permite să călătoriți până acolo. Decizia privind intrarea o ia autoritatea de frontieră la sosire.`,
        },
        { h2: "Pot lucra în Noua Zeelandă cu o NZeTA?" },
        {
          p: `Nu. Vizitele de afaceri, precum întâlnirile și conferințele, sunt permise; angajarea la un angajator din Noua Zeelandă, nu.`,
        },
        { h2: `Cât timp pot rămâne?` },
        {
          p: `Cu pașaport românesc, până la ${F.stayMonths} luni la fiecare intrare și cel mult ${F.stayMaxInTwelveMonths} luni într-un interval de 12 luni. Cele șase luni pe intrare, des menționate, se aplică numai pașapoartelor britanice.`,
        },
      ],
    },
    {
      slug: "ce-autorizatie-de-calatorie",
      enSlug: "travel-authorisations-compared",
      nav: "Ce autorizație?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: de ce autorizație aveți nevoie și pentru ce?",
      description:
        "Denumiri asemănătoare, reguli foarte diferite. Ce sistem se aplică fiecărei destinații — și ce confuzii costă cu adevărat bani.",
      blocks: [
        {
          p: `Autorizațiile electronice de călătorie par interschimbabile privite din afară. Nu sunt. Fiecare țară are propriul sistem, cu propria listă de țări, propriul preț și propria concepție despre ce reprezintă documentul — unele sunt vize, altele în mod explicit nu.`,
        },
        { h2: "Noua Zeelandă — NZeTA" },
        {
          p: `Pentru dumneavoastră, ca titular de pașaport românesc: NZeTA, nu viză. ${F.totalApp} în total (${F.feeApp} taxa de solicitare plus ${F.ivl} taxa IVL), valabilă ${F.validYears} ani.`,
        },
        { h2: "Australia — eVisitor sau ETA" },
        {
          p: `Australia folosește două sisteme, în funcție de pașaport. eVisitor (subclass 651) este o viză și este gratuită. ETA (subclass 601) este varianta contra cost și se solicită prin aplicația oficială.`,
        },
        { h2: "Coreea de Sud — K-ETA" },
        {
          p: `⚠️ În prezent, numeroase cetățenii sunt scutite temporar de K-ETA, așa că prima întrebare nu este cum se solicită, ci dacă aveți nevoie de ea. Verificați pe site-ul oficial K-ETA înainte de a plăti.`,
        },
        { h2: "Regatul Unit — ETA" },
        {
          p: `Pentru vizite de până la 6 luni în Regatul Unit, Jersey, Guernsey și Insula Man. GOV.UK indică un cost de £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Statele Unite — ESTA și Canada — eTA" },
        {
          p: `Ambele țări au sisteme comparabile pentru călătorii scutiți de viză. Nu indicăm aici taxele lor, deoarece la redactarea acestei pagini nu am putut verifica sumele actuale în sursele oficiale. Verificați direct pe site-urile oficiale — și numai acolo: esta.cbp.dhs.gov pentru Statele Unite, canada.ca pentru Canada.`,
        },
        { h2: "Confuziile care costă bani" },
        {
          ul: [
            `A presupune că o singură autorizație acoperă o călătorie prin mai multe țări. Fiecare destinație este separată — inclusiv o escală la care părăsiți aeroportul.`,
            `A presupune că este vorba de o viză. Unele sunt, altele nu, iar de aceasta depinde ce aveți voie să faceți la destinație.`,
            `A presupune că prețul afișat este prețul final. Mai multe sisteme percep o taxă separată.`,
            `A depune cererea printr-un intermediar contra cost, în ideea că merge mai repede. Este același formular și aceeași decizie.`,
          ],
        },
      ],
    },
    /* Pagini practice după sosire (ro-practical.ts) */
    ...RO_PRACTICAL,
  ],
};
