import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Version française des pages pratiques après l'arrivée (correspond aux 12+2 pages de data/pages-practical.ts).
 * Lecteurs : titulaires d'un passeport français, belge, suisse ou monégasque (exemptés de visa → NZeTA ; tous sur la liste eGate).
 * Faits = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ Ne pas ajouter de faits absents de la version anglaise ou de la fiche de faits.
 * ⚠️ Séjour : 3 mois par entrée pour ces passeports (6 mois = passeports britanniques uniquement).
 * ⚠️ Permis de conduire français/belge/suisse/monégasque « en anglais » ou non : non confirmé → ne pas l'affirmer.
 * ⚠️ Chiffres via F.
 */
/* Pages vérifiées sur les sources officielles le 2026-10-12 (date affichée) */
const CHECKED = "12 octobre 2026";
/* Pages vérifiées le 2026-11-15 (aeroports-nouvelle-zelande / transports-en-commun = anglais major-airports / public-transport) */
const CHECKED_NOV = "15 novembre 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "arrivee-en-nouvelle-zelande",
    enSlug: "arriving-in-new-zealand",
    nav: "Arrivée en Nouvelle-Zélande",
    title: "Arrivée en Nouvelle-Zélande : le guide pratique après la NZeTA",
    description:
      "La NZeTA vous permet d'embarquer. Ce qui compte ensuite : eGate, biosécurité, argent, conduite, téléphone, santé et jours fériés.",
    related: ["declaration-arrivee", "biosecurite", "egate-nouvelle-zelande"],
    blocks: [
      {
        p: `La NZeTA détermine uniquement si vous pouvez embarquer. Une fois sur place, d'autres règles s'appliquent — du contrôle aux frontières et de la biosécurité jusqu'à la conduite, l'argent et les soins médicaux. Chacune des pages ci-dessous a été vérifiée auprès de l'autorité néo-zélandaise compétente.`,
      },
      { h2: "À la frontière" },
      {
        links: [
          { href: "/fr/declaration-arrivee/", label: "Déclaration d'arrivée (NZTD)" },
          { href: "/fr/egate-nouvelle-zelande/", label: "eGate à l'arrivée" },
          { href: "/fr/biosecurite/", label: "Biosécurité" },
          { href: "/fr/franchises-douanieres/", label: "Franchises douanières" },
          { href: "/fr/medicaments/", label: "Emporter des médicaments" },
        ],
      },
      { h2: "Pendant votre séjour" },
      {
        links: [
          { href: "/fr/liquides-bagage-cabine/", label: "Liquides en bagage cabine" },
          { href: "/fr/argent-et-pourboires/", label: "Argent, cartes et pourboires" },
          { href: "/fr/pas-de-remboursement-gst/", label: "Pas de remboursement de la GST" },
          { href: "/fr/telephone-et-carte-sim/", label: "Téléphone et carte SIM" },
          { href: "/fr/prises-et-electricite/", label: "Prises et électricité" },
          { href: "/fr/jours-feries/", label: "Jours fériés 2026–2027" },
          { href: "/fr/urgences-et-securite/", label: "Urgences et sécurité" },
          { href: "/fr/soins-medicaux/", label: "Santé et ACC" },
          { href: "/fr/conduire-en-nouvelle-zelande/", label: "Conduire en Nouvelle-Zélande" },
          { href: "/fr/tabac-et-alcool/", label: "Tabac, vapotage et alcool" },
          { href: "/fr/aeroports-nouvelle-zelande/", label: "Aéroports internationaux" },
          { href: "/fr/transports-en-commun/", label: "Transports en commun" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nouvelle-zelande",
    enSlug: "egate-new-zealand",
    nav: "eGate à l'arrivée",
    title: `eGate en Nouvelle-Zélande : dès ${F.egateMinAge} ans, y compris avec un passeport français, belge, suisse ou monégasque`,
    description: `eGates à Auckland, Wellington, Christchurch et Queenstown : passeports électroniques de ${F.egateCountries} pays et territoires, dès ${F.egateMinAge} ans. La NZTD reste obligatoire.`,
    related: ["declaration-arrivee", "biosecurite", "liquides-bagage-cabine"],
    blocks: [
      {
        p: `Les douanes néo-zélandaises (New Zealand Customs) exploitent des eGates automatiques dans quatre aéroports — Auckland, Wellington, Christchurch et Queenstown —, aussi bien à l'arrivée qu'au départ. Le portique lit votre passeport électronique et compare biométriquement votre visage à la photo du passeport.`,
      },
      { h2: "Qui peut utiliser l'eGate" },
      {
        ul: [
          `Vous devez avoir au moins ${F.egateMinAge} ans.`,
          `Il vous faut un passeport électronique (symbole de puce sur la couverture) délivré par l'un des ${F.egateCountries} pays et territoires admis.`,
          `La France, la Belgique, la Suisse et Monaco figurent sur la liste — tout comme les autres États de l'UE, le Royaume-Uni, l'Irlande, les États-Unis, le Canada, l'Australie, le Japon et la Corée du Sud.`,
          `Les familles avec des enfants de moins de 10 ans sont orientées vers un guichet tenu par des agents.`,
        ],
      },
      {
        note: `La NZeTA et l'eGate sont deux choses distinctes. La NZeTA vous permet d'embarquer ; l'eGate n'est que la manière dont votre passeport est contrôlé à l'arrivée. L'une ne dit rien de l'autre.`,
      },
      { h2: "La déclaration d'arrivée reste obligatoire" },
      {
        p: `Tous les voyageurs doivent remplir la New Zealand Traveller Declaration (NZTD) avant le contrôle des passeports — y compris ceux qui passent par l'eGate. Elle est gratuite. La déclaration est liée à votre passeport et vérifiée automatiquement lorsque vous le scannez au portique ; vous n'avez donc rien à imprimer.`,
      },
      { h2: "Au portique" },
      {
        ul: [
          `Gardez votre passeport à portée de main pour le scanner.`,
          `Retirez chapeau, écharpe ou voile qui couvrent une partie du visage.`,
          `Vous pouvez garder vos lunettes si vous les portez sur la photo du passeport et que la monture est fine.`,
          `Au départ, préparez votre passeport et votre carte d'embarquement.`,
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
          label: "New Zealand Customs Service — onze pays et territoires supplémentaires admis aux eGates (oct. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Les titulaires d'un passeport français, belge, suisse ou monégasque peuvent-ils utiliser l'eGate ?",
        a: `Oui. La France, la Belgique, la Suisse et Monaco figurent sur la liste eGate des douanes néo-zélandaises — à condition d'avoir un passeport électronique et d'être âgé d'au moins ${F.egateMinAge} ans.`,
      },
      {
        q: "Dois-je remplir la déclaration d'arrivée si j'utilise l'eGate ?",
        a: "Oui. Tous les voyageurs doivent remplir la NZTD avant le contrôle des passeports. L'eGate la vérifie automatiquement lorsque vous scannez votre passeport.",
      },
      {
        q: "Mon enfant de huit ans peut-il passer par l'eGate ?",
        a: `Non. L'âge minimum est de ${F.egateMinAge} ans, et les familles avec des enfants de moins de 10 ans sont orientées vers un guichet tenu par des agents.`,
      },
    ],
  },

  /* ── Liquides ── */
  {
    slug: "liquides-bagage-cabine",
    enSlug: "airport-security-liquids",
    nav: "Liquides en bagage cabine",
    title: `Liquides en bagage cabine en Nouvelle-Zélande : ${F.liquidsContainerMl} ml, uniquement sur les vols internationaux`,
    description: `Vols internationaux au départ de la Nouvelle-Zélande : liquides en cabine en contenants de ${F.liquidsContainerMl} ml maximum, dans un sachet de ${F.liquidsBagLitres} litre. Vols intérieurs : aucune limite.`,
    related: ["transit-auckland", "egate-nouvelle-zelande", "biosecurite"],
    blocks: [
      {
        p: `Le contrôle de sûreté dans les aéroports néo-zélandais est assuré par l'Aviation Security Service (AvSec). Ses règles relatives aux poudres, liquides, aérosols et gels s'appliquent au bagage cabine sur les vols internationaux — pas aux vols intérieurs ni aux bagages en soute.`,
      },
      { h2: "Vols internationaux : les limites" },
      {
        ul: [
          `Chaque contenant ne doit pas dépasser ${F.liquidsContainerMl} ml — c'est la taille du contenant qui compte, pas la quantité qu'il reste dedans.`,
          `Tous les contenants doivent tenir dans un sachet plastique refermable de ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (environ ${F.liquidsBagLitres} litre).`,
          `Si un contenant indique à la fois des millilitres et des grammes, ce sont les millilitres qui comptent.`,
          `Les aérosols doivent être munis d'un capuchon ou d'un système de verrouillage.`,
          `Tout ce qui est plus grand va en soute.`,
        ],
      },
      { h2: "Une limite spécifique pour les poudres" },
      {
        p: `La Nouvelle-Zélande limite en outre les poudres inorganiques (certains cosmétiques ou sels de bain, par exemple) à ${F.powdersMl} ml ou ${F.powdersMl} g par personne — à peu près le volume d'une canette. Les poudres n'ont pas à être placées dans le sachet plastique.`,
      },
      { h2: "Exceptions" },
      {
        ul: [
          `Les médicaments sur ordonnance dont vous avez besoin pendant le vol : dans leur emballage d'origine, à votre nom (tel qu'il figure sur le document de voyage), avec un justificatif médical si le besoin n'est pas évident.`,
          `Nourriture, boissons, lait infantile, lait et petits pots pour un jeune enfant, en quantité raisonnable pour le vol.`,
          `Les produits diététiques spéciaux, avec un justificatif d'un médecin.`,
          `Les achats en duty free effectués en Nouvelle-Zélande après le contrôle de sûreté.`,
        ],
      },
      {
        note: `Les aliments surgelés restent considérés comme des liquides s'ils sont liquides ou tartinables à température ambiante. Si votre voyage passe par d'autres pays, AvSec conseille de vérifier les règles de chaque aéroport sur le trajet — y compris pour les achats en duty free effectués en Nouvelle-Zélande.`,
      },
      { h2: "Vols intérieurs" },
      {
        p: `Sur les vols à l'intérieur de la Nouvelle-Zélande, il n'y a aucune restriction sur les liquides, et vous pouvez emporter vos médicaments sans limite. Certains vols régionaux opérés par des appareils de moins de 90 sièges n'ont même aucun contrôle de sûreté.`,
      },
      {
        p: `AvSec recommande d'arriver à l'aéroport 90 minutes avant un vol intérieur et trois heures avant un vol international.`,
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
        q: "Y a-t-il une limite pour les liquides sur les vols intérieurs en Nouvelle-Zélande ?",
        a: "Non. Les limites d'AvSec ne s'appliquent qu'au bagage cabine sur les vols internationaux.",
      },
      {
        q: "Puis-je passer le contrôle avec du lait pour bébé ?",
        a: "Oui. Le lait infantile, le lait, les petits pots et les boissons pour un jeune enfant sont autorisés au-delà des limites, en quantité raisonnable pour le vol.",
      },
      {
        q: "Une bouteille de 200 ml à moitié vide est-elle acceptée ?",
        a: `Non. C'est la taille du contenant qui compte — tout contenant de plus de ${F.liquidsContainerMl} ml est refusé, même s'il en contient moins.`,
      },
    ],
  },

  /* ── Argent ── */
  {
    slug: "argent-et-pourboires",
    enSlug: "money-and-tipping",
    nav: "Argent, cartes et pourboires",
    title: "L'argent en Nouvelle-Zélande : espèces, cartes, GST et pourboires",
    description: `On paie en dollars néo-zélandais. Les prix incluent la GST de ${F.gstRate} ou le signalent, le pourboire n'est pas d'usage, espèces à déclarer dès ${F.customsCashThreshold}.`,
    related: ["pas-de-remboursement-gst", "cout", "declaration-arrivee"],
    blocks: [
      {
        p: `La monnaie est le dollar néo-zélandais (NZD). Visa et Mastercard sont les cartes les plus largement acceptées, et de nombreux commerces des grandes villes acceptent Apple Pay. Les chèques de voyage ne sont plus acceptés.`,
      },
      { h2: "Billets, pièces et arrondi" },
      {
        ul: [
          `Billets : 5, 10, 20, 50 et 100 dollars.`,
          `Pièces : 10, 20 et 50 cents, 1 et 2 dollars — il n'existe pas de pièces de 1, 2 ou 5 cents.`,
          `En cas de paiement en espèces, le montant est arrondi : la plupart des commerces arrondissent à l'inférieur les montants se terminant par 1 à 4 cents et au supérieur ceux se terminant par 6 à 9 cents. Le traitement des 5 cents est laissé à l'appréciation du commerce.`,
        ],
      },
      { h2: `La GST s'élève à ${F.gstRate}` },
      {
        p: `Les biens et services sont soumis à une Goods and Services Tax (GST) de ${F.gstRate}. Selon la Commerce Commission, les prix doivent inclure la GST ou indiquer clairement qu'elle n'est pas comprise. Vous pouvez raisonnablement vous attendre à payer en caisse le prix affiché en rayon. Une mention en petits caractères indiquant que la GST s'ajoute ne suffit généralement pas.`,
      },
      {
        note: `Les visiteurs ne peuvent pas se faire rembourser la GST à leur départ. Pour l'éviter sur un achat important, il faut s'en occuper au moment de l'achat — voir la page consacrée au remboursement de la GST.`,
      },
      { h2: "Frais supplémentaires pour paiement par carte" },
      {
        p: `Certains commerces appliquent un supplément pour les paiements par carte. Il doit alors être clairement affiché — sur un panneau près du terminal ou dans le panier en ligne. Les entreprises sont censées proposer au moins un moyen de paiement sans supplément ; en magasin, cela signifie généralement insérer ou glisser sa carte de débit plutôt que payer sans contact.`,
      },
      { h2: "Pourboires" },
      {
        p: `Le pourboire n'est pas obligatoire en Nouvelle-Zélande, y compris dans les restaurants et les bars. Les hôtels et les restaurants n'ajoutent pas de frais de service à l'addition. Laisser un pourboire pour un bon service relève entièrement de votre choix.`,
      },
      { h2: `Espèces à partir de ${F.customsCashThreshold}` },
      {
        p: `Les espèces d'un montant de ${F.customsCashThreshold} ou plus (ou l'équivalent en devises étrangères) doivent être déclarées à la douane — à l'arrivée comme au départ. Au départ, la déclaration se fait au moyen d'un Border Cash Report, sur papier ou en ligne dans les 72 heures précédant le voyage.`,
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
        q: "Laisse-t-on un pourboire en Nouvelle-Zélande ?",
        a: "Ce n'est pas attendu. Selon Tourism New Zealand, le pourboire n'est pas obligatoire, même dans les restaurants et les bars, et l'addition ne comporte pas de frais de service.",
      },
      {
        q: "Les prix sont-ils affichés taxes comprises ?",
        a: `En général, oui. Les prix doivent inclure la GST de ${F.gstRate} ou indiquer clairement qu'elle n'est pas comprise.`,
      },
      {
        q: "Combien d'espèces puis-je emporter en Nouvelle-Zélande ?",
        a: `Il n'y a pas de plafond, mais tout montant de ${F.customsCashThreshold} ou plus (ou l'équivalent en devises étrangères) doit être déclaré à la douane à l'arrivée et au départ.`,
      },
    ],
  },

  /* ── GST ── */
  {
    slug: "pas-de-remboursement-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Pas de remboursement de la GST",
    title: "Remboursement de la GST pour les touristes en Nouvelle-Zélande ? Il n'existe pas — voici les alternatives",
    description: `La Nouvelle-Zélande ne rembourse pas la GST aux visiteurs. Les ${F.gstRate} ne peuvent être évités qu'au moment de l'achat : duty free, expédition à l'étranger ou retrait en zone réservée.`,
    related: ["argent-et-pourboires", "liquides-bagage-cabine", "declaration-arrivee"],
    blocks: [
      {
        p: `De nombreux pays remboursent la taxe sur les ventes aux visiteurs qui repartent. Pas la Nouvelle-Zélande. Les douanes néo-zélandaises sont sans ambiguïté : il n'y a pas de remboursement de la GST sur les biens achetés en Nouvelle-Zélande. Il n'existe ni guichet de détaxe à l'aéroport ni formulaire à envoyer plus tard.`,
      },
      { h2: "Comment acheter sans GST" },
      {
        p: `La GST ne peut être évitée que si vous vous en occupez dès l'achat. La douane cite trois possibilités :`,
      },
      {
        ul: [
          `Acheter dans une boutique duty free.`,
          `Faire expédier la marchandise à l'étranger par le commerçant.`,
          `Faire livrer la marchandise par le commerçant en zone réservée — par exemple à un point de retrait du terminal international, après la douane et le contrôle de sûreté —, où vous la récupérez au moment du départ.`,
        ],
      },
      {
        p: `L'administration fiscale, Inland Revenue, considère ces ventes comme exonérées de GST (zero-rated) : le commerçant expédie la marchandise à l'étranger ou l'envoie à l'aéroport, où vous la récupérez à votre départ. Demandez avant de payer si le magasin propose cette formule — tous les commerçants ne le font pas.`,
      },
      {
        note: `Les biens achetés de cette manière quittent la Nouvelle-Zélande avec vous ou sont expédiés à l'étranger. Des droits de douane ou des taxes peuvent alors s'appliquer dans votre pays, selon les franchises qui y sont en vigueur.`,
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
        q: "Puis-je me faire rembourser la GST à l'aéroport d'Auckland ?",
        a: "Non. La Nouvelle-Zélande n'a pas de dispositif de remboursement de la GST pour les visiteurs. La GST ne peut être évitée qu'au moment de l'achat — via les boutiques duty free, l'expédition par le commerçant ou la livraison en zone réservée.",
      },
      {
        q: "Le prix en duty free est-il déjà hors GST ?",
        a: "Les ventes des boutiques duty free aux voyageurs internationaux au départ sont exonérées de GST (zero-rated) — c'est pourquoi elles s'y font sans GST.",
      },
    ],
  },

  /* ── Téléphone ── */
  {
    slug: "telephone-et-carte-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Téléphone et carte SIM",
    title: "Téléphone en Nouvelle-Zélande : carte SIM, couverture réseau et Wi-Fi",
    description: `Pour utiliser le réseau local, il vous faut une carte SIM néo-zélandaise. Bonne couverture en ville, zones blanches à la campagne. Le ${F.emergencyNumber} est gratuit, même sans crédit.`,
    related: ["urgences-et-securite", "conduire-en-nouvelle-zelande", "prises-et-electricite"],
    blocks: [
      {
        p: `Le conseil de Tourism New Zealand est simple : si vous voulez téléphoner et utiliser les données mobiles sur le réseau néo-zélandais avec un téléphone étranger, achetez une carte SIM auprès de l'un des opérateurs locaux — une formule prépayée est recommandée.`,
      },
      { h2: "Avant d'acheter" },
      {
        ul: [
          `Si vous préférez utiliser l'itinérance avec votre carte SIM habituelle, renseignez-vous sur le tarif auprès de votre propre opérateur avant le départ — c'est lui qui fixe les frais d'itinérance, pas la Nouvelle-Zélande.`,
          `Les forfaits prépayés se distinguent surtout par le volume de données ; comparez les offres directement sur les sites des opérateurs.`,
        ],
      },
      { h2: "Couverture réseau" },
      {
        p: `Les grandes villes et les agglomérations bénéficient d'une bonne couverture mobile, et la 5G est disponible. En dehors, la couverture varie fortement. Certaines zones rurales et isolées n'ont aucun réseau. Ne comptez pas sur votre téléphone pour appeler les secours en pleine nature.`,
      },
      { h2: "Wi-Fi gratuit" },
      {
        p: `Les grands aéroports et certains aéroports régionaux proposent le Wi-Fi gratuit dans leurs terminaux, de même que les bibliothèques publiques dans tout le pays.`,
      },
      { h2: "Appels d'urgence" },
      {
        p: `Les appels au ${F.emergencyNumber} sont gratuits et fonctionnent depuis un mobile, même sans crédit. Si vous composez le 112 depuis un mobile en Nouvelle-Zélande, vous êtes également mis en relation avec le ${F.emergencyNumber}.`,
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
        q: "Le 112 fonctionne-t-il en Nouvelle-Zélande ?",
        a: `Oui. Selon la police néo-zélandaise, un appel au 112 passé depuis un mobile en Nouvelle-Zélande est transféré vers le ${F.emergencyNumber}.`,
      },
      {
        q: "Aurai-je du réseau sur les sentiers de randonnée ?",
        a: "Souvent non. Certaines zones rurales et isolées n'ont aucune couverture. En pleine nature, emportez une balise de détresse (Personal Locator Beacon) plutôt que de compter sur votre téléphone.",
      },
    ],
  },

  /* ── Prises ── */
  {
    slug: "prises-et-electricite",
    enSlug: "power-plugs",
    nav: "Prises et électricité",
    title: `Prises électriques en Nouvelle-Zélande : type I, ${F.voltage} ${F.frequency} — adaptateur nécessaire`,
    description: `La Nouvelle-Zélande utilise des fiches de type I à deux broches plates obliques, sur un réseau ${F.voltage}, ${F.frequency}. Les fiches européennes nécessitent un adaptateur.`,
    related: ["telephone-et-carte-sim", "argent-et-pourboires", "quest-ce-que-la-nzeta"],
    blocks: [
      {
        p: `La Nouvelle-Zélande utilise la fiche de type I — la même qu'en Australie et dans de nombreuses îles du Pacifique. Elle comporte trois broches plates : deux disposées en biais, comme un V inversé, et une verticale en dessous. La tension du réseau est de ${F.voltage} à ${F.frequency}.`,
      },
      { h2: "Adaptateur ou convertisseur ?" },
      {
        ul: [
          `Un adaptateur ne modifie que la forme de la fiche. Il vous en faut un, sauf si votre appareil possède déjà une fiche de type I — les fiches utilisées en Europe continentale (type C/F, par exemple) n'entrent pas dans les prises néo-zélandaises.`,
          `Un convertisseur (transformateur) modifie la tension. Il n'est nécessaire que si votre appareil n'est pas conçu pour la tension néo-zélandaise.`,
          `Regardez la plaque signalétique de l'appareil ou du chargeur : Tourism New Zealand conseille de vérifier qu'elle indique clairement un fonctionnement sûr jusqu'à 240 volts.`,
          `Si ce n'est pas le cas — par exemple pour certains appareils conçus pour des pays à tension plus basse comme les États-Unis, le Canada ou le Japon —, il vous faut en plus un convertisseur.`,
        ],
      },
      {
        note: `Dans de nombreuses salles de bains d'hôtels et de motels, il y a une prise 110 V. Elle est réservée aux rasoirs électriques (prévue pour 20 watts) — n'y branchez rien d'autre.`,
      },
      {
        p: `Les appareils électriques vendus en Nouvelle-Zélande doivent être conçus pour le réseau standard de ${F.voltage} ${F.frequency} et marqués en conséquence.`,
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
        q: "Les fiches européennes fonctionnent-elles en Nouvelle-Zélande ?",
        a: "Non. Les fiches européennes (type C/F, par exemple) nécessitent un adaptateur pour les prises néo-zélandaises de type I.",
      },
      {
        q: "Une fiche australienne fonctionne-t-elle en Nouvelle-Zélande ?",
        a: "Oui. Les deux pays utilisent la fiche de type I.",
      },
    ],
  },

  /* ── Jours fériés ── */
  {
    slug: "jours-feries",
    enSlug: "public-holidays",
    nav: "Jours fériés 2026–2027",
    title: "Jours fériés en Nouvelle-Zélande en 2026 et 2027 (et fermeture des magasins)",
    description:
      "Jours fériés officiels en Nouvelle-Zélande en 2026 et 2027, Anniversary Days régionaux et les trois jours et demi où presque tous les magasins ferment.",
    related: ["duree-de-sejour", "argent-et-pourboires", "conduire-en-nouvelle-zelande"],
    blocks: [
      {
        p: `Les dates ci-dessous sont les jours fériés publiés par Employment New Zealand. Lorsqu'un jour férié tombe un week-end, il est souvent reporté au lundi suivant (« Mondayisation »).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Jour de l'An (New Year's Day) — jeudi 1er janvier ; lendemain du jour de l'An — vendredi 2 janvier`,
          `Waitangi Day — vendredi 6 février`,
          `Vendredi saint — 3 avril ; lundi de Pâques — 6 avril`,
          `Anzac Day — samedi 25 avril (lundi 27 avril pour la plupart des salariés)`,
          `King's Birthday (anniversaire du roi) — lundi 1er juin`,
          `Matariki — vendredi 10 juillet`,
          `Labour Day — lundi 26 octobre`,
          `Noël (Christmas Day) — vendredi 25 décembre ; Boxing Day — samedi 26 décembre (lundi 28 décembre pour la plupart des salariés)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Jour de l'An — vendredi 1er janvier ; lendemain du jour de l'An — samedi 2 janvier (lundi 4 janvier)`,
          `Waitangi Day — samedi 6 février (lundi 8 février)`,
          `Vendredi saint — 26 mars ; lundi de Pâques — 29 mars`,
          `Anzac Day — dimanche 25 avril (lundi 26 avril)`,
          `King's Birthday — lundi 7 juin`,
          `Matariki — vendredi 25 juin`,
          `Labour Day — lundi 25 octobre`,
          `Noël — samedi 25 décembre (lundi 27 décembre) ; Boxing Day — dimanche 26 décembre (mardi 28 décembre)`,
        ],
      },
      {
        note: `Dans le tableau 2027 d'Employment New Zealand, l'Anzac Day figure comme « Saturday 25 April ». Or le 25 avril 2027 est un dimanche ; le lundi chômé du 26 avril n'est pas concerné par cette erreur.`,
      },
      { h2: "Anniversary Days régionaux" },
      {
        p: `Chaque région a en plus son propre jour anniversaire (Anniversary Day), généralement le lundi le plus proche de la date historique. Exemples :`,
      },
      {
        ul: [
          `Wellington — lundi 19 janvier 2026 / lundi 25 janvier 2027`,
          `Auckland — lundi 26 janvier 2026 / lundi 1er février 2027`,
          `Otago — lundi 23 mars 2026 / lundi 22 mars 2027`,
          `Canterbury — vendredi 13 novembre 2026 / vendredi 12 novembre 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand précise que la liste régionale peut comporter des erreurs et que l'administration locale (council) est la source la plus fiable.`,
      },
      { h2: "Quand presque tous les magasins sont fermés" },
      {
        ul: [
          `Noël`,
          `Vendredi saint`,
          `Dimanche de Pâques (pas un jour férié, mais les magasins ferment — certains councils autorisent l'ouverture localement)`,
          `Anzac Day jusqu'à 13 h`,
        ],
      },
      {
        p: `Certains commerces peuvent tout de même ouvrir ces jours-là, par exemple ceux qui vendent de l'alimentation et des boissons ou des plats prêts à consommer. Certaines localités touristiques comme Queenstown et Taupō bénéficient de dérogations.`,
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
        q: "Quand a lieu Matariki ?",
        a: "Le vendredi 10 juillet 2026 et le vendredi 25 juin 2027.",
      },
      {
        q: "Les magasins sont-ils ouverts à Noël en Nouvelle-Zélande ?",
        a: "Presque tous les magasins doivent fermer à Noël, le Vendredi saint, le dimanche de Pâques et le matin de l'Anzac Day. Des exceptions existent, notamment pour l'alimentation et les boissons, ainsi que dans certaines localités touristiques.",
      },
    ],
  },

  /* ── Urgences ── */
  {
    slug: "urgences-et-securite",
    enSlug: "emergency-and-safety",
    nav: "Urgences et sécurité",
    title: `Numéros d'urgence en Nouvelle-Zélande : ${F.emergencyNumber}, ${F.policeNonEmergency} et sécurité en plein air`,
    description: `${F.emergencyNumber} pour la police, les pompiers et les secours, ${F.policeNonEmergency} pour la police hors urgence. Que faire en cas de séisme, de tsunami et avant une randonnée.`,
    related: ["soins-medicaux", "telephone-et-carte-sim", "conduire-en-nouvelle-zelande"],
    blocks: [
      { h2: "Numéros importants" },
      {
        ul: [
          `${F.emergencyNumber} — police, pompiers ou ambulance. Gratuit, fonctionne aussi depuis un mobile sans crédit. Le 112 composé depuis un mobile est également transféré vers le ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — police, lorsqu'il ne s'agit pas d'une urgence, 24 h/24 (ou signalement en ligne).`,
          `${F.roadIncidentMobile} — incidents routiers urgents mais sans danger de mort, gratuit depuis un mobile (pas depuis un fixe).`,
          `Healthline ${F.healthline} — conseils de santé gratuits 24 h/24, avec interprètes.`,
        ],
      },
      {
        p: `Si vous ne savez pas s'il s'agit d'une véritable urgence et que vous êtes inquiet, la police néo-zélandaise conseille d'appeler le ${F.emergencyNumber} et de poser la question au centre d'appels.`,
      },
      { h2: "Séisme : Drop, Cover, Hold" },
      {
        p: `Toute la Nouvelle-Zélande est exposée aux séismes. En cas de secousse : mettez-vous à quatre pattes, protégez votre tête et votre nuque (sous une table solide si elle se trouve à quelques pas seulement) et tenez-vous jusqu'à la fin de la secousse. Ne courez pas dehors et ne vous placez pas dans l'encadrement d'une porte.`,
      },
      { h2: "Tsunami : Long or Strong, Get Gone" },
      {
        p: `Toutes les côtes peuvent être touchées. Si vous êtes près de la côte et qu'un séisme dure plus d'une minute ou rend difficile de rester debout, gagnez immédiatement les hauteurs ou allez aussi loin que possible à l'intérieur des terres — à pied ou à vélo si possible. N'attendez pas d'alerte officielle, et n'allez jamais regarder un tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Les autorités peuvent envoyer des alertes aux téléphones situés dans une zone concernée. Le message arrive avec un signal sonore puissant ; interrompez ce que vous faites et suivez les consignes. Aucune inscription n'est nécessaire. La plupart des téléphones achetés après 2017 peuvent recevoir ces alertes.`,
      },
      { h2: "Avant une randonnée" },
      {
        ul: [
          `Choisissez un itinéraire adapté à votre condition physique et à votre expérience, et consultez la météo — en montagne, elle change vite.`,
          `Emportez des vêtements chauds et de la nourriture en plus.`,
          `Laissez votre programme à une personne de confiance, avec l'heure à partir de laquelle elle doit donner l'alerte si vous n'êtes pas revenu.`,
          `Emportez un moyen d'appeler à l'aide. La couverture mobile est inégale ; une balise de détresse (Personal Locator Beacon, PLB) fonctionne là où les téléphones ne passent pas. On peut louer des PLB, notamment dans plusieurs centres d'accueil du Department of Conservation.`,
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
        q: "Quel est le numéro d'urgence en Nouvelle-Zélande ?",
        a: `Le ${F.emergencyNumber}. Il est valable pour la police, les pompiers et l'ambulance, est gratuit et fonctionne depuis un mobile, même sans crédit. Le 112 composé depuis un mobile est transféré vers le ${F.emergencyNumber}.`,
      },
      {
        q: "Que faire si je ressens un fort séisme sur la plage ?",
        a: "Drop, Cover, Hold jusqu'à la fin de la secousse — puis gagnez immédiatement les hauteurs ou l'intérieur des terres. Un séisme long ou fort constitue en lui-même l'alerte au tsunami.",
      },
    ],
  },

  /* ── Santé ── */
  {
    slug: "soins-medicaux",
    enSlug: "healthcare-for-visitors",
    nav: "Santé et ACC",
    title: "Soins médicaux en Nouvelle-Zélande pour les visiteurs : ACC, coûts, assurance",
    description:
      "L'ACC peut couvrir les blessures accidentelles des visiteurs, mais pas les maladies. Les accords n'existent qu'avec le Royaume-Uni et l'Australie.",
    related: ["urgences-et-securite", "telephone-et-carte-sim", "duree-de-sejour"],
    blocks: [
      {
        p: `Le système de santé public néo-zélandais n'est pas gratuit pour la plupart des visiteurs. Ce que vous payez dépend de deux questions distinctes : avez-vous été blessé dans un accident, et avez-vous droit aux soins financés par l'État ?`,
      },
      { h2: "Accidents : l'ACC" },
      {
        p: `La Nouvelle-Zélande dispose d'une assurance accidents sans faute, gérée par l'Accident Compensation Corporation (ACC). Elle peut prendre en charge le traitement des blessures accidentelles quel que soit le statut de résidence — donc aussi pour les visiteurs. C'est votre médecin ou l'hôpital qui décide de déposer une demande ; vous remplissez le formulaire pendant les soins, et l'ACC doit accepter la demande avant tout paiement.`,
      },
      {
        note: `L'ACC couvre les blessures dues à des accidents. Ce n'est pas une assurance maladie : une maladie n'est pas un accident, et même pour les blessures, l'ACC ne couvre pas tout. Selon le gouvernement, une partie des frais peut rester à votre charge.`,
      },
      { h2: "Maladie : en général, vous payez vous-même" },
      {
        p: `Les visiteurs qui n'ont pas droit aux soins financés par l'État peuvent tout de même recourir aux services publics, mais doivent normalement les payer. Les cabinets de médecine générale (GP) sont des entreprises privées qui fixent leurs propres tarifs et facturent généralement un tarif plus élevé (« casual rate ») aux patients non inscrits. Seules les personnes ayant droit aux soins financés par l'État peuvent s'inscrire. Demandez le prix avant le rendez-vous.`,
      },
      { h2: "Accords uniquement avec le Royaume-Uni et l'Australie" },
      {
        ul: [
          `Royaume-Uni : les citoyens britanniques résidant habituellement au Royaume-Uni reçoivent rapidement un traitement pour les affections apparues ou aggravées après leur arrivée, aux mêmes conditions que les Néo-Zélandais. Les résidents permanents britanniques non citoyens ne sont pas couverts.`,
          `Australie : les Australiens en visite temporaire reçoivent les soins immédiatement nécessaires, y compris l'hospitalisation et les médicaments subventionnés — mais pas de consultations subventionnées chez le généraliste ni de transport en ambulance gratuit.`,
          `Il n'existe aucun accord avec d'autres pays — ni avec la France, ni avec la Belgique, la Suisse ou Monaco.`,
        ],
      },
      {
        p: `Health New Zealand précise qu'aucun des deux accords ne couvre tout et que les conditions d'accès aux services de santé financés par l'État changent à compter du 1er décembre 2026.`,
      },
      { h2: "Assurance voyage" },
      {
        p: `Le gouvernement néo-zélandais recommande vivement aux visiteurs de souscrire une assurance voyage complète incluant une couverture santé intégrale — en particulier si vous n'avez pas droit aux soins financés par l'État. En l'absence d'accord avec la France, la Belgique, la Suisse ou Monaco, cela concerne directement les titulaires de ces passeports.`,
      },
      { h2: "Obtenir de l'aide" },
      {
        ul: [
          `Urgence : ${F.emergencyNumber}`,
          `Healthline : ${F.healthline} — conseils gratuits 24 h/24, interprètes disponibles. Healthline vous indique aussi un médecin de garde ou une pharmacie.`,
          `Les interventions d'ambulance sont gratuites dans la région de Wellington ; ailleurs, St John facture certaines interventions.`,
          `Les villes importantes disposent de pharmacies de garde.`,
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
        q: "L'ACC couvre-t-elle aussi les touristes ?",
        a: "L'ACC peut prendre en charge le traitement des blessures accidentelles quel que soit le statut de résidence, dès lors qu'elle accepte la demande. Elle ne couvre pas les maladies, et une partie des frais peut rester à votre charge.",
      },
      {
        q: "Les soins sont-ils gratuits pour les visiteurs français, belges, suisses ou monégasques ?",
        a: "Non. La Nouvelle-Zélande n'a conclu d'accords de santé qu'avec le Royaume-Uni et l'Australie. Les autres visiteurs paient en général eux-mêmes — c'est pourquoi le gouvernement recommande une assurance voyage avec une couverture santé complète.",
      },
    ],
  },

  /* ── Conduite ── */
  {
    slug: "conduire-en-nouvelle-zelande",
    enSlug: "driving-in-new-zealand",
    nav: "Conduire en Nouvelle-Zélande",
    title: "Conduire en Nouvelle-Zélande avec un permis étranger : ce dont les visiteurs ont besoin",
    description:
      "Conduite à gauche, permis toujours sur soi, traduction ou permis international s'il n'est pas en anglais. Taux d'alcoolémie et changement de novembre 2026.",
    related: ["urgences-et-securite", "duree-de-sejour", "tabac-et-alcool", "telephone-et-carte-sim"],
    blocks: [
      {
        p: `Les visiteurs peuvent conduire en Nouvelle-Zélande avec leur permis étranger, tant qu'il est en cours de validité et que leur droit de conduire n'a pas été retiré ou suspendu en Nouvelle-Zélande. La NZeTA n'a rien à voir avec cela — elle ne remplace pas un permis de conduire et ne le restreint pas non plus.`,
      },
      { h2: "Durée de validité d'un permis étranger" },
      {
        ul: [
          `Jusqu'au 31 octobre 2026 : avec un permis voiture étranger, jusqu'à 18 mois à compter de la dernière entrée ; avec un permis moto ou poids lourd, 12 mois.`,
          `À partir du 1er novembre 2026 : pour les permis voiture, le délai passe à 12 mois à compter du jour de la dernière entrée.`,
          `Si vous êtes entré entre le 1er novembre 2024 et le 31 octobre 2026, le délai de 18 mois continue de s'appliquer à vous.`,
        ],
      },
      {
        p: `Avec un passeport français, belge, suisse ou monégasque, vous pouvez séjourner en tant que visiteur jusqu'à ${F.stayMonths} mois par entrée (les ${F.stayUkMonths} mois ne concernent que les passeports britanniques). Ces délais ne jouent donc un rôle que si vous restez nettement plus longtemps sous un autre visa.`,
      },
      { h2: "Si votre permis n'est pas en anglais" },
      {
        p: `Il vous faut alors en plus une traduction anglaise exacte ou un permis de conduire international (IDP) — et toujours votre permis original. La traduction doit provenir d'un service de traduction agréé par la NZ Transport Agency (NZTA), d'une ambassade, d'un consulat ou d'une High Commission, ou de l'autorité qui a délivré votre permis. Un IDP délivré en application d'une convention des Nations unies sur la circulation routière est reconnu comme traduction ; pour les permis voiture, il peut être valide ou expiré depuis six mois au plus.`,
      },
      {
        note: `Les autorités néo-zélandaises ne précisent pas si les permis délivrés en France, en Belgique, en Suisse ou à Monaco sont considérés comme rédigés « en anglais ». La règle se limite à ceci : s'il n'est pas en anglais, une traduction reconnue ou un IDP doivent accompagner l'original. Si vous louez une voiture, la NZTA recommande de vérifier auprès du loueur, avant de signer, que votre permis convient au véhicule souhaité. L'âge minimum et les autres conditions sont fixés par chaque société.`,
      },
      { h2: "Les règles qui surprennent souvent les visiteurs" },
      {
        ul: [
          `Rouler à gauche — et rester à gauche à chaque intersection et en vous engageant sur une route.`,
          `Au panneau stop, marquer l'arrêt complet, puis laisser passer toute la circulation. Dans les ronds-points, circuler dans le sens des aiguilles d'une montre et céder le passage aux véhicules venant de droite.`,
          `Sur les ponts à voie unique, la petite flèche rouge du panneau indique quel sens doit attendre.`,
          `Une ligne jaune continue de votre côté de la ligne médiane signifie interdiction de dépasser.`,
          `Tous les occupants doivent être attachés ; les enfants de moins de 7 ans doivent être installés dans un siège enfant homologué.`,
          `Il est interdit de tenir son téléphone en main en conduisant — NZ$150 d'amende et 20 points de démérite.`,
          `Les vitesses sont indiquées en km/h sur des panneaux. Les véhicules de plus de 3 500 kg ou tractant une remorque (y compris une caravane) ne peuvent pas dépasser 90 km/h, même là où 100 sont autorisés.`,
        ],
      },
      { h2: "Alcool, drogues et excès de vitesse" },
      {
        ul: [
          `Conducteurs de 20 ans et plus : limite de 250 microgrammes d'alcool par litre d'air expiré (50 mg pour 100 ml de sang).`,
          `Conducteurs de moins de 20 ans : la limite est zéro.`,
          `La police peut effectuer à tout moment des contrôles d'alcoolémie et des tests salivaires de dépistage de drogues.`,
          `Les amendes pour excès de vitesse vont de NZ$30 (moins de 10 km/h au-dessus de la limite) à NZ$630 (jusqu'à 50 km/h au-dessus) ; au-delà de 40 km/h au-dessus de la limite, une suspension de permis de 28 jours peut s'y ajouter.`,
        ],
      },
      {
        p: `Si la police veut vous arrêter, elle vous suit avec gyrophares rouges et bleus et sirène. Arrêtez-vous dès que possible en sécurité sur le bas-côté et attendez dans la voiture. Signalez les incidents routiers urgents mais sans danger de mort depuis un mobile au ${F.roadIncidentMobile}.`,
      },
      {
        note: `La NZTA publie sa brochure « Driving in New Zealand » destinée aux visiteurs dans de nombreuses langues, ainsi que l'intégralité du New Zealand Road Code en ligne.`,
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
        q: "Puis-je conduire en Nouvelle-Zélande avec mon permis français, belge, suisse ou monégasque ?",
        a: "Oui, s'il est en cours de validité. S'il n'est pas en anglais, ayez sur vous une traduction anglaise reconnue ou un permis de conduire international, accompagné de l'original.",
      },
      {
        q: "Quel est le taux d'alcoolémie autorisé en Nouvelle-Zélande ?",
        a: "250 microgrammes par litre d'air expiré (50 mg pour 100 ml de sang) pour les conducteurs de 20 ans et plus, zéro pour les moins de 20 ans.",
      },
      {
        q: "De quel côté de la route roule-t-on ?",
        a: "À gauche. Restez à gauche à chaque intersection et en vous engageant sur une route.",
      },
    ],
  },

  /* ── Tabac et alcool ── */
  {
    slug: "tabac-et-alcool",
    enSlug: "smoking-and-alcohol",
    nav: "Tabac, vapotage et alcool",
    title: "Tabac, vapotage et alcool en Nouvelle-Zélande : les règles",
    description:
      "Alcool, tabac et vapoteuses à partir de 18 ans ; pour les visiteurs, la pièce d'identité valable est le passeport. Interdiction de fumer à l'intérieur des bars et zones sans alcool locales.",
    related: ["conduire-en-nouvelle-zelande", "jours-feries", "declaration-arrivee"],
    blocks: [
      { h2: "Acheter de l'alcool : dès 18 ans, avec son passeport" },
      {
        p: `L'âge légal pour acheter de l'alcool est de 18 ans. Si vous paraissez avoir 25 ans ou moins, on peut vous demander une preuve d'âge. Seuls sont acceptés le passeport, le permis de conduire néo-zélandais ou la Kiwi Access Card. Un permis de conduire étranger ne figure pas sur la liste — emportez donc votre passeport si vous comptez boire un verre.`,
      },
      {
        ul: [
          `Les bars, pubs et clubs doivent fermer au plus tard à 4 h ; les supermarchés et magasins de spiritueux vendent de l'alcool entre 7 h et 23 h (les councils peuvent fixer d'autres horaires).`,
          `Il est interdit de servir des personnes ivres ou de les laisser entrer dans un établissement titulaire d'une licence.`,
          `L'utilisation d'une fausse preuve d'âge est passible d'une amende de NZ$250.`,
          `L'alcool ne peut être fourni à une personne de moins de 18 ans que par ses parents ou tuteurs, ou avec leur accord explicite.`,
        ],
      },
      { h2: "Zones d'interdiction d'alcool" },
      {
        p: `La plupart des villes interdisent l'alcool dans certains lieux publics, par exemple en centre-ville ou autour des stades. Boire sur place ou y avoir un contenant ouvert expose à une amende de NZ$250 ou à une interpellation — et une zone d'interdiction peut aussi inclure des parkings, pas seulement des rues et des parcs. Boire dans les transports publics, taxis compris, peut également entraîner une amende.`,
      },
      {
        p: `Chaque council fixe lui-même ses zones et ses horaires. À Hamilton, par exemple, il est interdit de boire en public dans le centre-ville 24 h/24, et dans tous les autres lieux publics de 22 h à 6 h. Consultez le site du council de la ville où vous vous trouvez.`,
      },
      { h2: "Fumer et vapoter" },
      {
        ul: [
          `Il est interdit en permanence de fumer et de vapoter à l'intérieur des lieux de travail, des établissements titulaires d'une licence et de certains espaces publics fermés — bars, restaurants, cafés, casinos et clubs sont non-fumeurs à l'intérieur depuis 2004.`,
          `Les deux sont interdits sur l'ensemble du terrain des écoles et des structures d'accueil de la petite enfance, à l'intérieur comme à l'extérieur.`,
          `Il est interdit de fumer ou de vapoter dans une voiture en présence d'enfants.`,
          `De nombreux councils ont des parcs, aires de jeux ou événements sans tabac.`,
          `Le tabac et les produits de vapotage ne peuvent être achetés qu'à partir de 18 ans.`,
        ],
      },
      {
        p: `Les vapoteuses jetables ne peuvent plus être vendues depuis le 17 juin 2025. La loi sur la « génération sans tabac », qui aurait interdit la vente de tabac à toutes les personnes nées à partir d'une certaine année, n'est jamais entrée en vigueur ; elle a été abrogée en 2024, et l'âge minimum reste donc fixé à 18 ans.`,
      },
      { h2: "Ce que vous apportez vous-même" },
      {
        p: `Les voyageurs de ${F.customsAlcoholAgeMin} ans et plus peuvent importer en franchise jusqu'à ${F.customsWineBeerLitres} litres de vin ou de bière, ${F.customsSpiritsBottles} bouteilles de spiritueux ou de liqueur (1,125 litre maximum chacune) et ${F.customsCigarettes} cigarettes ou 50 g de produits du tabac. Au-delà, une déclaration est obligatoire.`,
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
        q: "À partir de quel âge peut-on acheter de l'alcool en Nouvelle-Zélande ?",
        a: "L'âge légal d'achat est de 18 ans. Seuls les parents ou tuteurs, ou d'autres personnes avec leur accord, peuvent fournir de l'alcool à une personne de moins de 18 ans.",
      },
      {
        q: "Puis-je utiliser mon permis de conduire étranger comme pièce d'identité au bar ?",
        a: "Non. Seuls le passeport, le permis de conduire néo-zélandais ou la Kiwi Access Card sont acceptés comme preuve d'âge.",
      },
      {
        q: "Puis-je fumer en terrasse ?",
        a: "La loi interdit de fumer et de vapoter à l'intérieur. À l'extérieur, c'est légalement autorisé, mais l'établissement peut l'interdire, et certains councils ont des espaces extérieurs sans tabac.",
      },
    ],
  },

  /* ── 2026-11-15 ajout (anglais major-airports / public-transport, vérifié le 15 novembre 2026).
        ⚠️ Comme en anglais : pas d'équipements de l'aéroport d'Auckland ni de SkyBus, pas de tarif AirportLink,
           pas de tarifs à Christchurch et Queenstown (non vérifiés). ── */
  {
    slug: "aeroports-nouvelle-zelande",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Aéroports internationaux",
    title: "Les aéroports internationaux de Nouvelle-Zélande : Auckland, Wellington, Christchurch et Queenstown",
    description:
      "Les quatre aéroports équipés d'eGates des douanes, ce qui se passe à l'arrivée et comment rejoindre la ville en transports en commun depuis chacun d'eux.",
    related: ["transports-en-commun", "egate-nouvelle-zelande", "declaration-arrivee", "biosecurite"],
    blocks: [
      {
        p: `New Zealand Customs exploite des eGates dans quatre aéroports — Auckland, Wellington, Christchurch et Queenstown —, pour les voyageurs à l'arrivée comme au départ. Parmi ces quatre aéroports, seul Auckland accueille les passagers en transit.`,
      },
      { h2: "À l'arrivée" },
      {
        ul: [
          `Remplissez la New Zealand Traveller Declaration (NZTD) avant d'arriver au contrôle des passeports. Selon la douane, elle est vérifiée automatiquement lorsque vous scannez votre passeport à l'eGate ou qu'un agent contrôle votre passeport ; vous n'avez rien à imprimer.`,
          `La douane signale que le contrôle douanier, la récupération des bagages et le contrôle de biosécurité peuvent prendre plus de temps que d'habitude, et que les files d'attente sont fréquentes.`,
          `Toutes les arrivées internationales font l'objet d'une évaluation des risques en matière de biosécurité.`,
        ],
      },
      { h2: "Les eGates seront remplacés d'ici septembre 2027" },
      {
        p: `La douane remplace les eGates dans tout le pays d'ici septembre 2027 et signale que cela peut entraîner des temps d'attente plus longs que d'habitude. Si vous quittez la Nouvelle-Zélande pendant cette période, la douane recommande de prévoir impérativement du temps supplémentaire pour le départ et les formalités douanières.`,
      },
      { h2: "Auckland" },
      {
        p: `L'aéroport international d'Auckland est le seul aéroport par lequel vous pouvez transiter en Nouvelle-Zélande, et les passagers en transit doivent rester dans la zone de transit. Les transports publics entre l'aéroport et la ville sont gérés par Auckland Transport : le bus orange AirportLink part de l'arrêt A au terminal international et de l'arrêt B au terminal domestique. Les itinéraires et les moyens de paiement sont expliqués sur notre page consacrée aux transports en commun.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `L'Airport Express circule sept jours sur sept entre l'aéroport de Wellington et la gare principale (Wellington Railway Station).`,
          `Le trajet dure environ 25 à 35 minutes selon la circulation.`,
          `Quittez le terminal au rez-de-chaussée par la porte E et suivez la signalisation vers l'Airport Express.`,
          `Selon l'aéroport de Wellington, vous pouvez acheter des cartes Snapper à NZ$10 ou les recharger à la borne Snapper située au rez-de-chaussée près de la porte E (à proximité des arrivées internationales).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Les bus partent de l'extrémité nord des arrivées internationales, à côté du Novotel (sortie par la porte 9).`,
          `La ligne 3 relie l'aéroport à Sumner via Avonhead et le centre-ville. L'aéroport de Christchurch la décrit comme une liaison régulière toutes les 10 minutes en semaine et toutes les 15 minutes le week-end.`,
          `La ligne 29 relie l'aéroport à la ville via Fendalton, toutes les 30 minutes, sept jours sur sept.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `À l'arrivée d'un vol international, vous passez d'abord le contrôle des passeports, puis récupérez vos bagages.`,
          `Les arrêts des bus publics se trouvent devant le terminal et sont bien indiqués ; les bus s'arrêtent environ toutes les 15 minutes près de la zone des arrivées et des départs.`,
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
    slug: "transports-en-commun",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Transports en commun",
    title: "Transports en commun en Nouvelle-Zélande : Auckland, Wellington, Christchurch et Queenstown",
    description:
      "Comment les visiteurs paient le bus et le train dans chaque ville, liaisons avec l'aéroport, plafonds tarifaires et ferry Interislander — selon les opérateurs.",
    related: ["aeroports-nouvelle-zelande", "conduire-en-nouvelle-zelande", "argent-et-pourboires", "telephone-et-carte-sim"],
    blocks: [
      {
        p: `Chaque région gère ses propres transports publics, avec sa propre carte. Dans plusieurs villes, vous pouvez payer sans contact avec votre carte bancaire, mais les règles varient d'un endroit à l'autre. Vous trouverez ci-dessous ce qu'indique chaque opérateur.`,
      },
      { h2: "Auckland : de l'aéroport à la ville" },
      {
        ul: [
          `Le bus orange AirportLink relie l'aéroport d'Auckland à Puhinui Station et à Manukau Bus Station.`,
          `Depuis Puhinui Station, il circule toutes les 10 minutes de 4 h 30 à 0 h 40, sept jours sur sept.`,
          `De Puhinui Station au terminal international, comptez 18 à 20 minutes ; au terminal domestique, 13 à 17 minutes.`,
          `À Puhinui, les trains de l'East West Line et de la South City Line desservent Karanga-a-Hape, Te Waihorotiu et Waitematā.`,
          `Autre option : la ligne 38 relie l'aéroport à Onehunga via le Māngere Town Centre ; d'Onehunga à l'aéroport, le trajet dure 30 à 35 minutes.`,
          `Lorsque les trains ne circulent pas en raison de travaux, prenez un bus de substitution jusqu'à Puhinui.`,
        ],
      },
      { h2: "Auckland : payer" },
      {
        p: `Auckland Transport accepte la carte AT HOP, les cartes de débit ou de crédit sans contact (Visa, Mastercard, American Express, UnionPay) ou un smartphone ou une montre connectée.`,
      },
      {
        ul: [
          `Une carte AT HOP coûte NZ$5 achetée en personne (avec un rechargement minimum de NZ$1 à l'achat) ou NZ$25 au distributeur, dont NZ$20 de crédit. Elle est vendue aux terminaux domestique et international de l'aéroport d'Auckland.`,
          `Les paiements sans contact sont facturés au tarif HOP adulte.`,
          `Chaque personne doit valider à l'entrée et à la sortie avec sa propre carte sans contact ou son propre appareil ; il n'est pas possible de payer pour d'autres en sans contact.`,
          `Avec la carte AT HOP, vous payez au maximum NZ$50 sur 7 jours. En sans contact, ce plafond sur 7 jours ne s'applique pas ; il est remplacé par un plafond journalier de NZ$20.`,
          `En correspondance, vous devez valider à nouveau dans les 30 minutes suivant votre sortie et terminer le trajet dans les 4 heures.`,
          `Le Fullers360 vers Waiheke et les ferries touristiques sont exclus du paiement sans contact.`,
          `Les billets papier n'existent que pour les trains et les ferries, pas pour les bus.`,
          `Si vos trajets sans contact dépassent NZ$35 sur une journée, ils peuvent apparaître sous forme de 2 opérations sur votre relevé bancaire.`,
        ],
      },
      { h2: "Wellington : Airport Express" },
      {
        ul: [
          `L'Airport Express (AX) de Metlink circule sept jours sur sept toutes les 10 à 20 minutes, à l'exception des premiers et derniers services de la journée.`,
          `De la gare de Wellington à l'aéroport, comptez environ 25 à 35 minutes.`,
          `Le paiement se fait à bord, avec Snapper, en espèces ou sans contact.`,
          `Adultes : NZ$12,00 en espèces ou sans contact, NZ$9,23 avec la carte Snapper. Enfants : NZ$6,00 en espèces ou sans contact, NZ$4,62 avec la carte Snapper.`,
          `L'Airport Express dispose de son propre système sans contact : présentez une seule fois votre carte au terminal à l'avant du bus en montant ; il n'est pas nécessaire de valider à la sortie.`,
          `Les réductions hors heures de pointe et les correspondances gratuites ne s'appliquent pas à l'Airport Express.`,
          `Une carte Snapper permet de valider pour 5 personnes au maximum.`,
        ],
      },
      {
        p: `Metlink précise que les équivalents étrangers de la carte SuperGold ne donnent pas droit aux trajets gratuits hors heures de pointe.`,
      },
      { h2: "Christchurch : Motu Move" },
      {
        ul: [
          `Les bus et ferries Metro de Christchurch, Selwyn et Waimakariri utilisent Motu Move pour le paiement et la billetterie.`,
          `Vous pouvez payer sans contact par carte de crédit ou de débit, y compris avec Apple Pay et Google Pay — mais pour une seule personne par carte ou appareil.`,
          `Si vous n'êtes pas à Christchurch, vous pouvez commander des cartes Motu Move en ligne à NZ$10 l'unité, avec un rechargement minimum de NZ$5.`,
          `Tous les moyens de paiement Motu Move bénéficient des plafonds tarifaires et de deux correspondances gratuites au maximum dans un délai de 2 heures.`,
        ],
      },
      {
        note: `Selon l'aéroport de Christchurch, les Metrocards et les espèces sont encore acceptées dans les bus Metro, mais seront supprimées le 23 novembre 2026. À partir de cette date, vous ne pourrez plus payer les trajets Metro par Metrocard ni en espèces.`,
      },
      { h2: "Queenstown : Orbus et la Bee Card" },
      {
        ul: [
          `Le réseau Orbus est exploité par l'Otago Regional Council.`,
          `Une Bee Card enregistrée offre les tarifs les plus avantageux ; les espèces sont également acceptées à bord.`,
          `Les cartes non enregistrées sont soumises au tarif adulte.`,
          `Vous pouvez obtenir une Bee Card en ligne, au magasin PaperPlus du terminal de l'aéroport ou, aux heures d'ouverture, au bureau de l'Otago Regional Council à Frankton.`,
          `Une correspondance effectuée dans les 45 minutes avec la même Bee Card est gratuite.`,
        ],
      },
      { h2: "Entre les îles et en train" },
      {
        p: `Great Journeys New Zealand, de KiwiRail, exploite le ferry Interislander qui traverse le détroit de Cook entre Wellington et Picton — une traversée de 93 kilomètres qui dure trois heures et demie — ainsi que trois lignes ferroviaires : le Northern Explorer (Auckland–Wellington), le TranzAlpine (Christchurch–Greymouth) et le Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Chaque opérateur publie lui-même ses tarifs, ses horaires et leurs modifications. Pour votre jour de voyage, consultez le site de l'opérateur concerné.`,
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

export const FR_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
