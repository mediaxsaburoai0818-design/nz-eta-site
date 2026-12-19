import { FACTS as F, type LangContent } from "./_schema";
import { NO_PRACTICAL } from "./no-practical";

/* F.decisionTypical ("72 hours") på norsk. Hvis F endres, må også dette endres. */
const DECISION = "72 timer"; // = F.decisionTypical

/*
 * Norsk bokmål (/no/). Lesere = innehavere av norsk pass.
 *
 * Norge står uten vilkår på den offisielle listen over visumfrie land
 * (nzeta-eligibility.md) → NZeTA er nok, ikke visum.
 * Opphold: 3 måneder per innreise (6 måneder gjelder bare britiske pass),
 * maks 6 måneder innenfor 12 måneder.
 * Beløp alltid fra F (data/facts.ts), aldri som tall i teksten.
 */
export const no: LangContent = {
  code: "no",
  htmlLang: "no",
  label: "Norsk",
  audience: "Reisende med norsk pass",
  siteName: "NZeTA-guiden",
  tagline: "New Zealands reisetillatelse forklart trinn for trinn",
  homeTitle: `NZeTA for nordmenn: ${F.totalApp} totalt og gyldig i ${F.validYears} år`,
  homeDescription: `Norsk guide til NZeTA: søknadsgebyr ${F.feeApp} pluss avgiften IVL på ${F.ivl}, totalt ${F.totalApp}. Gyldig i ${F.validYears} år, opphold på inntil ${F.stayMonths} måneder per innreise.`,
  homeLead: `Med norsk pass trenger du ikke visum til New Zealand, men du må ha en NZeTA. Norge står uten vilkår på den offisielle listen over visumfrie land. NZeTA koster ${F.feeApp} i den offisielle appen pluss avgiften på ${F.ivl} – totalt ${F.totalApp}. Avgjørelsen kommer normalt innen ${DECISION}.`,
  officialLinkLabel: "Søk på New Zealands offisielle nettsted",
  sticky: {
    title: `Søk om NZeTA – ${F.totalApp} inkludert avgift`,
    sub: "Offisiell app og nettsted fra Immigration New Zealand · uavhengig guide",
    button: "Søk nå",
  },
  disclaimer:
    "Dette er en uavhengig guide. Vi har ingen tilknytning til New Zealands myndigheter, tar ikke imot søknader og krever ingen gebyrer.",
  ui: {
    updated: "Oppdatert",
    pages: "Alle emner",
    backToTop: "Til toppen",
    languages: "Språk",
    years: "års gyldighet",
    monthsPerEntry: "måneder per innreise",
    decision: "Avgjørelse som oftest innen",
    faq: "Ofte stilte spørsmål",
  },
  pages: [
    {
      slug: "hva-er-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Hva er NZeTA",
      title: "Hva er NZeTA? En reisetillatelse, ikke et visum",
      description:
        "NZeTA er en forhåndstillatelse for pass fra visumfrie land. Hva den dekker, hvem som må ha den, og hva den uttrykkelig ikke er.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) er en tillatelse du må ha før avreise. Den gjelder for reisende med pass fra et visumfritt land – Norge står uten vilkår på den listen – samt for cruisepassasjerer og reisende i transitt via Auckland.`,
        },
        { h2: "Det er ikke et visum" },
        {
          p: `Dette er det viktigste å forstå. Med NZeTA kan du gå om bord og melde deg ved innreisen. Om du faktisk får reise inn i landet, avgjør grensemyndighetene i New Zealand – ikke NZeTA.`,
        },
        {
          ul: [
            `Tillatelsen knyttes elektronisk til passet ditt – du trenger ikke skrive ut noe.`,
            `Den gjelder i ${F.validYears} år og for flere innreiser.`,
            `Den gir opphold på inntil ${F.stayMonths} måneder per innreise.`,
          ],
        },
        {
          note: `Seks måneders opphold gjelder bare britiske pass. Med norsk pass er det ${F.stayMonths} måneder – også om du leser noe annet i oversikter på nettet.`,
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
      title: `Hva koster NZeTA? ${F.totalApp} – i to deler`,
      description: `Søknadsgebyret er ${F.feeApp} i den offisielle appen (${F.feeWeb} i nettleseren). I tillegg kommer avgiften IVL på ${F.ivl}.`,
      blocks: [
        {
          p: `Prisen blir ofte oppgitt feil, fordi den består av to deler og avhenger av hvordan du søker.`,
        },
        { h2: "De to delene" },
        {
          ul: [
            `Søknadsgebyr: ${F.feeApp} i den offisielle appen, ${F.feeWeb} via nettstedet.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Totalt: ${F.totalApp} via appen, ${F.totalWeb} via nettstedet.`,
          ],
        },
        { h2: "Hvorfor andre nettsteder tar mer" },
        {
          p: `Kommersielle mellomledd fyller ut det samme skjemaet og legger et servicegebyr på toppen. De fatter ikke avgjørelsen og kan heller ikke fremskynde den. Det er den samme myndigheten som avgjør søknaden i begge tilfeller.`,
        },
        {
          note: `Appen er billigere enn å søke i nettleseren. Det er ikke en rabatt fra et byrå, men den offisielle prisforskjellen.`,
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
      slug: "oppholdets-lengde",
      enSlug: "length-of-stay",
      nav: "Oppholdets lengde",
      title: `Hvor lenge kan du bli med NZeTA? ${F.stayMonths} måneder`,
      description: `Med norsk pass kan du oppholde deg i inntil ${F.stayMonths} måneder per innreise – og maksimalt ${F.stayMaxInTwelveMonths} måneder innenfor 12 måneder.`,
      blocks: [
        {
          p: `Du kan oppholde deg i inntil ${F.stayMonths} måneder per innreise. Men bak den regelen ligger en annen grense som mange overser.`,
        },
        { h2: `Maksimalt ${F.stayMaxInTwelveMonths} måneder innenfor 12 måneder` },
        {
          p: `New Zealand regner bakover fra den planlagte utreisedatoen din. Innenfor denne perioden på 12 måneder kan du til sammen ikke ha oppholdt deg i landet i mer enn ${F.stayMaxInTwelveMonths} måneder. Å reise ut og inn flere ganger opphever ikke denne grensen.`,
        },
        { h2: "Hva grensemyndighetene i tillegg vil se" },
        {
          ul: [
            `Et pass som er gyldig i minst ${F.passportValidityMonths} måneder etter utreise.`,
            `Dokumentasjon på videre- eller hjemreise.`,
            `Midler til oppholdet: omtrent ${F.fundsPerMonth} per måned, eller ${F.fundsPerMonthPrepaid} hvis overnattingen allerede er betalt.`,
          ],
        },
        {
          note: `Passets gyldighet regnes fra den planlagte utreisedagen, ikke fra innreisedagen.`,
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
      slug: "arbeid-og-studier",
      enSlug: "work-and-study",
      nav: "Arbeid og studier",
      title: `Kan du jobbe med NZeTA? Nei – men studere i inntil ${F.studyMonthsInTwelveMonths} måneder`,
      description: `Som besøkende kan du ta kurs i inntil ${F.studyMonthsInTwelveMonths} måneder. Arbeid er ikke tillatt, og begrepet er bredere enn mange tror.`,
      blocks: [
        {
          p: `NZeTA gir deg innreise som besøkende. Vilkårene for et besøksopphold avgjør hva du kan gjøre i landet – og de er snevre.`,
        },
        { h2: "Arbeid er ikke tillatt" },
        {
          p: `Det gjelder også når oppdraget er kort, tilsynelatende ulønnet eller betales av en arbeidsgiver utenfor New Zealand. Hvis inntekt er en del av formålet med reisen, trenger du et arbeidsvisum.`,
        },
        { h2: `Studier i inntil ${F.studyMonthsInTwelveMonths} måneder` },
        {
          p: `Kortere kurs er mulig. Grensen er ${F.studyMonthsInTwelveMonths} måneders undervisning innenfor 12 måneder. Lengre utdanninger krever studievisum, og det endrer ingenting at du allerede er tatt opp.`,
        },
        {
          ul: [
            `Å delta på en konferanse er som regel i orden – å holde innlegg der mot betaling er det ikke.`,
            `Frivillig arbeid kan regnes som arbeid hvis det erstatter en lønnet stilling.`,
            `Fjernarbeid for en utenlandsk arbeidsgiver er ikke automatisk tillatt.`,
          ],
        },
        {
          note: `Er du i tvil, bør du spørre Immigration New Zealand før reisen. Å bli avvist på grensen koster langt mer enn spørsmålet.`,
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
      slug: "sok-om-nzeta",
      enSlug: "how-to-apply",
      nav: "Søk om NZeTA",
      title: "Slik søker du om NZeTA – og hvor",
      description: `Du søker i den offisielle appen eller på New Zealands offisielle nettsted. Avgjørelsen kommer som oftest innen ${DECISION}.`,
      blocks: [
        {
          p: `Det finnes nøyaktig to offisielle veier: appen fra Immigration New Zealand og myndighetens nettsted. Alt annet er mellomledd. Med norsk pass kan du søke direkte – Norge står uten vilkår på listen over visumfrie land.`,
        },
        { h2: "Dette må du ha klart" },
        {
          ul: [
            `Passet du faktisk skal reise med.`,
            `Et betalingsmiddel for ${F.totalApp} (app) eller ${F.totalWeb} (nettsted).`,
            `En e-postadresse du også har tilgang til under reisen.`,
          ],
        },
        { h2: "Når du bør søke" },
        {
          p: `Avgjørelsen kommer normalt innen ${DECISION}, men det kan ta lengre tid. Ikke søk samme dag som du reiser. Flyselskapene kontrollerer status ved innsjekking.`,
        },
        {
          note: `Fyll inn navn, passnummer og fødselsdato nøyaktig slik de står i passet. Avvik er den vanligste årsaken til problemer ved ombordstigning.`,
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
      description: `I tillegg til NZeTA må alle reisende sende inn en ankomsterklæring. Den er gratis og kan sendes inn fra ${F.nztdHoursBefore} timer før avreise.`,
      blocks: [
        {
          p: `NZeTA er ikke det eneste dokumentet. Før ankomst må alle reisende fylle ut New Zealand Traveller Declaration (NZTD) – også barn.`,
        },
        { h2: "Gratis og atskilt fra NZeTA" },
        {
          p: `Erklæringen koster ingenting. Den kan sendes inn fra ${F.nztdHoursBefore} timer før avreise og erstatter det tidligere papirkortet.`,
        },
        { h2: "Hvorfor den er viktig" },
        {
          p: `I erklæringen oppgir du blant annet hvilke matvarer, plante- eller dyreprodukter du har med deg. Feil eller manglende opplysninger straffes etter reglene for biosikkerhet – et brudd koster umiddelbart ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Fyll ut erklæringen før flyturen, ikke om bord. Uten nettilgang blir det unødvendig stressende.`,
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
      slug: "biosikkerhet",
      enSlug: "biosecurity",
      nav: "Biosikkerhet",
      title: `Biosikkerhet i New Zealand: ${F.biosecurityInstantFine} umiddelbart ved feil opplysninger`,
      description: `New Zealand kontrollerer matvarer og naturprodukter strengt. En vare som ikke er deklarert, koster ${F.biosecurityInstantFine} – også om det ikke var med vilje.`,
      blocks: [
        {
          p: `New Zealand er en øynasjon med et landbruk som er avhengig av at visse skadedyr holdes ute. Kontrollen ved innreise er derfor streng, og den håndheves.`,
        },
        { h2: "Boten kommer umiddelbart" },
        {
          ul: [
            `Risikovarer som ikke er deklarert: ${F.biosecurityInstantFine} i bot på stedet.`,
            `Alvorligere saker: inntil ${F.biosecurityMaxFine} eller inntil ${F.biosecurityMaxPrisonYears} års fengsel.`,
            `En feil beskytter deg ikke – det avgjørende er om du har deklarert varen.`,
          ],
        },
        { h2: "Dette skaper ofte problemer" },
        {
          p: `Frukt fra flyet, nøtter og tørket frukt i håndbagasjen, honning, pålegg, tursko med jordrester og suvenirer av tre. Er du i tvil: deklarer det. Det koster ingenting å deklarere, og i verste fall blir varen beslaglagt.`,
        },
        {
          note: `Det står avfallsbeholdere for biosikkerhet før kontrollen. Det er gratis å kaste noe der – å beholde det uten å deklarere det er ikke det.`,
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
      title: `Hvor lang tid tar NZeTA? Regn med ${DECISION}`,
      description: `De fleste søknader avgjøres i løpet av få minutter. Immigration New Zealand oppgir likevel ${DECISION} som rettesnor – og det er den du bør planlegge etter.`,
      blocks: [
        {
          p: `Den offisielle angivelsen er inntil ${DECISION}. I praksis blir en stor del av søknadene godkjent automatisk i løpet av få minutter. Det bør du likevel ikke regne med.`,
        },
        { h2: "Hva som forsinker en avgjørelse" },
        {
          ul: [
            `En oppgitt tidligere dom eller en tidligere utvisning.`,
            `Opplysninger som ikke stemmer nøyaktig med passet.`,
            `Et bilde som ikke kan behandles.`,
            `En søknad rett før ferieperioder, når mange søker samtidig.`,
          ],
        },
        { h2: "Når du bør søke" },
        {
          p: `Så snart reisen er bestemt – og før du bestiller noe som ikke kan refunderes. Flyselskapene kontrollerer tillatelsen elektronisk ved innsjekking. Så lenge det ikke foreligger en avgjørelse, kan du ikke fly.`,
        },
        {
          note: `Ingen offisiell kanal tilbyr hurtigbehandling mot betaling. Mellomledd som lover raskere behandling mot ekstra betaling, kan ikke påvirke køen.`,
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
      slug: "gyldighet",
      enSlug: "validity",
      nav: "Gyldighet",
      title: `Hvor lenge gjelder NZeTA? ${F.validYears} år, flere innreiser`,
      description: `En godkjent NZeTA gjelder i ${F.validYears} år fra utstedelsen – eller til passet ditt utløper, avhengig av hva som skjer først.`,
      blocks: [
        {
          p: `En godkjent NZeTA gjelder i ${F.validYears} år fra utstedelsesdatoen, eller til det tilknyttede passet utløper. Det som inntreffer først, gjelder.`,
        },
        { h2: "Flere innreiser" },
        {
          p: `I denne perioden kan du reise inn så mange ganger du vil. For hvert opphold gjelder den tillatte oppholdstiden, og grensemyndighetene vurderer hver innreise på nytt.`,
        },
        { h2: "Nytt pass betyr ny NZeTA" },
        {
          p: `Tillatelsen er knyttet til passet du søkte med. Hvis du får nytt pass, endrer navn eller reiser på et annet statsborgerskap, må du søke på nytt. Tillatelsen kan ikke overføres.`,
        },
        { h2: "Cruisepassasjerer" },
        {
          p: `Cruisepassasjerer må ha en NZeTA uansett statsborgerskap, og den samme gyldighetsperioden gjelder. Hvis reisen din ligger nær utløpsdatoen, bør du sjekke det før skipet seiler.`,
        },
        {
          note: `Gyldigheten regnes fra utstedelsen, ikke fra reisen din. En NZeTA du søkte om for to år siden til en annen ferie, kan nettopp ha utløpt.`,
        },
      ],
    },
    {
      slug: "transitt-auckland",
      enSlug: "transit",
      nav: "Transitt i Auckland",
      title: "Trenger du NZeTA bare for å bytte fly i Auckland?",
      description:
        "Som regel ja. Det er ved transitt at tillatelsen oftest blir glemt – selv om man aldri forlater flyplassen.",
      blocks: [
        {
          p: `I de fleste tilfeller ja. Transitt er nettopp det kravet som blir oversett, fordi et flybytte i mange land ikke krever noe. New Zealand hører ikke til dem: de fleste passasjerer som bytter fly på Auckland International Airport, må ha en NZeTA.`,
        },
        { h2: "Hvorfor det så ofte går galt" },
        {
          ul: [
            `Du reiser ikke inn – det føles ikke som noe som krever en tillatelse.`,
            `Kontrollen skjer på avreiseflyplassen, ikke ved ankomst.`,
            `Uten tillatelse nekter flyselskapet å ta deg med. Reisen er over før den har begynt.`,
          ],
        },
        { h2: "Hva du bør gjøre" },
        {
          p: `Søk om NZeTA før avreise, akkurat som alle andre reisende: ${F.feeApp} i den offisielle appen eller ${F.feeWeb} via nettstedet, og regn med de ${DECISION} en avgjørelse normalt tar.`,
        },
        {
          note: `Hvis reiseplanen endres og flybyttet blir til et lengre opphold utenfor flyplassen, er du ikke lenger transittpassasjer, men besøkende – da gjelder vilkårene for besøksopphold.`,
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
      slug: "ofte-stilte-sporsmal",
      enSlug: "faq",
      nav: "Ofte stilte spørsmål",
      title: "NZeTA: ofte stilte spørsmål",
      description:
        "Korte svar på spørsmålene som oftest stilles om New Zealands reisetillatelse.",
      blocks: [
        { h2: "Trenger jeg visum med norsk pass?" },
        {
          p: `Nei. Norge står uten vilkår på den offisielle listen over visumfrie land. Du trenger en NZeTA, ikke et visum.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Koster NZeTA virkelig ${F.totalApp}?` },
        {
          p: `Søknadsgebyret er ${F.feeApp} i appen eller ${F.feeWeb} i nettleseren, og avgiften på ${F.ivl} kreves inn samtidig. Til sammen betaler de fleste reisende ${F.totalApp} til ${F.totalWeb}.`,
        },
        { h2: "Er appen virkelig billigere enn nettstedet?" },
        { p: `Ja, NZ$6 billigere – for nøyaktig den samme tillatelsen.` },
        { h2: "Må barn ha sin egen NZeTA?" },
        {
          p: `Ja. Hver reisende må ha sin egen, også spedbarn, og den må alltid gjelde barnets eget pass.`,
        },
        { h2: "Trenger jeg NZeTA bare for å bytte fly?" },
        {
          p: `De fleste passasjerer som bytter fly i Auckland, må ha en – også om de aldri forlater flyplassen.`,
        },
        { h2: "Jeg har fått nytt pass. Gjelder NZeTA-en min fortsatt?" },
        { p: `Nei. Den er knyttet til det gamle passet. Søk på nytt med det nye passet.` },
        { h2: "Garanterer NZeTA at jeg får reise inn?" },
        {
          p: `Nei. Den gir deg rett til å reise dit. Om du får reise inn, avgjør grensemyndighetene ved ankomst.`,
        },
        { h2: "Kan jeg jobbe i New Zealand med NZeTA?" },
        {
          p: `Nei. Forretningsbesøk som møter og konferanser er tillatt, men ikke ansettelse hos en arbeidsgiver i New Zealand.`,
        },
        { h2: `Hvor lenge kan jeg bli?` },
        {
          p: `Med norsk pass inntil ${F.stayMonths} måneder per innreise og maksimalt ${F.stayMaxInTwelveMonths} måneder innenfor 12 måneder. De ofte nevnte seks månedene per innreise gjelder bare britiske pass.`,
        },
      ],
    },
    {
      slug: "hvilken-reisetillatelse",
      enSlug: "travel-authorisations-compared",
      nav: "Hvilken tillatelse?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: hvilken reisetillatelse trenger du til hva?",
      description:
        "Like navn, svært ulike regler. Hvilket system som gjelder for hvilket reisemål – og hvilke forvekslinger som faktisk koster penger.",
      blocks: [
        {
          p: `Elektroniske reisetillatelser ser like ut utenfra. Det er de ikke. Hvert land har sitt eget system med sin egen landliste, sin egen pris og sin egen oppfatning av hva dokumentet egentlig er – noen er visum, andre uttrykkelig ikke.`,
        },
        { h2: "New Zealand – NZeTA" },
        {
          p: `Med norsk pass gjelder: NZeTA, ikke visum. ${F.totalApp} totalt (${F.feeApp} i søknadsgebyr pluss ${F.ivl} i avgift), gyldig i ${F.validYears} år.`,
        },
        { h2: "Australia – eVisitor eller ETA" },
        {
          p: `Australia bruker to systemer avhengig av passet. eVisitor (subclass 651) er et visum og er gratis. ETA (subclass 601) er det betalingspliktige alternativet og søkes i den offisielle appen.`,
        },
        { h2: "Sør-Korea – K-ETA" },
        {
          p: `⚠️ Mange nasjonaliteter er for tiden midlertidig fritatt for K-ETA. Det første spørsmålet er altså ikke hvordan du søker, men om du i det hele tatt trenger en. Sjekk det på det offisielle K-ETA-nettstedet før du betaler.`,
        },
        { h2: "Storbritannia – ETA" },
        {
          p: `For opphold på inntil 6 måneder i Storbritannia, Jersey, Guernsey og Isle of Man. GOV.UK oppgir prisen til £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "USA – ESTA og Canada – eTA" },
        {
          p: `Begge land har sammenlignbare systemer for visumfrie reisende. Vi oppgir ikke gebyrene deres her, fordi vi ikke kunne kontrollere de aktuelle beløpene mot offisielle kilder da siden ble skrevet. Gå direkte til de offisielle nettstedene og bare til dem: esta.cbp.dhs.gov for USA og canada.ca for Canada.`,
        },
        { h2: "Forvekslingene som koster penger" },
        {
          ul: [
            `Å gå ut fra at én tillatelse dekker en reise gjennom flere land. Hvert reisemål er atskilt – også et mellomlandingsstopp der du forlater flyplassen.`,
            `Å gå ut fra at det er et visum. Noen er det, andre ikke, og det avgjør hva du kan gjøre på stedet.`,
            `Å gå ut fra at den oppgitte prisen er sluttprisen. Flere systemer krever en egen avgift.`,
            `Å søke via et betalingspliktig mellomledd i den tro at det går raskere. Det er det samme skjemaet og den samme avgjørelsen.`,
          ],
        },
      ],
    },
    /* Praktiske sider etter ankomst (no-practical.ts) */
    ...NO_PRACTICAL,
  ],
};
