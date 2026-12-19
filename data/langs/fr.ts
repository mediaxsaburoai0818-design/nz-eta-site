import { FACTS as F, type LangContent } from "./_schema";
import { FR_PRACTICAL } from "./fr-practical";

/* F.decisionTypical（"72 hours"）のフランス語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 heures"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * フランス語（/fr/）。読者＝フランス・ベルギー・スイス・モナコのパスポート保持者。
 *
 * ⚠️ 4か国ともビザ免除の対象（条件なし）なので、NZeTAで足りる（ビザは不要）。
 *    カナダも対象。リスト外のフランス語圏の国籍はビザが必要。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ 4か国とも eGate 対象。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const fr: LangContent = {
  code: "fr",
  htmlLang: "fr",
  label: "Français",
  audience: "Voyageurs titulaires d’un passeport français, belge, suisse ou monégasque",
  siteName: "Guide NZeTA",
  tagline: "L’autorisation de voyage néo-zélandaise, expliquée étape par étape",
  homeTitle: `NZeTA : ${F.totalApp} au total, valable ${F.validYears} ans`,
  homeDescription: `Guide en français de la NZeTA : frais de demande ${F.feeApp} plus taxe ${F.ivl}, soit ${F.totalApp} au total. Valable ${F.validYears} ans, séjour jusqu’à ${F.stayMonths} mois par entrée.`,
  homeLead: `Avec un passeport français, belge, suisse ou monégasque, vous n’avez pas besoin de visa pour la Nouvelle-Zélande, mais d’une NZeTA. Ces quatre pays figurent sans condition sur la liste officielle des pays exemptés de visa. La NZeTA coûte ${F.feeApp} via l’application officielle, plus la taxe de ${F.ivl}, soit ${F.totalApp} au total. La décision intervient généralement sous ${DECISION}.`,
  officialLinkLabel: "Faire la demande sur le site officiel néo-zélandais",
  sticky: {
    title: `Demander la NZeTA — ${F.totalApp} taxe comprise`,
    sub: "Application et site officiels d’Immigration New Zealand · guide indépendant",
    button: "Faire la demande",
  },
  disclaimer:
    "Ce site est un guide indépendant. Nous ne faisons pas partie du gouvernement néo-zélandais, nous ne traitons aucune demande et ne percevons aucuns frais.",
  ui: {
    updated: "Mis à jour",
    pages: "Tous les sujets",
    backToTop: "Haut de page",
    languages: "Langue",
    years: "ans de validité",
    monthsPerEntry: "mois par entrée",
    decision: "Décision généralement sous",
    faq: "Questions fréquentes",
  },
  pages: [
    {
      slug: "quest-ce-que-la-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Qu’est-ce que la NZeTA",
      title: "Qu’est-ce que la NZeTA ? Une autorisation de voyage, pas un visa",
      description:
        "La NZeTA est une autorisation préalable pour les passeports exemptés de visa. Ce qu’elle couvre, qui en a besoin et ce qu’elle n’est pas.",
      blocks: [
        {
          p: `La New Zealand Electronic Travel Authority (NZeTA) est une autorisation à obtenir avant le départ. Elle concerne les voyageurs dont le passeport provient d’un pays exempté de visa — c’est le cas de la France, de la Belgique, de la Suisse et de Monaco —, ainsi que les passagers de croisière et les voyageurs en transit par Auckland.`,
        },
        {
          p: `La France, la Belgique, la Suisse et Monaco figurent sans condition particulière sur la liste des pays et territoires exemptés de visa publiée par Immigration New Zealand. Le Canada y figure également. En revanche, les ressortissants d’autres pays francophones qui ne figurent pas sur cette liste doivent demander un visa de visiteur : c’est la nationalité du passeport qui compte, non la langue.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Ce n’est pas un visa" },
        {
          p: `C’est le point essentiel. La NZeTA vous permet d’embarquer et de vous présenter au contrôle à l’arrivée. L’entrée sur le territoire est décidée par les autorités frontalières néo-zélandaises, et non par la NZeTA.`,
        },
        {
          ul: [
            `Elle est liée électroniquement à votre passeport : il n’y a rien à imprimer.`,
            `Elle est valable ${F.validYears} ans et permet plusieurs entrées.`,
            `Elle autorise des séjours de ${F.stayMonths} mois maximum par entrée.`,
          ],
        },
        {
          note: `Le séjour de six mois ne s’applique qu’aux passeports britanniques. Avec un passeport français, belge, suisse ou monégasque, la limite est de ${F.stayMonths} mois, même si certains résumés affirment le contraire.`,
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
      slug: "cout",
      enSlug: "cost",
      nav: "Coût",
      title: `Combien coûte la NZeTA ? ${F.totalApp}, en deux parties`,
      description: `Les frais de demande s’élèvent à ${F.feeApp} dans l’application officielle (${F.feeWeb} via le navigateur). S’y ajoute la taxe IVL de ${F.ivl}.`,
      blocks: [
        {
          p: `Le prix est souvent mal indiqué, car il se compose de deux parties et varie selon le canal de demande.`,
        },
        { h2: "Les deux composantes" },
        {
          ul: [
            `Frais de demande : ${F.feeApp} via l’application officielle, ${F.feeWeb} via le site web.`,
            `International Visitor Conservation and Tourism Levy (IVL) : ${F.ivl}.`,
            `Total : ${F.totalApp} via l’application, ${F.totalWeb} via le site web.`,
          ],
        },
        { h2: "Pourquoi d’autres sites facturent davantage" },
        {
          p: `Les prestataires commerciaux remplissent le même formulaire et ajoutent des frais de service. Ils ne prennent aucune décision sur la demande et ne peuvent pas l’accélérer. Dans tous les cas, c’est la même administration qui statue.`,
        },
        {
          note: `L’application est moins chère que la demande via le navigateur. Il ne s’agit pas d’une remise accordée par une agence, mais de l’écart de prix officiel.`,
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
      slug: "duree-de-sejour",
      enSlug: "length-of-stay",
      nav: "Durée de séjour",
      title: `Combien de temps rester avec une NZeTA ? ${F.stayMonths} mois`,
      description: `Avec un passeport français, belge, suisse ou monégasque, vous pouvez rester jusqu’à ${F.stayMonths} mois par entrée, et ${F.stayMaxInTwelveMonths} mois au maximum sur 12 mois.`,
      blocks: [
        {
          p: `Vous pouvez séjourner jusqu’à ${F.stayMonths} mois par entrée. Mais une seconde limite s’applique, et beaucoup de voyageurs l’ignorent.`,
        },
        { h2: `${F.stayMaxInTwelveMonths} mois au maximum sur 12 mois` },
        {
          p: `La Nouvelle-Zélande compte à rebours à partir de la date de départ prévue. Sur cette période de 12 mois, vous ne devez pas avoir séjourné plus de ${F.stayMaxInTwelveMonths} mois au total dans le pays. Sortir puis revenir plusieurs fois ne permet pas de contourner cette limite.`,
        },
        { h2: "Ce que les autorités frontalières peuvent aussi demander" },
        {
          ul: [
            `Un passeport encore valable au moins ${F.passportValidityMonths} mois après la date de départ.`,
            `Une preuve de voyage retour ou de poursuite du voyage.`,
            `Des moyens de subsistance : environ ${F.fundsPerMonth} par mois, ou ${F.fundsPerMonthPrepaid} si l’hébergement est déjà payé.`,
          ],
        },
        {
          note: `La validité du passeport se calcule à partir de la date de départ prévue, et non de la date d’arrivée.`,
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
      slug: "travail-et-etudes",
      enSlug: "work-and-study",
      nav: "Travail et études",
      title: `Peut-on travailler avec une NZeTA ? Non — étudier jusqu’à ${F.studyMonthsInTwelveMonths} mois, oui`,
      description: `Un séjour en tant que visiteur autorise des formations de ${F.studyMonthsInTwelveMonths} mois maximum. Travailler est interdit, et la notion de travail est plus large qu’on ne le pense.`,
      blocks: [
        {
          p: `La NZeTA vous fait entrer dans le pays en tant que visiteur. Ce sont les conditions du séjour de visiteur qui déterminent ce que vous pouvez y faire, et elles sont strictes.`,
        },
        { h2: "Travailler n’est pas autorisé" },
        {
          p: `Cela vaut même si l’activité est courte, semble non rémunérée ou est payée par un employeur situé hors de Nouvelle-Zélande. Si un gain financier fait partie du but du voyage, un visa de travail est nécessaire.`,
        },
        { h2: `Étudier jusqu’à ${F.studyMonthsInTwelveMonths} mois` },
        {
          p: `Les formations courtes sont possibles. La limite est de ${F.studyMonthsInTwelveMonths} mois d’études sur une période de 12 mois. Pour un programme plus long, un visa étudiant est obligatoire ; une inscription déjà confirmée n’y change rien.`,
        },
        {
          ul: [
            `Assister à une conférence ne pose généralement pas de problème — y intervenir contre rémunération, si.`,
            `Le bénévolat peut être assimilé à un travail s’il remplace un poste rémunéré.`,
            `Le télétravail pour un employeur étranger n’est pas automatiquement sans risque.`,
          ],
        },
        {
          note: `En cas de doute, renseignez-vous auprès d’Immigration New Zealand avant le départ. Un refus d’entrée à la frontière coûte bien plus cher que la question.`,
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
      slug: "demande-nzeta",
      enSlug: "how-to-apply",
      nav: "Faire la demande",
      title: "Comment demander la NZeTA — et où",
      description: `La demande se fait via l’application ou le site officiels néo-zélandais. La décision intervient généralement sous ${DECISION}.`,
      blocks: [
        {
          p: `Il existe exactement deux voies officielles : l’application d’Immigration New Zealand et son site web. Tout le reste passe par un intermédiaire.`,
        },
        {
          p: `Les passeports français, belges, suisses et monégasques figurent sans condition sur la liste des pays exemptés de visa : leurs titulaires peuvent demander directement la NZeTA. Si vous voyagez avec le passeport d’un autre pays, vérifiez d’abord qu’il figure sur cette liste ; sinon, c’est un visa de visiteur qu’il faut demander.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Ce qu’il faut avoir sous la main" },
        {
          ul: [
            `Le passeport avec lequel vous voyagerez réellement.`,
            `Un moyen de paiement pour ${F.totalApp} (application) ou ${F.totalWeb} (site web).`,
            `Une adresse e-mail que vous pouvez consulter pendant le voyage.`,
          ],
        },
        { h2: "Quand faire la demande" },
        {
          p: `La décision intervient généralement sous ${DECISION}, mais peut prendre plus de temps. Ne faites pas la demande le jour du départ : les compagnies aériennes vérifient le statut lors de l’enregistrement.`,
        },
        {
          note: `Saisissez votre nom, votre numéro de passeport et votre date de naissance exactement comme ils figurent sur le passeport. Les divergences sont la cause la plus fréquente de problèmes à l’embarquement.`,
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
      slug: "declaration-arrivee",
      enSlug: "traveller-declaration",
      nav: "Déclaration d’arrivée",
      title: "La New Zealand Traveller Declaration : obligatoire, gratuite, numérique",
      description: `En plus de la NZeTA, tous les voyageurs doivent remplir une déclaration d’arrivée. Elle est gratuite et peut être remplie ${F.nztdHoursBefore} heures avant le départ.`,
      blocks: [
        {
          p: `La NZeTA n’est pas le seul document. Avant l’arrivée, tous les voyageurs doivent remplir la New Zealand Traveller Declaration (NZTD), y compris les enfants.`,
        },
        { h2: "Gratuite et distincte de la NZeTA" },
        {
          p: `La déclaration est gratuite. Elle peut être remplie à partir de ${F.nztdHoursBefore} heures avant le départ et remplace l’ancienne carte papier.`,
        },
        { h2: "Pourquoi elle compte" },
        {
          p: `Vous y indiquez notamment les denrées alimentaires, produits végétaux ou animaux que vous transportez. Une déclaration inexacte ou omise est sanctionnée au titre des règles de biosécurité : une infraction coûte immédiatement ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Remplissez la déclaration avant le vol, pas dans l’avion. Sans connexion, cela devient inutilement stressant.`,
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
      slug: "biosecurite",
      enSlug: "biosecurity",
      nav: "Biosécurité",
      title: `Biosécurité en Nouvelle-Zélande : ${F.biosecurityInstantFine} immédiatement en cas de fausse déclaration`,
      description: `La Nouvelle-Zélande contrôle strictement les aliments et produits naturels. Un article non déclaré coûte ${F.biosecurityInstantFine}, même sans intention.`,
      blocks: [
        {
          p: `La Nouvelle-Zélande est un archipel dont l’agriculture dépend de l’absence de certains nuisibles. Les contrôles à l’arrivée sont donc stricts, et ils sont appliqués.`,
        },
        { h2: "L’amende est immédiate" },
        {
          ul: [
            `Produits à risque non déclarés : amende immédiate de ${F.biosecurityInstantFine}.`,
            `Cas plus graves : jusqu’à ${F.biosecurityMaxFine} ou jusqu’à ${F.biosecurityMaxPrisonYears} ans d’emprisonnement.`,
            `Une simple erreur ne protège pas : seul compte le fait d’avoir déclaré ou non.`,
          ],
        },
        { h2: "Ce qui pose régulièrement problème" },
        {
          p: `Fruits pris dans l’avion, fruits secs et oléagineux en bagage cabine, miel, charcuterie, chaussures de randonnée avec de la terre, souvenirs en bois. En cas de doute : déclarez. La déclaration elle-même ne coûte rien et, au pire, l’article est retenu.`,
        },
        {
          note: `Des poubelles de biosécurité sont installées avant le contrôle. Y jeter un produit est gratuit ; le garder sans le déclarer ne l’est pas.`,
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
      slug: "delai-de-traitement",
      enSlug: "processing-time",
      nav: "Délai de traitement",
      title: `Quel est le délai de la NZeTA ? Comptez ${DECISION}`,
      description: `La plupart des demandes sont traitées en quelques minutes. Immigration New Zealand indique pourtant ${DECISION} comme référence, et c’est sur cette base qu’il faut s’organiser.`,
      blocks: [
        {
          p: `L’indication officielle est la suivante : jusqu’à ${DECISION}. En pratique, une grande partie des demandes est approuvée automatiquement en quelques minutes. Il ne faut cependant pas compter dessus.`,
        },
        { h2: "Ce qui retarde une décision" },
        {
          ul: [
            `Une condamnation pénale déclarée ou une expulsion antérieure.`,
            `Des informations qui ne correspondent pas exactement au passeport.`,
            `Une photo qui ne peut pas être traitée.`,
            `Une demande déposée juste avant les vacances, lorsque beaucoup de voyageurs font leur demande en même temps.`,
          ],
        },
        { h2: "Quand faire la demande" },
        {
          p: `Dès que le voyage est décidé, et avant de réserver quoi que ce soit de non remboursable. Les compagnies aériennes vérifient l’autorisation électroniquement lors de l’enregistrement. Tant qu’aucune décision n’a été rendue, vous ne pouvez pas embarquer.`,
        },
        {
          note: `Aucun canal officiel ne propose de traitement express payant. Les prestataires qui promettent un traitement plus rapide moyennant un supplément ne peuvent rien changer à la file d’attente.`,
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
      slug: "validite",
      enSlug: "validity",
      nav: "Validité",
      title: `Quelle est la durée de validité de la NZeTA ? ${F.validYears} ans, entrées multiples`,
      description: `Une NZeTA approuvée est valable ${F.validYears} ans à compter de sa délivrance, ou jusqu’à l’expiration de votre passeport si celle-ci intervient avant.`,
      blocks: [
        {
          p: `Une NZeTA approuvée est valable ${F.validYears} ans à compter de la date de délivrance, ou jusqu’à l’expiration du passeport auquel elle est liée. C’est la première de ces deux dates qui s’applique.`,
        },
        { h2: "Entrées multiples" },
        {
          p: `Pendant cette période, vous pouvez entrer dans le pays autant de fois que vous le souhaitez. La durée de séjour autorisée s’applique à chaque séjour, et les autorités frontalières se prononcent de nouveau à chaque entrée.`,
        },
        { h2: "Nouveau passeport, nouvelle NZeTA" },
        {
          p: `L’autorisation est liée au passeport utilisé pour la demande. Si vous renouvelez votre passeport, changez de nom ou voyagez avec une autre nationalité, vous devez refaire une demande. Aucun transfert n’est prévu.`,
        },
        { h2: "Passagers de croisière" },
        {
          p: `Les passagers de croisière ont besoin d’une NZeTA quelle que soit leur nationalité, avec la même durée de validité. Si votre voyage est proche de la date d’expiration, vérifiez-la avant l’embarquement.`,
        },
        {
          note: `L’expiration dépend de la date de délivrance, et non de votre voyage. Une NZeTA demandée il y a deux ans pour d’autres vacances vient peut-être d’expirer.`,
        },
      ],
    },
    {
      slug: "transit-auckland",
      enSlug: "transit",
      nav: "Transit à Auckland",
      title: "Faut-il une NZeTA pour une simple correspondance à Auckland ?",
      description:
        "Le plus souvent, oui. C’est en transit que l’autorisation est le plus souvent oubliée, alors même qu’on ne quitte jamais l’aérogare.",
      blocks: [
        {
          p: `Dans la plupart des cas, oui. Le transit est précisément l’exigence que l’on oublie, car une correspondance ne demande rien dans de nombreux pays. La Nouvelle-Zélande n’en fait pas partie : la plupart des passagers en correspondance à l’aéroport international d’Auckland ont besoin d’une NZeTA.`,
        },
        { h2: "Pourquoi cela tourne si souvent mal" },
        {
          ul: [
            `Vous n’entrez pas dans le pays : cela ne ressemble pas à une situation qui exige une autorisation.`,
            `Le contrôle a lieu à l’aéroport de départ, pas à l’arrivée.`,
            `Sans autorisation, la compagnie aérienne refuse l’embarquement. Le voyage s’arrête avant d’avoir commencé.`,
          ],
        },
        { h2: "Que faire" },
        {
          p: `Demandez la NZeTA avant le départ, comme tout autre voyageur : ${F.feeApp} dans l’application officielle ou ${F.feeWeb} via le site web, et prévoyez les ${DECISION} généralement nécessaires à la décision.`,
        },
        {
          note: `Si votre itinéraire change et que la correspondance se transforme en séjour hors de l’aéroport, vous n’êtes plus un passager en transit mais un visiteur : ce sont alors les conditions du séjour de visiteur qui s’appliquent.`,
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
      slug: "questions-frequentes",
      enSlug: "faq",
      nav: "Questions fréquentes",
      title: "NZeTA : questions fréquentes",
      description:
        "Des réponses courtes aux questions les plus fréquentes sur l’autorisation de voyage néo-zélandaise.",
      blocks: [
        { h2: "Ai-je besoin d’un visa avec un passeport français, belge, suisse ou monégasque ?" },
        {
          p: `Non. Ces quatre pays figurent sans condition sur la liste officielle des pays exemptés de visa : une NZeTA suffit pour un séjour touristique ou d’affaires. Les ressortissants de pays qui ne figurent pas sur cette liste doivent demander un visa de visiteur.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `La NZeTA coûte-t-elle vraiment ${F.totalApp} ?` },
        {
          p: `Les frais de demande s’élèvent à ${F.feeApp} dans l’application ou ${F.feeWeb} via le navigateur, et la taxe de ${F.ivl} est perçue en même temps. Au total, la plupart des voyageurs paient entre ${F.totalApp} et ${F.totalWeb}.`,
        },
        { h2: "L’application est-elle vraiment moins chère que le site web ?" },
        { p: `Oui, de NZ$6, pour exactement la même autorisation.` },
        { h2: "Les enfants ont-ils besoin de leur propre NZeTA ?" },
        {
          p: `Oui. Chaque voyageur a besoin de la sienne, y compris les nourrissons, chacune liée à son propre passeport.`,
        },
        { h2: "Faut-il une NZeTA pour une simple correspondance ?" },
        {
          p: `La plupart des passagers en correspondance à Auckland en ont besoin, même sans quitter l’aéroport.`,
        },
        { h2: "J’ai un nouveau passeport. Ma NZeTA reste-t-elle valable ?" },
        { p: `Non. Elle est liée à l’ancien passeport. Refaites la demande avec le nouveau.` },
        { h2: "La NZeTA garantit-elle l’entrée sur le territoire ?" },
        {
          p: `Non. Elle vous permet de voyager jusqu’en Nouvelle-Zélande. L’entrée est décidée par les autorités frontalières à l’arrivée.`,
        },
        { h2: "Puis-je travailler en Nouvelle-Zélande avec une NZeTA ?" },
        {
          p: `Non. Les déplacements professionnels comme les réunions et les conférences sont autorisés, mais pas un emploi auprès d’un employeur néo-zélandais.`,
        },
        { h2: "Combien de temps puis-je rester ?" },
        {
          p: `Avec un passeport français, belge, suisse ou monégasque, jusqu’à ${F.stayMonths} mois par entrée, et ${F.stayMaxInTwelveMonths} mois au maximum sur 12 mois. Les six mois par entrée souvent cités ne concernent que les passeports britanniques.`,
        },
      ],
    },
    {
      slug: "quelle-autorisation-de-voyage",
      enSlug: "travel-authorisations-compared",
      nav: "Quelle autorisation ?",
      title: "NZeTA, eVisitor, K-ETA, ESTA : quelle autorisation pour quelle destination ?",
      description:
        "Des noms proches, des règles très différentes. Quel dispositif s’applique à quelle destination, et quelles confusions coûtent réellement de l’argent.",
      blocks: [
        {
          p: `Vues de l’extérieur, les autorisations de voyage électroniques semblent interchangeables. Elles ne le sont pas. Chaque pays gère son propre dispositif, avec sa propre liste de pays éligibles, son propre prix et sa propre conception de ce qu’est le document — certains sont des visas, d’autres ne le sont explicitement pas.`,
        },
        { h2: "Nouvelle-Zélande — NZeTA" },
        {
          p: `Avec un passeport français, belge, suisse ou monégasque : NZeTA, pas de visa. ${F.totalApp} au total (${F.feeApp} de frais de demande plus ${F.ivl} de taxe), valable ${F.validYears} ans.`,
        },
        { h2: "Australie — eVisitor ou ETA" },
        {
          p: `L’Australie utilise deux dispositifs selon le passeport. L’eVisitor (subclass 651) est un visa et il est gratuit. L’ETA (subclass 601) est l’alternative payante, à demander dans l’application officielle.`,
        },
        { h2: "Corée du Sud — K-ETA" },
        {
          p: `⚠️ De nombreuses nationalités sont actuellement exemptées temporairement de la K-ETA. La première question n’est donc pas de savoir comment la demander, mais si vous en avez besoin. Vérifiez-le sur le site officiel de la K-ETA avant de payer.`,
        },
        { h2: "Royaume-Uni — ETA" },
        {
          p: `Pour des séjours de 6 mois maximum au Royaume-Uni, à Jersey, à Guernesey et sur l’île de Man. GOV.UK indique un prix de 20 £.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "États-Unis — ESTA, et Canada — AVE (eTA)" },
        {
          p: `Les deux pays appliquent des dispositifs comparables pour les voyageurs exemptés de visa. Nous n’indiquons pas leurs tarifs ici, car nous n’avons pas pu vérifier les montants actuels auprès des sources officielles lors de la rédaction de cette page. Consultez directement les sites officiels, et uniquement ceux-ci : esta.cbp.dhs.gov pour les États-Unis, canada.ca pour le Canada.`,
        },
        { h2: "Les confusions qui coûtent de l’argent" },
        {
          ul: [
            `Supposer qu’une autorisation couvre un voyage dans plusieurs pays. Chaque destination est distincte, y compris une escale où vous quittez l’aéroport.`,
            `Supposer qu’il s’agit d’un visa. Certains en sont, d’autres non, et cela détermine ce que vous pouvez faire sur place.`,
            `Supposer que le prix affiché est le prix final. Plusieurs dispositifs perçoivent une taxe distincte.`,
            `Passer par un intermédiaire payant en pensant que ce sera plus rapide. C’est le même formulaire et la même décision.`,
          ],
        },
      ],
    },
    // 入国後の実用ページ（fr-practical.ts）
    ...FR_PRACTICAL,
  ],
};
