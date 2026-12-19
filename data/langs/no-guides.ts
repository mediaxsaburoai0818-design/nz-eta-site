import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Norsk (bokmål) versjon av guidene (2026-12-19), etter modellen i de-guides.ts.
 * Lesere: innehavere av norsk pass — uten vilkår på listen over visumfrie land
 * (NZeTA, ikke visum) og på eGate-listen (kilde: nzeta-eligibility.md).
 * Norge er ikke EU-medlem: kom med på eGate-listen i mai 2025 (ikke EU-åpningen i september 2024).
 * ⚠️ Tall hentes fra F (data/facts.ts). Ikke skriv dem direkte i teksten.
 * ⚠️ Opphold: 3 måneder per innreise (6 måneder gjelder bare britiske pass).
 */

/* Kontrolldato for sidene fra pages-guides.ts (= "15 November 2026") */
const CHECKED = "15. november 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Endre her hvis F endres */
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

export const noGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "nodvendige-dokumenter",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Nødvendige dokumenter",
    title: "Dette trenger du for å søke om NZeTA",
    description:
      "Et gyldig pass, et bilde av ansiktet ditt, en e-postadresse og et betalingskort. Slik skal bildet være, og dette blir du ellers spurt om.",
    related: ["sok-om-nzeta", "passets-gyldighet", "barn-og-babyer", "behandlingstid"],
    blocks: [
      { p: `Søknaden om NZeTA er kort. For de fleste reisende holder det å ha disse fire tingene klare.` },
      {
        p: `Norske pass står uten vilkår på den offisielle listen over land og territorier med visumfritak. Med norsk pass søker du altså om NZeTA, ikke om visum.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "De fire viktigste tingene" },
      {
        ul: [
          `Et pass som er gyldig for reisen din — reisetillatelsen er knyttet til det.`,
          `Et bilde av ansiktet ditt, som tas underveis i søknaden.`,
          `En e-postadresse du også har tilgang til på reisen.`,
          `Et kreditt- eller debetkort til betalingen.`,
        ],
      },
      { h2: "Om bildet" },
      {
        p: `Appen tar bildet direkte. Se rett inn i kameraet, sørg for jevnt lys, ta av hatt og solbriller, og velg en rolig bakgrunn. Unngå fremfor alt skygger i ansiktet.`,
      },
      { h2: "Spørsmål du må svare på" },
      {
        ul: [
          `Tidligere straffer, også om dommen ligger langt tilbake i tid.`,
          `Om du har blitt utvist fra et land eller nektet innreise.`,
          `Formålet med reisen og — for cruisepassasjerer — skipet.`,
        ],
      },
      {
        note: `Svar sannferdig. En opplysning som må undersøkes nærmere, forsinker avgjørelsen. En feilaktig opplysning kan derimot føre til avslag og få betydning for senere søknader.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "sjekk-status",
    enSlug: "status-check",
    added: ADDED,
    nav: "Sjekk status",
    title: "Slik sjekker du statusen på NZeTA-en din",
    description:
      "Hvor bekreftelsen sendes, hvordan du sjekker en eksisterende NZeTA, og hva du gjør hvis e-posten ikke kommer.",
    related: ["behandlingstid", "offisielle-nettsted", "gyldighet", "nzeta-avslatt"],
    blocks: [
      {
        p: `Avgjørelsen sendes på e-post til adressen du oppga i søknaden. Du trenger ikke å skrive ut noe — tillatelsen er elektronisk knyttet til passet ditt.`,
      },
      { h2: "Hvis e-posten ikke har kommet" },
      {
        ul: [
          `Se først i søppelpost- eller reklamemappen.`,
          `Sjekk om adressen du skrev inn i søknaden, har en skrivefeil.`,
          `Immigration New Zealand har en egen side for statussjekk: nzeta.immigration.govt.nz/check-status.`,
          `Vent hele behandlingstiden før du går ut fra at noe har gått galt.`,
        ],
      },
      { h2: "Sjekke en eldre NZeTA" },
      {
        p: `Hvis du søkte for mer enn ${F.validYears} år siden, er NZeTA-en utløpt. Er du usikker på om din fortsatt gjelder, er det tryggest å sjekke via Immigration New Zealands offisielle kanal — ikke via et tredjepartsnettsted som ber om passnummeret ditt.`,
      },
      {
        note: `Vær oppmerksom på hvor du legger inn passopplysningene dine. De eneste ekte kanalene er immigration.govt.nz og den offisielle appen.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "seks-maneder-pa-tolv-maneder",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} måneder på 12 måneder`,
    title: `Regelen som faktisk begrenser oppholdet ditt: ${F.stayMaxInTwelveMonths} måneder på 12 måneder`,
    description: `${F.stayMonths} måneder per innreise er ikke hele bildet: Til sammen kan du være høyst ${F.stayMaxInTwelveMonths} måneder i New Zealand i løpet av 12 måneder, uansett hvor mange reiser det fordeler seg på.`,
    related: ["oppholdets-lengde", "utreise-og-retur", "forlenge-oppholdet", "nzeta-eller-visum"],
    blocks: [
      {
        p: `Mange veiledninger stopper ved «${F.stayMonths} måneder per innreise». Det stemmer, men det er ikke den grensen reisende faktisk støter på. Immigration New Zealand begrenser også den samlede tiden: Du kan besøke New Zealand i høyst ${F.stayMaxInTwelveMonths} måneder i løpet av ${2 * F.stayMaxInTwelveMonths} måneder.`,
      },
      { h2: "Hvorfor det finnes to tall" },
      {
        p: `Grensen per innreise avgjør hvor lenge ett enkelt opphold kan vare: med norsk pass ${F.stayMonths} måneder (de ${F.stayUkMonths} månedene gjelder bare britiske pass). Regelen «${F.stayMaxInTwelveMonths} måneder på ${2 * F.stayMaxInTwelveMonths}» avgjør hvor stor del av året du til sammen kan tilbringe i landet. Begge grensene må overholdes.`,
      },
      { h2: "Hva det betyr i praksis" },
      {
        ul: [
          `To separate opphold på ${F.stayMonths} måneder hver i løpet av ett år bringer deg opp i taket på ${F.stayMaxInTwelveMonths} måneder.`,
          `Perioden er rullerende, ikke et kalenderår — den regnes bakover fra dagen du ønsker å reise inn.`,
        ],
      },
      { h2: `Hvis du allerede har brukt opp dine ${F.stayMaxInTwelveMonths} måneder` },
      {
        p: `Immigration New Zealand er tydelig her: Den som allerede har vært ${F.stayMaxInTwelveMonths} måneder i New Zealand i løpet av 12 måneder, må søke om besøksvisum (Visitor Visa) før reisen. Å reise inn med NZeTA er da ikke et alternativ, og avgjørelsen tas før du går om bord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `En godkjent NZeTA opphever ikke denne regelen. Den gir deg lov til å reise dit; den bekrefter ikke at du ikke allerede har brukt opp kvoten din på ${F.stayMaxInTwelveMonths} måneder.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "utreise-og-retur",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Utreise og retur",
    title: `Begynner dine ${F.stayMonths} måneder på nytt hvis du reiser ut en kort tur?`,
    description: `En tur til Australia og tilbake gir deg ikke nye ${F.stayMonths} måneder. Hva som begynner på nytt, hva som ikke gjør det, og hvorfor gjentatte innreiser vekker spørsmål.`,
    related: ["seks-maneder-pa-tolv-maneder", "oppholdets-lengde", "forlenge-oppholdet", "passets-gyldighet"],
    blocks: [
      {
        p: `Ved visumfri innreise til New Zealand er dette et punkt mange misforstår. Det korte svaret er nei. En tur til Australia eller en stillehavsøy med retur etterpå gir deg ikke nye ${F.stayMonths} måneder.`,
      },
      { h2: "Hva som begynner på nytt, og hva som ikke gjør det" },
      {
        ul: [
          `Fristen per innreise begynner faktisk på nytt — hver nye innreise er et nytt opphold på inntil ${F.stayMonths} måneder.`,
          `Den samlede grensen gjør det ikke — det blir fortsatt høyst ${F.stayMaxInTwelveMonths} måneder i løpet av ${2 * F.stayMaxInTwelveMonths} måneder.`,
          `NZeTA-en din påvirkes ikke i noe tilfelle: Den gjelder i ${F.validYears} år og for flere innreiser.`,
        ],
      },
      {
        p: `Utreisen skaper altså ikke ny tid. Den deler bare tiden du allerede har, opp i flere opphold. Har du brukt 4 av dine ${F.stayMaxInTwelveMonths} måneder, har du fortsatt 2 igjen etter utreise og ny innreise.`,
      },
      { h2: "Mønsteret teller like mye som regnestykket" },
      {
        p: `Grensemyndighetene ser på reisemønsteret ditt som helhet, ikke på hver innreise for seg. Den som reiser ut i tre dager hver tredje måned og tilbringer resten av året i New Zealand, bor i praksis der — uansett hva stemplene sier. Regn med spørsmål om tilknytningen din til Norge, om jobben din og om hvordan du finansierer et langt opphold.`,
      },
      { h2: "Dette bør du ha med ved ny innreise" },
      {
        ul: [
          `Billetten for videre- eller returreise.`,
          `Dokumentasjon på tilstrekkelige midler — ${F.fundsPerMonth} per måned, eller ${F.fundsPerMonthPrepaid} per måned hvis overnattingen allerede er betalt.`,
          `Noe som viser at du skal hjem igjen: en jobb, en leiekontrakt, en studieplass, familieforpliktelser.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Hvis planene dine faktisk krever mer enn ${F.stayMaxInTwelveMonths} måneder i året, bør du søke om besøksvisum før reisen i stedet for å satse på gjentatte innreiser.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "forlenge-oppholdet",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Forlenge oppholdet",
    title: "Kan et visumfritt opphold i New Zealand forlenges?",
    description:
      "Selve NZeTA-en kan ikke forlenges. Det som er mulig, er å søke om besøksvisum fra New Zealand — og da er tidspunktet avgjørende.",
    related: ["seks-maneder-pa-tolv-maneder", "oppholdets-lengde", "nzeta-eller-visum", "medisinsk-behandling"],
    blocks: [
      {
        p: `NZeTA er ikke et visum og har ingen ordning for forlengelse. Tillatelsen din, som gjelder i ${F.validYears} år, handler om retten til å gå om bord — ikke om retten til å bli lenger. Den som vil bli utover det visumfrie oppholdet, trenger en annen oppholdsstatus: et besøksvisum (Visitor Visa).`,
      },
      { h2: "Søk før oppholdet ditt tar slutt" },
      {
        p: `En søknad du sender mens du fortsatt oppholder deg lovlig i New Zealand, behandles helt annerledes enn en søknad etter at det tillatte oppholdet er utløpt. Så snart du overskrider fristen, oppholder du deg ulovlig i landet. Det påvirker fremtidige søknader til New Zealand og kan også få følger i andre land. Ikke la datoen passere mens du fortsatt tenker deg om.`,
      },
      { h2: `Taket på ${F.stayMaxInTwelveMonths} måneder gjelder fortsatt` },
      {
        p: `Også et besøksvisum er underlagt den samlede grensen for besøkende. Etter Immigration New Zealands regler kan besøkende være høyst ${F.stayMaxInTwelveMonths} måneder i New Zealand i løpet av ${2 * F.stayMaxInTwelveMonths} måneder; et lengre opphold må begrunnes særskilt.`,
      },
      { h2: "Dette krever et besøksvisum, men ikke NZeTA" },
      {
        ul: [
          `Dokumentasjon på tilstrekkelige midler for hele den forlengede perioden.`,
          `En grunn til det lengre oppholdet som passer med et besøk.`,
          `Dokumentasjon på at du kommer til å reise ut igjen — tilknytning til hjemlandet ditt.`,
          `I noen tilfeller helseopplysninger eller dokumentasjon på vandel.`,
        ],
      },
      { h2: "Dette gir en forlengelse deg ikke" },
      {
        ul: [
          `Retten til å arbeide for en arbeidsgiver i New Zealand.`,
          `Ubegrenset studietid — som besøkende er utdanning begrenset til ${F.studyMonthsInTwelveMonths} måneder i løpet av ${2 * F.stayMaxInTwelveMonths} måneder.`,
          `Oppholdsrett (Residence) eller en vei dit.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Søknader sendes utelukkende til Immigration New Zealand. Ingen tredjepart kan forlenge et opphold for deg, og ingen betalingstjeneste kan fremskynde avgjørelsen.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passets-gyldighet",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Passets gyldighet",
    title: "Hvor lenge må passet ditt være gyldig for New Zealand?",
    description: `Passet må være gyldig i minst ${F.passportValidityMonths} måneder etter planlagt utreise fra New Zealand — ikke fra innreisen. Et nytt pass gjør NZeTA-en ugyldig.`,
    related: ["gyldighet", "dobbelt-statsborgerskap", "barn-og-babyer", "oppholdets-lengde"],
    blocks: [
      {
        p: `Immigration New Zealand krever at passet ditt er gyldig i minst ${F.passportValidityMonths} måneder etter datoen du planlegger å forlate New Zealand. Les dette nøye: Det regnes fra utreisen, ikke fra innreisen. Et pass som utløper fire måneder etter landing, kan likevel være for lite hvis du skal bli i tre måneder.`,
      },
      { h2: "Regn fra slutten av reisen" },
      {
        ul: [
          `Ta utgangspunkt i planlagt utreisedato fra New Zealand.`,
          `Legg til ${F.passportValidityMonths} måneder.`,
          `På den datoen må passet ditt fortsatt være gyldig.`,
        ],
      },
      { h2: "Nytt pass betyr ny NZeTA" },
      {
        p: `NZeTA er elektronisk knyttet til passet du søkte med. Fornyer du passet, følger tillatelsen ikke med over til det nye — selv om de ${F.validYears} årene egentlig ikke er utløpt. Du må søke om en ny før reisen.`,
      },
      { h2: "Reis med passet du søkte med" },
      {
        p: `Har du mer enn ett statsborgerskap, må passet du viser ved innsjekking, være det NZeTA-en din er knyttet til. Viser du det andre passet, finner systemet ingen tillatelse, og du får ikke gå om bord.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Skadede pass er en egen risiko. En dataside som er vannskadet eller revet, kan bli avvist selv om utløpsdatoen er i orden, og brikken kan kanskje ikke leses av i NZeTA-appen.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tollfrie-kvoter",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Tollfrie kvoter",
    title: "Tollfrie kvoter i New Zealand: varer, alkohol, tobakk og kontanter",
    description: `Varer for mer enn ${F.customsGoodsAllowance}, mer enn ${F.customsCigarettes} sigaretter og kontanter fra ${F.customsCashThreshold} må du deklarere ved ankomst.`,
    related: ["biosikkerhet", "ankomsterklaering", "medisiner", "penger-og-tips"],
    blocks: [
      {
        p: `Toll og biosikkerhet er to separate kontroller med egne regler. Biosikkerheten handler om alt som kan skade naturen i New Zealand; tollen handler om avgifter, GST og forbudte varer. Du kan komme gjennom den ene kontrollen og bli stoppet i den andre.`,
      },
      { h2: "Varer kjøpt i utlandet" },
      {
        p: `Varer med en samlet verdi på mer enn ${F.customsGoodsAllowance} som du har kjøpt i utlandet eller taxfree, må du deklarere — gaver inkludert. Medreisende kan ikke slå sammen kvotene sine til et større beløp.`,
      },
      { h2: "Alkohol og tobakk" },
      {
        ul: [
          `Kvotene for alkohol og tobakk gjelder først fra fylte ${F.customsAlcoholAgeMin} år.`,
          `Alkohol: Mer enn ${F.customsSpiritsBottles} flasker brennevin (inntil 1,125 liter hver) og ${F.customsWineBeerLitres} liter vin eller øl må deklareres.`,
          `Tobakk: Mer enn ${F.customsCigarettes} sigaretter eller ${F.customsCigarettes} gram tobakksvarer må deklareres.`,
        ],
      },
      { h2: "Kontanter" },
      {
        p: `Har du med deg ${F.customsCashThreshold} eller mer — eller tilsvarende i en annen valuta —, må du deklarere det. Dette omfatter også reisesjekker, banksjekker og postanvisninger, ikke bare sedler. Selve deklarasjonen er ikke noe problem; å la være er det.`,
      },
      { h2: "Hva en feil koster" },
      {
        p: `En feilaktig eller uriktig deklarasjon koster ${F.biosecurityInstantFine} på stedet — samme beløp som for risikovarer innen biosikkerhet som ikke er oppgitt.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Taxfree-kjøp på vei til New Zealand teller også med i varekvoten. At du kjøpte dem i sikkerhetssonen, endrer ikke det.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medisiner",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medisiner",
    title: "Ta med reseptbelagte medisiner til New Zealand",
    description: `Du kan ta med inntil ${F.medsMonthsPrescription} måneders forbruk av reseptbelagte medisiner, men bare ${F.medsMonthsControlled} måneds forbruk av narkotiske legemidler. Begge deler krever dokumentasjon og deklarasjon.`,
    related: ["tollfrie-kvoter", "ankomsterklaering", "helsehjelp", "vaesker-handbagasje"],
    blocks: [
      {
        p: `New Zealand behandler medisiner til eget bruk som import, og reglene avhenger av hvilken medisin det gjelder. Å gjøre feil her er en av få måter en ukomplisert ankomst kan bli til en lang samtale ved grensen.`,
      },
      { h2: "De to grensene" },
      {
        ul: [
          `Reseptbelagte medisiner: inntil ${F.medsMonthsPrescription} måneders forbruk.`,
          `P-piller: inntil ${F.medsMonthsContraceptive} måneders forbruk.`,
          `Medisiner som samtidig er narkotiske legemidler (controlled drugs): bare ${F.medsMonthsControlled} måneds forbruk.`,
        ],
      },
      {
        p: `Det er de narkotiske legemidlene som er det vanskelige punktet. Sterke smertestillende, enkelte ADHD-medisiner og enkelte sovemidler faller inn under dette, selv om de skrives ut helt rutinemessig hjemme.`,
      },
      { h2: "Dette må du ha med" },
      {
        ul: [
          `En kopi av resepten eller en legeerklæring om at du behandles med medisinen.`,
          `Medisinen i den merkede originalpakningen — ikke i en dosett.`,
          `For narkotiske legemidler bør erklæringen oppgi navn og styrke på medisinen.`,
        ],
      },
      { h2: "Deklarere" },
      {
        p: `Medisiner oppgir du i New Zealand Traveller Declaration. Narkotiske legemidler må deklareres. Deklarasjonen er ikke noe problem; å komme med et narkotisk legemiddel som ikke er deklarert, er det.`,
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
        note: `Varer reisen lenger enn den tillatte mengden rekker, bør du ordne behandling i New Zealand i stedet for å ta med mer. Det som går ut over den tillatte mengden, regnes som import og ikke lenger som eget bruk.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruise-nzeta",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Cruise",
    title: "Cruisepassasjerer trenger NZeTA — uansett statsborgerskap",
    description:
      "Ved ankomst med cruiseskip spiller listen over visumfrie land ingen rolle: Alle passasjerer trenger NZeTA, også spedbarn.",
    related: ["gyldighet", "barn-og-babyer", "sok-om-nzeta", "ankomsterklaering"],
    blocks: [
      {
        p: `Denne regelen fungerer annerledes enn mange forventer. Ved flyreiser er NZeTA bare beregnet på pass fra visumfrie land. Ved cruise gjelder den for alle — uansett hvilket pass du har. For deg som reiser med norsk pass, endrer det ingenting i praksis: Du trenger NZeTA i begge tilfeller.`,
      },
      { h2: "Hvorfor det er annerledes" },
      {
        p: `Et cruiseskip anløper flere havner i løpet av noen få dager. I stedet for å kontrollere hver passasjer enkeltvis i hver havn krever New Zealand tillatelse på forhånd fra alle passasjerer og ekspederer skipets ankomst samlet.`,
      },
      { h2: "Hva det betyr i praksis" },
      {
        ul: [
          `Hver passasjer trenger sin egen NZeTA, også spedbarn.`,
          `Statsborgerskapet gir ikke fritak — listen over visumfrie land er ikke målestokken her.`,
          `Søk om NZeTA før du går om bord, ikke først i den første havnen i New Zealand.`,
        ],
      },
      { h2: "Ikke stol på rederiet" },
      {
        p: `Noen rederier minner gjestene om dette, andre gjør det ikke — ansvaret ligger uansett hos deg. Å bli nektet ombordstigning ved starten av et cruise er verre enn å bli avvist på en flyplass, for skipet går uten deg.`,
      },
      { source: INZ_NZETA },
      {
        note: `Tillatelsen gjelder i ${F.validYears} år. Én søknad dekker altså også andre cruise i den perioden — så lenge du fortsatt har det samme passet.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-avslatt",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA avslått",
    title: "Hva skjer hvis NZeTA-en din blir avslått",
    description:
      "En avslått NZeTA er ikke slutten på reisen. En ny søknad med de samme opplysningene endrer likevel ikke resultatet. Dette er neste steg.",
    related: ["behandlingstid", "nzeta-eller-visum", "sjekk-status", "vanlige-feil"],
    blocks: [
      {
        p: `De fleste NZeTA-søknader godkjennes automatisk. Blir en ikke godkjent, sendes den enten til manuell vurdering — det tar rett og slett lenger tid — eller den avslås. Det er to forskjellige ting, og de krever forskjellig reaksjon.`,
      },
      { h2: "Finn først ut hvilket tilfelle det gjelder" },
      {
        ul: [
          `Fortsatt under behandling: Avgjørelsen tar vanligvis ${DECISION}, noen ganger lenger. Vent i stedet for å søke på nytt.`,
          `Avslått: Søknaden din er vurdert og avslått. En ny NZeTA med de samme opplysningene gir samme resultat.`,
        ],
      },
      { h2: "Hvorfor NZeTA blir avslått" },
      {
        ul: [
          `Passet ditt omfattes ikke av visumfritaket.`,
          `Opplysningene du la inn, stemmer ikke med passet.`,
          `Spørsmål om straffehistorikk eller innvandringshistorikk som krever full vurdering.`,
          `Du har allerede brukt opp kvoten din av besøkstid.`,
        ],
      },
      { h2: "Dette kan du gjøre i stedet" },
      {
        p: `Skyldes det en skrivefeil, er det helt legitimt å rette den og søke på nytt. Er NZeTA ikke aktuelt for deg, går veien via et besøksvisum — en grundigere søknad som vurderes av en saksbehandler. Ikke send den ene NZeTA-søknaden etter den andre i håp om et annet resultat: Det mønsteret blir selv en del av saken din.`,
      },
      { h2: "Ikke la tredjeparter «ordne» det" },
      {
        p: `Ingen mellommann har innflytelse på avgjørelsen, og ingen kan klage på dine vegne. Søknader sendes utelukkende til Immigration New Zealand: ${F.feeApp} i appen eller ${F.feeWeb} via nettstedet.`,
      },
      { source: INZ_NZETA },
      {
        note: `Heller ikke en godkjent NZeTA garanterer innreise. Det avgjør grensemyndigheten ved ankomst, og en avvisning ved grensen er noe annet enn en avslått NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dobbelt-statsborgerskap",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dobbelt statsborgerskap",
    title: "Dobbelt statsborgerskap: Hvilket pass søker du om NZeTA med?",
    description:
      "NZeTA er knyttet til nøyaktig ett pass, og det er det passet du må reise med. Et ekstra statsborgerskap er ikke noe problem — feil pass ved innsjekking er det.",
    related: ["passets-gyldighet", "gyldighet", "vanlige-feil", "sok-om-nzeta"],
    blocks: [
      {
        p: `Regelen er enkel: NZeTA er elektronisk knyttet til passet du søkte med, og det er akkurat det passet du må reise med. Alt annet følger av dette.`,
      },
      { h2: "Hvilket pass du velger" },
      {
        ul: [
          `Det må være et pass fra et visumfritt land eller territorium — ellers kan du ikke få NZeTA med det dokumentet. Det norske passet oppfyller dette kravet.`,
          `Er bare ett av passene dine berettiget, bruker du det.`,
          `Er begge berettiget, bruker du det du faktisk har med deg og viser ved innsjekking.`,
        ],
      },
      { h2: "Der det går galt" },
      {
        p: `Flyselskapet sjekker passet du har i hånden, mot registeret. Er NZeTA-en knyttet til det andre passet ditt, finner systemet ingenting — og det er nettopp det personalet ved innsjekkingen forholder seg til.`,
      },
      { h2: "Hvis du fornyer et av passene" },
      {
        p: `Et nytt pass betyr en ny NZeTA, selv om tillatelsen ellers ville ha gjeldt i ${F.validYears} år. Dette gjelder passet NZeTA-en er knyttet til.`,
      },
      { h2: "Newzealandsk statsborgerskap" },
      {
        p: `Er ett av statsborgerskapene dine newzealandsk, reiser du med det newzealandske passet og trenger ikke NZeTA i det hele tatt. En søknad med det andre passet ditt endrer ikke på det.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "barn-og-babyer",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Barn og babyer",
    title: "Trenger barn og babyer sin egen NZeTA?",
    description:
      "Ja. Alle som reiser, trenger en NZeTA i eget navn — også spedbarn som flyr på fanget til foreldrene og ikke har eget sete.",
    related: ["pris", "nodvendige-dokumenter", "passets-gyldighet", "cruise-nzeta"],
    blocks: [
      {
        p: `Ja — alle som reiser, trenger en, også spedbarn. Det finnes ingen familiesøknad, og et barn kan ikke føres inn i tillatelsen til en av foreldrene. Hver person har sitt eget pass og dermed også sin egen NZeTA.`,
      },
      { h2: "Dette gjelder også for" },
      {
        ul: [
          `Babyer som flyr på fanget til en av foreldrene uten eget sete.`,
          `Barn som står på foreldrenes bestilling, men har eget pass.`,
          `Cruisepassasjerer i alle aldre.`,
        ],
      },
      { h2: "Søknad for et barn" },
      {
        ul: [
          `Bruk passopplysningene til barnet, ikke til en av foreldrene.`,
          `Kravene til bildet gjelder også barn — vær ekstra nøye med spedbarn.`,
          `Hver søknad koster ${F.feeApp} i appen eller ${F.feeWeb} via nettstedet, i tillegg til avgiften på ${F.ivl} der den gjelder.`,
        ],
      },
      { h2: "Regn ut for hele familien" },
      {
        p: `En familie på fire sender fire separate søknader og betaler avgiften fire ganger. Den som sender hver søknad via appen, sparer differansen mellom ${F.feeApp} og ${F.feeWeb} per person — det blir fort en del.`,
      },
      { h2: "Barnepass utløper tidligere" },
      {
        p: `Barnepass utstedes for kortere perioder enn pass for voksne. En NZeTA gjelder i ${F.validYears} år, men barnets pass kan utløpe før det — og da kan heller ikke NZeTA-en brukes lenger. Sjekk utløpsdatoen før du går ut fra at fjorårets tillatelse også dekker årets reise.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australske-borgere-og-fastboende",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Bosatt i Australia",
    title: "Australske statsborgere trenger ikke NZeTA, men fastboende gjør det",
    description:
      "Australske statsborgere trenger verken visum eller NZeTA til New Zealand. Den som bare har permanent opphold i Australia, må ha NZeTA før avreise.",
    related: ["dobbelt-statsborgerskap", "hva-er-nzeta", "sok-om-nzeta", "hvilken-reisetillatelse"],
    blocks: [
      {
        p: `Denne siden er relevant for deg hvis du bor i Australia eller har australsk statsborgerskap i tillegg til det norske. New Zealand behandler australsk statsborgerskap og australsk permanent opphold (Permanent Residence) forskjellig — det bør du vite før du bestiller.`,
      },
      { h2: "Hvis du er australsk statsborger" },
      {
        p: `Du trenger verken visum eller NZeTA. Immigration New Zealand regner australske statsborgere blant de reisende som ikke trenger noen av delene. Du reiser likevel med det australske passet ditt og fyller ut ankomsterklæringen som alle andre. Har du også norsk pass, kommer det an på hvilket pass du reiser med — se siden om dobbelt statsborgerskap.`,
      },
      { h2: "Hvis du har permanent opphold i Australia" },
      {
        p: `Du trenger NZeTA. Permanent opphold i Australia gir ikke den samme innreiseretten som statsborgerskap, og flyselskapene sjekker før ombordstigning at tillatelsen foreligger. Med det norske passet ditt søker du om den som enhver annen reisende — før reisen, ikke på flyplassen.`,
      },
      {
        note: `Et australsk visum er ikke det samme som australsk permanent opphold. Er du usikker på hva du har, bør du sjekke vedtaksbrevet (grant letter) fra Department of Home Affairs før du stoler på det.`,
      },
      { h2: "Videre reise til Australia" },
      {
        p: `Reiser du via New Zealand til eller fra Australia, trenger du et gyldig visum fra australske myndigheter for innreise til Australia. New Zealand utsteder det ikke, og NZeTA erstatter det ikke.`,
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
    slug: "medisinsk-behandling",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Medisinsk behandling",
    title: "Til New Zealand for medisinsk behandling? NZeTA er ikke nok",
    description:
      "Er medisinsk behandling formålet med reisen, krever Immigration New Zealand et Medical Treatment Visitor Visa. NZeTA dekker ikke dette.",
    related: ["helsehjelp", "nzeta-eller-visum", "forlenge-oppholdet", "medisiner"],
    blocks: [
      {
        p: `En NZeTA dekker vanlige besøk — ferie, familiebesøk, forretningsmøter. Den som reiser dit nettopp for å få behandling, er underlagt andre regler.`,
      },
      { h2: "Dette trengs i stedet" },
      {
        p: `Immigration New Zealand henviser reisende som kommer for medisinsk behandling, til Medical Treatment Visitor Visa. Det er en visumsøknad med egne krav, ikke noe NZeTA kan brukes til.`,
      },
      { h2: "Hvis du blir syk under reisen" },
      {
        p: `Det er en annen situasjon. Behandling for noe som skjer under besøket, er ikke det samme som å reise for å få behandling. Må du av den grunn bli lenger enn oppholdet tillater, handler det om forlengelse — og det bør du ta opp før det nåværende oppholdet ditt tar slutt.`,
      },
      {
        note: `Det offentlige helsevesenet i New Zealand dekker ikke de fleste besøkende. Tegn en reiseforsikring som dekker sykdom før avreise, uansett hvorfor du reiser.`,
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
    title: "NZeTA eller besøksvisum: Hva trenger du egentlig?",
    description: `NZeTA dekker korte besøk med pass fra visumfrie land. Lengre opphold, arbeid, studier over ${F.studyMonthsInTwelveMonths} måneder og medisinsk behandling krever visum.`,
    related: ["hva-er-nzeta", "oppholdets-lengde", "arbeid-og-studier", "medisinsk-behandling"],
    blocks: [
      {
        p: `De fleste reisende trenger bare å svare på to spørsmål: Omfattes passet mitt av visumfritaket, og passer reisen min innenfor rammene av et besøk? Er svaret ja på begge, er NZeTA riktig vei. Norske pass står uten vilkår på den offisielle listen over visumfrie land — for deg handler det altså om det andre spørsmålet.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "En NZeTA er nok hvis" },
      {
        ul: [
          `du har pass fra et visumfritt land eller territorium.`,
          `du blir inntil ${F.stayMonths} måneder om gangen (${F.stayUkMonths} måneder gjelder bare reisende med britisk pass).`,
          `du ikke arbeider, og eventuelle studier ikke varer lenger enn ${F.studyMonthsInTwelveMonths} måneder.`,
        ],
      },
      { h2: "Du trenger i stedet besøksvisum hvis" },
      {
        ul: [
          `passet ditt ikke står på listen over visumfrie land.`,
          `du vil bli lenger enn visumfritaket tillater.`,
          `du allerede har vært i landet i ${F.stayMaxInTwelveMonths} måneder i løpet av de siste 12 månedene.`,
          `du reiser for å få medisinsk behandling.`,
          `du bytter fly på en annen flyplass enn Auckland.`,
        ],
      },
      { h2: "Prisforskjellen er stor" },
      {
        p: `En NZeTA koster ${F.feeApp} via den offisielle appen pluss avgiften på ${F.ivl}, altså ${F.totalApp} til sammen. Et besøksvisum koster betydelig mer og tar lengre tid å få avgjort. Enda en grunn til å sjekke hva som gjelder for deg, før du betaler.`,
      },
      {
        note: `Immigration New Zealand har et sjekkverktøy som gir et presist svar på dette spørsmålet for ditt pass og din reise. Bruk det i stedet for å trekke slutninger fra et sammendrag — også dette.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (engelsk pages-guides.ts, kontrollert 15 November 2026) ── */
  {
    slug: "vanlige-feil",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Vanlige feil",
    title: "Vanlige feil med NZeTA — og hvordan du unngår dem",
    description:
      "Feil pass, opplysninger som ikke stemmer, for sen søknad, glemt NZTD: feil som kan koste deg ombordstigningen, hver av dem hentet fra offisielle opplysninger.",
    related: ["sok-om-nzeta", "dobbelt-statsborgerskap", "ankomsterklaering", "nzeta-appen"],
    blocks: [
      {
        p: `Hvert av punktene nedenfor bygger på det Immigration New Zealand og New Zealands tollvesen (New Zealand Customs) publiserer. De fleste er lette å unngå hvis du kjenner dem før du søker.`,
      },
      { h2: "1. Å søke om NZeTA med et annet pass" },
      {
        p: `Ifølge Immigration New Zealand må du søke om NZeTA med et pass, og det må være det samme passet som du reiser med. Har du mer enn ett pass, søker du med det du viser ved innsjekking.`,
      },
      { h2: "2. Opplysninger som ikke stemmer med passet" },
      {
        p: `Opplysningene i NZeTA-en din må alltid stemme med opplysningene i passet du reiser til New Zealand med. Sammenlign navn, passnummer og datoer med selve passet før du sender inn.`,
      },
      { h2: "3. Å søke for kort tid før avreise" },
      {
        p: `Immigration New Zealand ber deg beregne ${DECISION}. Ifølge myndigheten kan behandlingen ta opptil 3 dager, og lenger hvis det trengs nærmere kontroll. Søk om NZeTA i god tid før avreise.`,
      },
      { h2: "4. Å tro at én søknad gjelder hele familien" },
      {
        p: `På nettstedet trengs en egen søknad for hver person som reiser. I den offisielle appen kan du søke om NZeTA for opptil 10 personer samtidig.`,
      },
      { h2: "5. Å møte til innsjekking uten bekreftelse" },
      {
        p: `Ifølge Immigration New Zealand må du ha med bekreftelses-e-posten for NZeTA-en din ved innsjekking. Ta vare på den slik at du kan åpne den på flyplassen.`,
      },
      { h2: "6. Å bruke en uoffisiell kanal" },
      {
        p: `Immigration New Zealand anbefaler å søke om NZeTA via det offisielle nettstedet eller den offisielle appen. Adressene til begge kanalene finner du på siden vår om det offisielle nettstedet og appen.`,
      },
      { h2: "7. Å glemme New Zealand Traveller Declaration" },
      {
        p: `NZeTA og New Zealand Traveller Declaration (NZTD) er to separate ting. Ifølge New Zealand Customs må alle som reiser inn i New Zealand, fylle ut en NZTD.`,
      },
      { h2: "8. Å forveksle transitt med en mellomlanding med opphold" },
      {
        ul: [
          `Transitt gjennom New Zealand er bare mulig via Auckland International Airport.`,
          `Du må bli værende i transittområdet på flyplassen.`,
          `Du kan være i transitt i opptil 24 timer. Den som må bli lenger enn 24 timer, er ikke transittpassasjer.`,
        ],
      },
      { h2: "9. Å miste 12-månedersgrensen av syne" },
      {
        p: `Ifølge Immigration New Zealand kan du være høyst ${F.stayMaxInTwelveMonths} måneder i New Zealand i løpet av 12 måneder. Legg derfor sammen de tidligere oppholdene dine før du planlegger neste reise. I tillegg må du ha minst ${F.fundsPerMonth} per måned til rådighet, eller ${F.fundsPerMonthPrepaid} per måned hvis overnattingen allerede er betalt.`,
      },
      {
        note: `Er du usikker på om noen av disse punktene gjelder reisen din, kan du sjekke NZeTA-siden til Immigration New Zealand før avreise.`,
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
    title: "Den offisielle NZeTA-appen: hva den kan, og hvem som står bak",
    description:
      "Den gratis NZeTA-appen kommer fra det newzealandske departementet MBIE. For iOS og Android, opptil 10 personer per betaling, billigere enn nettstedet.",
    related: ["sok-om-nzeta", "offisielle-nettsted", "barn-og-babyer", "vanlige-feil"],
    blocks: [
      {
        p: `Immigration New Zealand tilbyr to måter å søke om NZeTA på: nettstedet og mobilappen. Utgiver av appen er det newzealandske Ministry of Business, Innovation and Employment (MBIE), som beskriver den som en gratis, offisiell app fra New Zealands myndigheter.`,
      },
      { h2: "Hvor du får den" },
      {
        ul: [
          `Apple App Store (iOS): oppført som NZeTA, utvikler Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): utvikler Ministry Of Business, Innovation & Employment, pakkenavn nz.govt.mbie.eta.`,
          `Lenker til begge butikkene finner du på NZeTA-siden til Immigration New Zealand.`,
        ],
      },
      {
        p: `Nedlastingen er gratis. Søknad og betaling av gebyrene, inkludert International Visitor Conservation and Tourism Levy (IVL), gjør du i appen.`,
      },
      { h2: "Hva appen kan" },
      {
        ul: [
          `Den skanner passet ditt og henter opplysningene dine derfra.`,
          `Den skanner kreditt- eller debetkortet ditt til betalingen.`,
          `Du kan søke om og betale for opptil 10 NZeTA-er for familie eller gruppe i én betaling.`,
          `MBIE omtaler appen som den raskeste veien til NZeTA; søknaden skal ta under 5 minutter.`,
        ],
      },
      { h2: "Hvorfor appen i stedet for nettstedet" },
      {
        p: `Ifølge Immigration New Zealand er appen billigere enn nettstedet, og du kan søke for opptil 10 personer samtidig. På nettstedet trenger hver person en egen søknad. Immigration New Zealand oppgir prisen som «fra ${F.feeApp}».`,
      },
      { h2: "Nyheter ifølge MBIE" },
      {
        ul: [
          `Versjon 1.6.0 (26. oktober 2025): Fra 3. november 2025 kan reisende fra Kina og fra land i Pacific Islands Forum med et gyldig australsk visum søke om NZeTA for reisen fra Australia til New Zealand.`,
          `Versjon 1.7.8: Skjermen for registrering av passopplysninger er forbedret, og det er kommet mer informasjon om hvordan Immigration New Zealand samler inn og lagrer data, særlig biometriske data.`,
        ],
      },
      {
        note: `Statusen på en søknad kan du sjekke på Immigration New Zealands side nzeta.immigration.govt.nz/check-status.`,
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
    slug: "offisielle-nettsted",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Offisielt nettsted",
    title: "Det offisielle NZeTA-nettstedet og appen: slik kjenner du dem igjen",
    description:
      "To offisielle veier til NZeTA: Immigration New Zealands nettsted og myndighetens app. Hvilke adresser du skal se etter, og hvilke sider som er offisielle.",
    related: ["sok-om-nzeta", "nzeta-appen", "sjekk-status", "ankomsterklaering"],
    blocks: [
      {
        p: `Immigration New Zealand anbefaler å søke om NZeTA via det offisielle nettstedet eller den offisielle appen. På denne siden finner du adressene til disse kanalene, slik at du kan sjekke hvor du er før du legger inn pass- eller kortopplysninger.`,
      },
      { h2: "De offisielle kanalene" },
      {
        ul: [
          `Informasjon: immigration.govt.nz — NZeTA-siden lenker til søknadsskjemaet og til appen.`,
          `Søknadsskjema: nzeta.immigration.govt.nz`,
          `Statussjekk: nzeta.immigration.govt.nz/check-status`,
          `App: NZeTA, utvikler Ministry of Business, Innovation and Employment i App Store, pakke nz.govt.mbie.eta på Google Play.`,
        ],
      },
      { h2: "Den offisielle prisen" },
      {
        p: `Immigration New Zealand oppgir prisen som «fra ${F.feeApp}» og påpeker at appen er billigere enn nettstedet. Hvordan søknadsgebyr og avgift er satt sammen, forklarer vi på siden vår om pris.`,
      },
      { h2: "Andre offisielle sider for reisen din" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Ifølge New Zealand Customs må alle som reiser inn i New Zealand, levere en erklæring, og det er gratis å levere den.`,
      },
      {
        note: `Dette nettstedet er en uavhengig veiledning. Det tar ikke imot søknader eller betalinger. NZeTA-søknader sendes utelukkende via det offisielle nettstedet og appen nevnt ovenfor.`,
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
    title: "Nyheter om NZeTA og grensen: daterte endringer fra offisielle kilder",
    description:
      "Endringer i NZeTA, eGates og flyplasstransport som berører besøkende i New Zealand — hver med dato og offisiell kilde.",
    related: ["egate-new-zealand", "hva-er-nzeta", "kollektivtransport", "nzeta-appen"],
    blocks: [
      {
        p: `Her finner du endringer vi har bekreftet på offisielle sider fra New Zealands myndigheter og transportselskapene, de nyeste først. Listen er ikke fullstendig: Vi tar bare med det vi har kunnet bekrefte på en offisiell side.`,
      },
      { h2: "23. november 2026 — Christchurch Metro tar ikke lenger imot Metrocard og kontanter" },
      {
        p: `På Metro-bussene i Christchurch tas Metrocard og kontanter fortsatt imot. Ifølge Christchurch Airport blir de imidlertid avviklet 23. november 2026. Fra den datoen kan du ikke lenger betale for reiser med Metro med Metrocard eller kontanter. Metro bruker nå Motu Move til betaling og billetter.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Frem til september 2027 — eGates byttes ut" },
      {
        p: `New Zealand Customs bytter ut eGates over hele landet frem til september 2027 og opplyser at det kan føre til lengre ventetid enn vanlig. Ifølge tollvesenet bør den som reiser ut i denne perioden, beregne ekstra tid til avreise og tollklarering.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3. november 2025 — NZeTA for statsborgere fra Kina og Pacific Islands Forum ved reise fra Australia" },
      {
        p: `Statsborgere fra Kina eller fra et land i Pacific Islands Forum som reiser fra Australia til New Zealand med et gyldig australsk visum, kan søke om NZeTA. Ifølge MBIEs versjonsnotater til versjon 1.6.0 av NZeTA-appen gjelder dette for reiser fra og med 3. november 2025. Hvilke australske visum som gir rett til dette, fastsetter Immigration New Zealand; sjekk det på myndighetens NZeTA-side før du søker. For reisende med norsk pass endrer dette ingenting.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13. oktober 2025 — eGates for 11 flere land og territorier" },
      {
        p: `Tollvesenet har åpnet eGates for passinnehavere fra Argentina, Brasil, Chile, Mexico, Hongkong, Malaysia, Taiwan, Thailand, Filippinene, Seychellene og San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mai 2025 — eGates for 11 flere land og territorier, deriblant Norge" },
      {
        p: `Tollvesenet har tatt Andorra, Island, Liechtenstein, Monaco, Norge, Vatikanstaten, Macao, Oman, Kuwait, Bahrain og De forente arabiske emirater inn på eGate-listen. Det var med denne utvidelsen at innehavere av norsk pass fikk tilgang til New Zealands eGates.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23. september 2024 — eGates for alle de 27 EU-landene" },
      {
        p: `Fra 23. september 2024 kan innehavere av e-pass fra alle de 27 medlemslandene i Den europeiske union bruke New Zealands eGates ved innreise og utreise. Norge er ikke medlem av EU og var derfor ikke omfattet av denne åpningen; norske pass kom med på eGate-listen i mai 2025 (se ovenfor).`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27. mai 2024 — aldersgrensen for eGates senket fra 12 til ${F.egateMinAge} år` },
      {
        p: `Tollvesenet har senket aldersgrensen for eGates fra 12 til ${F.egateMinAge} år og åpnet dem for seks nye land.`,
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
