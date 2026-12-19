import { FACTS as F, type LangContent } from "./_schema";
import { DA_PRACTICAL } from "./da-practical";

/* F.decisionTypical ("72 hours") på dansk. Hvis F ændres, skal dette også ændres. */
const DECISION = "72 timer"; // = F.decisionTypical

/*
 * Dansk (/da/). Læsere = indehavere af dansk pas.
 *
 * Danmark står uden betingelser på den officielle liste over visumfrie lande
 * (nzeta-eligibility.md) → NZeTA er nok, intet visum.
 * Ophold: 3 måneder pr. indrejse (6 måneder gælder kun britiske pas),
 * højst 6 måneder inden for 12 måneder.
 * Beløb altid fra F (data/facts.ts), aldrig som tal i teksten.
 */
export const da: LangContent = {
  code: "da",
  htmlLang: "da",
  label: "Dansk",
  audience: "Rejsende med dansk pas",
  siteName: "NZeTA-guiden",
  tagline: "New Zealands rejsetilladelse forklaret trin for trin",
  homeTitle: `NZeTA for danskere: ${F.totalApp} i alt og gyldig i ${F.validYears} år`,
  homeDescription: `Dansk guide til NZeTA: ansøgningsgebyr ${F.feeApp} plus afgiften IVL på ${F.ivl}, i alt ${F.totalApp}. Gyldig i ${F.validYears} år, ophold på op til ${F.stayMonths} måneder pr. indrejse.`,
  homeLead: `Med dansk pas skal du ikke have visum til New Zealand, men du skal have en NZeTA. Danmark står uden betingelser på den officielle liste over visumfrie lande. NZeTA koster ${F.feeApp} i den officielle app plus afgiften på ${F.ivl} – i alt ${F.totalApp}. Afgørelsen kommer normalt inden for ${DECISION}.`,
  officialLinkLabel: "Ansøg på New Zealands officielle hjemmeside",
  sticky: {
    title: `Ansøg om NZeTA – ${F.totalApp} inklusive afgift`,
    sub: "Officiel app og hjemmeside fra Immigration New Zealand · uafhængig guide",
    button: "Ansøg nu",
  },
  disclaimer:
    "Dette er en uafhængig guide. Vi har ingen tilknytning til New Zealands regering, modtager ikke ansøgninger og opkræver ingen gebyrer.",
  ui: {
    updated: "Opdateret",
    pages: "Alle emner",
    backToTop: "Til toppen",
    languages: "Sprog",
    years: "års gyldighed",
    monthsPerEntry: "måneder pr. indrejse",
    decision: "Afgørelse oftest inden for",
    faq: "Ofte stillede spørgsmål",
  },
  pages: [
    {
      slug: "hvad-er-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Hvad er NZeTA",
      title: "Hvad er NZeTA? En rejsetilladelse, ikke et visum",
      description:
        "NZeTA er en forhåndstilladelse for pas fra visumfrie lande. Hvad den dækker, hvem der skal have den, og hvad den udtrykkeligt ikke er.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) er en tilladelse, som du skal have inden afrejsen. Den gælder for rejsende med pas fra et visumfrit land – Danmark står uden betingelser på den liste – samt for krydstogtpassagerer og rejsende i transit via Auckland.`,
        },
        { h2: "Det er ikke et visum" },
        {
          p: `Det er det vigtigste at forstå. Med NZeTA må du gå om bord og melde dig ved indrejsen. Om du rent faktisk får lov at rejse ind i landet, afgør grænsemyndighederne i New Zealand – ikke NZeTA.`,
        },
        {
          ul: [
            `Tilladelsen knyttes elektronisk til dit pas – du behøver ikke at printe noget.`,
            `Den gælder i ${F.validYears} år og til flere indrejser.`,
            `Den giver ophold på op til ${F.stayMonths} måneder pr. indrejse.`,
          ],
        },
        {
          note: `Seks måneders ophold gælder kun britiske pas. Med dansk pas er det ${F.stayMonths} måneder – også selvom du læser noget andet i oversigter på nettet.`,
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
      slug: "pris",
      enSlug: "cost",
      nav: "Pris",
      title: `Hvad koster NZeTA? ${F.totalApp} – i to dele`,
      description: `Ansøgningsgebyret er ${F.feeApp} i den officielle app (${F.feeWeb} i browseren). Dertil kommer afgiften IVL på ${F.ivl}.`,
      blocks: [
        {
          p: `Prisen bliver ofte angivet forkert, fordi den består af to dele og afhænger af, hvordan du ansøger.`,
        },
        { h2: "De to dele" },
        {
          ul: [
            `Ansøgningsgebyr: ${F.feeApp} i den officielle app, ${F.feeWeb} via hjemmesiden.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `I alt: ${F.totalApp} via appen, ${F.totalWeb} via hjemmesiden.`,
          ],
        },
        { h2: "Hvorfor andre hjemmesider tager mere" },
        {
          p: `Kommercielle formidlere udfylder den samme formular og lægger et servicegebyr oveni. De træffer ikke afgørelsen og kan heller ikke fremskynde den. Det er den samme myndighed, der træffer afgørelsen i begge tilfælde.`,
        },
        {
          note: `Appen er billigere end at ansøge i browseren. Det er ikke en rabat fra et bureau, men den officielle prisforskel.`,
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
      slug: "opholdets-laengde",
      enSlug: "length-of-stay",
      nav: "Opholdets længde",
      title: `Hvor længe må du blive med NZeTA? ${F.stayMonths} måneder`,
      description: `Med dansk pas må du opholde dig i op til ${F.stayMonths} måneder pr. indrejse – og højst ${F.stayMaxInTwelveMonths} måneder inden for 12 måneder.`,
      blocks: [
        {
          p: `Du må opholde dig i op til ${F.stayMonths} måneder pr. indrejse. Men bag den regel ligger en anden grænse, som mange overser.`,
        },
        { h2: `Højst ${F.stayMaxInTwelveMonths} måneder inden for 12 måneder` },
        {
          p: `New Zealand regner baglæns fra din planlagte udrejsedato. Inden for den periode på 12 måneder må du samlet ikke have opholdt dig i landet i mere end ${F.stayMaxInTwelveMonths} måneder. At rejse ud og ind flere gange ophæver ikke den grænse.`,
        },
        { h2: "Hvad grænsemyndighederne desuden vil se" },
        {
          ul: [
            `Et pas, der er gyldigt i mindst ${F.passportValidityMonths} måneder efter udrejsen.`,
            `Dokumentation for videre- eller hjemrejse.`,
            `Midler til opholdet: ca. ${F.fundsPerMonth} pr. måned eller ${F.fundsPerMonthPrepaid}, hvis indkvarteringen allerede er betalt.`,
          ],
        },
        {
          note: `Passets gyldighed regnes fra den planlagte udrejsedag, ikke fra indrejsedagen.`,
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
      slug: "arbejde-og-studier",
      enSlug: "work-and-study",
      nav: "Arbejde og studier",
      title: `Må du arbejde med NZeTA? Nej – men studere i op til ${F.studyMonthsInTwelveMonths} måneder`,
      description: `Som besøgende må du følge kurser i op til ${F.studyMonthsInTwelveMonths} måneder. Arbejde er ikke tilladt, og begrebet er bredere, end mange tror.`,
      blocks: [
        {
          p: `NZeTA giver dig indrejse som besøgende. Betingelserne for et besøgsophold afgør, hvad du må foretage dig i landet – og de er snævre.`,
        },
        { h2: "Arbejde er ikke tilladt" },
        {
          p: `Det gælder også, selvom opgaven er kort, tilsyneladende ulønnet eller betales af en arbejdsgiver uden for New Zealand. Hvis indtjening er en del af formålet med rejsen, skal du have et arbejdsvisum.`,
        },
        { h2: `Studier i op til ${F.studyMonthsInTwelveMonths} måneder` },
        {
          p: `Kortere kurser er mulige. Grænsen er ${F.studyMonthsInTwelveMonths} måneders undervisning inden for 12 måneder. Længere uddannelser kræver et studievisum, og det ændrer ikke noget, at du allerede er blevet optaget.`,
        },
        {
          ul: [
            `At deltage i en konference er som regel i orden – at tale der mod betaling er det ikke.`,
            `Frivilligt arbejde kan betragtes som arbejde, hvis det erstatter en lønnet stilling.`,
            `Fjernarbejde for en udenlandsk arbejdsgiver er ikke automatisk tilladt.`,
          ],
        },
        {
          note: `Er du i tvivl, så spørg Immigration New Zealand før rejsen. At blive afvist ved grænsen koster langt mere end spørgsmålet.`,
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
      slug: "ansog-om-nzeta",
      enSlug: "how-to-apply",
      nav: "Ansøg om NZeTA",
      title: "Sådan ansøger du om NZeTA – og hvor",
      description: `Du ansøger i den officielle app eller på New Zealands officielle hjemmeside. Afgørelsen kommer oftest inden for ${DECISION}.`,
      blocks: [
        {
          p: `Der findes præcis to officielle veje: appen fra Immigration New Zealand og myndighedens hjemmeside. Alt andet er formidlere. Med dansk pas kan du ansøge direkte – Danmark står uden betingelser på listen over visumfrie lande.`,
        },
        { h2: "Det skal du have klar" },
        {
          ul: [
            `Det pas, du rent faktisk skal rejse med.`,
            `Et betalingsmiddel til ${F.totalApp} (app) eller ${F.totalWeb} (hjemmeside).`,
            `En e-mailadresse, som du også har adgang til under rejsen.`,
          ],
        },
        { h2: "Hvornår du skal ansøge" },
        {
          p: `Afgørelsen kommer normalt inden for ${DECISION}, men det kan tage længere tid. Ansøg ikke samme dag, som du rejser. Flyselskaberne kontrollerer status ved check-in.`,
        },
        {
          note: `Udfyld navn, pasnummer og fødselsdato præcis som de står i passet. Afvigelser er den hyppigste årsag til problemer ved boarding.`,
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
      slug: "ankomsterklaering",
      enSlug: "traveller-declaration",
      nav: "Ankomsterklæring",
      title: "New Zealand Traveller Declaration: obligatorisk, gratis og digital",
      description: `Ud over NZeTA skal alle rejsende indsende en ankomsterklæring. Den er gratis og kan indsendes fra ${F.nztdHoursBefore} timer før afrejsen.`,
      blocks: [
        {
          p: `NZeTA er ikke det eneste dokument. Før ankomsten skal alle rejsende udfylde New Zealand Traveller Declaration (NZTD) – også børn.`,
        },
        { h2: "Gratis og adskilt fra NZeTA" },
        {
          p: `Erklæringen koster ingenting. Den kan indsendes fra ${F.nztdHoursBefore} timer før afrejsen og erstatter det tidligere papirkort.`,
        },
        { h2: "Hvorfor den er vigtig" },
        {
          p: `I erklæringen oplyser du blandt andet, hvilke fødevarer, plante- eller dyreprodukter du har med. Forkerte eller manglende oplysninger straffes efter reglerne for biosikkerhed – en overtrædelse koster straks ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Udfyld erklæringen før flyveturen, ikke om bord. Uden forbindelse bliver det unødigt stressende.`,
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
      slug: "biosikkerhed",
      enSlug: "biosecurity",
      nav: "Biosikkerhed",
      title: `Biosikkerhed i New Zealand: ${F.biosecurityInstantFine} med det samme ved forkerte oplysninger`,
      description: `New Zealand kontrollerer fødevarer og naturprodukter strengt. En ikke-angivet vare koster ${F.biosecurityInstantFine} – også selvom det ikke var med vilje.`,
      blocks: [
        {
          p: `New Zealand er en ø-nation med et landbrug, der er afhængigt af, at visse skadedyr holdes ude. Kontrollen ved indrejsen er derfor streng, og den bliver håndhævet.`,
        },
        { h2: "Bøden kommer med det samme" },
        {
          ul: [
            `Ikke-angivne risikovarer: ${F.biosecurityInstantFine} i bøde på stedet.`,
            `Alvorligere sager: op til ${F.biosecurityMaxFine} eller op til ${F.biosecurityMaxPrisonYears} års fængsel.`,
            `En fejl beskytter dig ikke – det afgørende er, om du har angivet varen.`,
          ],
        },
        { h2: "Det, der ofte giver problemer" },
        {
          p: `Frugt fra flyet, nødder og tørret frugt i håndbagagen, honning, pålæg, vandrestøvler med jordrester og souvenirs af træ. Er du i tvivl: angiv det. Det koster ingenting at angive, og i værste fald bliver varen konfiskeret.`,
        },
        {
          note: `Der står affaldsbeholdere til biosikkerhed før kontrollen. Det er gratis at smide noget ud der – at beholde det uden at angive det er ikke.`,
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
      slug: "behandlingstid",
      enSlug: "processing-time",
      nav: "Behandlingstid",
      title: `Hvor lang tid tager NZeTA? Regn med ${DECISION}`,
      description: `De fleste ansøgninger afgøres inden for få minutter. Immigration New Zealand angiver alligevel ${DECISION} som rettesnor – og det er den, du bør planlægge efter.`,
      blocks: [
        {
          p: `Den officielle angivelse er op til ${DECISION}. I praksis bliver en stor del af ansøgningerne godkendt automatisk inden for få minutter. Det bør du dog ikke regne med.`,
        },
        { h2: "Hvad der forsinker en afgørelse" },
        {
          ul: [
            `En oplyst tidligere dom eller en tidligere udvisning.`,
            `Oplysninger, der ikke stemmer præcist overens med passet.`,
            `Et foto, der ikke kan behandles.`,
            `En ansøgning lige før ferieperioder, hvor mange ansøger på samme tid.`,
          ],
        },
        { h2: "Hvornår du bør ansøge" },
        {
          p: `Så snart rejsen er besluttet – og før du bestiller noget, der ikke kan refunderes. Flyselskaberne kontrollerer tilladelsen elektronisk ved check-in. Så længe der ikke foreligger en afgørelse, kan du ikke flyve.`,
        },
        {
          note: `Ingen officiel kanal tilbyder hurtigbehandling mod betaling. Formidlere, der lover hurtigere behandling mod ekstra betaling, kan ikke påvirke køen.`,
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
      slug: "gyldighed",
      enSlug: "validity",
      nav: "Gyldighed",
      title: `Hvor længe gælder NZeTA? ${F.validYears} år, flere indrejser`,
      description: `En godkendt NZeTA gælder i ${F.validYears} år fra udstedelsen – eller indtil dit pas udløber, alt efter hvad der kommer først.`,
      blocks: [
        {
          p: `En godkendt NZeTA gælder i ${F.validYears} år fra udstedelsesdatoen, eller indtil det tilknyttede pas udløber. Det, der indtræffer først, gælder.`,
        },
        { h2: "Flere indrejser" },
        {
          p: `I den periode kan du rejse ind så mange gange, du vil. For hvert ophold gælder den tilladte opholdstid, og grænsemyndighederne vurderer hver indrejse på ny.`,
        },
        { h2: "Nyt pas betyder ny NZeTA" },
        {
          p: `Tilladelsen er knyttet til det pas, du ansøgte med. Hvis du får nyt pas, skifter navn eller rejser på et andet statsborgerskab, skal du ansøge igen. Tilladelsen kan ikke overføres.`,
        },
        { h2: "Krydstogtpassagerer" },
        {
          p: `Krydstogtpassagerer skal have en NZeTA uanset statsborgerskab, og den samme gyldighedsperiode gælder. Hvis din rejse ligger tæt på udløbsdatoen, så tjek det, før skibet sejler.`,
        },
        {
          note: `Gyldigheden regnes fra udstedelsen, ikke fra din rejse. En NZeTA, som du søgte for to år siden til en anden ferie, kan netop være udløbet.`,
        },
      ],
    },
    {
      slug: "transit-auckland",
      enSlug: "transit",
      nav: "Transit i Auckland",
      title: "Skal du have NZeTA bare for at skifte fly i Auckland?",
      description:
        "Som regel ja. Det er ved transit, at tilladelsen oftest bliver glemt – selvom man aldrig forlader lufthavnen.",
      blocks: [
        {
          p: `I de fleste tilfælde ja. Transit er netop det krav, der bliver overset, fordi et flyskifte i mange lande ikke kræver noget. New Zealand hører ikke til dem: de fleste passagerer, der skifter fly i Auckland International Airport, skal have en NZeTA.`,
        },
        { h2: "Hvorfor det så ofte går galt" },
        {
          ul: [
            `Du rejser ikke ind – det føles ikke som noget, der kræver en tilladelse.`,
            `Kontrollen sker i afgangslufthavnen, ikke ved ankomsten.`,
            `Uden tilladelse afviser flyselskabet at tage dig med. Rejsen slutter, før den er begyndt.`,
          ],
        },
        { h2: "Hvad du skal gøre" },
        {
          p: `Ansøg om NZeTA før afrejsen, ligesom alle andre rejsende: ${F.feeApp} i den officielle app eller ${F.feeWeb} via hjemmesiden, og regn med de ${DECISION}, som en afgørelse normalt tager.`,
        },
        {
          note: `Hvis din rejseplan ændres, og flyskiftet bliver til et længere ophold uden for lufthavnen, er du ikke længere transitpassager, men besøgende – så gælder betingelserne for besøgsophold.`,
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
      slug: "ofte-stillede-sporgsmal",
      enSlug: "faq",
      nav: "Ofte stillede spørgsmål",
      title: "NZeTA: ofte stillede spørgsmål",
      description:
        "Korte svar på de spørgsmål, der oftest bliver stillet om New Zealands rejsetilladelse.",
      blocks: [
        { h2: "Skal jeg have visum med dansk pas?" },
        {
          p: `Nej. Danmark står uden betingelser på den officielle liste over visumfrie lande. Du skal have en NZeTA, ikke et visum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Koster NZeTA virkelig ${F.totalApp}?` },
        {
          p: `Ansøgningsgebyret er ${F.feeApp} i appen eller ${F.feeWeb} i browseren, og afgiften på ${F.ivl} opkræves samtidig. Samlet betaler de fleste rejsende ${F.totalApp} til ${F.totalWeb}.`,
        },
        { h2: "Er appen virkelig billigere end hjemmesiden?" },
        { p: `Ja, NZ$6 billigere – for præcis den samme tilladelse.` },
        { h2: "Skal børn have deres egen NZeTA?" },
        {
          p: `Ja. Hver rejsende skal have sin egen, også spædbørn, og den skal altid gælde barnets eget pas.`,
        },
        { h2: "Skal jeg have NZeTA bare for at skifte fly?" },
        {
          p: `De fleste passagerer, der skifter fly i Auckland, skal have en – også selvom de aldrig forlader lufthavnen.`,
        },
        { h2: "Jeg har fået nyt pas. Gælder min NZeTA stadig?" },
        { p: `Nej. Den er knyttet til det gamle pas. Ansøg igen med det nye pas.` },
        { h2: "Garanterer NZeTA, at jeg får lov at rejse ind?" },
        {
          p: `Nej. Den giver dig ret til at rejse derhen. Om du får lov at rejse ind, afgør grænsemyndighederne ved ankomsten.`,
        },
        { h2: "Må jeg arbejde i New Zealand med NZeTA?" },
        {
          p: `Nej. Forretningsbesøg som møder og konferencer er tilladt, men ikke ansættelse hos en newzealandsk arbejdsgiver.`,
        },
        { h2: `Hvor længe må jeg blive?` },
        {
          p: `Med dansk pas op til ${F.stayMonths} måneder pr. indrejse og højst ${F.stayMaxInTwelveMonths} måneder inden for 12 måneder. De ofte nævnte seks måneder pr. indrejse gælder kun britiske pas.`,
        },
      ],
    },
    {
      slug: "hvilken-rejsetilladelse",
      enSlug: "travel-authorisations-compared",
      nav: "Hvilken tilladelse?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: hvilken rejsetilladelse skal du bruge til hvad?",
      description:
        "Lignende navne, meget forskellige regler. Hvilket system der gælder for hvilket rejsemål – og hvilke forvekslinger der virkelig koster penge.",
      blocks: [
        {
          p: `Elektroniske rejsetilladelser ser ens ud udefra. Det er de ikke. Hvert land har sit eget system med sin egen landeliste, sin egen pris og sin egen opfattelse af, hvad dokumentet egentlig er – nogle er visa, andre udtrykkeligt ikke.`,
        },
        { h2: "New Zealand – NZeTA" },
        {
          p: `Med dansk pas gælder: NZeTA, intet visum. ${F.totalApp} i alt (${F.feeApp} i ansøgningsgebyr plus ${F.ivl} i afgift), gyldig i ${F.validYears} år.`,
        },
        { h2: "Australien – eVisitor eller ETA" },
        {
          p: `Australien bruger to systemer afhængigt af passet. eVisitor (subclass 651) er et visum og er gratis. ETA (subclass 601) er det betalingspligtige alternativ og søges i den officielle app.`,
        },
        { h2: "Sydkorea – K-ETA" },
        {
          p: `⚠️ Mange nationaliteter er i øjeblikket midlertidigt fritaget for K-ETA. Det første spørgsmål er altså ikke, hvordan du ansøger, men om du overhovedet skal have en. Tjek det på den officielle K-ETA-hjemmeside, før du betaler.`,
        },
        { h2: "Storbritannien – ETA" },
        {
          p: `Til ophold på op til 6 måneder i Storbritannien, Jersey, Guernsey og Isle of Man. GOV.UK angiver prisen til £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "USA – ESTA og Canada – eTA" },
        {
          p: `Begge lande har sammenlignelige systemer for visumfrie rejsende. Vi angiver ikke deres gebyrer her, fordi vi ikke kunne kontrollere de aktuelle beløb mod officielle kilder, da siden blev skrevet. Gå direkte til de officielle hjemmesider og kun til dem: esta.cbp.dhs.gov for USA og canada.ca for Canada.`,
        },
        { h2: "Forvekslingerne, der koster penge" },
        {
          ul: [
            `At gå ud fra, at én tilladelse dækker en rejse gennem flere lande. Hvert rejsemål er adskilt – også et mellemlandingsstop, hvor du forlader lufthavnen.`,
            `At gå ud fra, at det er et visum. Nogle er, andre ikke, og det afgør, hvad du må foretage dig på stedet.`,
            `At gå ud fra, at den oplyste pris er slutprisen. Flere systemer opkræver en særskilt afgift.`,
            `At ansøge via en betalingspligtig formidler i den tro, at det går hurtigere. Det er den samme formular og den samme afgørelse.`,
          ],
        },
      ],
    },
    /* Praktiske sider efter ankomsten (da-practical.ts) */
    ...DA_PRACTICAL,
  ],
};
