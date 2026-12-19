import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Svensk version av guiderna (2026-12-19), efter modellen i de-guides.ts.
 * Läsare: innehavare av svenskt pass — utan villkor på listan över viseringsfria länder
 * (NZeTA, inget visum) och på eGate-listan (källa: nzeta-eligibility.md).
 * ⚠️ Siffror hämtas från F (data/facts.ts). Skriv dem inte direkt i texten.
 * ⚠️ Vistelse: 3 månader per inresa (6 månader gäller bara brittiska pass).
 */

/* Kontrolldatum för sidorna från pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 november 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Ändra här om F ändras */
const DECISION = "72 timmar";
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

export const svGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "dokument-som-kravs",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Dokument som krävs",
    title: "Det här behöver du för att ansöka om NZeTA",
    description:
      "Ett giltigt pass, ett foto av ditt ansikte, en e-postadress och ett betalkort. Hur fotot ska se ut och vilka andra frågor du får.",
    related: ["ansok-om-nzeta", "passets-giltighet", "barn-och-spadbarn", "handlaggningstid"],
    blocks: [
      { p: `Ansökan om NZeTA är kort. För de flesta resenärer räcker det att ha de här fyra sakerna till hands.` },
      {
        p: `Svenska pass står utan villkor på den officiella listan över länder och territorier med viseringsfrihet. Med svenskt pass ansöker du alltså om en NZeTA, inte om ett visum.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "De fyra viktigaste sakerna" },
      {
        ul: [
          `Ett pass som är giltigt för din resa — resetillståndet är kopplat till det.`,
          `Ett foto av ditt ansikte, som tas under ansökan.`,
          `En e-postadress som du kommer åt även när du är på resande fot.`,
          `Ett kredit- eller betalkort för betalningen.`,
        ],
      },
      { h2: "Om fotot" },
      {
        p: `Appen tar fotot direkt. Titta rakt in i kameran, se till att ljuset är jämnt, ta av hatt och solglasögon och välj en lugn bakgrund. Undvik framför allt skuggor i ansiktet.`,
      },
      { h2: "Frågor som du måste besvara" },
      {
        ul: [
          `Tidigare brottsdomar, även om domen ligger långt tillbaka i tiden.`,
          `Om du har utvisats från något land eller nekats inresa.`,
          `Syftet med resan och — för kryssningsresenärer — fartyget.`,
        ],
      },
      {
        note: `Svara sanningsenligt. Ett svar som behöver kontrolleras fördröjer beslutet. Ett felaktigt svar kan däremot leda till avslag och påverka framtida ansökningar.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "kontrollera-status",
    enSlug: "status-check",
    added: ADDED,
    nav: "Kontrollera status",
    title: "Så kontrollerar du statusen för din NZeTA",
    description:
      "Vart bekräftelsen skickas, hur du kontrollerar en befintlig NZeTA och vad du gör om e-postmeddelandet inte kommer fram.",
    related: ["handlaggningstid", "officiella-webbplatsen", "giltighet", "nzeta-nekad"],
    blocks: [
      {
        p: `Beslutet skickas med e-post till den adress du angav i ansökan. Du behöver inte skriva ut något — resetillståndet är elektroniskt kopplat till ditt pass.`,
      },
      { h2: "Om e-postmeddelandet inte har kommit" },
      {
        ul: [
          `Titta först i skräppost- eller reklammappen.`,
          `Kontrollera om adressen du angav i ansökan innehåller ett stavfel.`,
          `Immigration New Zealand har en egen sida för statuskontroll: nzeta.immigration.govt.nz/check-status.`,
          `Vänta ut hela handläggningstiden innan du utgår från att något har gått fel.`,
        ],
      },
      { h2: "Kontrollera en äldre NZeTA" },
      {
        p: `Om du ansökte för mer än ${F.validYears} år sedan har din NZeTA gått ut. Om du är osäker på om din fortfarande gäller är det säkrast att kontrollera det via Immigration New Zealands officiella kanal — inte via en tredjepartssida som ber om ditt passnummer.`,
      },
      {
        note: `Var uppmärksam på var du anger dina passuppgifter. De enda äkta kanalerna är immigration.govt.nz och den officiella appen.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "sex-manader-pa-tolv-manader",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} månader på 12 månader`,
    title: `Regeln som verkligen begränsar din vistelse: ${F.stayMaxInTwelveMonths} månader på 12 månader`,
    description: `${F.stayMonths} månader per inresa är inte hela bilden: sammanlagt får du tillbringa högst ${F.stayMaxInTwelveMonths} månader i Nya Zeeland under en 12-månadersperiod, oavsett hur många resor det blir.`,
    related: ["vistelsens-langd", "resa-ut-och-tillbaka", "forlanga-vistelsen", "nzeta-eller-visum"],
    blocks: [
      {
        p: `Många guider stannar vid ”${F.stayMonths} månader per inresa”. Det stämmer, men det är inte den gräns som resenärer faktiskt stöter på. Immigration New Zealand begränsar också den sammanlagda tiden: du får besöka Nya Zeeland i högst ${F.stayMaxInTwelveMonths} månader under en period på ${2 * F.stayMaxInTwelveMonths} månader.`,
      },
      { h2: "Varför det finns två siffror" },
      {
        p: `Gränsen per inresa avgör hur länge en enskild vistelse får vara: med svenskt pass ${F.stayMonths} månader (${F.stayUkMonths} månader gäller bara brittiska pass). Regeln ”${F.stayMaxInTwelveMonths} månader på ${2 * F.stayMaxInTwelveMonths}” avgör hur stor del av året du sammanlagt får vara i landet. Båda gränserna måste hållas.`,
      },
      { h2: "Vad det innebär i praktiken" },
      {
        ul: [
          `Två separata vistelser på ${F.stayMonths} månader vardera under ett år tar dig upp till taket på ${F.stayMaxInTwelveMonths} månader.`,
          `Perioden är rullande, inte ett kalenderår — den räknas bakåt från den dag du vill resa in.`,
        ],
      },
      { h2: `Om du redan har använt dina ${F.stayMaxInTwelveMonths} månader` },
      {
        p: `Immigration New Zealand är tydliga här: den som redan har vistats ${F.stayMaxInTwelveMonths} månader i Nya Zeeland under de senaste 12 månaderna måste ansöka om ett besöksvisum (Visitor Visa) före resan. Att resa in med NZeTA är då inte ett alternativ, och beslutet fattas innan du går ombord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `En beviljad NZeTA upphäver inte den här regeln. Den ger dig rätt att resa dit; den intygar inte att du ännu inte har använt upp dina ${F.stayMaxInTwelveMonths} månader.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "resa-ut-och-tillbaka",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Resa ut och tillbaka",
    title: `Börjar dina ${F.stayMonths} månader om när du lämnar landet en kort tid?`,
    description: `En avstickare till Australien och tillbaka ger dig inte nya ${F.stayMonths} månader. Vad som börjar om, vad som inte gör det och varför upprepade inresor väcker frågor.`,
    related: ["sex-manader-pa-tolv-manader", "vistelsens-langd", "forlanga-vistelsen", "passets-giltighet"],
    blocks: [
      {
        p: `Vid viseringsfri inresa till Nya Zeeland missförstås den här punkten ofta. Det korta svaret är nej. En avstickare till Australien eller en Stillahavsö följd av en återresa ger dig inte nya ${F.stayMonths} månader.`,
      },
      { h2: "Vad som börjar om och vad som inte gör det" },
      {
        ul: [
          `Tidsgränsen per inresa börjar faktiskt om — varje ny inresa är en ny vistelse på upp till ${F.stayMonths} månader.`,
          `Den sammanlagda gränsen gör det inte — den ligger kvar på högst ${F.stayMaxInTwelveMonths} månader under ${2 * F.stayMaxInTwelveMonths} månader.`,
          `Din NZeTA påverkas inte i något av fallen: den gäller i ${F.validYears} år och för flera inresor.`,
        ],
      },
      {
        p: `Att lämna landet skapar alltså ingen ny tid. Det delar bara upp den tid du redan har på flera vistelser. Om du har använt 4 av dina ${F.stayMaxInTwelveMonths} månader har du 2 kvar efter att ha rest ut och in igen.`,
      },
      { h2: "Mönstret väger lika tungt som räkningen" },
      {
        p: `Gränspersonalen ser på ditt resemönster som helhet, inte på varje inresa för sig. Den som reser ut i tre dagar var tredje månad och tillbringar resten av året i Nya Zeeland bor där — oavsett vad stämplarna säger. Räkna med frågor om dina band till Sverige, om ditt arbete och om hur du finansierar en lång vistelse.`,
      },
      { h2: "Det här bör du ha med dig vid ny inresa" },
      {
        ul: [
          `Din biljett för vidare- eller hemresa.`,
          `Bevis på tillräckliga medel — ${F.fundsPerMonth} per månad, eller ${F.fundsPerMonthPrepaid} per månad om boendet redan är betalt.`,
          `Något som visar att du kommer att återvända: en anställning, ett hyreskontrakt, en studieplats, familjeåtaganden.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Om dina planer faktiskt kräver mer än ${F.stayMaxInTwelveMonths} månader per år, ansök om ett besöksvisum före resan i stället för att förlita dig på upprepade inresor.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "forlanga-vistelsen",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Förlänga vistelsen",
    title: "Går det att förlänga en viseringsfri vistelse i Nya Zeeland?",
    description:
      "Själva NZeTA:n kan inte förlängas. Det som går är att ansöka om ett besöksvisum inifrån Nya Zeeland — och då spelar tidpunkten stor roll.",
    related: ["sex-manader-pa-tolv-manader", "vistelsens-langd", "nzeta-eller-visum", "medicinsk-behandling"],
    blocks: [
      {
        p: `NZeTA är inget visum och har inget förlängningsförfarande. Ditt resetillstånd, som gäller i ${F.validYears} år, handlar om rätten att gå ombord — inte om rätten att stanna längre. Den som vill stanna längre än den viseringsfria vistelsen tillåter behöver en annan uppehållsstatus: ett besöksvisum (Visitor Visa).`,
      },
      { h2: "Ansök innan din vistelse tar slut" },
      {
        p: `En ansökan som du lämnar in medan du fortfarande vistas lagligt i Nya Zeeland behandlas helt annorlunda än en som lämnas in efter att din tillåtna vistelse har löpt ut. Så snart du överskrider tiden vistas du olagligt i landet. Det påverkar framtida ansökningar i Nya Zeeland och kan få följder även i andra länder. Låt inte datumet passera medan du fortfarande funderar.`,
      },
      { h2: `Taket på ${F.stayMaxInTwelveMonths} månader gäller fortfarande` },
      {
        p: `Även ett besöksvisum omfattas av den sammanlagda gränsen för besökare. Enligt Immigration New Zealands riktlinjer får besökare vara i Nya Zeeland i högst ${F.stayMaxInTwelveMonths} månader under ${2 * F.stayMaxInTwelveMonths} månader; en längre vistelse måste motiveras särskilt.`,
      },
      { h2: "Det som ett besöksvisum kräver men inte NZeTA" },
      {
        ul: [
          `Bevis på tillräckliga medel för hela den förlängda perioden.`,
          `Ett skäl till den längre vistelsen som stämmer med ett besök.`,
          `Belägg för att du kommer att lämna landet — band till ditt hemland.`,
          `I vissa fall läkarintyg eller handlingar om din vandel.`,
        ],
      },
      { h2: "Det som en förlängning inte ger dig" },
      {
        ul: [
          `Rätt att arbeta för en arbetsgivare i Nya Zeeland.`,
          `Obegränsade studier — som besökare är utbildning begränsad till ${F.studyMonthsInTwelveMonths} månader under ${2 * F.stayMaxInTwelveMonths} månader.`,
          `Uppehållsrätt (Residence) eller en väg dit.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Ansökningar görs uteslutande hos Immigration New Zealand. Ingen tredje part kan förlänga en vistelse åt dig, och ingen avgiftsbelagd tjänst kan påskynda beslutet.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passets-giltighet",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Passets giltighet",
    title: "Hur länge måste ditt pass vara giltigt för Nya Zeeland?",
    description: `Passet måste vara giltigt i minst ${F.passportValidityMonths} månader efter den planerade utresan från Nya Zeeland — inte från inresan. Ett nytt pass gör din NZeTA ogiltig.`,
    related: ["giltighet", "dubbelt-medborgarskap", "barn-och-spadbarn", "vistelsens-langd"],
    blocks: [
      {
        p: `Immigration New Zealand kräver att ditt pass är giltigt i minst ${F.passportValidityMonths} månader efter det datum då du planerar att lämna Nya Zeeland. Läs det noga: man räknar från utresan, inte från inresan. Ett pass som går ut fyra månader efter landningen räcker alltså inte nödvändigtvis om du stannar i tre månader.`,
      },
      { h2: "Räkna från resans slut" },
      {
        ul: [
          `Utgå från ditt planerade utresedatum från Nya Zeeland.`,
          `Lägg till ${F.passportValidityMonths} månader.`,
          `Ditt pass måste fortfarande vara giltigt det datumet.`,
        ],
      },
      { h2: "Nytt pass betyder ny NZeTA" },
      {
        p: `NZeTA är elektroniskt kopplad till det pass som du ansökte med. Om du förnyar ditt pass följer resetillståndet inte med till det nya — även om dess ${F.validYears} år egentligen inte har löpt ut. Du måste ansöka om en ny före resan.`,
      },
      { h2: "Res med det pass som du ansökte med" },
      {
        p: `Om du har mer än ett medborgarskap måste passet som du visar vid incheckningen vara det som din NZeTA är kopplad till. Visar du det andra passet hittar systemet inget resetillstånd, och du får inte gå ombord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Skadade pass är en risk i sig. En datasida som skadats av vatten eller är sönderriven kan underkännas även om giltighetstiden räcker, och chippet kanske inte går att läsa av i NZeTA-appen.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tullfria-mangder",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Tullfria mängder",
    title: "Tullfria mängder i Nya Zeeland: varor, alkohol, tobak och kontanter",
    description: `Varor över ${F.customsGoodsAllowance}, fler än ${F.customsCigarettes} cigaretter och kontanter från ${F.customsCashThreshold} måste du deklarera vid ankomsten.`,
    related: ["biosakerhet", "ankomstdeklaration", "lakemedel", "pengar-och-dricks"],
    blocks: [
      {
        p: `Tull och biosäkerhet är två separata kontroller med egna regler. Biosäkerheten gäller allt som kan skada Nya Zeelands natur; tullen gäller avgifter, GST och förbjudna varor. Du kan passera den ena kontrollen och bli stoppad i den andra.`,
      },
      { h2: "Varor som köpts utomlands" },
      {
        p: `Varor till ett sammanlagt värde av mer än ${F.customsGoodsAllowance} som du har köpt utomlands eller taxfree måste deklareras — gåvor inräknade. Medresenärer kan inte slå ihop sina tullfria mängder till ett större belopp.`,
      },
      { h2: "Alkohol och tobak" },
      {
        ul: [
          `De tullfria mängderna för alkohol och tobak gäller först från ${F.customsAlcoholAgeMin} års ålder.`,
          `Alkohol: mer än ${F.customsSpiritsBottles} flaskor sprit (högst 1,125 liter vardera) och ${F.customsWineBeerLitres} liter vin eller öl måste deklareras.`,
          `Tobak: mer än ${F.customsCigarettes} cigaretter eller ${F.customsCigarettes} gram tobaksvaror måste deklareras.`,
        ],
      },
      { h2: "Kontanter" },
      {
        p: `Den som har ${F.customsCashThreshold} eller mer med sig — eller motsvarande belopp i annan valuta — måste deklarera det. Det gäller även resecheckar, bankcheckar och postanvisningar, inte bara sedlar. Själva deklarationen är inget problem; att låta bli är det.`,
      },
      { h2: "Vad ett misstag kostar" },
      {
        p: `En falsk eller felaktig deklaration kostar omedelbart ${F.biosecurityInstantFine} — samma belopp som för odeklarerade riskvaror inom biosäkerheten.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Taxfreeköp på vägen till Nya Zeeland räknas också in i den tullfria mängden för varor. Att du köpte dem efter säkerhetskontrollen ändrar ingenting.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "lakemedel",
    enSlug: "medicines",
    added: ADDED,
    nav: "Läkemedel",
    title: "Ta med receptbelagda läkemedel till Nya Zeeland",
    description: `Du får ta med upp till ${F.medsMonthsPrescription} månaders förbrukning av receptbelagda läkemedel, men bara ${F.medsMonthsControlled} månads förbrukning av narkotikaklassade läkemedel. Båda kräver underlag och deklaration.`,
    related: ["tullfria-mangder", "ankomstdeklaration", "sjukvard", "vatskor-handbagage"],
    blocks: [
      {
        p: `Nya Zeeland behandlar läkemedel för eget bruk som import, och reglerna beror på vilket läkemedel det gäller. Att göra fel här är ett av få sätt att förvandla en okomplicerad ankomst till ett långt samtal vid gränsen.`,
      },
      { h2: "De två gränserna" },
      {
        ul: [
          `Receptbelagda läkemedel: upp till ${F.medsMonthsPrescription} månaders förbrukning.`,
          `P-piller: upp till ${F.medsMonthsContraceptive} månaders förbrukning.`,
          `Läkemedel som samtidigt är narkotikaklassade (controlled drugs): bara ${F.medsMonthsControlled} månads förbrukning.`,
        ],
      },
      {
        p: `Det är vid de narkotikaklassade läkemedlen som det blir känsligt. Starka smärtstillande medel, vissa ADHD-läkemedel och vissa sömnmedel hör hit, även om de skrivs ut helt rutinmässigt hemma.`,
      },
      { h2: "Det här måste du ha med dig" },
      {
        ul: [
          `En kopia av receptet eller ett läkarintyg om att du behandlas med läkemedlet.`,
          `Läkemedlet i originalförpackningen med etikett — inte i en dosask.`,
          `För narkotikaklassade läkemedel bör intyget ange läkemedlets namn och styrka.`,
        ],
      },
      { h2: "Deklarera" },
      {
        p: `Läkemedel anger du i New Zealand Traveller Declaration. Narkotikaklassade läkemedel måste deklareras. Själva deklarationen är inget problem; att komma med ett odeklarerat narkotikaklassat läkemedel är det.`,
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
        note: `Om din resa är längre än den tillåtna mängden räcker, ordna behandlingen i Nya Zeeland i stället för att ta med mer. Det som går utöver den tillåtna mängden räknas som import och inte längre som eget bruk.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "kryssning",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Kryssning",
    title: "Kryssningsresenärer behöver en NZeTA — oavsett medborgarskap",
    description:
      "Vid ankomst med kryssningsfartyg spelar listan över viseringsfria länder ingen roll: varje passagerare behöver en NZeTA, även spädbarn.",
    related: ["giltighet", "barn-och-spadbarn", "ansok-om-nzeta", "ankomstdeklaration"],
    blocks: [
      {
        p: `Den här regeln fungerar annorlunda än många tror. Vid flygresor är NZeTA bara avsedd för pass från viseringsfria länder. Vid kryssningar gäller den alla — oavsett vilket pass du har. För dig som reser med svenskt pass blir resultatet detsamma: du behöver en NZeTA i båda fallen.`,
      },
      { h2: "Varför det är annorlunda" },
      {
        p: `Ett kryssningsfartyg anlöper flera hamnar inom några dagar. I stället för att kontrollera varje passagerare i varje hamn kräver Nya Zeeland resetillstånd i förväg av alla passagerare och hanterar fartygets ankomst som en helhet.`,
      },
      { h2: "Vad det innebär i praktiken" },
      {
        ul: [
          `Varje passagerare behöver en egen NZeTA, även spädbarn.`,
          `Medborgarskapet ger ingen befrielse — listan över viseringsfria länder är inte måttstocken här.`,
          `Ansök om NZeTA innan du går ombord, inte först i den första hamnen i Nya Zeeland.`,
        ],
      },
      { h2: "Förlita dig inte på rederiet" },
      {
        p: `Vissa rederier påminner sina gäster, andra gör det inte — ansvaret ligger i vilket fall hos dig. Att nekas ombordstigning i början av en kryssning är värre än att avvisas på en flygplats, eftersom fartyget lägger ut utan dig.`,
      },
      { source: INZ_NZETA },
      {
        note: `Resetillståndet gäller i ${F.validYears} år. En ansökan täcker alltså även andra kryssningar under den perioden — så länge du har samma pass.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-nekad",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA nekad",
    title: "Vad som händer om din NZeTA nekas",
    description:
      "En nekad NZeTA är inte slutet på resan. En ny ansökan med samma uppgifter ändrar dock inte utfallet. Det här är nästa steg.",
    related: ["handlaggningstid", "nzeta-eller-visum", "kontrollera-status", "vanliga-misstag"],
    blocks: [
      {
        p: `De flesta ansökningar om NZeTA beviljas automatiskt. Om en ansökan inte beviljas skickas den antingen vidare för manuell granskning — vilket bara tar längre tid — eller avslås. Det är två olika saker, och de kräver olika reaktioner.`,
      },
      { h2: "Ta först reda på vilket fall det gäller" },
      {
        ul: [
          `Fortfarande under handläggning: beslutet tar vanligtvis ${DECISION}, ibland längre. Vänta i stället för att ansöka på nytt.`,
          `Avslagen: din ansökan har granskats och avslagits. Ytterligare en NZeTA med samma uppgifter leder till samma resultat.`,
        ],
      },
      { h2: "Varför NZeTA-ansökningar avslås" },
      {
        ul: [
          `Ditt pass omfattas inte av viseringsfriheten.`,
          `De uppgifter du angav stämmer inte med passet.`,
          `Frågor om tidigare brott eller om din migrationshistorik som kräver en fullständig granskning.`,
          `Du har redan använt upp din tid som besökare.`,
        ],
      },
      { h2: "Vad du kan göra i stället" },
      {
        p: `Beror det på ett inmatningsfel är det helt i sin ordning att rätta det och ansöka på nytt. Om NZeTA inte är ett alternativ för dig går vägen via ett besöksvisum — en mer omfattande ansökan som prövas av en handläggare. Lämna inte in den ena NZeTA-ansökan efter den andra i hopp om ett annat resultat: det mönstret blir i sig en del av ditt ärende.`,
      },
      { h2: "Låt inte tredje part ”fixa” det" },
      {
        p: `Ingen mellanhand har inflytande över beslutet, och ingen kan överklaga åt dig. Ansökningar görs uteslutande hos Immigration New Zealand: ${F.feeApp} i appen eller ${F.feeWeb} via webbplatsen.`,
      },
      { source: INZ_NZETA },
      {
        note: `Inte ens en beviljad NZeTA garanterar inresa. Det avgör gränsmyndigheten vid ankomsten, och att avvisas vid gränsen är något annat än en nekad NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dubbelt-medborgarskap",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dubbelt medborgarskap",
    title: "Dubbelt medborgarskap: med vilket pass ansöker du om NZeTA?",
    description:
      "NZeTA är kopplad till exakt ett pass, och det är med det passet du måste resa. Ett andra medborgarskap är inget problem — fel pass vid incheckningen är det.",
    related: ["passets-giltighet", "giltighet", "vanliga-misstag", "ansok-om-nzeta"],
    blocks: [
      {
        p: `Regeln är kort: NZeTA är elektroniskt kopplad till det pass som du ansökte med, och det är med exakt det passet du måste resa. Allt annat följer av det.`,
      },
      { h2: "Vilket pass du väljer" },
      {
        ul: [
          `Det måste vara ett pass från ett viseringsfritt land eller territorium — annars går det inte att få en NZeTA med det dokumentet. Det svenska passet uppfyller det kravet.`,
          `Om bara ett av dina pass uppfyller kravet, använd det.`,
          `Om båda uppfyller kravet, använd det som du faktiskt har med dig och visar vid incheckningen.`,
        ],
      },
      { h2: "Där det går fel" },
      {
        p: `Flygbolaget stämmer av passet i din hand mot registret. Är din NZeTA kopplad till ditt andra pass hittar systemet ingenting — och det är just det som personalen vid incheckningen går efter.`,
      },
      { h2: "Om du förnyar ett av passen" },
      {
        p: `Ett nytt pass innebär en ny NZeTA, även om resetillståndet annars skulle ha gällt i ${F.validYears} år. Det gäller det pass som din NZeTA är kopplad till.`,
      },
      { h2: "Nyzeeländskt medborgarskap" },
      {
        p: `Om ett av dina medborgarskap är nyzeeländskt reser du med ditt nyzeeländska pass och behöver ingen NZeTA alls. En ansökan med ditt andra pass ändrar ingenting i det.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "barn-och-spadbarn",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Barn och spädbarn",
    title: "Behöver barn och spädbarn en egen NZeTA?",
    description:
      "Ja. Varje resenär behöver en NZeTA i eget namn — även spädbarn som flyger i förälderns knä utan egen sittplats.",
    related: ["kostnad", "dokument-som-kravs", "passets-giltighet", "kryssning"],
    blocks: [
      {
        p: `Ja — varje resenär behöver en, även spädbarn. Det finns ingen familjeansökan, och ett barn kan inte föras in i en förälders resetillstånd. Varje person har ett eget pass och därmed också en egen NZeTA.`,
      },
      { h2: "Det gäller också" },
      {
        ul: [
          `Spädbarn som flyger i en förälders knä utan egen sittplats.`,
          `Barn som står på föräldrarnas bokning men har ett eget pass.`,
          `Kryssningsresenärer i alla åldrar.`,
        ],
      },
      { h2: "Ansökan för ett barn" },
      {
        ul: [
          `Använd barnets passuppgifter, inte en förälders.`,
          `Kraven på fotot gäller även barn — var extra noga med spädbarn.`,
          `Varje ansökan kostar ${F.feeApp} i appen eller ${F.feeWeb} via webbplatsen, plus avgiften på ${F.ivl} där den tas ut.`,
        ],
      },
      { h2: "Räkna för hela familjen" },
      {
        p: `En familj på fyra personer lämnar in fyra separata ansökningar och betalar avgiften fyra gånger. Den som gör varje ansökan via appen sparar per person skillnaden mellan ${F.feeApp} och ${F.feeWeb} — det blir en del pengar till slut.`,
      },
      { h2: "Barnpass går ut tidigare" },
      {
        p: `Barnpass utfärdas för kortare perioder än pass för vuxna. En NZeTA gäller i ${F.validYears} år, men ett barns pass kan gå ut dessförinnan — och då går inte heller NZeTA:n att använda. Kontrollera utgångsdatumet innan du utgår från att förra årets resetillstånd även täcker årets resa.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australiska-medborgare-och-invanare",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Bosatt i Australien",
    title: "Australiska medborgare behöver ingen NZeTA, men personer med permanent uppehållstillstånd gör det",
    description:
      "Australiska medborgare behöver varken visum eller NZeTA för Nya Zeeland. Den som bara har permanent uppehållstillstånd i Australien behöver en före avresan.",
    related: ["dubbelt-medborgarskap", "vad-ar-nzeta", "ansok-om-nzeta", "vilket-resetillstand"],
    blocks: [
      {
        p: `Den här sidan är relevant för dig om du bor i Australien eller har australiskt medborgarskap utöver det svenska. Nya Zeeland behandlar australiskt medborgarskap och australiskt permanent uppehållstillstånd (Permanent Residence) olika — det bör du känna till innan du bokar.`,
      },
      { h2: "Om du är australisk medborgare" },
      {
        p: `Du behöver varken visum eller NZeTA. Immigration New Zealand räknar australiska medborgare till de resenärer som inte behöver något av dem. Du reser ändå med ditt australiska pass och fyller i ankomstdeklarationen som alla andra. Om du också har svenskt pass beror det på vilket pass du reser med — se sidan om dubbelt medborgarskap.`,
      },
      { h2: "Om du har permanent uppehållstillstånd i Australien" },
      {
        p: `Du behöver en NZeTA. Permanent uppehållstillstånd i Australien ger inte samma inreserätt som medborgarskapet, och flygbolagen kontrollerar före ombordstigningen att resetillståndet finns. Med ditt svenska pass ansöker du om den som vilken annan resenär som helst — före resan, inte på flygplatsen.`,
      },
      {
        note: `Ett australiskt visum är inte detsamma som australiskt permanent uppehållstillstånd. Om du är osäker på vad du har, kontrollera beslutsbrevet (grant letter) från Department of Home Affairs innan du förlitar dig på det.`,
      },
      { h2: "Vidare resa till Australien" },
      {
        p: `Om du reser via Nya Zeeland på väg till eller från Australien behöver du ett giltigt visum från den australiska regeringen för inresa i Australien. Nya Zeeland utfärdar det inte, och NZeTA ersätter det inte.`,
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
    slug: "medicinsk-behandling",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Medicinsk behandling",
    title: "Resa till Nya Zeeland för medicinsk behandling? NZeTA räcker inte",
    description:
      "Om medicinsk behandling är syftet med resan kräver Immigration New Zealand ett Medical Treatment Visitor Visa. NZeTA täcker inte det.",
    related: ["sjukvard", "nzeta-eller-visum", "forlanga-vistelsen", "lakemedel"],
    blocks: [
      {
        p: `En NZeTA täcker vanliga besök — semester, familjebesök, affärsmöten. Den som reser just för att få behandling omfattas av andra regler.`,
      },
      { h2: "Vad som krävs i stället" },
      {
        p: `Immigration New Zealand hänvisar resenärer som kommer för medicinsk behandling till Medical Treatment Visitor Visa. Det är en visumansökan med egna krav, inte något som NZeTA kan användas till.`,
      },
      { h2: "Om du blir sjuk under resan" },
      {
        p: `Det är en annan situation. Behandling för något som händer under ditt besök är inte detsamma som en resa i syfte att få behandling. Om du därför behöver stanna längre än din vistelse tillåter handlar det om en förlängning — och den bör du ta upp innan din nuvarande vistelse tar slut.`,
      },
      {
        note: `Nya Zeelands offentliga sjukvård täcker inte de flesta besökare. Teckna en reseförsäkring med sjukvårdsskydd före avresan, oavsett varför du reser.`,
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
    slug: "nzeta-eller-visum",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA eller visum?",
    title: "NZeTA eller besöksvisum: vad behöver du egentligen?",
    description: `NZeTA täcker korta besök med pass från viseringsfria länder. Längre vistelser, arbete, studier över ${F.studyMonthsInTwelveMonths} månader och medicinsk behandling kräver visum.`,
    related: ["vad-ar-nzeta", "vistelsens-langd", "arbete-och-studier", "medicinsk-behandling"],
    blocks: [
      {
        p: `De flesta resenärer behöver bara besvara två frågor: omfattas mitt pass av viseringsfriheten, och ryms min resa inom ramen för en besöksvistelse? Är svaret ja på båda är NZeTA rätt väg. Svenska pass står utan villkor på den officiella listan över viseringsfria länder — för dig handlar det alltså om den andra frågan.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "En NZeTA räcker om" },
      {
        ul: [
          `du har pass från ett viseringsfritt land eller territorium.`,
          `du stannar upp till ${F.stayMonths} månader åt gången (${F.stayUkMonths} månader gäller bara resenärer med brittiskt pass).`,
          `du inte arbetar och eventuella studier inte varar längre än ${F.studyMonthsInTwelveMonths} månader.`,
        ],
      },
      { h2: "Du behöver i stället ett besöksvisum om" },
      {
        ul: [
          `ditt pass inte står på listan över viseringsfria länder.`,
          `du vill stanna längre än viseringsfriheten tillåter.`,
          `du redan har varit i landet ${F.stayMaxInTwelveMonths} månader under de senaste 12 månaderna.`,
          `du reser för medicinsk behandling.`,
          `du byter flyg på en annan flygplats än Auckland.`,
        ],
      },
      { h2: "Prisskillnaden är stor" },
      {
        p: `En NZeTA kostar ${F.feeApp} via den officiella appen plus avgiften på ${F.ivl}, alltså sammanlagt ${F.totalApp}. Ett besöksvisum kostar betydligt mer och tar längre tid att få beslut om. Ytterligare ett skäl att kontrollera vad som gäller för dig innan du betalar.`,
      },
      {
        note: `Immigration New Zealand har ett kontrollverktyg som ger ett exakt svar på den här frågan för ditt pass och din resa. Använd det i stället för att dra slutsatser utifrån en sammanfattning — även den här.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (engelska pages-guides.ts, kontrollerad 15 November 2026) ── */
  {
    slug: "vanliga-misstag",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Vanliga misstag",
    title: "Vanliga misstag med NZeTA — och hur du undviker dem",
    description:
      "Fel pass, uppgifter som inte stämmer, för sen ansökan, glömd NZTD: misstag som kan kosta dig ombordstigningen, vart och ett utifrån officiella anvisningar.",
    related: ["ansok-om-nzeta", "dubbelt-medborgarskap", "ankomstdeklaration", "nzeta-appen"],
    blocks: [
      {
        p: `Varje punkt nedan bygger på vad Immigration New Zealand och Nya Zeelands tullverk (New Zealand Customs) publicerar. De flesta är lätta att undvika om du känner till dem innan du ansöker.`,
      },
      { h2: "1. Ansöka om NZeTA med ett annat pass" },
      {
        p: `Enligt Immigration New Zealand måste du ansöka om NZeTA med ett pass, och det ska vara samma pass som du reser med. Om du har mer än ett pass, ansök med det som du visar vid incheckningen.`,
      },
      { h2: "2. Uppgifter som inte stämmer med passet" },
      {
        p: `Uppgifterna i din NZeTA måste alltid stämma med uppgifterna i det pass som du reser till Nya Zeeland med. Jämför namn, passnummer och datum med själva passet innan du skickar in ansökan.`,
      },
      { h2: "3. Ansöka för kort tid före avresan" },
      {
        p: `Immigration New Zealand ber dig räkna med ${DECISION}. Enligt myndigheten kan handläggningen ta upp till 3 dagar, och längre om ansökan behöver granskas närmare. Ansök om NZeTA i god tid före avresan.`,
      },
      { h2: "4. Tro att en ansökan gäller hela familjen" },
      {
        p: `På webbplatsen krävs en egen ansökan för varje medresenär. I den officiella appen kan du ansöka om NZeTA för upp till 10 personer samtidigt.`,
      },
      { h2: "5. Komma till incheckningen utan bekräftelse" },
      {
        p: `Enligt Immigration New Zealand måste du ha med dig bekräftelsemejlet för din NZeTA vid incheckningen. Spara det så att du kan öppna det på flygplatsen.`,
      },
      { h2: "6. Använda en inofficiell kanal" },
      {
        p: `Immigration New Zealand rekommenderar att du ansöker om NZeTA via den officiella webbplatsen eller den officiella appen. Adresserna till båda kanalerna finns på vår sida om den officiella webbplatsen och appen.`,
      },
      { h2: "7. Glömma New Zealand Traveller Declaration" },
      {
        p: `NZeTA och New Zealand Traveller Declaration (NZTD) är två separata saker. Enligt New Zealand Customs måste alla som reser in i Nya Zeeland fylla i en NZTD.`,
      },
      { h2: "8. Blanda ihop transit med ett uppehåll" },
      {
        ul: [
          `Transit genom Nya Zeeland är bara möjlig via Auckland International Airport.`,
          `Du måste stanna i flygplatsens transitområde.`,
          `Du får stanna i transit i upp till 24 timmar. Den som måste stanna längre än 24 timmar är inte transitpassagerare.`,
        ],
      },
      { h2: "9. Tappa bort 12-månadersgränsen" },
      {
        p: `Enligt Immigration New Zealand får du vara i Nya Zeeland i högst ${F.stayMaxInTwelveMonths} månader under en 12-månadersperiod. Räkna därför ihop dina tidigare vistelser innan du planerar nästa resa. Dessutom måste du ha minst ${F.fundsPerMonth} per månad till ditt förfogande, eller ${F.fundsPerMonthPrepaid} per månad om ditt boende redan är betalt.`,
      },
      {
        note: `Om du är osäker på om någon av dessa punkter berör din resa, titta på Immigration New Zealands NZeTA-sida före avresan.`,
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
    slug: "nzeta-appen",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "NZeTA-appen",
    title: "Den officiella NZeTA-appen: vad den kan och vem som står bakom den",
    description:
      "Den kostnadsfria NZeTA-appen kommer från Nya Zeelands ministerium MBIE. För iOS och Android, upp till 10 personer per betalning, billigare än webbplatsen.",
    related: ["ansok-om-nzeta", "officiella-webbplatsen", "barn-och-spadbarn", "vanliga-misstag"],
    blocks: [
      {
        p: `Immigration New Zealand erbjuder två sätt att ansöka om NZeTA: webbplatsen och mobilappen. Appen ges ut av Nya Zeelands Ministry of Business, Innovation and Employment (MBIE), som beskriver den som en kostnadsfri, officiell app från Nya Zeelands regering.`,
      },
      { h2: "Var du hittar den" },
      {
        ul: [
          `Apple App Store (iOS): listad som NZeTA, utvecklare Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): utvecklare Ministry Of Business, Innovation & Employment, paketnamn nz.govt.mbie.eta.`,
          `Länkar till båda butikerna finns på Immigration New Zealands NZeTA-sida.`,
        ],
      },
      {
        p: `Nedladdningen är gratis. Ansökan och betalning av avgifterna, inklusive International Visitor Conservation and Tourism Levy (IVL), gör du i appen.`,
      },
      { h2: "Vad appen kan" },
      {
        ul: [
          `Den skannar ditt pass och hämtar på så sätt dina uppgifter.`,
          `Den skannar ditt kredit- eller betalkort för betalningen.`,
          `Du kan ansöka om och betala upp till 10 NZeTA för familj eller grupp i en enda betalning.`,
          `MBIE beskriver appen som det snabbaste sättet att få en NZeTA; ansökan ska ta mindre än 5 minuter.`,
        ],
      },
      { h2: "Varför appen i stället för webbplatsen" },
      {
        p: `Enligt Immigration New Zealand är appen billigare än webbplatsen, och med den kan du ansöka för upp till 10 personer samtidigt. På webbplatsen behöver varje person en egen ansökan. Immigration New Zealand anger priset som ”från ${F.feeApp}”.`,
      },
      { h2: "Nyheter enligt MBIE" },
      {
        ul: [
          `Version 1.6.0 (26 oktober 2025): Sedan den 3 november 2025 kan resenärer från Kina och från länder i Pacific Islands Forum med ett giltigt australiskt visum ansöka om NZeTA för resan från Australien till Nya Zeeland.`,
          `Version 1.7.8: Skärmen för registrering av passuppgifter har förbättrats, och det finns mer information om hur Immigration New Zealand samlar in och lagrar uppgifter, särskilt biometriska uppgifter.`,
        ],
      },
      {
        note: `Statusen för en ansökan kan du kontrollera på Immigration New Zealands sida nzeta.immigration.govt.nz/check-status.`,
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
    slug: "officiella-webbplatsen",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Officiella webbplatsen",
    title: "Den officiella NZeTA-webbplatsen och appen: så känner du igen dem",
    description:
      "Två officiella vägar till NZeTA: Immigration New Zealands webbplats och myndighetens app. Vilka adresser du ska hålla utkik efter och vilka sidor som är officiella.",
    related: ["ansok-om-nzeta", "nzeta-appen", "kontrollera-status", "ankomstdeklaration"],
    blocks: [
      {
        p: `Immigration New Zealand rekommenderar att du ansöker om NZeTA via den officiella webbplatsen eller den officiella appen. På den här sidan finns adresserna till dessa kanaler, så att du kan kontrollera var du befinner dig innan du anger pass- eller kortuppgifter.`,
      },
      { h2: "De officiella kanalerna" },
      {
        ul: [
          `Information: immigration.govt.nz — NZeTA-sidan länkar till ansökningsformuläret och till appen.`,
          `Ansökningsformulär: nzeta.immigration.govt.nz`,
          `Statuskontroll: nzeta.immigration.govt.nz/check-status`,
          `App: NZeTA, utvecklare Ministry of Business, Innovation and Employment i App Store, paketet nz.govt.mbie.eta på Google Play.`,
        ],
      },
      { h2: "Det officiella priset" },
      {
        p: `Immigration New Zealand anger priset som ”från ${F.feeApp}” och påpekar att appen är billigare än webbplatsen. Hur ansökningsavgiften och avgiften IVL hänger ihop förklaras på vår sida om kostnader.`,
      },
      { h2: "Fler officiella sidor för din resa" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Enligt New Zealand Customs måste alla som reser in i Nya Zeeland lämna en deklaration, och det är kostnadsfritt.`,
      },
      {
        note: `Den här webbplatsen är en oberoende guide. Den tar varken emot ansökningar eller betalningar. Ansökningar om NZeTA görs uteslutande via den officiella webbplatsen och appen som nämns ovan.`,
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
    slug: "nyheter",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Nyheter",
    title: "Nyheter om NZeTA och gränsen: daterade ändringar från officiella källor",
    description:
      "Ändringar av NZeTA, eGates och flygplatstrafik som berör besökare i Nya Zeeland — var och en med datum och officiell källa.",
    related: ["egate-nya-zeeland", "vad-ar-nzeta", "kollektivtrafik", "nzeta-appen"],
    blocks: [
      {
        p: `Här finns ändringar som vi har bekräftat på officiella sidor från Nya Zeelands regering och trafikföretagen, de senaste först. Listan är inte fullständig: vi tar bara med det som vi har kunnat bekräfta på en officiell sida.`,
      },
      { h2: "23 november 2026 — Christchurch Metro slutar ta emot Metrocard och kontanter" },
      {
        p: `På Metros bussar i Christchurch tas Metrocard och kontanter fortfarande emot. Enligt Christchurch Airport avskaffas de dock den 23 november 2026. Från det datumet kan du inte längre betala resor med Metro med Metrocard eller kontant. Metro använder numera Motu Move för betalning och biljetter.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Fram till september 2027 — eGates byts ut" },
      {
        p: `New Zealand Customs byter ut eGates i hela landet fram till september 2027 och påpekar att väntetiderna därför kan bli längre än vanligt. Den som reser ut under den perioden bör enligt tullen räkna med extra tid för avgång och tullklarering.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 november 2025 — NZeTA för medborgare i Kina och Pacific Islands Forum vid resa från Australien" },
      {
        p: `Medborgare i Kina eller i ett land i Pacific Islands Forum som reser från Australien till Nya Zeeland med ett giltigt australiskt visum kan ansöka om NZeTA. Enligt MBIE:s versionsinformation för version 1.6.0 av NZeTA-appen gäller det resor från och med den 3 november 2025. Vilka australiska visum som berättigar avgörs av Immigration New Zealand; kontrollera det på myndighetens NZeTA-sida innan du ansöker. För resenärer med svenskt pass innebär detta ingen förändring.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 oktober 2025 — eGates för ytterligare 11 länder och territorier" },
      {
        p: `Tullen har öppnat sina eGates för passinnehavare från Argentina, Brasilien, Chile, Mexiko, Hongkong, Malaysia, Taiwan, Thailand, Filippinerna, Seychellerna och San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Maj 2025 — eGates för ytterligare 11 länder och territorier" },
      {
        p: `Tullen har lagt till Andorra, Island, Liechtenstein, Monaco, Norge, Vatikanstaten, Macao, Oman, Kuwait, Bahrain och Förenade Arabemiraten på eGate-listan.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 september 2024 — eGates för alla 27 EU-medlemsstater" },
      {
        p: `Sedan den 23 september 2024 kan innehavare av e-pass från alla 27 medlemsstater i Europeiska unionen — alltså även från Sverige — använda Nya Zeelands eGates vid inresa och utresa.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 maj 2024 — Lägsta åldern för eGates sänkt från 12 till ${F.egateMinAge} år` },
      {
        p: `Tullen har sänkt den lägsta åldern för eGates från 12 till ${F.egateMinAge} år och öppnat dem för ytterligare sex länder.`,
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
