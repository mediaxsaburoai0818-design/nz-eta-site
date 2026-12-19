import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Dansk version af guiderne (2026-12-19), efter modellen i de-guides.ts.
 * Læsere: indehavere af dansk pas — uden betingelser på listen over visumfrie lande
 * (NZeTA, intet visum) og på eGate-listen (kilde: nzeta-eligibility.md).
 * ⚠️ Tal hentes fra F (data/facts.ts). Skriv dem ikke direkte i teksten.
 * ⚠️ Ophold: 3 måneder pr. indrejse (6 måneder gælder kun britiske pas).
 */

/* Kontroldato for siderne fra pages-guides.ts (= "15 November 2026") */
const CHECKED = "15. november 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Ret her, hvis F ændres */
const DECISION = "72 timer";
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

export const daGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "nodvendige-dokumenter",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Nødvendige dokumenter",
    title: "Det skal du bruge for at søge om NZeTA",
    description:
      "Et gyldigt pas, et foto af dit ansigt, en e-mailadresse og et betalingskort. Sådan skal fotoet være, og disse andre spørgsmål bliver du stillet.",
    related: ["ansog-om-nzeta", "pasgyldighed", "born-og-babyer", "behandlingstid"],
    blocks: [
      { p: `Ansøgningen om NZeTA er kort. For de fleste rejsende er det nok at have disse fire ting klar.` },
      {
        p: `Danske pas står uden betingelser på den officielle liste over lande og territorier med visumfritagelse. Med dansk pas søger du altså om en NZeTA og ikke om et visum.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "De fire vigtigste ting" },
      {
        ul: [
          `Et pas, der er gyldigt til din rejse — rejsetilladelsen er knyttet til det.`,
          `Et foto af dit ansigt, som bliver taget under ansøgningen.`,
          `En e-mailadresse, som du også har adgang til undervejs.`,
          `Et kredit- eller debetkort til betalingen.`,
        ],
      },
      { h2: "Om fotoet" },
      {
        p: `Appen tager fotoet direkte. Se lige ind i kameraet, sørg for jævnt lys, tag hat og solbriller af, og vælg en rolig baggrund. Undgå frem for alt skygger i ansigtet.`,
      },
      { h2: "Spørgsmål, du skal besvare" },
      {
        ul: [
          `Tidligere straffe, også selv om dommen ligger langt tilbage.`,
          `Om du er blevet udvist fra et land eller nægtet indrejse.`,
          `Formålet med rejsen og — for krydstogtpassagerer — skibet.`,
        ],
      },
      {
        note: `Svar sandfærdigt. En oplysning, der skal undersøges nærmere, forsinker afgørelsen. En forkert oplysning kan derimod føre til afslag og få betydning for senere ansøgninger.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "tjek-status",
    enSlug: "status-check",
    added: ADDED,
    nav: "Tjek status",
    title: "Sådan tjekker du status for din NZeTA",
    description:
      "Hvor bekræftelsen bliver sendt hen, hvordan du tjekker en eksisterende NZeTA, og hvad du gør, hvis e-mailen ikke kommer.",
    related: ["behandlingstid", "officielle-hjemmeside", "gyldighed", "nzeta-afvist"],
    blocks: [
      {
        p: `Afgørelsen sendes pr. e-mail til den adresse, du har angivet i ansøgningen. Du behøver ikke at printe noget — tilladelsen er elektronisk knyttet til dit pas.`,
      },
      { h2: "Hvis e-mailen ikke er kommet" },
      {
        ul: [
          `Kig først i din spam- eller reklamemappe.`,
          `Tjek, om der er en tastefejl i den adresse, du skrev i ansøgningen.`,
          `Immigration New Zealand har en særskilt side til statusforespørgsler: nzeta.immigration.govt.nz/check-status.`,
          `Vent hele behandlingstiden, før du går ud fra, at noget er gået galt.`,
        ],
      },
      { h2: "Tjek en ældre NZeTA" },
      {
        p: `Hvis du søgte for mere end ${F.validYears} år siden, er din NZeTA udløbet. Er du i tvivl om, hvorvidt din stadig gælder, er det sikreste at tjekke det via den officielle kanal hos Immigration New Zealand — ikke via en tredjepartsside, der beder om dit pasnummer.`,
      },
      {
        note: `Vær opmærksom på, hvor du indtaster dine pasoplysninger. De ægte kanaler er kun immigration.govt.nz og den officielle app.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "seks-maneder-pa-tolv-maneder",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} måneder på 12 måneder`,
    title: `Reglen, der reelt begrænser dit ophold: ${F.stayMaxInTwelveMonths} måneder på 12 måneder`,
    description: `${F.stayMonths} måneder pr. indrejse er ikke hele historien: I alt må du højst opholde dig ${F.stayMaxInTwelveMonths} måneder inden for 12 måneder i New Zealand, uanset hvor mange rejser det fordeles på.`,
    related: ["opholdets-laengde", "udrejse-og-genindrejse", "forlaeng-opholdet", "nzeta-eller-visum"],
    blocks: [
      {
        p: `Mange guider stopper ved »${F.stayMonths} måneder pr. indrejse«. Det er korrekt, men det er ikke den grænse, rejsende i praksis støder på. Immigration New Zealand begrænser også den samlede varighed: Du må højst besøge New Zealand i ${F.stayMaxInTwelveMonths} måneder inden for ${2 * F.stayMaxInTwelveMonths} måneder.`,
      },
      { h2: "Hvorfor der er to tal" },
      {
        p: `Grænsen pr. indrejse afgør, hvor længe et enkelt ophold må vare: med dansk pas ${F.stayMonths} måneder (de ${F.stayUkMonths} måneder gælder kun britiske pas). Reglen »${F.stayMaxInTwelveMonths} måneder på ${2 * F.stayMaxInTwelveMonths}« afgør, hvor stor en del af året du i alt må tilbringe i landet. Begge grænser skal overholdes.`,
      },
      { h2: "Hvad det betyder i praksis" },
      {
        ul: [
          `To adskilte ophold på hver ${F.stayMonths} måneder inden for et år bringer dig op på loftet på ${F.stayMaxInTwelveMonths} måneder.`,
          `Perioden er løbende og ikke et kalenderår — der regnes baglæns fra den dag, du ønsker at rejse ind.`,
        ],
      },
      { h2: `Hvis du allerede har brugt dine ${F.stayMaxInTwelveMonths} måneder` },
      {
        p: `Immigration New Zealand er klar på dette punkt: Har du allerede opholdt dig ${F.stayMaxInTwelveMonths} måneder i New Zealand inden for 12 måneder, skal du søge om et besøgsvisum (Visitor Visa) før rejsen. At rejse ind på en NZeTA er så ikke en mulighed, og afgørelsen falder, før du går om bord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `En godkendt NZeTA sætter ikke denne regel ud af kraft. Den giver dig lov til at rejse dertil; den bekræfter ikke, at du endnu ikke har brugt dine ${F.stayMaxInTwelveMonths} måneder.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "udrejse-og-genindrejse",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Udrejse og genindrejse",
    title: `Starter dine ${F.stayMonths} måneder forfra, hvis du rejser kortvarigt ud?`,
    description: `En tur til Australien og tilbage giver dig ikke nye ${F.stayMonths} måneder. Hvad der starter forfra, hvad der ikke gør, og hvorfor gentagne indrejser giver anledning til spørgsmål.`,
    related: ["seks-maneder-pa-tolv-maneder", "opholdets-laengde", "forlaeng-opholdet", "pasgyldighed"],
    blocks: [
      {
        p: `Ved visumfri indrejse i New Zealand bliver netop dette punkt ofte misforstået. Det korte svar er nej. En tur til Australien eller en stillehavsø med efterfølgende tilbagerejse giver dig ikke nye ${F.stayMonths} måneder.`,
      },
      { h2: "Hvad der starter forfra, og hvad der ikke gør" },
      {
        ul: [
          `Fristen pr. indrejse starter faktisk forfra — hver ny indrejse er et nyt ophold på op til ${F.stayMonths} måneder.`,
          `Den samlede grænse gør ikke — den er fortsat højst ${F.stayMaxInTwelveMonths} måneder inden for ${2 * F.stayMaxInTwelveMonths} måneder.`,
          `Din NZeTA påvirkes under ingen omstændigheder: Den gælder i ${F.validYears} år og til flere indrejser.`,
        ],
      },
      {
        p: `Udrejsen skaber altså ikke ny tid. Den fordeler blot den tid, du allerede har, på flere ophold. Har du brugt 4 af dine ${F.stayMaxInTwelveMonths} måneder, har du efter udrejse og genindrejse stadig 2 tilbage.`,
      },
      { h2: "Mønsteret tæller lige så meget som regnestykket" },
      {
        p: `Grænsemyndighederne ser på dit rejsemønster som helhed og ikke på hver indrejse for sig. Den, der rejser ud i tre dage hver tredje måned og tilbringer resten af året i New Zealand, bor reelt dér — uanset hvad stemplerne siger. Regn med spørgsmål om din tilknytning til Danmark, om dit arbejde og om, hvordan du finansierer et langt ophold.`,
      },
      { h2: "Det bør du have med ved genindrejse" },
      {
        ul: [
          `Din billet til videre- eller hjemrejse.`,
          `Dokumentation for tilstrækkelige midler — ${F.fundsPerMonth} pr. måned eller ${F.fundsPerMonthPrepaid} pr. måned, hvis indkvarteringen allerede er betalt.`,
          `Noget, der viser, at du vender hjem: et job, en lejekontrakt, en indskrivning på et studie eller familiemæssige forpligtelser.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Kræver dine planer reelt mere end ${F.stayMaxInTwelveMonths} måneder om året, så søg om et besøgsvisum før rejsen i stedet for at satse på gentagne indrejser.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "forlaeng-opholdet",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Forlæng opholdet",
    title: "Kan et visumfrit ophold i New Zealand forlænges?",
    description:
      "Selve NZeTA'en kan ikke forlænges. Det er muligt at søge om et besøgsvisum fra New Zealand — og her er tidspunktet afgørende.",
    related: ["seks-maneder-pa-tolv-maneder", "opholdets-laengde", "nzeta-eller-visum", "medicinsk-behandling"],
    blocks: [
      {
        p: `NZeTA er ikke et visum og har ingen forlængelsesprocedure. Din tilladelse, der gælder i ${F.validYears} år, handler om retten til at gå om bord — ikke om retten til at blive længere. Vil du blive ud over det visumfrie ophold, skal du have en anden opholdsstatus: et besøgsvisum (Visitor Visa).`,
      },
      { h2: "Søg, før dit ophold udløber" },
      {
        p: `En ansøgning, du indgiver, mens du stadig opholder dig lovligt i New Zealand, bliver behandlet helt anderledes end en ansøgning efter udløbet af dit tilladte ophold. Så snart du overskrider fristen, opholder du dig ulovligt i landet. Det påvirker fremtidige ansøgninger i New Zealand og kan også få følger i andre lande. Lad ikke datoen passere, mens du stadig overvejer.`,
      },
      { h2: `Loftet på ${F.stayMaxInTwelveMonths} måneder gælder fortsat` },
      {
        p: `Også et besøgsvisum er underlagt den samlede grænse for besøgende. Efter Immigration New Zealands retningslinjer må besøgende højst være i New Zealand i ${F.stayMaxInTwelveMonths} måneder inden for ${2 * F.stayMaxInTwelveMonths} måneder; et længere ophold skal begrundes særskilt.`,
      },
      { h2: "Det kræver et besøgsvisum, men NZeTA ikke" },
      {
        ul: [
          `Dokumentation for tilstrækkelige midler til hele den forlængede periode.`,
          `En grund til det længere ophold, der passer til et besøg.`,
          `Dokumentation for, at du rejser ud igen — din tilknytning til dit hjemland.`,
          `I nogle tilfælde lægelige oplysninger eller dokumentation for vandel.`,
        ],
      },
      { h2: "Det giver en forlængelse dig ikke" },
      {
        ul: [
          `Ret til at arbejde for en arbejdsgiver i New Zealand.`,
          `Ubegrænset studietid — som besøgende er uddannelse begrænset til ${F.studyMonthsInTwelveMonths} måneder inden for ${2 * F.stayMaxInTwelveMonths} måneder.`,
          `Opholdsret (Residence) eller en vej dertil.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Ansøgninger indgives udelukkende hos Immigration New Zealand. Ingen tredjepart kan forlænge et ophold for dig, og ingen betalingstjeneste kan fremskynde afgørelsen.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "pasgyldighed",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Pasgyldighed",
    title: "Hvor længe skal dit pas være gyldigt til New Zealand?",
    description: `Dit pas skal være gyldigt i mindst ${F.passportValidityMonths} måneder efter den planlagte udrejse fra New Zealand — ikke fra indrejsen. Et nyt pas gør din NZeTA ugyldig.`,
    related: ["gyldighed", "dobbelt-statsborgerskab", "born-og-babyer", "opholdets-laengde"],
    blocks: [
      {
        p: `Immigration New Zealand kræver, at dit pas er gyldigt i mindst ${F.passportValidityMonths} måneder ud over den dato, hvor du vil forlade New Zealand. Læs det nøje: Der regnes fra udrejsen, ikke fra indrejsen. Et pas, der udløber fire måneder efter landingen, er måske alligevel ikke nok, hvis du bliver i tre måneder.`,
      },
      { h2: "Regn fra rejsens afslutning" },
      {
        ul: [
          `Tag udgangspunkt i din planlagte udrejsedato fra New Zealand.`,
          `Læg ${F.passportValidityMonths} måneder til.`,
          `På den dato skal dit pas stadig være gyldigt.`,
        ],
      },
      { h2: "Nyt pas betyder ny NZeTA" },
      {
        p: `NZeTA er elektronisk knyttet til det pas, du søgte med. Fornyer du dit pas, overføres tilladelsen ikke til det nye — heller ikke selv om dens ${F.validYears} år egentlig ikke er udløbet. Du skal søge om en ny før rejsen.`,
      },
      { h2: "Rejs med det pas, du søgte med" },
      {
        p: `Har du mere end ét statsborgerskab, skal det pas, du viser ved check-in, være det, din NZeTA er knyttet til. Viser du det andet pas, finder systemet ingen tilladelse, og du kan ikke gå om bord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Beskadigede pas er en risiko i sig selv. En dataside, der er vandskadet eller revet, kan blive afvist, selv om udløbsdatoen er i orden, og chippen kan muligvis ikke læses i NZeTA-appen.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "toldfrie-maengder",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Toldfrie mængder",
    title: "Toldfrie mængder i New Zealand: varer, alkohol, tobak og kontanter",
    description: `Varer over ${F.customsGoodsAllowance}, mere end ${F.customsCigarettes} cigaretter og kontanter fra ${F.customsCashThreshold} skal du angive ved ankomsten.`,
    related: ["biosikkerhed", "ankomsterklaering", "medicin", "penge-og-drikkepenge"],
    blocks: [
      {
        p: `Told og biosikkerhed er to adskilte kontroller med hver sine regler. Biosikkerheden handler om alt, der kan skade New Zealands natur; tolden handler om afgifter, GST og forbudte varer. Du kan komme igennem den ene kontrol og blive standset i den anden.`,
      },
      { h2: "Varer købt i udlandet" },
      {
        p: `Varer til en samlet værdi af mere end ${F.customsGoodsAllowance}, som du har erhvervet i udlandet eller købt toldfrit, skal du angive — gaver medregnet. Medrejsende kan ikke slå deres toldfrie mængder sammen til et større beløb.`,
      },
      { h2: "Alkohol og tobak" },
      {
        ul: [
          `De toldfrie mængder for alkohol og tobak gælder først fra ${F.customsAlcoholAgeMin} år.`,
          `Alkohol: Mere end ${F.customsSpiritsBottles} flasker spiritus (hver på op til 1,125 liter) og ${F.customsWineBeerLitres} liter vin eller øl skal angives.`,
          `Tobak: Mere end ${F.customsCigarettes} cigaretter eller ${F.customsCigarettes} gram tobaksvarer skal angives.`,
        ],
      },
      { h2: "Kontanter" },
      {
        p: `Har du ${F.customsCashThreshold} eller mere med dig — eller det tilsvarende beløb i en anden valuta — skal du angive det. Det omfatter også rejsechecks, bankchecks og postanvisninger, ikke kun pengesedler. Selve angivelsen er intet problem; det er det til gengæld at undlade den.`,
      },
      { h2: "Hvad en fejl koster" },
      {
        p: `En forkert eller urigtig angivelse koster straks ${F.biosecurityInstantFine} — samme beløb som for ikke-angivne risikovarer under biosikkerheden.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Taxfree-køb på vejen til New Zealand tæller også med i den toldfrie mængde for varer. At du har købt dem i lufthavnens sikkerhedsområde, ændrer ikke noget.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicin",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medicin",
    title: "Receptpligtig medicin med til New Zealand",
    description: `Du må medbringe op til ${F.medsMonthsPrescription} måneders forbrug af receptpligtig medicin, men kun ${F.medsMonthsControlled} måneds forbrug af euforiserende stoffer. Begge dele kræver dokumentation og angivelse.`,
    related: ["toldfrie-maengder", "ankomsterklaering", "sundhedspleje", "vaesker-handbagage"],
    blocks: [
      {
        p: `New Zealand betragter medicin til eget brug som indførsel, og reglerne afhænger af, hvilken medicin der er tale om. At gøre noget forkert her er en af de få måder, hvorpå en ukompliceret ankomst kan blive til en lang samtale ved grænsen.`,
      },
      { h2: "De to grænser" },
      {
        ul: [
          `Receptpligtig medicin: op til ${F.medsMonthsPrescription} måneders forbrug.`,
          `P-piller: op til ${F.medsMonthsContraceptive} måneders forbrug.`,
          `Medicin, der samtidig er euforiserende stoffer (controlled drugs): kun ${F.medsMonthsControlled} måneds forbrug.`,
        ],
      },
      {
        p: `Det er ved de euforiserende stoffer, det bliver vanskeligt. Stærke smertestillende midler, visse ADHD-præparater og visse sovemidler hører hertil, også selv om de udskrives helt rutinemæssigt derhjemme.`,
      },
      { h2: "Det skal du have med" },
      {
        ul: [
          `En kopi af recepten eller en lægeerklæring om, at du er i behandling med medicinen.`,
          `Medicinen i den mærkede originalemballage — ikke i en pilleæske.`,
          `Ved euforiserende stoffer bør erklæringen angive medicinens navn og styrke.`,
        ],
      },
      { h2: "Angivelse" },
      {
        p: `Medicin oplyser du i New Zealand Traveller Declaration. Euforiserende stoffer skal angives. Angivelsen er intet problem; det er derimod at ankomme med et euforiserende stof, der ikke er angivet.`,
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
        note: `Varer din rejse længere, end den tilladte mængde rækker, så sørg for behandling i New Zealand i stedet for at tage mere med. Det, der overstiger den tilladte mængde, regnes som indførsel og ikke længere som eget brug.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "krydstogt-nzeta",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Krydstogt",
    title: "Krydstogtpassagerer skal have en NZeTA — uanset statsborgerskab",
    description:
      "Ved ankomst med krydstogtskib spiller listen over visumfrie lande ingen rolle: Alle passagerer skal have en NZeTA, også spædbørn.",
    related: ["gyldighed", "born-og-babyer", "ansog-om-nzeta", "ankomsterklaering"],
    blocks: [
      {
        p: `Denne regel fungerer anderledes, end mange forventer. Ved flyrejser er NZeTA kun beregnet til pas fra visumfrie lande. Ved krydstogter gælder den for alle — uanset hvilket pas du har. For dig, der rejser med dansk pas, ændrer det ikke noget i praksis: Du skal have en NZeTA i begge tilfælde.`,
      },
      { h2: "Hvorfor det er anderledes" },
      {
        p: `Et krydstogtskib anløber flere havne inden for få dage. I stedet for at kontrollere hver passager i hver havn kræver New Zealand tilladelsen på forhånd af alle passagerer og ekspederer skibets ankomst samlet.`,
      },
      { h2: "Hvad det betyder i praksis" },
      {
        ul: [
          `Hver passager skal have sin egen NZeTA, også spædbørn.`,
          `Statsborgerskab fritager ikke — listen over visumfrie lande er ikke målestokken her.`,
          `Søg om NZeTA, før du går om bord, og ikke først i den første newzealandske havn.`,
        ],
      },
      { h2: "Stol ikke på rederiet" },
      {
        p: `Nogle rederier minder deres gæster om det, andre gør ikke — ansvaret ligger under alle omstændigheder hos dig. At blive nægtet ombordstigning i starten af et krydstogt er værre end en afvisning i lufthavnen, for skibet sejler uden dig.`,
      },
      { source: INZ_NZETA },
      {
        note: `Tilladelsen gælder i ${F.validYears} år. Én ansøgning dækker altså også andre krydstogter i den periode — så længe du har det samme pas.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-afvist",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA afvist",
    title: "Hvad sker der, hvis din NZeTA bliver afvist?",
    description:
      "En afvist NZeTA er ikke enden på rejsen. En ny ansøgning med de samme oplysninger ændrer dog ikke resultatet. Her er de næste skridt.",
    related: ["behandlingstid", "nzeta-eller-visum", "tjek-status", "hyppige-fejl"],
    blocks: [
      {
        p: `De fleste NZeTA-ansøgninger bliver godkendt automatisk. Bliver en ansøgning ikke godkendt, sendes den enten videre til manuel behandling — det tager blot længere tid — eller også bliver den afvist. Det er to forskellige ting, og de kræver forskellige reaktioner.`,
      },
      { h2: "Afklar først, hvilken situation du står i" },
      {
        ul: [
          `Stadig under behandling: Afgørelsen tager normalt ${DECISION}, nogle gange længere. Vent i stedet for at søge igen.`,
          `Afvist: Din ansøgning er blevet behandlet og afvist. En ny NZeTA med de samme oplysninger giver samme resultat.`,
        ],
      },
      { h2: "Hvorfor NZeTA-ansøgninger bliver afvist" },
      {
        ul: [
          `Dit pas er ikke omfattet af visumfritagelsen.`,
          `De indtastede oplysninger stemmer ikke overens med passet.`,
          `Spørgsmål om tidligere straffe eller immigrationshistorik, der kræver en fuld vurdering.`,
          `Du har allerede brugt din tid som besøgende.`,
        ],
      },
      { h2: "Det kan du gøre i stedet" },
      {
        p: `Skyldes afslaget en tastefejl, er det helt legitimt at rette den og søge igen. Kan du ikke få en NZeTA, går vejen via et besøgsvisum — en mere omfattende ansøgning, som bliver vurderet af en sagsbehandler. Indsend ikke den ene NZeTA-ansøgning efter den anden i håb om et andet resultat: Det mønster bliver selv en del af din sag.`,
      },
      { h2: "Lad ikke tredjeparter »ordne« det" },
      {
        p: `Ingen mellemmand har indflydelse på afgørelsen, og ingen kan klage på dine vegne. Ansøgninger indgives udelukkende hos Immigration New Zealand: ${F.feeApp} i appen eller ${F.feeWeb} via hjemmesiden.`,
      },
      { source: INZ_NZETA },
      {
        note: `Heller ikke en godkendt NZeTA garanterer indrejse. Det afgør grænsemyndighederne ved ankomsten, og en afvisning ved grænsen er noget andet end en afvist NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dobbelt-statsborgerskab",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dobbelt statsborgerskab",
    title: "Dobbelt statsborgerskab: Med hvilket pas skal du søge om NZeTA?",
    description:
      "NZeTA er knyttet til præcis ét pas, og det er det pas, du skal rejse med. Et andet statsborgerskab er intet problem — det forkerte pas ved check-in er.",
    related: ["pasgyldighed", "gyldighed", "hyppige-fejl", "ansog-om-nzeta"],
    blocks: [
      {
        p: `Reglen er kort: NZeTA er elektronisk knyttet til det pas, du søgte med, og du skal rejse med netop det pas. Alt andet følger af det.`,
      },
      { h2: "Hvilket pas du skal vælge" },
      {
        ul: [
          `Det skal være et pas fra et visumfrit land eller territorium — ellers kan du ikke få en NZeTA med det dokument. Det danske pas opfylder dette krav.`,
          `Er kun ét af dine pas omfattet, så brug det.`,
          `Er begge omfattet, så brug det, du rent faktisk har med og viser ved check-in.`,
        ],
      },
      { h2: "Hvor det går galt" },
      {
        p: `Flyselskabet kontrollerer passet i din hånd mod registret. Er din NZeTA knyttet til dit andet pas, finder systemet intet — og det er netop det, personalet ved check-in retter sig efter.`,
      },
      { h2: "Hvis du fornyer et af dine pas" },
      {
        p: `Et nyt pas betyder en ny NZeTA, også selv om tilladelsen ellers ville gælde i ${F.validYears} år. Det gælder det pas, som din NZeTA er knyttet til.`,
      },
      { h2: "Newzealandsk statsborgerskab" },
      {
        p: `Er et af dine statsborgerskaber newzealandsk, rejser du på dit newzealandske pas og har slet ikke brug for en NZeTA. En ansøgning med dit andet pas ændrer ikke ved det.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "born-og-babyer",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Børn og babyer",
    title: "Skal børn og babyer have deres egen NZeTA?",
    description:
      "Ja. Alle rejsende skal have en NZeTA i eget navn — også spædbørn, der flyver på forældrenes skød uden egen plads.",
    related: ["pris", "nodvendige-dokumenter", "pasgyldighed", "krydstogt-nzeta"],
    blocks: [
      {
        p: `Ja — alle rejsende skal have en, også spædbørn. Der findes ingen familieansøgning, og et barn kan ikke skrives på en forælders tilladelse. Hver person har sit eget pas og dermed også sin egen NZeTA.`,
      },
      { h2: "Det gælder også for" },
      {
        ul: [
          `Babyer, der flyver på en forælders skød uden egen plads.`,
          `Børn, der står på forældrenes booking, men har deres eget pas.`,
          `Krydstogtpassagerer i alle aldre.`,
        ],
      },
      { h2: "Ansøgning for et barn" },
      {
        ul: [
          `Brug barnets pasoplysninger, ikke en forælders.`,
          `Kravene til fotoet gælder også for børn — vær særligt opmærksom på dem ved spædbørn.`,
          `Hver ansøgning koster ${F.feeApp} i appen eller ${F.feeWeb} via hjemmesiden, hertil kommer afgiften på ${F.ivl}, hvor den skal betales.`,
        ],
      },
      { h2: "Regn på hele familien" },
      {
        p: `En familie på fire indsender fire separate ansøgninger og betaler afgiften fire gange. Indsender du hver ansøgning via appen, sparer du pr. person forskellen mellem ${F.feeApp} og ${F.feeWeb} — det løber op.`,
      },
      { h2: "Børnepas udløber tidligere" },
      {
        p: `Børnepas udstedes for kortere perioder end pas til voksne. En NZeTA gælder i ${F.validYears} år, men barnets pas kan udløbe før — og så kan NZeTA'en heller ikke længere bruges. Tjek udløbsdatoen, før du går ud fra, at sidste års tilladelse også dækker årets rejse.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australske-statsborgere-og-fastboende",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Bopæl i Australien",
    title: "Australske statsborgere skal ikke have NZeTA, men fastboende skal",
    description:
      "Australske statsborgere skal hverken have visum eller NZeTA til New Zealand. Har du kun permanent ophold i Australien, skal du have en før afrejsen.",
    related: ["dobbelt-statsborgerskab", "hvad-er-nzeta", "ansog-om-nzeta", "hvilken-rejsetilladelse"],
    blocks: [
      {
        p: `Denne side er relevant for dig, hvis du bor i Australien eller har australsk statsborgerskab ud over det danske. New Zealand behandler australsk statsborgerskab og australsk permanent ophold (Permanent Residence) forskelligt — det bør du vide, før du booker.`,
      },
      { h2: "Hvis du er australsk statsborger" },
      {
        p: `Du skal hverken have visum eller NZeTA. Immigration New Zealand regner australske statsborgere blandt de rejsende, der ikke behøver nogen af delene. Du rejser alligevel på dit australske pas og udfylder ankomsterklæringen ligesom alle andre. Har du også dansk pas, afhænger det af, hvilket pas du rejser med — se siden om dobbelt statsborgerskab.`,
      },
      { h2: "Hvis du har permanent ophold i Australien" },
      {
        p: `Du skal have en NZeTA. Permanent ophold i Australien giver ikke samme indrejseret som statsborgerskab, og flyselskaberne kontrollerer før ombordstigning, at tilladelsen foreligger. Med dit danske pas søger du om den som enhver anden rejsende — før rejsen, ikke i lufthavnen.`,
      },
      {
        note: `Et australsk visum er ikke det samme som australsk permanent ophold. Er du i tvivl om, hvad du har, så tjek tilladelsesbrevet (grant letter) fra Department of Home Affairs, før du regner med det.`,
      },
      { h2: "Videre rejse til Australien" },
      {
        p: `Rejser du via New Zealand på vej til eller fra Australien, skal du have et gyldigt visum fra den australske regering for at rejse ind i Australien. New Zealand udsteder det ikke, og NZeTA erstatter det ikke.`,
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
    title: "Til New Zealand for at blive behandlet? NZeTA er ikke nok",
    description:
      "Er medicinsk behandling formålet med rejsen, kræver Immigration New Zealand et Medical Treatment Visitor Visa. NZeTA dækker ikke det.",
    related: ["sundhedspleje", "nzeta-eller-visum", "forlaeng-opholdet", "medicin"],
    blocks: [
      {
        p: `En NZeTA dækker almindelige besøg — ferie, familiebesøg og forretningsmøder. Rejser du specifikt for at blive behandlet, gælder der andre regler.`,
      },
      { h2: "Det skal du bruge i stedet" },
      {
        p: `Immigration New Zealand henviser rejsende, der kommer for at få medicinsk behandling, til Medical Treatment Visitor Visa. Det er en visumansøgning med egne krav og ikke noget, NZeTA kan bruges til.`,
      },
      { h2: "Hvis du bliver syg under rejsen" },
      {
        p: `Det er en anden situation. Behandling for noget, der opstår under dit besøg, er ikke det samme som at rejse for at blive behandlet. Skal du derfor blive længere, end dit ophold tillader, er der tale om en forlængelse — og den bør du tage op, før dit nuværende ophold udløber.`,
      },
      {
        note: `New Zealands offentlige sundhedsvæsen dækker ikke de fleste besøgende. Tegn en rejseforsikring med sygedækning før afrejsen, uanset hvorfor du rejser.`,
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
    title: "NZeTA eller besøgsvisum: Hvad har du egentlig brug for?",
    description: `NZeTA dækker korte besøg med pas fra visumfrie lande. Længere ophold, arbejde, studier over ${F.studyMonthsInTwelveMonths} måneder og medicinsk behandling kræver visum.`,
    related: ["hvad-er-nzeta", "opholdets-laengde", "arbejde-og-studier", "medicinsk-behandling"],
    blocks: [
      {
        p: `De fleste rejsende skal kun besvare to spørgsmål: Er mit pas omfattet af visumfritagelsen, og passer min rejse inden for rammerne af et besøg? Er svaret ja til begge, er NZeTA den rigtige vej. Danske pas står uden betingelser på den officielle liste over visumfrie lande — for dig handler det altså om det andet spørgsmål.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "En NZeTA er nok, hvis" },
      {
        ul: [
          `du har pas fra et visumfrit land eller territorium.`,
          `du bliver op til ${F.stayMonths} måneder ad gangen (${F.stayUkMonths} måneder gælder kun rejsende med britisk pas).`,
          `du ikke arbejder, og eventuelle studier ikke varer længere end ${F.studyMonthsInTwelveMonths} måneder.`,
        ],
      },
      { h2: "Du skal i stedet have et besøgsvisum, hvis" },
      {
        ul: [
          `dit pas ikke står på listen over visumfrie lande.`,
          `du vil blive længere, end visumfritagelsen tillader.`,
          `du allerede har været i landet i ${F.stayMaxInTwelveMonths} måneder inden for de seneste 12 måneder.`,
          `du rejser for at få medicinsk behandling.`,
          `du skifter fly i en anden lufthavn end Auckland.`,
        ],
      },
      { h2: "Prisforskellen er stor" },
      {
        p: `En NZeTA koster ${F.feeApp} via den officielle app plus afgiften på ${F.ivl}, altså i alt ${F.totalApp}. Et besøgsvisum koster væsentligt mere og tager længere tid at få afgjort. Endnu en grund til at tjekke, hvad der gælder for dig, før du betaler.`,
      },
      {
        note: `Immigration New Zealand har et tjekværktøj, der giver et præcist svar på dette spørgsmål for dit pas og din rejse. Brug det i stedet for at drage konklusioner ud fra et resumé — også dette.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (engelsk pages-guides.ts, kontrolleret 15 November 2026) ── */
  {
    slug: "hyppige-fejl",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Hyppige fejl",
    title: "Typiske fejl med NZeTA — og hvordan du undgår dem",
    description:
      "Forkert pas, uoverensstemmende oplysninger, for sen ansøgning, glemt NZTD: fejl, der kan koste dig ombordstigningen, hver især ud fra officielle oplysninger.",
    related: ["ansog-om-nzeta", "dobbelt-statsborgerskab", "ankomsterklaering", "nzeta-appen"],
    blocks: [
      {
        p: `Hvert af de følgende punkter bygger på det, som Immigration New Zealand og den newzealandske toldmyndighed (New Zealand Customs) offentliggør. De fleste er lette at undgå, hvis du kender dem, før du søger.`,
      },
      { h2: "1. At søge om NZeTA med et andet pas" },
      {
        p: `Ifølge Immigration New Zealand skal du søge om NZeTA med et pas, og det skal være det samme pas, som du rejser med. Har du mere end ét pas, så søg med det, du viser ved check-in.`,
      },
      { h2: "2. Oplysninger, der ikke passer med passet" },
      {
        p: `Oplysningerne i din NZeTA skal altid stemme overens med dem i det pas, du rejser til New Zealand med. Sammenlign navn, pasnummer og datoer med selve passet, før du sender ansøgningen.`,
      },
      { h2: "3. At søge for kort tid før afrejsen" },
      {
        p: `Immigration New Zealand beder dig om at afsætte ${DECISION}. Ifølge myndigheden kan behandlingen tage op til 3 dage og længere, hvis der skal foretages en nærmere kontrol. Søg om NZeTA i god tid før afrejsen.`,
      },
      { h2: "4. At tro, at én ansøgning gælder hele familien" },
      {
        p: `På hjemmesiden skal der indsendes en separat ansøgning for hver rejsende. I den officielle app kan du søge om NZeTA for op til 10 personer på én gang.`,
      },
      { h2: "5. At møde op til check-in uden bekræftelse" },
      {
        p: `Ifølge Immigration New Zealand skal du have bekræftelsesmailen for din NZeTA med ved check-in. Gem den, så du kan åbne den i lufthavnen.`,
      },
      { h2: "6. At bruge en uofficiel kanal" },
      {
        p: `Immigration New Zealand anbefaler at søge om NZeTA via den officielle hjemmeside eller den officielle app. Adresserne på begge kanaler finder du på vores side om den officielle hjemmeside og app.`,
      },
      { h2: "7. At glemme New Zealand Traveller Declaration" },
      {
        p: `NZeTA og New Zealand Traveller Declaration (NZTD) er to forskellige ting. Ifølge New Zealand Customs skal alle, der rejser ind i New Zealand, udfylde en NZTD.`,
      },
      { h2: "8. At forveksle transit med et stop undervejs" },
      {
        ul: [
          `Transit gennem New Zealand er kun mulig via Auckland International Airport.`,
          `Du skal blive i lufthavnens transitområde.`,
          `Du må opholde dig i transit i op til 24 timer. Skal du blive længere end 24 timer, er du ikke transitpassager.`,
        ],
      },
      { h2: "9. At miste 12-månedersgrænsen af syne" },
      {
        p: `Ifølge Immigration New Zealand må du højst opholde dig ${F.stayMaxInTwelveMonths} måneder i New Zealand inden for 12 måneder. Læg derfor dine tidligere ophold sammen, før du planlægger den næste rejse. Derudover skal du have mindst ${F.fundsPerMonth} pr. måned til rådighed eller ${F.fundsPerMonthPrepaid} pr. måned, hvis din indkvartering allerede er betalt.`,
      },
      {
        note: `Er du i tvivl om, hvorvidt et af disse punkter gælder for din rejse, så tjek NZeTA-siden hos Immigration New Zealand før afrejsen.`,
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
    title: "Den officielle NZeTA-app: hvad den kan, og hvem der udgiver den",
    description:
      "Den gratis NZeTA-app kommer fra det newzealandske ministerium MBIE. Til iOS og Android, op til 10 personer pr. betaling og billigere end hjemmesiden.",
    related: ["ansog-om-nzeta", "officielle-hjemmeside", "born-og-babyer", "hyppige-fejl"],
    blocks: [
      {
        p: `Immigration New Zealand tilbyder to måder at søge om NZeTA på: hjemmesiden og mobilappen. Appen udgives af det newzealandske Ministry of Business, Innovation and Employment (MBIE), som beskriver den som en gratis, officiel app fra den newzealandske regering.`,
      },
      { h2: "Hvor du får den" },
      {
        ul: [
          `Apple App Store (iOS): opført som NZeTA, udvikler Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): udvikler Ministry Of Business, Innovation & Employment, pakkenavn nz.govt.mbie.eta.`,
          `Links til begge butikker finder du på NZeTA-siden hos Immigration New Zealand.`,
        ],
      },
      {
        p: `Det er gratis at downloade appen. Ansøgning og betaling af gebyrerne, herunder International Visitor Conservation and Tourism Levy (IVL), klarer du i appen.`,
      },
      { h2: "Hvad appen kan" },
      {
        ul: [
          `Den scanner dit pas og overfører dermed dine oplysninger.`,
          `Den scanner dit kredit- eller debetkort til betalingen.`,
          `Du kan søge om og betale for op til 10 NZeTA'er til familie eller gruppe med én enkelt betaling.`,
          `MBIE betegner appen som den hurtigste vej til en NZeTA; ansøgningen skulle tage under 5 minutter.`,
        ],
      },
      { h2: "Hvorfor appen frem for hjemmesiden" },
      {
        p: `Ifølge Immigration New Zealand er appen billigere end hjemmesiden, og du kan søge for op til 10 personer på én gang. På hjemmesiden skal hver person have sin egen ansøgning. Immigration New Zealand angiver prisen som »fra ${F.feeApp}«.`,
      },
      { h2: "Nyheder ifølge MBIE" },
      {
        ul: [
          `Version 1.6.0 (26. oktober 2025): Siden 3. november 2025 kan rejsende fra Kina og fra lande i Pacific Islands Forum med et gyldigt australsk visum søge om NZeTA til rejsen fra Australien til New Zealand.`,
          `Version 1.7.8: Skærmen til registrering af pasoplysninger er blevet forbedret, og der er kommet flere oplysninger om, hvordan Immigration New Zealand indsamler og opbevarer data, især biometriske data.`,
        ],
      },
      {
        note: `Status for en ansøgning kan du tjekke på Immigration New Zealands side nzeta.immigration.govt.nz/check-status.`,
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
    slug: "officielle-hjemmeside",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Officiel hjemmeside",
    title: "Den officielle NZeTA-hjemmeside og app: sådan genkender du dem",
    description:
      "To officielle veje til NZeTA: Immigration New Zealands hjemmeside og myndighedens app. Hvilke adresser du skal holde øje med, og hvilke sider der er officielle.",
    related: ["ansog-om-nzeta", "nzeta-appen", "tjek-status", "ankomsterklaering"],
    blocks: [
      {
        p: `Immigration New Zealand anbefaler at søge om NZeTA via den officielle hjemmeside eller den officielle app. På denne side finder du adresserne på disse kanaler, så du kan tjekke, hvor du befinder dig, før du indtaster pas- eller kortoplysninger.`,
      },
      { h2: "De officielle kanaler" },
      {
        ul: [
          `Information: immigration.govt.nz — NZeTA-siden linker til ansøgningsformularen og til appen.`,
          `Ansøgningsformular: nzeta.immigration.govt.nz`,
          `Statusforespørgsel: nzeta.immigration.govt.nz/check-status`,
          `App: NZeTA, udvikler Ministry of Business, Innovation and Employment i App Store, pakke nz.govt.mbie.eta i Google Play.`,
        ],
      },
      { h2: "Den officielle pris" },
      {
        p: `Immigration New Zealand angiver prisen som »fra ${F.feeApp}« og oplyser, at appen er billigere end hjemmesiden. Hvordan ansøgningsgebyr og afgift hænger sammen, forklarer vi på vores side om prisen.`,
      },
      { h2: "Andre officielle sider til din rejse" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Ifølge New Zealand Customs skal alle, der rejser ind i New Zealand, afgive en erklæring, og det er gratis at indsende den.`,
      },
      {
        note: `Denne hjemmeside er en uafhængig guide. Den modtager hverken ansøgninger eller betalinger. Ansøgninger om NZeTA indgives udelukkende via den officielle hjemmeside og app, der er nævnt ovenfor.`,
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
    slug: "nyheder",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Nyheder",
    title: "Nyheder om NZeTA og grænsen: daterede ændringer fra officielle kilder",
    description:
      "Ændringer i NZeTA, eGates og lufthavnstrafik, der berører besøgende i New Zealand — hver med dato og officiel kilde.",
    related: ["egate-new-zealand", "hvad-er-nzeta", "offentlig-transport", "nzeta-appen"],
    blocks: [
      {
        p: `Her finder du ændringer, som vi har bekræftet på officielle sider fra den newzealandske regering og transportselskaberne, de nyeste først. Listen er ikke udtømmende: Vi medtager kun det, vi har kunnet bekræfte på en officiel side.`,
      },
      { h2: "23. november 2026 — Christchurch Metro tager ikke længere imod Metrocards og kontanter" },
      {
        p: `I Metro-busserne i Christchurch tages der stadig imod Metrocards og kontanter. Ifølge Christchurch Airport udfases de dog den 23. november 2026. Fra den dato kan du ikke længere betale for ture med Metro med Metrocard eller kontant. Metro bruger nu Motu Move til betaling og billetter.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Frem til september 2027 — eGates bliver udskiftet" },
      {
        p: `New Zealand Customs udskifter eGates i hele landet frem til september 2027 og gør opmærksom på, at det kan give længere ventetider end normalt. Rejser du ud i den periode, bør du ifølge toldmyndigheden afsætte ekstra tid til afgang og toldbehandling.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3. november 2025 — NZeTA for statsborgere fra Kina og Pacific Islands Forum ved ankomst fra Australien" },
      {
        p: `Statsborgere fra Kina eller fra et land i Pacific Islands Forum, der rejser fra Australien til New Zealand med et gyldigt australsk visum, kan søge om NZeTA. Ifølge MBIE's versionsnoter til version 1.6.0 af NZeTA-appen gælder det for rejser fra og med den 3. november 2025. Hvilke australske visa der giver ret til dette, fastlægger Immigration New Zealand; tjek det på myndighedens NZeTA-side, før du søger. For rejsende med dansk pas ændrer dette ikke noget.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13. oktober 2025 — eGates for 11 flere lande og territorier" },
      {
        p: `Toldmyndigheden har åbnet sine eGates for pasindehavere fra Argentina, Brasilien, Chile, Mexico, Hongkong, Malaysia, Taiwan, Thailand, Filippinerne, Seychellerne og San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Maj 2025 — eGates for 11 flere lande og territorier" },
      {
        p: `Toldmyndigheden har føjet Andorra, Island, Liechtenstein, Monaco, Norge, Vatikanstaten, Macao, Oman, Kuwait, Bahrain og De Forenede Arabiske Emirater til eGate-listen.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23. september 2024 — eGates for alle 27 EU-medlemsstater" },
      {
        p: `Siden den 23. september 2024 kan indehavere af e-pas fra alle 27 medlemsstater i Den Europæiske Union — altså også fra Danmark — bruge New Zealands eGates ved ind- og udrejse.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27. maj 2024 — Minimumsalderen for eGates sænket fra 12 til ${F.egateMinAge} år` },
      {
        p: `Toldmyndigheden har sænket minimumsalderen for eGates fra 12 til ${F.egateMinAge} år og åbnet dem for seks flere lande.`,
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
