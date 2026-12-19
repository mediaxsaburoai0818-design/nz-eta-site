import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Version française des guides (2026-12-19), sur le modèle de de-guides.ts.
 * Lecteurs : titulaires d'un passeport français, belge, suisse ou monégasque —
 * tous sur la liste d'exemption de visa (NZeTA, pas de visa) et tous sur la liste eGate
 * (source : nzeta-eligibility.md).
 * ⚠️ Les chiffres viennent de F (data/facts.ts). Ne pas les écrire en dur.
 * ⚠️ Séjour : 3 mois par entrée (les 6 mois ne valent que pour les passeports britanniques).
 */

/* Date de vérification des pages issues de pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 novembre 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ À modifier si F change */
const DECISION = "72 heures";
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

export const frGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "documents-necessaires",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Documents nécessaires",
    title: "Ce qu'il vous faut pour demander la NZeTA",
    description:
      "Un passeport valide, une photo de votre visage, une adresse e-mail et une carte de paiement. Les exigences pour la photo et les questions posées pendant la demande.",
    related: ["demande-nzeta", "validite-passeport", "enfants-et-bebes", "delai-de-traitement"],
    blocks: [
      { p: `La demande de NZeTA est courte. Pour la plupart des voyageurs, il suffit d'avoir ces quatre éléments à portée de main.` },
      {
        p: `Les passeports français, belges, suisses et monégasques figurent sur la liste officielle des pays et territoires exemptés de visa, sans condition particulière. Avec l'un de ces passeports, vous demandez une NZeTA et non un visa.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Les quatre éléments essentiels" },
      {
        ul: [
          `Un passeport valide pour toute la durée de votre voyage : l'autorisation y est rattachée.`,
          `Une photo de votre visage, prise pendant la demande.`,
          `Une adresse e-mail que vous pouvez consulter en voyage.`,
          `Une carte de crédit ou de débit pour le paiement.`,
        ],
      },
      { h2: "La photo" },
      {
        p: `L'application prend la photo directement. Regardez droit vers l'objectif, veillez à un éclairage uniforme, retirez chapeau et lunettes de soleil et placez-vous devant un fond neutre. Évitez surtout les ombres sur le visage.`,
      },
      { h2: "Les questions auxquelles vous devrez répondre" },
      {
        ul: [
          `Vos antécédents judiciaires, même anciens.`,
          `Si vous avez déjà été expulsé d'un pays ou interdit d'y entrer.`,
          `Le motif de votre voyage et, pour les croisiéristes, le nom du navire.`,
        ],
      },
      {
        note: `Répondez avec exactitude. Une réponse qui nécessite une vérification retarde la décision ; une fausse déclaration peut en revanche entraîner un refus et peser sur vos demandes ultérieures.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "verifier-statut",
    enSlug: "status-check",
    added: ADDED,
    nav: "Vérifier le statut",
    title: "Comment vérifier le statut de votre NZeTA",
    description:
      "Où la confirmation est envoyée, comment vérifier une NZeTA existante et que faire si l'e-mail n'arrive pas.",
    related: ["delai-de-traitement", "site-officiel", "validite", "nzeta-refusee"],
    blocks: [
      {
        p: `La décision est envoyée par e-mail à l'adresse indiquée dans votre demande. Vous n'avez rien à imprimer : l'autorisation est rattachée électroniquement à votre passeport.`,
      },
      { h2: "Si l'e-mail n'est pas arrivé" },
      {
        ul: [
          `Consultez d'abord votre dossier de courrier indésirable ou de publicités.`,
          `Vérifiez que l'adresse saisie dans la demande ne contient pas de faute de frappe.`,
          `Immigration New Zealand propose une page dédiée au suivi des demandes : nzeta.immigration.govt.nz/check-status.`,
          `Attendez la totalité du délai de traitement avant de conclure à un problème.`,
        ],
      },
      { h2: "Vérifier une NZeTA plus ancienne" },
      {
        p: `Si vous avez fait votre demande il y a plus de ${F.validYears} ans, votre NZeTA a expiré. Si vous ne savez pas si la vôtre est toujours valable, le plus sûr est de le vérifier par le canal officiel d'Immigration New Zealand, et non sur un site tiers qui vous demande votre numéro de passeport.`,
      },
      {
        note: `Faites attention à l'endroit où vous saisissez les données de votre passeport. Les seuls canaux authentiques sont immigration.govt.nz et l'application officielle.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "six-mois-sur-douze-mois",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} mois sur 12 mois`,
    title: `La règle qui limite réellement votre séjour : ${F.stayMaxInTwelveMonths} mois sur 12 mois`,
    description: `Les ${F.stayMonths} mois par entrée ne sont pas la seule limite : au total, vous ne pouvez pas passer plus de ${F.stayMaxInTwelveMonths} mois en Nouvelle-Zélande sur 12 mois, quel que soit le nombre de voyages.`,
    related: ["duree-de-sejour", "sortir-et-revenir", "prolonger-son-sejour", "nzeta-ou-visa"],
    blocks: [
      {
        p: `Beaucoup de guides s'arrêtent à « ${F.stayMonths} mois par entrée ». C'est exact, mais ce n'est pas la limite sur laquelle les voyageurs butent réellement. Immigration New Zealand limite aussi la durée totale : vous ne pouvez pas séjourner en Nouvelle-Zélande plus de ${F.stayMaxInTwelveMonths} mois sur une période de ${2 * F.stayMaxInTwelveMonths} mois.`,
      },
      { h2: "Pourquoi il existe deux chiffres" },
      {
        p: `La limite par entrée fixe la durée maximale d'un séjour : ${F.stayMonths} mois avec un passeport français, belge, suisse ou monégasque (les ${F.stayUkMonths} mois ne concernent que les passeports britanniques). La règle des « ${F.stayMaxInTwelveMonths} mois sur ${2 * F.stayMaxInTwelveMonths} » fixe la part de l'année que vous pouvez passer au total dans le pays. Les deux limites doivent être respectées.`,
      },
      { h2: "Ce que cela signifie concrètement" },
      {
        ul: [
          `Deux séjours distincts de ${F.stayMonths} mois chacun dans la même année vous amènent au plafond de ${F.stayMaxInTwelveMonths} mois.`,
          `La période est glissante et ne correspond pas à l'année civile : elle se calcule à rebours à partir du jour où vous souhaitez entrer.`,
        ],
      },
      { h2: `Si vous avez déjà utilisé vos ${F.stayMaxInTwelveMonths} mois` },
      {
        p: `Immigration New Zealand est clair sur ce point : si vous avez déjà séjourné ${F.stayMaxInTwelveMonths} mois en Nouvelle-Zélande au cours des 12 derniers mois, vous devez demander un visa de visiteur (Visitor Visa) avant votre voyage. Venir avec la NZeTA n'est alors plus possible, et la décision intervient avant l'embarquement.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Une NZeTA accordée ne lève pas cette règle. Elle vous permet d'embarquer ; elle ne confirme pas que vous n'avez pas encore épuisé vos ${F.stayMaxInTwelveMonths} mois.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "sortir-et-revenir",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Sortir et revenir",
    title: `Vos ${F.stayMonths} mois repartent-ils à zéro si vous sortez brièvement du pays ?`,
    description: `Un aller-retour en Australie ne vous donne pas ${F.stayMonths} nouveaux mois. Ce qui repart à zéro, ce qui ne repart pas, et pourquoi des entrées répétées suscitent des questions.`,
    related: ["six-mois-sur-douze-mois", "duree-de-sejour", "prolonger-son-sejour", "validite-passeport"],
    blocks: [
      {
        p: `C'est l'un des points les plus souvent mal compris de l'entrée sans visa en Nouvelle-Zélande. La réponse courte est non : un détour par l'Australie ou une île du Pacifique, suivi d'un retour, ne vous donne pas ${F.stayMonths} mois supplémentaires.`,
      },
      { h2: "Ce qui repart à zéro et ce qui ne repart pas" },
      {
        ul: [
          `Le délai par entrée repart effectivement à zéro : chaque nouvelle entrée ouvre un nouveau séjour de ${F.stayMonths} mois au maximum.`,
          `La limite globale, elle, ne change pas : elle reste de ${F.stayMaxInTwelveMonths} mois au maximum sur ${2 * F.stayMaxInTwelveMonths} mois.`,
          `Votre NZeTA n'est en aucun cas concernée : elle est valable ${F.validYears} ans et pour plusieurs entrées.`,
        ],
      },
      {
        p: `Sortir du pays ne crée donc pas de temps supplémentaire. Cela ne fait que répartir le temps dont vous disposez déjà sur plusieurs séjours. Si vous avez utilisé 4 de vos ${F.stayMaxInTwelveMonths} mois, il vous en reste 2 après votre sortie et votre retour.`,
      },
      { h2: "Le schéma de vos voyages compte autant que le calcul" },
      {
        p: `Les agents des frontières examinent votre parcours dans son ensemble, et non chaque entrée isolément. Une personne qui sort trois jours tous les trois mois et passe le reste de l'année en Nouvelle-Zélande y vit, quels que soient les tampons dans son passeport. Attendez-vous à des questions sur vos attaches dans votre pays de résidence, votre emploi et la manière dont vous financez un long séjour.`,
      },
      { h2: "Ce qu'il faut avoir sur vous en revenant" },
      {
        ul: [
          `Votre billet de continuation ou de retour.`,
          `Des justificatifs de ressources suffisantes : ${F.fundsPerMonth} par mois, ou ${F.fundsPerMonthPrepaid} par mois si votre hébergement est déjà payé.`,
          `Un élément montrant que vous allez repartir : un emploi, un bail, une inscription dans un établissement, des obligations familiales.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Si votre projet exige réellement plus de ${F.stayMaxInTwelveMonths} mois par an, demandez un visa de visiteur avant le départ au lieu de compter sur des entrées répétées.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prolonger-son-sejour",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prolonger son séjour",
    title: "Peut-on prolonger un séjour sans visa en Nouvelle-Zélande ?",
    description:
      "La NZeTA elle-même ne se prolonge pas. Il est possible de demander un visa de visiteur depuis la Nouvelle-Zélande, et le moment de la demande est déterminant.",
    related: ["six-mois-sur-douze-mois", "duree-de-sejour", "nzeta-ou-visa", "traitement-medical"],
    blocks: [
      {
        p: `La NZeTA n'est pas un visa et ne comporte aucune procédure de prolongation. Votre autorisation, valable ${F.validYears} ans, vous permet d'embarquer ; elle ne vous permet pas de rester plus longtemps. Pour prolonger au-delà du séjour sans visa, il faut un autre statut : un visa de visiteur (Visitor Visa).`,
      },
      { h2: "Faites la demande avant la fin de votre séjour" },
      {
        p: `Une demande déposée alors que vous êtes encore en situation régulière en Nouvelle-Zélande est traitée tout autrement qu'une demande déposée après l'expiration de votre séjour autorisé. Dès que vous dépassez la date, vous êtes en situation irrégulière. Cela pèse sur vos futures demandes en Nouvelle-Zélande et peut aussi avoir des conséquences dans d'autres pays. Ne laissez pas passer la date pendant que vous hésitez encore.`,
      },
      { h2: `Le plafond de ${F.stayMaxInTwelveMonths} mois continue de s'appliquer` },
      {
        p: `Un visa de visiteur reste lui aussi soumis à la limite globale applicable aux visiteurs. Selon Immigration New Zealand, les visiteurs ne peuvent pas séjourner plus de ${F.stayMaxInTwelveMonths} mois sur ${2 * F.stayMaxInTwelveMonths} mois en Nouvelle-Zélande ; un séjour plus long doit être spécialement justifié.`,
      },
      { h2: "Ce qu'exige un visa de visiteur, contrairement à la NZeTA" },
      {
        ul: [
          `Des justificatifs de ressources suffisantes pour toute la durée prolongée.`,
          `Un motif de séjour prolongé compatible avec une visite.`,
          `La preuve que vous quitterez le pays : vos attaches dans votre pays d'origine.`,
          `Dans certains cas, des documents médicaux ou des justificatifs de moralité.`,
        ],
      },
      { h2: "Ce qu'une prolongation ne vous donne pas" },
      {
        ul: [
          `Le droit de travailler pour un employeur néo-zélandais.`,
          `Des études sans limite : en tant que visiteur, la formation est limitée à ${F.studyMonthsInTwelveMonths} mois sur ${2 * F.stayMaxInTwelveMonths} mois.`,
          `Un droit de résidence (Residence) ni une voie d'accès à celui-ci.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Les demandes se déposent exclusivement auprès d'Immigration New Zealand. Aucun tiers ne peut prolonger un séjour à votre place, et aucun service payant n'accélère la décision.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "validite-passeport",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Validité du passeport",
    title: "Quelle durée de validité faut-il à votre passeport pour la Nouvelle-Zélande ?",
    description: `Votre passeport doit rester valable au moins ${F.passportValidityMonths} mois après votre départ prévu de Nouvelle-Zélande, et non à compter de l'arrivée. Un nouveau passeport rend la NZeTA inutilisable.`,
    related: ["validite", "double-nationalite", "enfants-et-bebes", "duree-de-sejour"],
    blocks: [
      {
        p: `Immigration New Zealand exige que votre passeport reste valable au moins ${F.passportValidityMonths} mois après la date à laquelle vous prévoyez de quitter la Nouvelle-Zélande. Lisez bien : le calcul part de la sortie, non de l'entrée. Un passeport qui expire quatre mois après l'atterrissage peut donc être insuffisant si vous restez trois mois.`,
      },
      { h2: "Comptez à partir de la fin du voyage" },
      {
        ul: [
          `Prenez votre date de départ prévue de Nouvelle-Zélande.`,
          `Ajoutez-y ${F.passportValidityMonths} mois.`,
          `Votre passeport doit encore être valable à cette date.`,
        ],
      },
      { h2: "Nouveau passeport, nouvelle NZeTA" },
      {
        p: `La NZeTA est rattachée électroniquement au passeport utilisé pour la demande. Si vous renouvelez votre passeport, l'autorisation n'est pas transférée sur le nouveau, même si ses ${F.validYears} ans ne sont pas encore écoulés. Vous devez en demander une nouvelle avant de partir.`,
      },
      { h2: "Voyagez avec le passeport utilisé pour la demande" },
      {
        p: `Si vous avez plusieurs nationalités, le passeport présenté à l'enregistrement doit être celui auquel votre NZeTA est rattachée. Si vous présentez l'autre, le système ne trouve aucune autorisation et vous ne pouvez pas embarquer.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Un passeport abîmé présente un risque à part. Une page de données endommagée par l'eau ou déchirée peut être refusée même si la date d'expiration convient, et la puce risque de ne pas pouvoir être lue par l'application NZeTA.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franchises-douanieres",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Franchises douanières",
    title: "Franchises douanières en Nouvelle-Zélande : marchandises, alcool, tabac et espèces",
    description: `Les marchandises de plus de ${F.customsGoodsAllowance}, plus de ${F.customsCigarettes} cigarettes et les espèces à partir de ${F.customsCashThreshold} doivent être déclarées à l'arrivée.`,
    related: ["biosecurite", "declaration-arrivee", "medicaments", "argent-et-pourboires"],
    blocks: [
      {
        p: `La douane et la biosécurité sont deux contrôles distincts, chacun avec ses propres règles. La biosécurité concerne tout ce qui pourrait nuire à la nature néo-zélandaise ; la douane, les droits, la GST et les marchandises interdites. Vous pouvez passer l'un sans encombre et être retenu à l'autre.`,
      },
      { h2: "Marchandises achetées à l'étranger" },
      {
        p: `Vous devez déclarer les marchandises achetées à l'étranger ou en duty free dont la valeur totale dépasse ${F.customsGoodsAllowance}, cadeaux compris. Les voyageurs d'un même groupe ne peuvent pas cumuler leurs franchises pour atteindre un montant plus élevé.`,
      },
      { h2: "Alcool et tabac" },
      {
        ul: [
          `Les franchises pour l'alcool et le tabac ne s'appliquent qu'à partir de ${F.customsAlcoholAgeMin} ans.`,
          `Alcool : au-delà de ${F.customsSpiritsBottles} bouteilles de spiritueux (1,125 litre maximum chacune) et de ${F.customsWineBeerLitres} litres de vin ou de bière, une déclaration est obligatoire.`,
          `Tabac : au-delà de ${F.customsCigarettes} cigarettes ou de ${F.customsCigarettes} grammes de produits du tabac, une déclaration est obligatoire.`,
        ],
      },
      { h2: "Espèces" },
      {
        p: `Si vous transportez ${F.customsCashThreshold} ou plus, ou l'équivalent dans une autre devise, vous devez le déclarer. Cela inclut les chèques de voyage, les chèques de banque et les mandats, et pas seulement les billets. La déclaration en elle-même ne pose aucun problème ; l'omettre, si.`,
      },
      { h2: "Le coût d'une erreur" },
      {
        p: `Une déclaration fausse ou inexacte entraîne une amende immédiate de ${F.biosecurityInstantFine}, soit le même montant que pour des produits à risque de biosécurité non déclarés.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Les achats en duty free effectués sur le trajet vers la Nouvelle-Zélande comptent eux aussi dans la franchise pour les marchandises. Le fait de les avoir achetés en zone sous douane n'y change rien.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicaments",
    enSlug: "medicines",
    added: ADDED,
    nav: "Médicaments",
    title: "Emporter des médicaments sur ordonnance en Nouvelle-Zélande",
    description: `Vous pouvez emporter jusqu'à ${F.medsMonthsPrescription} mois de traitement sur ordonnance, mais seulement ${F.medsMonthsControlled} mois pour les stupéfiants. Dans les deux cas, justificatifs et déclaration sont nécessaires.`,
    related: ["franchises-douanieres", "declaration-arrivee", "soins-medicaux", "liquides-bagage-cabine"],
    blocks: [
      {
        p: `La Nouvelle-Zélande considère les médicaments à usage personnel comme une importation, et les règles dépendent du médicament concerné. Se tromper sur ce point est l'une des rares façons de transformer une arrivée sans histoire en long entretien à la frontière.`,
      },
      { h2: "Les deux plafonds" },
      {
        ul: [
          `Médicaments sur ordonnance : jusqu'à ${F.medsMonthsPrescription} mois de traitement.`,
          `Contraceptifs oraux : jusqu'à ${F.medsMonthsContraceptive} mois de traitement.`,
          `Médicaments classés comme stupéfiants (controlled drugs) : seulement ${F.medsMonthsControlled} mois de traitement.`,
        ],
      },
      {
        p: `C'est la catégorie des stupéfiants qui pose problème. Certains antidouleurs puissants, certains traitements du TDAH et certains somnifères en font partie, même s'ils sont prescrits très couramment dans votre pays.`,
      },
      { h2: "Ce que vous devez avoir sur vous" },
      {
        ul: [
          `Une copie de l'ordonnance ou une lettre du médecin attestant que ce médicament vous est prescrit.`,
          `Le médicament dans son emballage d'origine étiqueté, et non dans un pilulier.`,
          `Pour les stupéfiants, la lettre doit indiquer le nom et le dosage du médicament.`,
        ],
      },
      { h2: "La déclaration" },
      {
        p: `Les médicaments se déclarent dans la New Zealand Traveller Declaration. Les stupéfiants doivent obligatoirement être déclarés. La déclaration ne pose aucun problème ; arriver avec un stupéfiant non déclaré, si.`,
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
        note: `Si votre voyage dure plus longtemps que la quantité autorisée ne le permet, organisez la suite de votre traitement en Nouvelle-Zélande plutôt que d'emporter davantage. Au-delà de la quantité autorisée, il s'agit d'une importation et non plus d'un usage personnel.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "croisiere",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Croisière",
    title: "Les passagers de croisière ont besoin d'une NZeTA, quelle que soit leur nationalité",
    description:
      "Pour une arrivée en navire de croisière, la liste des pays exemptés de visa ne joue aucun rôle : chaque passager a besoin d'une NZeTA, bébés compris.",
    related: ["validite", "enfants-et-bebes", "demande-nzeta", "declaration-arrivee"],
    blocks: [
      {
        p: `Cette règle fonctionne autrement que beaucoup ne le pensent. En avion, la NZeTA est réservée aux passeports des pays exemptés de visa. En croisière, elle s'applique à tous, quel que soit le passeport. Pour vous, titulaire d'un passeport français, belge, suisse ou monégasque, cela ne change rien au résultat : vous avez besoin d'une NZeTA dans les deux cas.`,
      },
      { h2: "Pourquoi c'est différent" },
      {
        p: `Un navire de croisière fait escale dans plusieurs ports en quelques jours. Plutôt que de contrôler chaque passager individuellement dans chaque port, la Nouvelle-Zélande exige l'autorisation de tous les passagers à l'avance et traite l'arrivée du navire dans son ensemble.`,
      },
      { h2: "Ce que cela signifie concrètement" },
      {
        ul: [
          `Chaque passager a besoin de sa propre NZeTA, bébés compris.`,
          `La nationalité ne dispense pas : la liste des pays exemptés de visa n'est pas le critère ici.`,
          `Demandez la NZeTA avant d'embarquer, et non au premier port néo-zélandais.`,
        ],
      },
      { h2: "Ne comptez pas sur la compagnie de croisière" },
      {
        p: `Certaines compagnies le rappellent à leurs passagers, d'autres non ; la responsabilité vous incombe dans tous les cas. Se voir refuser l'embarquement au début d'une croisière est pire qu'un refus à l'aéroport, car le navire part sans vous.`,
      },
      { source: INZ_NZETA },
      {
        note: `L'autorisation est valable ${F.validYears} ans. Une seule demande couvre donc aussi les autres croisières pendant cette période, tant que vous avez le même passeport.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-refusee",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA refusée",
    title: "Que se passe-t-il si votre NZeTA est refusée",
    description:
      "Une NZeTA refusée ne signifie pas la fin du voyage. Mais une nouvelle demande avec les mêmes informations ne changera pas le résultat. Les étapes suivantes.",
    related: ["delai-de-traitement", "nzeta-ou-visa", "verifier-statut", "erreurs-frequentes"],
    blocks: [
      {
        p: `La plupart des demandes de NZeTA sont accordées automatiquement. Lorsqu'une demande ne l'est pas, soit elle est transmise pour un examen manuel, ce qui prend simplement plus de temps, soit elle est refusée. Ce sont deux situations différentes, qui appellent des réactions différentes.`,
      },
      { h2: "Déterminez d'abord dans quelle situation vous êtes" },
      {
        ul: [
          `Toujours en cours de traitement : la décision prend habituellement ${DECISION}, parfois davantage. Attendez au lieu de refaire une demande.`,
          `Refusée : votre demande a été examinée et rejetée. Une nouvelle NZeTA avec les mêmes informations aboutira au même résultat.`,
        ],
      },
      { h2: "Pourquoi des NZeTA sont refusées" },
      {
        ul: [
          `Votre passeport ne relève pas de l'exemption de visa.`,
          `Les informations saisies ne correspondent pas au passeport.`,
          `Des questions sur vos antécédents judiciaires ou votre historique d'immigration nécessitent un examen complet.`,
          `Vous avez déjà épuisé votre temps de séjour en tant que visiteur.`,
        ],
      },
      { h2: "Ce que vous pouvez faire à la place" },
      {
        p: `Si le refus tient à une erreur de saisie, il est légitime de la corriger et de déposer une nouvelle demande. Si la NZeTA n'est pas possible dans votre cas, la voie est le visa de visiteur, une demande plus détaillée examinée par un agent. Ne multipliez pas les demandes de NZeTA dans l'espoir d'un autre résultat : cette répétition finit elle-même par figurer dans votre dossier.`,
      },
      { h2: "Ne confiez pas la « réparation » à un tiers" },
      {
        p: `Aucun intermédiaire n'a d'influence sur la décision, et aucun ne peut former un recours à votre place. Les demandes se déposent exclusivement auprès d'Immigration New Zealand : ${F.feeApp} dans l'application ou ${F.feeWeb} sur le site web.`,
      },
      { source: INZ_NZETA },
      {
        note: `Même une NZeTA accordée ne garantit pas l'entrée. C'est l'autorité aux frontières qui en décide à l'arrivée, et un refus d'entrée à la frontière est autre chose qu'une NZeTA refusée.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "double-nationalite",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Double nationalité",
    title: "Double nationalité : avec quel passeport demander la NZeTA ?",
    description:
      "La NZeTA est rattachée à un seul passeport, avec lequel vous devez voyager. Une deuxième nationalité ne pose aucun problème ; le mauvais passeport à l'enregistrement, si.",
    related: ["validite-passeport", "validite", "erreurs-frequentes", "demande-nzeta"],
    blocks: [
      {
        p: `La règle est simple : la NZeTA est rattachée électroniquement au passeport utilisé pour la demande, et c'est avec ce passeport précis que vous devez voyager. Tout le reste en découle.`,
      },
      { h2: "Quel passeport choisir" },
      {
        ul: [
          `Il doit s'agir d'un passeport d'un pays ou territoire exempté de visa ; sinon, la NZeTA n'est pas possible avec ce document. Les passeports français, belges, suisses et monégasques remplissent cette condition.`,
          `Si un seul de vos passeports est éligible, utilisez celui-là.`,
          `Si les deux sont éligibles, choisissez celui que vous aurez réellement sur vous et présenterez à l'enregistrement.`,
        ],
      },
      { h2: "Là où ça se complique" },
      {
        p: `La compagnie aérienne compare le passeport que vous présentez avec le registre. Si la NZeTA est rattachée à votre autre passeport, le système ne trouve rien, et c'est précisément sur cette réponse que se fonde le personnel d'enregistrement.`,
      },
      { h2: "Si vous renouvelez l'un de vos passeports" },
      {
        p: `Un nouveau passeport implique une nouvelle NZeTA, même si l'autorisation aurait dû rester valable ${F.validYears} ans. Cela concerne le passeport auquel la NZeTA est rattachée.`,
      },
      { h2: "Nationalité néo-zélandaise" },
      {
        p: `Si l'une de vos nationalités est la nationalité néo-zélandaise, vous voyagez avec votre passeport néo-zélandais et n'avez besoin d'aucune NZeTA. Une demande avec votre autre passeport n'y change rien.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "enfants-et-bebes",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Enfants et bébés",
    title: "Les enfants et les bébés ont-ils besoin de leur propre NZeTA ?",
    description:
      "Oui. Chaque voyageur a besoin d'une NZeTA à son nom, y compris les bébés qui voyagent sur les genoux de leurs parents sans siège attribué.",
    related: ["cout", "documents-necessaires", "validite-passeport", "croisiere"],
    blocks: [
      {
        p: `Oui : chaque voyageur en a besoin d'une, y compris les bébés. Il n'existe pas de demande familiale, et un enfant ne peut pas être ajouté à l'autorisation d'un parent. Chaque personne a son propre passeport, et donc sa propre NZeTA.`,
      },
      { h2: "Cela vaut aussi pour" },
      {
        ul: [
          `Les bébés qui voyagent sur les genoux d'un parent sans siège attribué.`,
          `Les enfants inscrits sur la réservation de leurs parents mais titulaires de leur propre passeport.`,
          `Les passagers de croisière de tout âge.`,
        ],
      },
      { h2: "Faire la demande pour un enfant" },
      {
        ul: [
          `Utilisez les données du passeport de l'enfant, et non celles d'un parent.`,
          `Les exigences relatives à la photo s'appliquent aussi aux enfants ; soyez particulièrement attentif pour les bébés.`,
          `Chaque demande coûte ${F.feeApp} dans l'application ou ${F.feeWeb} sur le site web, auxquels s'ajoute la taxe de ${F.ivl} lorsqu'elle est due.`,
        ],
      },
      { h2: "Faites le calcul pour toute la famille" },
      {
        p: `Une famille de quatre personnes dépose quatre demandes distinctes et paie quatre fois la taxe. En passant par l'application pour chaque demande, vous économisez par personne la différence entre ${F.feeApp} et ${F.feeWeb}, ce qui finit par compter.`,
      },
      { h2: "Les passeports des enfants expirent plus tôt" },
      {
        p: `Les passeports des enfants sont délivrés pour des durées plus courtes que ceux des adultes. Une NZeTA est valable ${F.validYears} ans, mais le passeport d'un enfant peut expirer avant, et la NZeTA devient alors inutilisable. Vérifiez la date d'expiration avant de supposer que l'autorisation de l'an dernier couvre le voyage de cette année.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "citoyens-et-residents-australiens",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Résidence en Australie",
    title: "Les citoyens australiens n'ont pas besoin de NZeTA, les résidents permanents si",
    description:
      "Les citoyens australiens n'ont besoin ni de visa ni de NZeTA pour la Nouvelle-Zélande. Les titulaires d'un simple droit de résidence permanente en Australie doivent en obtenir une avant le départ.",
    related: ["double-nationalite", "quest-ce-que-la-nzeta", "demande-nzeta", "quelle-autorisation-de-voyage"],
    blocks: [
      {
        p: `Cette page vous concerne si vous vivez en Australie ou si vous possédez la nationalité australienne en plus de votre nationalité française, belge, suisse ou monégasque. La Nouvelle-Zélande traite différemment la citoyenneté australienne et la résidence permanente en Australie (Permanent Residence) : mieux vaut le savoir avant de réserver.`,
      },
      { h2: "Si vous êtes citoyen australien" },
      {
        p: `Vous n'avez besoin ni de visa ni de NZeTA. Immigration New Zealand range les citoyens australiens parmi les voyageurs qui n'ont besoin ni de l'un ni de l'autre. Vous voyagez néanmoins avec votre passeport australien et remplissez la déclaration d'arrivée comme tout le monde. Si vous avez aussi un autre passeport, tout dépend de celui avec lequel vous voyagez : consultez la page sur la double nationalité.`,
      },
      { h2: "Si vous êtes résident permanent en Australie" },
      {
        p: `Vous avez besoin d'une NZeTA. La résidence permanente en Australie ne confère pas le même droit d'entrée que la citoyenneté, et les compagnies aériennes vérifient avant l'embarquement que l'autorisation existe. Avec votre passeport français, belge, suisse ou monégasque, vous la demandez comme n'importe quel autre voyageur : avant le voyage, et non à l'aéroport.`,
      },
      {
        note: `Un visa australien n'est pas la même chose qu'une résidence permanente en Australie. Si vous n'êtes pas certain de votre statut, vérifiez la lettre d'octroi (grant letter) du Department of Home Affairs avant de vous y fier.`,
      },
      { h2: "Poursuivre vers l'Australie" },
      {
        p: `Si vous passez par la Nouvelle-Zélande en provenance ou à destination de l'Australie, il vous faut, pour entrer en Australie, un visa valable délivré par le gouvernement australien. La Nouvelle-Zélande ne le délivre pas, et la NZeTA ne le remplace pas.`,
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
    slug: "traitement-medical",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Traitement médical",
    title: "Se faire soigner en Nouvelle-Zélande ? La NZeTA ne suffit pas",
    description:
      "Lorsque le voyage a pour but un traitement médical, Immigration New Zealand exige un Medical Treatment Visitor Visa. La NZeTA ne couvre pas ce cas.",
    related: ["soins-medicaux", "nzeta-ou-visa", "prolonger-son-sejour", "medicaments"],
    blocks: [
      {
        p: `Une NZeTA couvre les visites ordinaires : vacances, visites à la famille, rendez-vous professionnels. Venir spécifiquement pour recevoir des soins relève d'autres règles.`,
      },
      { h2: "Ce qu'il faut à la place" },
      {
        p: `Immigration New Zealand oriente les voyageurs qui viennent pour un traitement médical vers le Medical Treatment Visitor Visa. Il s'agit d'une demande de visa avec ses propres exigences, et non d'un cas d'usage de la NZeTA.`,
      },
      { h2: "Si vous tombez malade pendant le voyage" },
      {
        p: `La situation est différente. Être soigné pour un problème survenu pendant votre séjour n'est pas la même chose que voyager dans le but de se faire soigner. Si vous devez de ce fait rester plus longtemps que votre séjour ne le permet, il s'agit d'une prolongation, à traiter avant la fin de votre séjour en cours.`,
      },
      {
        note: `Le système de santé public néo-zélandais ne couvre pas la plupart des visiteurs. Souscrivez une assurance voyage incluant les frais médicaux avant le départ, quel que soit le motif de votre voyage.`,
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
    slug: "nzeta-ou-visa",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA ou visa ?",
    title: "NZeTA ou visa de visiteur : de quoi avez-vous réellement besoin ?",
    description: `La NZeTA couvre les courts séjours avec un passeport exempté de visa. Les séjours plus longs, le travail, les études de plus de ${F.studyMonthsInTwelveMonths} mois et les traitements médicaux exigent un visa.`,
    related: ["quest-ce-que-la-nzeta", "duree-de-sejour", "travail-et-etudes", "traitement-medical"],
    blocks: [
      {
        p: `La plupart des voyageurs n'ont que deux questions à se poser : mon passeport relève-t-il de l'exemption de visa, et mon voyage entre-t-il dans le cadre d'un séjour de visiteur ? Si la réponse est oui aux deux, la NZeTA est la bonne voie. Les passeports français, belges, suisses et monégasques figurent sans condition sur la liste officielle des pays exemptés de visa : pour vous, tout se joue donc sur la deuxième question.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Une NZeTA suffit si" },
      {
        ul: [
          `Vous avez un passeport d'un pays ou territoire exempté de visa.`,
          `Vous restez jusqu'à ${F.stayMonths} mois par séjour (les ${F.stayUkMonths} mois ne concernent que les titulaires d'un passeport britannique).`,
          `Vous ne travaillez pas et vos études ne dépassent pas ${F.studyMonthsInTwelveMonths} mois.`,
        ],
      },
      { h2: "Il vous faut plutôt un visa de visiteur si" },
      {
        ul: [
          `Votre passeport ne figure pas sur la liste des pays exemptés de visa.`,
          `Vous voulez rester plus longtemps que l'exemption de visa ne le permet.`,
          `Vous avez déjà passé ${F.stayMaxInTwelveMonths} mois dans le pays au cours des 12 derniers mois.`,
          `Vous venez pour un traitement médical.`,
          `Vous êtes en correspondance dans un aéroport autre qu'Auckland.`,
        ],
      },
      { h2: "L'écart de prix est important" },
      {
        p: `Une NZeTA coûte ${F.feeApp} via l'application officielle, plus la taxe de ${F.ivl}, soit ${F.totalApp} au total. Un visa de visiteur coûte nettement plus cher et la décision prend plus de temps. Raison de plus pour vérifier ce qui s'applique à vous avant de payer.`,
      },
      {
        note: `Immigration New Zealand propose un outil de vérification qui répond précisément à cette question pour votre passeport et votre voyage. Utilisez-le plutôt que de vous fier à un résumé, y compris celui-ci.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts anglais · vérifié le 15 novembre 2026) ── */
  {
    slug: "erreurs-frequentes",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Erreurs fréquentes",
    title: "Les erreurs fréquentes avec la NZeTA, et comment les éviter",
    description:
      "Mauvais passeport, informations divergentes, demande trop tardive, NZTD oubliée : des erreurs qui peuvent vous coûter l'embarquement, chacune tirée des consignes officielles.",
    related: ["demande-nzeta", "double-nationalite", "declaration-arrivee", "application-nzeta"],
    blocks: [
      {
        p: `Chacun des points suivants repose sur ce que publient Immigration New Zealand et la douane néo-zélandaise (New Zealand Customs). La plupart sont faciles à éviter si vous les connaissez avant de faire votre demande.`,
      },
      { h2: "1. Demander la NZeTA avec un autre passeport" },
      {
        p: `Selon Immigration New Zealand, vous devez demander la NZeTA avec un passeport, et plus précisément avec celui avec lequel vous voyagez. Si vous avez plusieurs passeports, faites la demande avec celui que vous présenterez à l'enregistrement.`,
      },
      { h2: "2. Des informations qui ne correspondent pas au passeport" },
      {
        p: `Les informations de votre NZeTA doivent toujours correspondre à celles du passeport avec lequel vous voyagez vers la Nouvelle-Zélande. Comparez nom, numéro de passeport et dates avec le passeport lui-même avant d'envoyer la demande.`,
      },
      { h2: "3. Faire la demande trop peu de temps avant le départ" },
      {
        p: `Immigration New Zealand demande de prévoir ${DECISION}. Selon ses propres indications, l'examen peut prendre jusqu'à 3 jours, voire davantage si des vérifications approfondies sont nécessaires. Faites votre demande bien avant le départ.`,
      },
      { h2: "4. Croire qu'une demande vaut pour toute la famille" },
      {
        p: `Sur le site web, chaque voyageur doit faire l'objet d'une demande distincte. Dans l'application officielle, vous pouvez demander des NZeTA pour 10 personnes au maximum en une seule fois.`,
      },
      { h2: "5. Se présenter à l'enregistrement sans confirmation" },
      {
        p: `Selon Immigration New Zealand, vous devez avoir l'e-mail de confirmation de votre NZeTA à l'enregistrement. Conservez-le de façon à pouvoir l'ouvrir à l'aéroport.`,
      },
      { h2: "6. Passer par un canal non officiel" },
      {
        p: `Immigration New Zealand recommande de demander la NZeTA sur le site web officiel ou dans l'application officielle. Les adresses de ces deux canaux figurent sur notre page consacrée au site officiel et à l'application.`,
      },
      { h2: "7. Oublier la New Zealand Traveller Declaration" },
      {
        p: `La NZeTA et la New Zealand Traveller Declaration (NZTD) sont deux démarches distinctes. Selon New Zealand Customs, toute personne qui entre en Nouvelle-Zélande doit remplir une NZTD.`,
      },
      { h2: "8. Confondre transit et escale" },
      {
        ul: [
          `Un transit par la Nouvelle-Zélande n'est possible que par l'aéroport international d'Auckland.`,
          `Vous devez rester dans la zone de transit de l'aéroport.`,
          `Vous pouvez rester jusqu'à 24 heures en transit. Si vous devez rester plus de 24 heures, vous n'êtes pas un passager en transit.`,
        ],
      },
      { h2: "9. Perdre de vue la limite sur 12 mois" },
      {
        p: `Selon Immigration New Zealand, vous ne pouvez pas séjourner plus de ${F.stayMaxInTwelveMonths} mois en Nouvelle-Zélande sur 12 mois. Additionnez donc vos séjours précédents avant de planifier le prochain voyage. Vous devez en outre disposer d'au moins ${F.fundsPerMonth} par mois, ou de ${F.fundsPerMonthPrepaid} par mois si votre hébergement est déjà payé.`,
      },
      {
        note: `Si vous ne savez pas si l'un de ces points concerne votre voyage, consultez la page NZeTA d'Immigration New Zealand avant le départ.`,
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
    slug: "application-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "L'application NZeTA",
    title: "L'application officielle NZeTA : ce qu'elle permet et qui l'édite",
    description:
      "L'application gratuite NZeTA est éditée par le ministère néo-zélandais MBIE. Disponible sur iOS et Android, jusqu'à 10 personnes par paiement, moins chère que le site web.",
    related: ["demande-nzeta", "site-officiel", "enfants-et-bebes", "erreurs-frequentes"],
    blocks: [
      {
        p: `Immigration New Zealand propose deux façons de demander une NZeTA : le site web et l'application mobile. L'application est éditée par le ministère néo-zélandais Ministry of Business, Innovation and Employment (MBIE), qui la présente comme l'application officielle et gratuite du gouvernement néo-zélandais.`,
      },
      { h2: "Où la télécharger" },
      {
        ul: [
          `Apple App Store (iOS) : référencée sous le nom NZeTA, développeur Ministry of Business, Innovation and Employment.`,
          `Google Play (Android) : développeur Ministry Of Business, Innovation & Employment, nom de paquet nz.govt.mbie.eta.`,
          `Les liens vers les deux boutiques figurent sur la page NZeTA d'Immigration New Zealand.`,
        ],
      },
      {
        p: `Le téléchargement est gratuit. La demande et le paiement des frais, y compris l'International Visitor Conservation and Tourism Levy (IVL), se font dans l'application.`,
      },
      { h2: "Ce que permet l'application" },
      {
        ul: [
          `Elle scanne votre passeport et en reprend les données.`,
          `Elle scanne votre carte de crédit ou de débit pour le paiement.`,
          `Vous pouvez demander et payer jusqu'à 10 NZeTA pour votre famille ou votre groupe en un seul paiement.`,
          `Le MBIE la présente comme le moyen le plus rapide d'obtenir la NZeTA ; la demande prendrait moins de 5 minutes.`,
        ],
      },
      { h2: "Pourquoi choisir l'application plutôt que le site web" },
      {
        p: `Selon Immigration New Zealand, l'application est moins chère que le site web et permet de faire la demande pour 10 personnes au maximum en une seule fois. Sur le site web, chaque personne doit faire l'objet d'une demande distincte. Immigration New Zealand indique un prix « à partir de ${F.feeApp} ».`,
      },
      { h2: "Nouveautés selon le MBIE" },
      {
        ul: [
          `Version 1.6.0 (26 octobre 2025) : depuis le 3 novembre 2025, les voyageurs de Chine et des pays du Forum des îles du Pacifique (Pacific Islands Forum) titulaires d'un visa australien éligible peuvent demander une NZeTA pour un voyage de l'Australie vers la Nouvelle-Zélande.`,
          `Version 1.7.8 : l'écran de saisie des données du passeport a été amélioré, et des informations supplémentaires expliquent comment Immigration New Zealand collecte et conserve les données, en particulier biométriques.`,
        ],
      },
      {
        note: `Vous pouvez vérifier le statut d'une demande sur la page d'Immigration New Zealand : nzeta.immigration.govt.nz/check-status.`,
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
    slug: "site-officiel",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Site officiel",
    title: "Site officiel et application NZeTA : comment les reconnaître",
    description:
      "Deux voies officielles pour la NZeTA : le site web d'Immigration New Zealand et son application. Les adresses à vérifier et les pages qui sont réellement officielles.",
    related: ["demande-nzeta", "application-nzeta", "verifier-statut", "declaration-arrivee"],
    blocks: [
      {
        p: `Immigration New Zealand recommande de demander la NZeTA sur le site web officiel ou dans l'application officielle. Cette page recense les adresses de ces canaux, afin que vous puissiez vérifier où vous vous trouvez avant de saisir les données de votre passeport ou de votre carte.`,
      },
      { h2: "Les canaux officiels" },
      {
        ul: [
          `Informations : immigration.govt.nz — la page NZeTA renvoie vers le formulaire de demande et vers l'application.`,
          `Formulaire de demande : nzeta.immigration.govt.nz`,
          `Suivi de la demande : nzeta.immigration.govt.nz/check-status`,
          `Application : NZeTA, développeur Ministry of Business, Innovation and Employment sur l'App Store, paquet nz.govt.mbie.eta sur Google Play.`,
        ],
      },
      { h2: "Le prix officiel" },
      {
        p: `Immigration New Zealand indique un prix « à partir de ${F.feeApp} » et précise que l'application est moins chère que le site web. Notre page consacrée au coût explique comment se répartissent les frais de demande et la taxe.`,
      },
      { h2: "Autres sites officiels utiles pour votre voyage" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD) : travellerdeclaration.govt.nz`,
          `New Zealand Customs Service : customs.govt.nz`,
        ],
      },
      {
        p: `Selon New Zealand Customs, toute personne qui entre en Nouvelle-Zélande doit remplir une déclaration, et cette démarche est gratuite.`,
      },
      {
        note: `Ce site est un guide indépendant. Il ne reçoit ni demandes ni paiements. Les demandes de NZeTA se font exclusivement sur le site web et dans l'application officiels mentionnés ci-dessus.`,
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
    slug: "actualites",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Actualités",
    title: "Actualités NZeTA et frontière : changements datés issus de sources officielles",
    description:
      "Les changements concernant la NZeTA, les eGates et les transports aéroportuaires qui touchent les visiteurs en Nouvelle-Zélande, chacun avec sa date et sa source officielle.",
    related: ["egate-nouvelle-zelande", "quest-ce-que-la-nzeta", "transports-en-commun", "application-nzeta"],
    blocks: [
      {
        p: `Vous trouverez ici les changements que nous avons vérifiés sur les sites officiels du gouvernement néo-zélandais et des réseaux de transport, du plus récent au plus ancien. La liste n'est pas exhaustive : n'y figure que ce que nous avons pu confirmer sur une page officielle.`,
      },
      { h2: "23 novembre 2026 — Le réseau Metro de Christchurch n'accepte plus les Metrocards ni les espèces" },
      {
        p: `Dans les bus Metro de Christchurch, les Metrocards et les espèces sont encore acceptées. Selon l'aéroport de Christchurch, elles seront toutefois supprimées le 23 novembre 2026. À partir de cette date, vous ne pourrez plus payer vos trajets Metro par Metrocard ni en espèces. Metro utilise désormais Motu Move pour le paiement et les titres de transport.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Jusqu'en septembre 2027 — Remplacement des eGates" },
      {
        p: `New Zealand Customs remplace les eGates dans tout le pays d'ici septembre 2027 et prévient que les temps d'attente pourront être plus longs que d'habitude. La douane recommande vivement aux voyageurs qui quittent le pays pendant cette période de prévoir du temps supplémentaire pour le départ et les formalités douanières.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 novembre 2025 — NZeTA pour les ressortissants de Chine et du Forum des îles du Pacifique arrivant d'Australie" },
      {
        p: `Les ressortissants de Chine ou d'un pays du Forum des îles du Pacifique (Pacific Islands Forum) qui se rendent d'Australie en Nouvelle-Zélande avec un visa australien éligible peuvent demander une NZeTA. Selon les notes de version du MBIE pour la version 1.6.0 de l'application NZeTA, cela s'applique aux voyages à partir du 3 novembre 2025. Immigration New Zealand détermine quels visas australiens sont éligibles ; vérifiez-le sur sa page NZeTA avant de faire votre demande. Pour les titulaires d'un passeport français, belge, suisse ou monégasque, cela ne change rien.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 octobre 2025 — eGates ouverts à 11 pays et territoires supplémentaires" },
      {
        p: `La douane a ouvert ses eGates aux titulaires de passeports d'Argentine, du Brésil, du Chili, du Mexique, de Hong Kong, de Malaisie, de Taïwan, de Thaïlande, des Philippines, des Seychelles et de Saint-Marin.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mai 2025 — eGates ouverts à 11 pays et territoires supplémentaires" },
      {
        p: `La douane a ajouté à la liste eGate l'Andorre, l'Islande, le Liechtenstein, Monaco, la Norvège, la Cité du Vatican, Macao, Oman, le Koweït, Bahreïn et les Émirats arabes unis.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 septembre 2024 — eGates ouverts aux 27 États membres de l'UE" },
      {
        p: `Depuis le 23 septembre 2024, les titulaires d'un passeport électronique de l'un des 27 États membres de l'Union européenne, dont la France et la Belgique, peuvent utiliser les eGates néo-zélandais à l'arrivée comme au départ.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 mai 2024 — Âge minimum pour les eGates abaissé de 12 à ${F.egateMinAge} ans` },
      {
        p: `La douane a abaissé l'âge minimum d'utilisation des eGates de 12 à ${F.egateMinAge} ans et a ouvert les portiques à six pays supplémentaires.`,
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
