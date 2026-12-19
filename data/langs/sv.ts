import { FACTS as F, type LangContent } from "./_schema";
import { SV_PRACTICAL } from "./sv-practical";

/* F.decisionTypical ("72 hours") på svenska. Om F ändras, ändra även här. */
const DECISION = "72 timmar"; // = F.decisionTypical

/*
 * Svenska (/sv/). Läsare = innehavare av svenskt pass.
 *
 * Sverige står utan villkor på den officiella listan över viseringsfria länder
 * (nzeta-eligibility.md) → NZeTA räcker, inget visum.
 * Vistelse: 3 månader per inresa (6 månader gäller bara brittiska pass),
 * högst 6 månader inom 12 månader.
 * Belopp alltid från F (data/facts.ts), aldrig som siffror i texten.
 */
export const sv: LangContent = {
  code: "sv",
  htmlLang: "sv",
  label: "Svenska",
  audience: "Resenärer med svenskt pass",
  siteName: "NZeTA-guiden",
  tagline: "Nya Zeelands resetillstånd förklarat steg för steg",
  homeTitle: `NZeTA för svenskar: ${F.totalApp} totalt och giltig i ${F.validYears} år`,
  homeDescription: `Svensk guide till NZeTA: ansökningsavgift ${F.feeApp} plus avgiften IVL på ${F.ivl}, totalt ${F.totalApp}. Giltig i ${F.validYears} år, vistelse i upp till ${F.stayMonths} månader per inresa.`,
  homeLead: `Med svenskt pass behöver du inget visum till Nya Zeeland, men du behöver en NZeTA. Sverige står utan villkor på den officiella listan över viseringsfria länder. NZeTA kostar ${F.feeApp} i den officiella appen plus avgiften på ${F.ivl} – totalt ${F.totalApp}. Beslutet kommer normalt inom ${DECISION}.`,
  officialLinkLabel: "Ansök på Nya Zeelands officiella webbplats",
  sticky: {
    title: `Ansök om NZeTA – ${F.totalApp} inklusive avgift`,
    sub: "Officiell app och webbplats från Immigration New Zealand · oberoende guide",
    button: "Ansök nu",
  },
  disclaimer:
    "Det här är en oberoende guide. Vi har ingen koppling till Nya Zeelands regering, tar inte emot ansökningar och tar inte ut några avgifter.",
  ui: {
    updated: "Uppdaterad",
    pages: "Alla ämnen",
    backToTop: "Till toppen",
    languages: "Språk",
    years: "års giltighet",
    monthsPerEntry: "månader per inresa",
    decision: "Beslut oftast inom",
    faq: "Vanliga frågor",
  },
  pages: [
    {
      slug: "vad-ar-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Vad är NZeTA",
      title: "Vad är NZeTA? Ett resetillstånd, inte ett visum",
      description:
        "NZeTA är ett förhandstillstånd för pass från viseringsfria länder. Vad det omfattar, vem som behöver det och vad det uttryckligen inte är.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) är ett tillstånd som du måste ha före avresan. Det gäller resenärer med pass från ett viseringsfritt land – Sverige står utan villkor på den listan – samt kryssningspassagerare och resenärer i transit via Auckland.`,
        },
        { h2: "Det är inget visum" },
        {
          p: `Det här är den viktigaste punkten. Med NZeTA får du gå ombord och anmäla dig vid inresan. Om du faktiskt släpps in i landet avgör gränsmyndigheten i Nya Zeeland, inte NZeTA.`,
        },
        {
          ul: [
            `Tillståndet kopplas elektroniskt till ditt pass – du behöver inte skriva ut något.`,
            `Det gäller i ${F.validYears} år och för flera inresor.`,
            `Det tillåter vistelser på upp till ${F.stayMonths} månader per inresa.`,
          ],
        },
        {
          note: `Sex månaders vistelse gäller bara brittiska pass. Med svenskt pass är det ${F.stayMonths} månader – även om du läser något annat i sammanfattningar på nätet.`,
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
      slug: "kostnad",
      enSlug: "cost",
      nav: "Kostnad",
      title: `Vad kostar NZeTA? ${F.totalApp} – i två delar`,
      description: `Ansökningsavgiften är ${F.feeApp} i den officiella appen (${F.feeWeb} i webbläsaren). Till det kommer avgiften IVL på ${F.ivl}.`,
      blocks: [
        {
          p: `Priset anges ofta fel, eftersom det består av två delar och skiljer sig beroende på hur du ansöker.`,
        },
        { h2: "De två delarna" },
        {
          ul: [
            `Ansökningsavgift: ${F.feeApp} i den officiella appen, ${F.feeWeb} via webbplatsen.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Totalt: ${F.totalApp} via appen, ${F.totalWeb} via webbplatsen.`,
          ],
        },
        { h2: "Varför andra webbplatser tar mer betalt" },
        {
          p: `Kommersiella förmedlare fyller i samma formulär och lägger på en serviceavgift. De fattar inte beslutet och kan inte heller påskynda det. Det är samma myndighet som beslutar i båda fallen.`,
        },
        {
          note: `Appen är billigare än att ansöka i webbläsaren. Det är ingen rabatt från en byrå, utan den officiella prisskillnaden.`,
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
      slug: "vistelsens-langd",
      enSlug: "length-of-stay",
      nav: "Vistelsens längd",
      title: `Hur länge får du stanna med NZeTA? ${F.stayMonths} månader`,
      description: `Med svenskt pass får du stanna i upp till ${F.stayMonths} månader per inresa – och högst ${F.stayMaxInTwelveMonths} månader inom 12 månader.`,
      blocks: [
        {
          p: `Du får stanna i upp till ${F.stayMonths} månader per inresa. Men bakom det finns en andra gräns som många missar.`,
        },
        { h2: `Högst ${F.stayMaxInTwelveMonths} månader inom 12 månader` },
        {
          p: `Nya Zeeland räknar bakåt från ditt planerade utresedatum. Under den perioden på 12 månader får du sammanlagt inte ha vistats i landet mer än ${F.stayMaxInTwelveMonths} månader. Att resa ut och in flera gånger upphäver inte den gränsen.`,
        },
        { h2: "Vad gränsmyndigheten dessutom vill se" },
        {
          ul: [
            `Ett pass som är giltigt i minst ${F.passportValidityMonths} månader efter utresan.`,
            `Bevis på vidare- eller återresa.`,
            `Medel för vistelsen: cirka ${F.fundsPerMonth} per månad, eller ${F.fundsPerMonthPrepaid} om boendet redan är betalt.`,
          ],
        },
        {
          note: `Passets giltighet räknas från den planerade utresedagen, inte från inresedagen.`,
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
      slug: "arbete-och-studier",
      enSlug: "work-and-study",
      nav: "Arbete och studier",
      title: `Får du arbeta med NZeTA? Nej – men studera i upp till ${F.studyMonthsInTwelveMonths} månader`,
      description: `Som besökare får du gå kurser i upp till ${F.studyMonthsInTwelveMonths} månader. Arbete är inte tillåtet, och begreppet är bredare än många tror.`,
      blocks: [
        {
          p: `NZeTA ger dig inresa som besökare. Villkoren för en besöksvistelse avgör vad du får göra i landet – och de är snäva.`,
        },
        { h2: "Arbete är inte tillåtet" },
        {
          p: `Det gäller även om uppdraget är kort, verkar vara obetalt eller ersätts av en arbetsgivare utanför Nya Zeeland. Om inkomst är en del av syftet med resan behöver du ett arbetsvisum.`,
        },
        { h2: `Studier i upp till ${F.studyMonthsInTwelveMonths} månader` },
        {
          p: `Kortare kurser är möjliga. Gränsen är ${F.studyMonthsInTwelveMonths} månaders utbildning inom 12 månader. För längre program krävs ett studentvisum, och det ändrar ingenting att du redan har blivit antagen.`,
        },
        {
          ul: [
            `Att delta i en konferens går i regel bra – att tala där mot betalning gör det inte.`,
            `Volontärarbete kan räknas som arbete om det ersätter en betald tjänst.`,
            `Distansarbete för en utländsk arbetsgivare är inte automatiskt tillåtet.`,
          ],
        },
        {
          note: `Är du osäker, fråga Immigration New Zealand före resan. Att bli avvisad vid gränsen kostar betydligt mer än frågan.`,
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
      slug: "ansok-om-nzeta",
      enSlug: "how-to-apply",
      nav: "Ansök om NZeTA",
      title: "Så ansöker du om NZeTA – och var",
      description: `Du ansöker i den officiella appen eller på Nya Zeelands officiella webbplats. Beslutet kommer oftast inom ${DECISION}.`,
      blocks: [
        {
          p: `Det finns exakt två officiella vägar: appen från Immigration New Zealand och myndighetens webbplats. Allt annat är förmedlare. Med svenskt pass kan du ansöka direkt – Sverige står utan villkor på listan över viseringsfria länder.`,
        },
        { h2: "Det här behöver du ha till hands" },
        {
          ul: [
            `Det pass som du faktiskt ska resa med.`,
            `Ett betalningssätt för ${F.totalApp} (app) eller ${F.totalWeb} (webbplats).`,
            `En e-postadress som du kommer åt även under resan.`,
          ],
        },
        { h2: "När du ska ansöka" },
        {
          p: `Beslutet kommer normalt inom ${DECISION}, men det kan ta längre tid. Ansök inte samma dag som du reser. Flygbolagen kontrollerar statusen vid incheckningen.`,
        },
        {
          note: `Fyll i namn, passnummer och födelsedatum exakt som de står i passet. Avvikelser är den vanligaste orsaken till problem vid ombordstigningen.`,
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
      slug: "ankomstdeklaration",
      enSlug: "traveller-declaration",
      nav: "Ankomstdeklaration",
      title: "New Zealand Traveller Declaration: obligatorisk, kostnadsfri och digital",
      description: `Utöver NZeTA måste alla resenärer lämna en ankomstdeklaration. Den är kostnadsfri och kan lämnas från ${F.nztdHoursBefore} timmar före avresan.`,
      blocks: [
        {
          p: `NZeTA är inte det enda dokumentet. Före ankomsten måste alla resenärer fylla i New Zealand Traveller Declaration (NZTD) – även barn.`,
        },
        { h2: "Kostnadsfri och skild från NZeTA" },
        {
          p: `Deklarationen kostar ingenting. Den kan lämnas från ${F.nztdHoursBefore} timmar före avresan och ersätter det tidigare papperskortet.`,
        },
        { h2: "Varför den är viktig" },
        {
          p: `I deklarationen uppger du bland annat vilka livsmedel, växt- eller djurprodukter du har med dig. Felaktiga eller utelämnade uppgifter bestraffas enligt reglerna för biosäkerhet – en överträdelse kostar omedelbart ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Fyll i deklarationen före flygningen, inte ombord. Utan uppkoppling blir det onödigt stressigt.`,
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
      slug: "biosakerhet",
      enSlug: "biosecurity",
      nav: "Biosäkerhet",
      title: `Biosäkerhet i Nya Zeeland: ${F.biosecurityInstantFine} direkt vid felaktig uppgift`,
      description: `Nya Zeeland kontrollerar livsmedel och naturprodukter strängt. En odeklarerad vara kostar ${F.biosecurityInstantFine} – även om det inte var avsiktligt.`,
      blocks: [
        {
          p: `Nya Zeeland är en önation med ett jordbruk som är beroende av att vissa skadegörare hålls borta. Kontrollerna vid inresan är därför stränga, och de tillämpas.`,
        },
        { h2: "Böterna kommer direkt" },
        {
          ul: [
            `Odeklarerade riskvaror: ${F.biosecurityInstantFine} i omedelbara böter.`,
            `Allvarligare fall: upp till ${F.biosecurityMaxFine} eller upp till ${F.biosecurityMaxPrisonYears} års fängelse.`,
            `Ett misstag skyddar inte – det som räknas är om du har deklarerat varan.`,
          ],
        },
        { h2: "Det som ofta ställer till problem" },
        {
          p: `Frukt från flygplanet, nötter och torkad frukt i handbagaget, honung, charkuterier, vandringskängor med jordrester och souvenirer av trä. Är du osäker: deklarera. Att deklarera kostar ingenting, och i värsta fall beslagtas varan.`,
        },
        {
          note: `Det finns avfallskärl för biosäkerhet före kontrollen. Att slänga något där är gratis – att behålla det utan att deklarera det är det inte.`,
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
      slug: "handlaggningstid",
      enSlug: "processing-time",
      nav: "Handläggningstid",
      title: `Hur lång tid tar NZeTA? Räkna med ${DECISION}`,
      description: `De flesta ansökningar avgörs inom några minuter. Immigration New Zealand anger ändå ${DECISION} som riktvärde – och det är det du bör planera efter.`,
      blocks: [
        {
          p: `Den officiella uppgiften är upp till ${DECISION}. I praktiken beviljas en stor del av ansökningarna automatiskt inom några minuter. Det bör du dock inte räkna med.`,
        },
        { h2: "Vad som fördröjer ett beslut" },
        {
          ul: [
            `En uppgiven tidigare dom eller en tidigare utvisning.`,
            `Uppgifter som inte exakt stämmer med passet.`,
            `Ett foto som inte kan behandlas.`,
            `En ansökan strax före lov- och semesterperioder, när många ansöker samtidigt.`,
          ],
        },
        { h2: "När du bör ansöka" },
        {
          p: `Så snart resan är bestämd – och innan du bokar något som inte går att få återbetalt. Flygbolagen kontrollerar tillståndet elektroniskt vid incheckningen. Så länge inget beslut finns kan du inte flyga.`,
        },
        {
          note: `Ingen officiell kanal erbjuder snabbhandläggning mot avgift. Förmedlare som lovar snabbare handläggning mot extra betalning kan inte påverka kön.`,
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
      slug: "giltighet",
      enSlug: "validity",
      nav: "Giltighet",
      title: `Hur länge gäller NZeTA? ${F.validYears} år, flera inresor`,
      description: `En beviljad NZeTA gäller i ${F.validYears} år från utfärdandet – eller tills ditt pass går ut, beroende på vad som inträffar först.`,
      blocks: [
        {
          p: `En beviljad NZeTA gäller i ${F.validYears} år från utfärdandedatumet, eller tills det kopplade passet går ut. Det som inträffar först gäller.`,
        },
        { h2: "Flera inresor" },
        {
          p: `Under den perioden kan du resa in så många gånger du vill. För varje vistelse gäller den tillåtna vistelsetiden, och gränsmyndigheten prövar varje inresa på nytt.`,
        },
        { h2: "Nytt pass betyder ny NZeTA" },
        {
          p: `Tillståndet är knutet till det pass som du ansökte med. Om du förnyar passet, byter namn eller reser med ett annat medborgarskap måste du ansöka på nytt. Det går inte att överföra tillståndet.`,
        },
        { h2: "Kryssningspassagerare" },
        {
          p: `Kryssningspassagerare behöver en NZeTA oavsett medborgarskap, och samma giltighetstid gäller. Om din resa ligger nära utgångsdatumet, kontrollera det innan fartyget avgår.`,
        },
        {
          note: `Giltigheten räknas från utfärdandet, inte från din resa. En NZeTA som du sökte för två år sedan inför en annan semester kan just ha gått ut.`,
        },
      ],
    },
    {
      slug: "transit-auckland",
      enSlug: "transit",
      nav: "Transit i Auckland",
      title: "Behöver du NZeTA bara för att byta flyg i Auckland?",
      description:
        "Oftast ja. Det är vid transit som tillståndet oftast glöms bort – trots att man aldrig lämnar flygplatsen.",
      blocks: [
        {
          p: `I de flesta fall ja. Transit är just det krav som förbises, eftersom ett flygbyte i många länder inte kräver någonting. Nya Zeeland hör inte dit: de flesta passagerare som byter flyg på Auckland International Airport behöver en NZeTA.`,
        },
        { h2: "Varför det så ofta går fel" },
        {
          ul: [
            `Du reser inte in – det känns inte som något man behöver tillstånd för.`,
            `Kontrollen sker på avreseflygplatsen, inte vid ankomsten.`,
            `Utan tillstånd nekar flygbolaget dig att resa. Resan tar slut innan den har börjat.`,
          ],
        },
        { h2: "Vad du ska göra" },
        {
          p: `Ansök om NZeTA före avresan, precis som alla andra resenärer: ${F.feeApp} i den officiella appen eller ${F.feeWeb} via webbplatsen, och räkna med de ${DECISION} som ett beslut normalt tar.`,
        },
        {
          note: `Om din resplan ändras och flygbytet blir en längre vistelse utanför flygplatsen är du inte längre transitpassagerare utan besökare – då gäller villkoren för besöksvistelser.`,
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
      slug: "vanliga-fragor",
      enSlug: "faq",
      nav: "Vanliga frågor",
      title: "NZeTA: vanliga frågor",
      description:
        "Korta svar på de frågor som oftast ställs om Nya Zeelands resetillstånd.",
      blocks: [
        { h2: "Behöver jag visum med svenskt pass?" },
        {
          p: `Nej. Sverige står utan villkor på den officiella listan över viseringsfria länder. Du behöver en NZeTA, inte ett visum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Kostar NZeTA verkligen ${F.totalApp}?` },
        {
          p: `Ansökningsavgiften är ${F.feeApp} i appen eller ${F.feeWeb} i webbläsaren, och avgiften på ${F.ivl} tas ut samtidigt. Sammanlagt betalar de flesta resenärer ${F.totalApp} till ${F.totalWeb}.`,
        },
        { h2: "Är appen verkligen billigare än webbplatsen?" },
        { p: `Ja, NZ$6 billigare – för exakt samma tillstånd.` },
        { h2: "Behöver barn en egen NZeTA?" },
        {
          p: `Ja. Varje resenär behöver en egen, även spädbarn, och den ska alltid gälla barnets eget pass.`,
        },
        { h2: "Behöver jag NZeTA bara för att byta flyg?" },
        {
          p: `De flesta passagerare som byter flyg i Auckland behöver en – även om de aldrig lämnar flygplatsen.`,
        },
        { h2: "Jag har fått ett nytt pass. Gäller min NZeTA fortfarande?" },
        { p: `Nej. Den är knuten till det gamla passet. Ansök på nytt med det nya passet.` },
        { h2: "Garanterar NZeTA att jag får resa in?" },
        {
          p: `Nej. Den ger dig rätt att resa dit. Om du får resa in avgör gränsmyndigheten vid ankomsten.`,
        },
        { h2: "Får jag arbeta i Nya Zeeland med NZeTA?" },
        {
          p: `Nej. Affärsbesök som möten och konferenser är tillåtna, men inte en anställning hos en nyzeeländsk arbetsgivare.`,
        },
        { h2: `Hur länge får jag stanna?` },
        {
          p: `Med svenskt pass upp till ${F.stayMonths} månader per inresa, och högst ${F.stayMaxInTwelveMonths} månader inom 12 månader. De ofta nämnda sex månaderna per inresa gäller bara brittiska pass.`,
        },
      ],
    },
    {
      slug: "vilket-resetillstand",
      enSlug: "travel-authorisations-compared",
      nav: "Vilket tillstånd?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: vilket resetillstånd behöver du till vad?",
      description:
        "Liknande namn, mycket olika regler. Vilket system som gäller för vilket resmål – och vilka förväxlingar som verkligen kostar pengar.",
      blocks: [
        {
          p: `Elektroniska resetillstånd ser utbytbara ut utifrån. Det är de inte. Varje land har sitt eget system, med en egen landslista, ett eget pris och en egen syn på vad dokumentet egentligen är – vissa är visum, andra uttryckligen inte.`,
        },
        { h2: "Nya Zeeland – NZeTA" },
        {
          p: `Med svenskt pass gäller: NZeTA, inget visum. ${F.totalApp} totalt (${F.feeApp} i ansökningsavgift plus ${F.ivl} i avgift), giltig i ${F.validYears} år.`,
        },
        { h2: "Australien – eVisitor eller ETA" },
        {
          p: `Australien använder två system beroende på pass. eVisitor (subclass 651) är ett visum och är kostnadsfritt. ETA (subclass 601) är det avgiftsbelagda alternativet och söks i den officiella appen.`,
        },
        { h2: "Sydkorea – K-ETA" },
        {
          p: `⚠️ Många nationaliteter är för närvarande tillfälligt undantagna från K-ETA. Den första frågan är alltså inte hur du ansöker, utan om du alls behöver ett. Kontrollera det på den officiella K-ETA-webbplatsen innan du betalar.`,
        },
        { h2: "Storbritannien – ETA" },
        {
          p: `För vistelser på upp till 6 månader i Storbritannien, Jersey, Guernsey och Isle of Man. GOV.UK anger priset till £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "USA – ESTA, och Kanada – eTA" },
        {
          p: `Båda länderna har jämförbara system för viseringsfria resenärer. Vi anger inte deras avgifter här, eftersom vi inte kunde stämma av de aktuella beloppen mot officiella källor när sidan skrevs. Gå direkt till de officiella webbplatserna, och bara till dem: esta.cbp.dhs.gov för USA och canada.ca för Kanada.`,
        },
        { h2: "Förväxlingarna som kostar pengar" },
        {
          ul: [
            `Att anta att ett tillstånd täcker en resa genom flera länder. Varje resmål är separat – även ett mellanstopp där du lämnar flygplatsen.`,
            `Att anta att det är ett visum. Vissa är det, andra inte, och det avgör vad du får göra på plats.`,
            `Att anta att det angivna priset är slutpriset. Flera system tar ut en separat avgift.`,
            `Att ansöka via en avgiftsbelagd förmedlare i tron att det går snabbare. Det är samma formulär och samma beslut.`,
          ],
        },
      ],
    },
    /* Praktiska sidor efter ankomsten (sv-practical.ts) */
    ...SV_PRACTICAL,
  ],
};
