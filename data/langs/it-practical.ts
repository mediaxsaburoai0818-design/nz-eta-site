import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versione italiana delle pagine pratiche dopo l'arrivo (corrisponde alle pagine inglesi di data/pages-practical.ts).
 * Fatti = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * Non aggiungere fatti assenti dalla versione inglese o dalla scheda dei fatti.
 * Soggiorno: con passaporto italiano 3 mesi per ingresso (6 mesi solo per passaporti britannici).
 * Passaporto italiano: nella lista eGate (nzeta-eligibility.md).
 * Non affermare se la patente italiana conti come "in inglese".
 * I numeri passano da F.
 */
/* Pagine verificate sulle fonti ufficiali il 2026-10-12 (data di verifica mostrata) */
const CHECKED = "12 ottobre 2026";
/* Pagine verificate il 2026-11-15 (aeroporti-nuova-zelanda / trasporti-pubblici = major-airports / public-transport) */
const CHECKED_NOV = "15 novembre 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "arrivo-in-nuova-zelanda",
    enSlug: "arriving-in-new-zealand",
    nav: "Arrivo in Nuova Zelanda",
    title: "Arrivo in Nuova Zelanda: la guida pratica dopo la NZeTA",
    description:
      "La NZeTA Le permette di imbarcarsi. Poi contano altre cose: eGate, biosicurezza, denaro, guida, telefono, salute e giorni festivi.",
    related: ["dichiarazione-di-arrivo", "biosicurezza", "egate-nuova-zelanda"],
    blocks: [
      {
        p: `La NZeTA stabilisce soltanto se Lei può salire a bordo. Una volta atterrato, valgono altre regole: dal controllo di frontiera e dalla biosicurezza fino alla guida, al denaro e all'assistenza sanitaria. Ognuna delle pagine seguenti è stata verificata sulle fonti dell'autorità neozelandese competente.`,
      },
      { h2: "Alla frontiera" },
      {
        links: [
          { href: "/it/dichiarazione-di-arrivo/", label: "Dichiarazione di arrivo (NZTD)" },
          { href: "/it/egate-nuova-zelanda/", label: "eGate all'arrivo" },
          { href: "/it/biosicurezza/", label: "Biosicurezza" },
          { href: "/it/franchigie-doganali/", label: "Franchigie doganali" },
          { href: "/it/medicinali/", label: "Portare medicinali" },
        ],
      },
      { h2: "Durante il soggiorno" },
      {
        links: [
          { href: "/it/liquidi-bagaglio-a-mano/", label: "Liquidi nel bagaglio a mano" },
          { href: "/it/denaro-e-mance/", label: "Denaro, carte e mance" },
          { href: "/it/nessun-rimborso-gst/", label: "Nessun rimborso della GST" },
          { href: "/it/telefono-e-sim/", label: "Telefono e SIM" },
          { href: "/it/prese-e-elettricita/", label: "Prese ed elettricità" },
          { href: "/it/giorni-festivi/", label: "Giorni festivi 2026–2027" },
          { href: "/it/emergenze-e-sicurezza/", label: "Emergenze e sicurezza" },
          { href: "/it/assistenza-sanitaria/", label: "Salute e ACC" },
          { href: "/it/guidare-in-nuova-zelanda/", label: "Guidare in Nuova Zelanda" },
          { href: "/it/fumo-e-alcol/", label: "Fumo, svapo e alcol" },
          { href: "/it/aeroporti-nuova-zelanda/", label: "Aeroporti internazionali" },
          { href: "/it/trasporti-pubblici/", label: "Trasporti pubblici" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nuova-zelanda",
    enSlug: "egate-new-zealand",
    nav: "eGate all'arrivo",
    title: `eGate in Nuova Zelanda: dai ${F.egateMinAge} anni, anche con passaporto italiano`,
    description: `eGate ad Auckland, Wellington, Christchurch e Queenstown: passaporti elettronici di ${F.egateCountries} Paesi, dai ${F.egateMinAge} anni. La NZTD resta obbligatoria.`,
    related: ["dichiarazione-di-arrivo", "biosicurezza", "liquidi-bagaglio-a-mano"],
    blocks: [
      {
        p: `La dogana neozelandese (New Zealand Customs) gestisce varchi automatici eGate in quattro aeroporti — Auckland, Wellington, Christchurch e Queenstown — sia in arrivo sia in partenza. Il varco legge il Suo passaporto elettronico e confronta biometricamente il Suo volto con la foto del passaporto.`,
      },
      { h2: "Chi può usare l'eGate" },
      {
        ul: [
          `Deve avere almeno ${F.egateMinAge} anni.`,
          `Le serve un passaporto elettronico (con il simbolo del chip in copertina) di uno dei ${F.egateCountries} Paesi e territori ammessi.`,
          `L'Italia è nella lista, come tutti gli altri Stati dell'UE, il Regno Unito, l'Irlanda, gli Stati Uniti, il Canada, l'Australia, il Giappone e la Corea del Sud.`,
          `Le famiglie con bambini sotto i 10 anni vengono indirizzate a uno sportello con agenti di frontiera.`,
        ],
      },
      {
        note: `NZeTA ed eGate sono due cose distinte. La NZeTA Le consente di imbarcarsi; l'eGate è soltanto il modo in cui il Suo passaporto viene controllato all'arrivo. L'una non dice nulla sull'altro.`,
      },
      { h2: "La dichiarazione di arrivo resta obbligatoria" },
      {
        p: `Tutti i viaggiatori in arrivo devono compilare la New Zealand Traveller Declaration (NZTD) prima del controllo passaporti, anche chi usa l'eGate. È gratuita. La dichiarazione è collegata al Suo passaporto e viene verificata automaticamente quando lo scansiona al varco: non deve quindi stampare nulla.`,
      },
      { h2: "Al varco" },
      {
        ul: [
          `Tenga pronto il passaporto per la scansione.`,
          `Tolga cappelli, sciarpe o veli che coprono parte del viso.`,
          `Può tenere gli occhiali se li porta anche nella foto del passaporto e la montatura è sottile.`,
          `In partenza tenga pronti passaporto e carta d'imbarco.`,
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
          label: "New Zealand Customs Service — undici nuovi Paesi e territori ammessi agli eGate (ott. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "I viaggiatori con passaporto italiano possono usare l'eGate?",
        a: `Sì. L'Italia è nella lista eGate della dogana neozelandese, a condizione che Lei abbia un passaporto elettronico e almeno ${F.egateMinAge} anni.`,
      },
      {
        q: "Devo compilare la dichiarazione di arrivo anche se uso l'eGate?",
        a: "Sì. Tutti i viaggiatori devono compilare la NZTD prima del controllo passaporti. L'eGate la verifica automaticamente quando scansiona il passaporto.",
      },
      {
        q: "Mio figlio di otto anni può usare l'eGate?",
        a: `No. L'età minima è ${F.egateMinAge} anni e le famiglie con bambini sotto i 10 anni vengono indirizzate a uno sportello con agenti di frontiera.`,
      },
    ],
  },

  /* ── Liquidi ── */
  {
    slug: "liquidi-bagaglio-a-mano",
    enSlug: "airport-security-liquids",
    nav: "Liquidi nel bagaglio a mano",
    title: `Liquidi nel bagaglio a mano in Nuova Zelanda: ${F.liquidsContainerMl} ml, solo sui voli internazionali`,
    description: `Voli internazionali in partenza dalla Nuova Zelanda: liquidi nel bagaglio a mano in contenitori fino a ${F.liquidsContainerMl} ml, in un sacchetto da ${F.liquidsBagLitres} litro. Voli nazionali: nessun limite.`,
    related: ["transito-auckland", "egate-nuova-zelanda", "biosicurezza"],
    blocks: [
      {
        p: `I controlli di sicurezza negli aeroporti neozelandesi sono svolti dall'Aviation Security Service (AvSec). Le sue regole su polveri, liquidi, aerosol e gel valgono per il bagaglio a mano sui voli internazionali, non per i voli nazionali né per il bagaglio da stiva.`,
      },
      { h2: "Voli internazionali: i limiti" },
      {
        ul: [
          `Ogni contenitore può avere una capacità massima di ${F.liquidsContainerMl} ml: conta la dimensione del contenitore, non quanto prodotto contiene ancora.`,
          `Tutti i contenitori devono entrare in un sacchetto di plastica richiudibile di ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (circa ${F.liquidsBagLitres} litro).`,
          `Se su un contenitore sono indicati sia millilitri sia grammi, contano i millilitri.`,
          `Le bombolette spray devono avere il tappo o un sistema di blocco.`,
          `Tutto ciò che è più grande va nel bagaglio da stiva.`,
        ],
      },
      { h2: "Un limite a parte per le polveri" },
      {
        p: `La Nuova Zelanda limita inoltre le polveri inorganiche (ad esempio alcuni cosmetici o sali da bagno) a ${F.powdersMl} ml o ${F.powdersMl} g a persona, all'incirca quanto una lattina di bibita. Le polveri non devono essere messe nel sacchetto di plastica.`,
      },
      { h2: "Eccezioni" },
      {
        ul: [
          `Farmaci soggetti a prescrizione necessari durante il volo: nella confezione originale, intestati a Lei (come nel documento di viaggio), con un certificato medico se la necessità non è evidente.`,
          `Cibo, bevande, alimenti per lattanti, latte e pappe per un bambino piccolo, in quantità adeguata al volo.`,
          `Prodotti dietetici speciali, con un certificato del medico.`,
          `Articoli duty free acquistati in Nuova Zelanda dopo il controllo di sicurezza.`,
        ],
      },
      {
        note: `Gli alimenti congelati contano comunque come liquidi se a temperatura ambiente sono liquidi o spalmabili. Se il Suo viaggio prosegue attraverso altri Paesi, AvSec consiglia di verificare le regole di ogni aeroporto lungo il percorso, anche per gli acquisti duty free fatti in Nuova Zelanda.`,
      },
      { h2: "Voli nazionali" },
      {
        p: `Sui voli all'interno della Nuova Zelanda non ci sono limiti per i liquidi e i medicinali si possono portare senza restrizioni. Alcuni voli regionali con aerei sotto i 90 posti non prevedono affatto il controllo di sicurezza.`,
      },
      {
        p: `AvSec raccomanda di arrivare in aeroporto 90 minuti prima di un volo nazionale e tre ore prima di un volo internazionale.`,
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
        q: "Sui voli nazionali in Nuova Zelanda c'è un limite per i liquidi?",
        a: "No. I limiti di AvSec valgono solo per il bagaglio a mano sui voli internazionali.",
      },
      {
        q: "Posso portare il latte per il neonato attraverso il controllo?",
        a: "Sì. Alimenti per lattanti, latte, pappe e bevande per un bambino piccolo sono ammessi oltre i limiti, in quantità adeguata al volo.",
      },
      {
        q: "Una bottiglia da 200 ml mezza vuota è ammessa?",
        a: `No, non passa. Conta la dimensione del contenitore: ogni contenitore oltre i ${F.liquidsContainerMl} ml viene respinto, anche se contiene meno.`,
      },
    ],
  },

  /* ── Denaro ── */
  {
    slug: "denaro-e-mance",
    enSlug: "money-and-tipping",
    nav: "Denaro, carte e mance",
    title: "Denaro in Nuova Zelanda: contanti, carte, GST e mance",
    description: `Si paga in dollari neozelandesi. I prezzi includono la GST del ${F.gstRate} o lo indicano, la mancia non è consuetudine, i contanti da ${F.customsCashThreshold} vanno dichiarati.`,
    related: ["nessun-rimborso-gst", "costo", "dichiarazione-di-arrivo"],
    blocks: [
      {
        p: `La valuta è il dollaro neozelandese (NZD). Visa e Mastercard sono le carte più accettate e molti negozi nelle città principali accettano Apple Pay. I traveller's cheque non vengono più accettati.`,
      },
      { h2: "Banconote, monete e arrotondamento" },
      {
        ul: [
          `Banconote: 5, 10, 20, 50 e 100 dollari.`,
          `Monete: 10, 20 e 50 centesimi, 1 e 2 dollari; non esistono monete da 1, 2 o 5 centesimi.`,
          `Nei pagamenti in contanti si arrotonda: la maggior parte dei negozi arrotonda per difetto gli importi che terminano con 1–4 centesimi e per eccesso quelli che terminano con 6–9 centesimi. Come trattare i 5 centesimi lo decide il negozio.`,
        ],
      },
      { h2: `La GST è del ${F.gstRate}` },
      {
        p: `Su beni e servizi si applica la Goods and Services Tax (GST) del ${F.gstRate}. Secondo la Commerce Commission, i prezzi devono includere la GST oppure indicare chiaramente che non è inclusa. Il prezzo esposto sullo scaffale è, ragionevolmente, quello che può aspettarsi anche alla cassa. Un'avvertenza in caratteri minuscoli che la GST va aggiunta di norma non basta.`,
      },
      {
        note: `I visitatori non possono farsi rimborsare la GST alla partenza. Chi vuole evitarla su un acquisto importante deve organizzarsi al momento dell'acquisto: veda la pagina sul rimborso della GST.`,
      },
      { h2: "Sovrapprezzi per il pagamento con carta" },
      {
        p: `Alcuni esercizi applicano un sovrapprezzo ai pagamenti con carta. In tal caso deve essere indicato in modo evidente, con un cartello vicino al terminale o nel carrello online. Ci si aspetta che le aziende offrano almeno un metodo di pagamento senza sovrapprezzo; in negozio, di solito, significa inserire o strisciare la carta di debito anziché pagare contactless.`,
      },
      { h2: "Mance" },
      {
        p: `In Nuova Zelanda la mancia non è obbligatoria, nemmeno in ristoranti e bar. Hotel e ristoranti non aggiungono un costo di servizio al conto. Lasciare una mancia per un buon servizio è una Sua libera scelta.`,
      },
      { h2: `Contanti da ${F.customsCashThreshold} in su` },
      {
        p: `I contanti pari o superiori a ${F.customsCashThreshold} (o l'equivalente in valuta estera) vanno dichiarati alla dogana, sia all'arrivo sia alla partenza. In partenza si dichiarano con un Border Cash Report, su carta oppure online entro le 72 ore precedenti il viaggio.`,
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
        q: "In Nuova Zelanda si lascia la mancia?",
        a: "Non è prevista. Secondo Tourism New Zealand la mancia non è obbligatoria nemmeno in ristoranti e bar, e sul conto non compare alcun costo di servizio.",
      },
      {
        q: "I prezzi sono indicati comprensivi di imposta?",
        a: `Di norma sì. I prezzi devono includere la GST del ${F.gstRate} oppure indicare chiaramente che non è inclusa.`,
      },
      {
        q: "Quanto denaro contante posso portare in Nuova Zelanda?",
        a: `Non c'è un limite massimo, ma importi pari o superiori a ${F.customsCashThreshold} (o l'equivalente in valuta estera) vanno dichiarati alla dogana all'arrivo e alla partenza.`,
      },
    ],
  },

  /* ── Rimborso GST ── */
  {
    slug: "nessun-rimborso-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Nessun rimborso della GST",
    title: "Rimborso della GST per i turisti in Nuova Zelanda? Non esiste: ecco cosa si può fare",
    description: `La Nuova Zelanda non rimborsa la GST ai visitatori. Il ${F.gstRate} si evita solo al momento dell'acquisto: duty free, spedizione all'estero o ritiro in area airside.`,
    related: ["denaro-e-mance", "liquidi-bagaglio-a-mano", "dichiarazione-di-arrivo"],
    blocks: [
      {
        p: `Molti Paesi rimborsano l'imposta sulle vendite ai visitatori in partenza. La Nuova Zelanda no. La dogana neozelandese lo dice senza ambiguità: per i beni acquistati in Nuova Zelanda non esiste alcun rimborso della GST. In aeroporto non c'è uno sportello per i rimborsi né un modulo da inviare in seguito.`,
      },
      { h2: "Come acquistare senza GST" },
      {
        p: `La GST si può evitare soltanto organizzandosi già al momento dell'acquisto. La dogana indica tre possibilità:`,
      },
      {
        ul: [
          `Acquistare in un negozio duty free.`,
          `Far spedire la merce all'estero dal venditore.`,
          `Far consegnare la merce dal venditore nell'area sterile, ad esempio a un punto di ritiro nel terminal internazionale dopo la dogana e il controllo di sicurezza, dove la ritira alla partenza.`,
        ],
      },
      {
        p: `L'amministrazione fiscale Inland Revenue considera queste vendite esenti da GST (zero-rated): il venditore spedisce la merce all'estero o la invia in aeroporto, dove Lei la ritira alla partenza. Prima di pagare chieda se il negozio offre questa possibilità: non tutti i venditori lo fanno.`,
      },
      {
        note: `I beni acquistati in questo modo lasciano la Nuova Zelanda con Lei o vengono spediti all'estero. Nel Paese di destinazione possono quindi essere dovuti dazi o imposte, secondo le franchigie locali.`,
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
        q: "Posso farmi rimborsare la GST all'aeroporto di Auckland?",
        a: "No. La Nuova Zelanda non prevede alcuna procedura di rimborso della GST per i visitatori. La GST si può evitare solo al momento dell'acquisto: nei negozi duty free, con la spedizione da parte del venditore o con la consegna nell'area sterile.",
      },
      {
        q: "Il prezzo nel negozio duty free è già senza GST?",
        a: "Le vendite dei negozi duty free ai viaggiatori internazionali in partenza sono esenti da GST (zero-rated): per questo lì si vende senza GST.",
      },
    ],
  },

  /* ── Telefono ── */
  {
    slug: "telefono-e-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Telefono e SIM",
    title: "Il telefono in Nuova Zelanda: SIM, copertura di rete e Wi-Fi",
    description: `Per la rete locale serve una SIM neozelandese. Buona copertura in città, lacune in campagna. Il ${F.emergencyNumber} è gratuito anche senza credito.`,
    related: ["emergenze-e-sicurezza", "guidare-in-nuova-zelanda", "prese-e-elettricita"],
    blocks: [
      {
        p: `Il consiglio di Tourism New Zealand è semplice: chi vuole usare telefono e dati mobili sulla rete neozelandese con un telefono straniero acquisti una SIM presso uno degli operatori locali; si consiglia un piano prepagato.`,
      },
      { h2: "Prima dell'acquisto" },
      {
        ul: [
          `Se preferisce usare il roaming con la Sua SIM italiana, verifichi il costo con il Suo operatore prima della partenza: le tariffe di roaming le stabilisce lui, non la Nuova Zelanda.`,
          `I pacchetti prepagati si differenziano soprattutto per il volume di dati; confronti le offerte direttamente sui siti degli operatori.`,
        ],
      },
      { h2: "Copertura di rete" },
      {
        p: `Le città e i centri più grandi hanno una buona copertura mobile ed è disponibile il 5G. Al di fuori di essi la copertura varia molto. In alcune zone rurali e isolate non c'è alcun segnale. Nelle zone remote non conti sul telefono per chiedere aiuto.`,
      },
      { h2: "Wi-Fi gratuito" },
      {
        p: `I principali aeroporti e alcuni aeroporti regionali offrono Wi-Fi gratuito nei terminal, così come le biblioteche pubbliche in tutto il Paese.`,
      },
      { h2: "Chiamate di emergenza" },
      {
        p: `Le chiamate al ${F.emergencyNumber} sono gratuite e funzionano dal cellulare anche senza credito. Chi in Nuova Zelanda compone il 112 da un cellulare viene comunque collegato al ${F.emergencyNumber}.`,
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
        q: "Il 112 funziona in Nuova Zelanda?",
        a: `Sì. Secondo la polizia neozelandese, una chiamata al 112 da un cellulare in Nuova Zelanda viene inoltrata al ${F.emergencyNumber}.`,
      },
      {
        q: "Sui sentieri escursionistici c'è campo?",
        a: "Spesso no. In alcune zone rurali e isolate non c'è copertura di rete. Nelle zone remote porti con sé un radiofaro di localizzazione personale (Personal Locator Beacon) invece di affidarsi al telefono.",
      },
    ],
  },

  /* ── Prese ── */
  {
    slug: "prese-e-elettricita",
    enSlug: "power-plugs",
    nav: "Prese ed elettricità",
    title: `Prese elettriche in Nuova Zelanda: tipo I, ${F.voltage} ${F.frequency} — serve un adattatore`,
    description: `La Nuova Zelanda usa spine di tipo I con due lamelle piatte inclinate, rete a ${F.voltage}, ${F.frequency}. Prima di collegare il caricatore verifichi che sia indicato fino a 240 V.`,
    related: ["telefono-e-sim", "denaro-e-mance", "cos-e-la-nzeta"],
    blocks: [
      {
        p: `In Nuova Zelanda si usa la spina di tipo I, la stessa dell'Australia e di molte isole del Pacifico. Ha tre lamelle piatte: due inclinate come una V rovesciata e una verticale sotto di esse. La tensione di rete è di ${F.voltage} a ${F.frequency}.`,
      },
      { h2: "Adattatore o trasformatore?" },
      {
        ul: [
          `Un adattatore cambia soltanto la forma della spina. Le serve a meno che il Suo apparecchio non abbia già una spina di tipo I: le spine europee (tipo C/F) non entrano nelle prese neozelandesi.`,
          `Un convertitore di tensione (trasformatore) modifica la tensione. Le serve solo se il Suo apparecchio non è progettato per la tensione neozelandese.`,
          `Guardi l'etichetta dell'apparecchio o del caricatore: Tourism New Zealand consiglia di verificare che vi sia indicato chiaramente che può funzionare in sicurezza fino a 240 volt.`,
          `In caso contrario, ad esempio per alcuni apparecchi destinati a Paesi con tensione più bassa come Stati Uniti, Canada o Giappone, Le serve anche un convertitore di tensione.`,
        ],
      },
      {
        note: `In molti bagni di hotel e motel c'è una presa a 110 V. È destinata soltanto ai rasoi elettrici (dimensionata per 20 watt): non vi colleghi nient'altro.`,
      },
      {
        p: `Gli apparecchi elettrici venduti in Nuova Zelanda devono essere progettati e marcati per la rete standard a ${F.voltage} ${F.frequency}.`,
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
        q: "Le spine europee vanno bene in Nuova Zelanda?",
        a: "No. Le spine europee (tipo C/F) richiedono un adattatore per le prese neozelandesi di tipo I.",
      },
      {
        q: "Una spina australiana funziona in Nuova Zelanda?",
        a: "Sì. Entrambi i Paesi usano la spina di tipo I.",
      },
    ],
  },

  /* ── Giorni festivi ── */
  {
    slug: "giorni-festivi",
    enSlug: "public-holidays",
    nav: "Giorni festivi 2026–2027",
    title: "Giorni festivi in Nuova Zelanda nel 2026 e nel 2027 (e quando chiudono i negozi)",
    description:
      "Festività ufficiali in Nuova Zelanda nel 2026 e nel 2027, gli Anniversary Day regionali e i tre giorni e mezzo in cui quasi tutti i negozi chiudono.",
    related: ["durata-del-soggiorno", "denaro-e-mance", "guidare-in-nuova-zelanda"],
    blocks: [
      {
        p: `Le date seguenti sono le festività pubblicate da Employment New Zealand. Se una festività cade nel fine settimana, viene spesso spostata al lunedì successivo («Mondayisation»).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Capodanno (New Year's Day) — giovedì 1 gennaio; giorno dopo Capodanno — venerdì 2 gennaio`,
          `Waitangi Day — venerdì 6 febbraio`,
          `Venerdì Santo — 3 aprile; Lunedì dell'Angelo — 6 aprile`,
          `Anzac Day — sabato 25 aprile (per la maggior parte dei lavoratori lunedì 27 aprile)`,
          `King's Birthday (compleanno del Re) — lunedì 1 giugno`,
          `Matariki — venerdì 10 luglio`,
          `Labour Day — lunedì 26 ottobre`,
          `Natale (Christmas Day) — venerdì 25 dicembre; Boxing Day — sabato 26 dicembre (per la maggior parte dei lavoratori lunedì 28 dicembre)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Capodanno — venerdì 1 gennaio; giorno dopo Capodanno — sabato 2 gennaio (lunedì 4 gennaio)`,
          `Waitangi Day — sabato 6 febbraio (lunedì 8 febbraio)`,
          `Venerdì Santo — 26 marzo; Lunedì dell'Angelo — 29 marzo`,
          `Anzac Day — domenica 25 aprile (lunedì 26 aprile)`,
          `King's Birthday — lunedì 7 giugno`,
          `Matariki — venerdì 25 giugno`,
          `Labour Day — lunedì 25 ottobre`,
          `Natale — sabato 25 dicembre (lunedì 27 dicembre); Boxing Day — domenica 26 dicembre (martedì 28 dicembre)`,
        ],
      },
      {
        note: `Nella tabella di Employment New Zealand per il 2027 l'Anzac Day è indicato come «Saturday 25 April». Il 25 aprile 2027 è però una domenica; il lunedì 26 aprile non lavorativo non ne è influenzato.`,
      },
      { h2: "Anniversary Day regionali" },
      {
        p: `Ogni regione ha inoltre il proprio anniversario (Anniversary Day), di solito il lunedì più vicino alla data storica. Alcuni esempi:`,
      },
      {
        ul: [
          `Wellington — lunedì 19 gennaio 2026 / lunedì 25 gennaio 2027`,
          `Auckland — lunedì 26 gennaio 2026 / lunedì 1 febbraio 2027`,
          `Otago — lunedì 23 marzo 2026 / lunedì 22 marzo 2027`,
          `Canterbury — venerdì 13 novembre 2026 / venerdì 12 novembre 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand avverte che l'elenco regionale può contenere errori e che l'amministrazione locale (council) è la fonte più affidabile.`,
      },
      { h2: "Quando chiudono quasi tutti i negozi" },
      {
        ul: [
          `Natale`,
          `Venerdì Santo`,
          `Domenica di Pasqua (non è una festività, ma i negozi chiudono; alcuni council consentono l'apertura a livello locale)`,
          `Anzac Day fino alle 13`,
        ],
      },
      {
        p: `In questi giorni alcuni esercizi possono comunque aprire, ad esempio quelli che vendono cibo e bevande o piatti pronti. Alcune località turistiche come Queenstown e Taupō hanno regole speciali.`,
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
        q: "Quando è Matariki?",
        a: "Venerdì 10 luglio 2026 e venerdì 25 giugno 2027.",
      },
      {
        q: "In Nuova Zelanda i negozi sono aperti a Natale?",
        a: "Quasi tutti i negozi devono restare chiusi a Natale, il Venerdì Santo, la Domenica di Pasqua e la mattina dell'Anzac Day. Ci sono eccezioni, ad esempio per cibo e bevande e in alcune località turistiche.",
      },
    ],
  },

  /* ── Emergenze ── */
  {
    slug: "emergenze-e-sicurezza",
    enSlug: "emergency-and-safety",
    nav: "Emergenze e sicurezza",
    title: `Numeri di emergenza in Nuova Zelanda: ${F.emergencyNumber}, ${F.policeNonEmergency} e sicurezza all'aperto`,
    description: `${F.emergencyNumber} per polizia, vigili del fuoco e ambulanza, ${F.policeNonEmergency} per la polizia nei casi non urgenti. Cosa fare in caso di terremoto, tsunami e prima di un'escursione.`,
    related: ["assistenza-sanitaria", "telefono-e-sim", "guidare-in-nuova-zelanda"],
    blocks: [
      { h2: "Numeri importanti" },
      {
        ul: [
          `${F.emergencyNumber} — polizia, vigili del fuoco o ambulanza. Gratuito, funziona anche dal cellulare senza credito. Anche il 112 da cellulare viene inoltrato al ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — polizia per i casi non urgenti, 24 ore su 24 (oppure segnalazione online).`,
          `${F.roadIncidentMobile} — incidenti stradali urgenti ma non pericolosi per la vita, gratuito da cellulare (non da rete fissa).`,
          `Healthline ${F.healthline} — consulenza sanitaria gratuita 24 ore su 24, con interpreti.`,
        ],
      },
      {
        p: `Se non è sicuro che si tratti di una vera emergenza ed è preoccupato, la polizia neozelandese consiglia di chiamare il ${F.emergencyNumber} e chiedere alla centrale operativa.`,
      },
      { h2: "Terremoto: Drop, Cover, Hold" },
      {
        p: `Tutta la Nuova Zelanda è a rischio sismico. Se c'è una scossa: si metta in ginocchio appoggiandosi sulle mani, protegga testa e collo (sotto un tavolo robusto, se ce n'è uno a pochi passi) e si tenga stretto finché la scossa non finisce. Non corra all'aperto e non si metta sotto lo stipite di una porta.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Qualsiasi tratto di costa può essere colpito. Se si trova vicino alla costa e un terremoto dura più di un minuto o rende difficile restare in piedi, si sposti subito su un'altura o il più possibile verso l'interno, se possibile a piedi o in bicicletta. Non aspetti un allerta ufficiale e non vada mai a guardare uno tsunami.`,
      },
      { h2: "Emergency Mobile Alert" },
      {
        p: `Le autorità possono inviare avvisi ai cellulari che si trovano in una zona colpita. Il messaggio arriva con un segnale acustico forte: interrompa ciò che sta facendo e segua le istruzioni. Non è necessaria alcuna registrazione. La maggior parte dei telefoni acquistati dopo il 2017 può ricevere gli avvisi.`,
      },
      { h2: "Prima di un'escursione" },
      {
        ul: [
          `Scelga un percorso adatto alla Sua forma fisica e alla Sua esperienza e controlli il meteo: in montagna cambia rapidamente.`,
          `Porti con sé abiti caldi e cibo in più.`,
          `Lasci i Suoi piani a una persona di fiducia, con un orario oltre il quale dare l'allarme se non è rientrato.`,
          `Porti con sé un modo per chiedere aiuto. La copertura mobile è discontinua; un radiofaro di localizzazione personale (Personal Locator Beacon, PLB) funziona anche dove i cellulari non arrivano. I PLB si possono noleggiare, tra l'altro presso diversi centri visitatori del Department of Conservation.`,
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
        q: "Qual è il numero di emergenza in Nuova Zelanda?",
        a: `Il ${F.emergencyNumber}. Vale per polizia, vigili del fuoco e ambulanza, è gratuito e funziona dal cellulare anche senza credito. Il 112 da cellulare viene inoltrato al ${F.emergencyNumber}.`,
      },
      {
        q: "Cosa devo fare se sento un forte terremoto in spiaggia?",
        a: "Drop, Cover, Hold finché la scossa non finisce, poi subito su un'altura o verso l'interno. Un terremoto lungo o forte è di per sé l'allerta tsunami.",
      },
    ],
  },

  /* ── Salute ── */
  {
    slug: "assistenza-sanitaria",
    enSlug: "healthcare-for-visitors",
    nav: "Salute e ACC",
    title: "Assistenza sanitaria in Nuova Zelanda per i visitatori: ACC, costi, assicurazione",
    description:
      "L'ACC può coprire gli infortuni dei visitatori, ma non le malattie. Accordi sanitari reciproci solo con Regno Unito e Australia, non con l'Italia.",
    related: ["emergenze-e-sicurezza", "telefono-e-sim", "durata-del-soggiorno"],
    blocks: [
      {
        p: `Il sistema sanitario pubblico neozelandese non è gratuito per la maggior parte dei visitatori. Quanto paga dipende da due questioni distinte: se ha subito un infortunio a causa di un incidente e se ha diritto all'assistenza finanziata con fondi pubblici.`,
      },
      { h2: "Incidenti: l'ACC" },
      {
        p: `La Nuova Zelanda ha un'assicurazione contro gli infortuni senza accertamento della colpa, gestita dalla Accident Compensation Corporation (ACC). Può coprire la cura degli infortuni a prescindere dallo status di residenza, quindi anche per i visitatori. Se presentare una domanda lo decide il medico o l'ospedale; Lei compila il modulo durante il trattamento e l'ACC deve accettare la domanda prima di pagare.`,
      },
      {
        note: `L'ACC copre gli infortuni dovuti a incidenti. Non è un'assicurazione malattia: una malattia non è un incidente e, anche per gli infortuni, l'ACC non copre tutto. Secondo il governo, potrebbe dover sostenere una parte dei costi.`,
      },
      { h2: "Malattia: di norma paga Lei" },
      {
        p: `I visitatori senza diritto all'assistenza finanziata con fondi pubblici possono comunque usare i servizi pubblici, ma normalmente devono pagarli. Gli studi dei medici di base (GP) sono imprese private, fissano autonomamente le tariffe e ai pazienti non iscritti applicano di solito una tariffa più alta («casual rate»). Possono iscriversi solo le persone che hanno diritto all'assistenza finanziata con fondi pubblici. Chieda il prezzo prima della visita.`,
      },
      { h2: "Accordi solo con Regno Unito e Australia" },
      {
        ul: [
          `Regno Unito: i cittadini britannici con residenza abituale nel Regno Unito ricevono cure tempestive per disturbi insorti o aggravatisi dopo l'arrivo, alle stesse condizioni dei neozelandesi. Non sono inclusi i residenti permanenti nel Regno Unito senza cittadinanza britannica.`,
          `Australia: gli australiani in visita temporanea ricevono le cure immediatamente necessarie, compresi ricovero ospedaliero e farmaci sovvenzionati, ma non visite sovvenzionate dal medico di base né il trasporto gratuito in ambulanza.`,
          `Con nessun altro Paese esiste un accordo, nemmeno con l'Italia.`,
        ],
      },
      {
        p: `Health New Zealand precisa che nessuno dei due accordi copre tutto e che dal 1 dicembre 2026 cambia chi ha diritto ai servizi sanitari finanziati con fondi pubblici.`,
      },
      { h2: "Assicurazione di viaggio" },
      {
        p: `Il governo neozelandese raccomanda vivamente ai visitatori un'assicurazione di viaggio completa con piena copertura sanitaria, soprattutto se non si ha diritto all'assistenza finanziata con fondi pubblici. Poiché non esiste un accordo con l'Italia, questo riguarda direttamente chi viaggia con passaporto italiano.`,
      },
      { h2: "Come ottenere aiuto" },
      {
        ul: [
          `Emergenza: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — consulenza gratuita 24 ore su 24, con interpreti disponibili. Può anche indicarLe un medico di base di turno o una farmacia.`,
          `Gli interventi dell'ambulanza sono gratuiti nella regione di Wellington; altrove St John addebita un costo per alcuni interventi.`,
          `Nei centri più grandi ci sono farmacie di turno.`,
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
        q: "L'ACC paga anche per i turisti?",
        a: "L'ACC può coprire la cura degli infortuni a prescindere dallo status di residenza, una volta che ha accettato la domanda. Non copre le malattie e una parte dei costi potrebbe restare a Suo carico.",
      },
      {
        q: "Le cure sono gratuite per i visitatori italiani?",
        a: "No. La Nuova Zelanda ha accordi sanitari reciproci solo con il Regno Unito e l'Australia. Gli altri visitatori di norma pagano di tasca propria: per questo il governo raccomanda un'assicurazione di viaggio con piena copertura sanitaria.",
      },
    ],
  },

  /* ── Guida ── */
  {
    slug: "guidare-in-nuova-zelanda",
    enSlug: "driving-in-new-zealand",
    nav: "Guidare in Nuova Zelanda",
    title: "Guidare in Nuova Zelanda con la patente straniera: cosa serve ai visitatori",
    description:
      "Guida a sinistra, patente sempre con sé e, se non è in inglese, traduzione approvata o IDP. Limiti alcolemici e la modifica di novembre 2026.",
    related: ["emergenze-e-sicurezza", "durata-del-soggiorno", "fumo-e-alcol", "telefono-e-sim"],
    blocks: [
      {
        p: `I visitatori possono guidare in Nuova Zelanda con la propria patente straniera, purché sia in corso di validità e non Le sia stata revocata o sospesa la patente in Nuova Zelanda. La NZeTA non c'entra: non sostituisce la patente e non la limita.`,
      },
      { h2: "Per quanto tempo vale una patente straniera" },
      {
        ul: [
          `Fino al 31 ottobre 2026: con una patente straniera per autovetture fino a 18 mesi dall'ultimo ingresso, con patente per moto o camion 12 mesi.`,
          `Dal 1 novembre 2026: per le patenti per autovetture il termine scende a 12 mesi dal giorno dell'ultimo ingresso.`,
          `Se è entrato tra il 1 novembre 2024 e il 31 ottobre 2026, per Lei continua a valere il termine di 18 mesi.`,
        ],
      },
      {
        p: `Con un passaporto italiano può restare come visitatore fino a ${F.stayMonths} mesi per ingresso (i ${F.stayUkMonths} mesi valgono solo per i passaporti britannici). Questi termini contano quindi solo se resta molto più a lungo con un altro visto.`,
      },
      { h2: "Se la Sua patente non è in inglese" },
      {
        p: `In tal caso Le serve anche una traduzione inglese accurata o un permesso internazionale di guida (IDP), e sempre la patente originale. La traduzione deve provenire da un servizio di traduzione autorizzato dalla NZ Transport Agency (NZTA), da un'ambasciata, un consolato o un'alta commissione, oppure dall'autorità che ha rilasciato la patente. Un IDP rilasciato in base a una convenzione delle Nazioni Unite sulla circolazione stradale è accettato come traduzione; per le patenti per autovetture può essere valido o scaduto da non più di sei mesi.`,
      },
      {
        note: `Le autorità neozelandesi non indicano espressamente se una patente italiana conti come «in inglese». La regola dice soltanto: se non è in inglese, servono una traduzione riconosciuta o un IDP insieme all'originale. Se intende noleggiare un'auto, la NZTA consiglia di verificare con il noleggiatore, prima di firmare il contratto, che la Sua patente sia adatta al veicolo desiderato. Età minima e altre condizioni le stabilisce ogni società.`,
      },
      { h2: "Regole che spesso sorprendono i visitatori" },
      {
        ul: [
          `Si guida a sinistra, e a ogni incrocio e quando si immette in una strada si tiene la sinistra.`,
          `Allo stop ci si ferma completamente e si dà la precedenza a tutto il traffico. Nelle rotatorie si circola in senso orario e si dà la precedenza a chi proviene da destra.`,
          `Sui ponti a una corsia, la piccola freccia rossa sul cartello indica quale direzione deve attendere.`,
          `Una linea gialla continua dal Suo lato della linea di mezzeria indica il divieto di sorpasso.`,
          `Tutti gli occupanti devono allacciare la cintura; i bambini sotto i 7 anni devono usare un seggiolino omologato.`,
          `È vietato usare il telefono tenendolo in mano durante la guida: NZ$150 di multa e 20 punti di penalità.`,
          `I limiti di velocità sono in km/h e indicati dai cartelli. I veicoli oltre 3.500 kg o con rimorchio (anche roulotte) non possono superare i 90 km/h, anche dove il limite è 100.`,
        ],
      },
      { h2: "Alcol, droghe ed eccesso di velocità" },
      {
        ul: [
          `Conducenti dai 20 anni in su: limite di 250 microgrammi di alcol per litro di aria espirata (50 mg per 100 ml di sangue).`,
          `Conducenti sotto i 20 anni: il limite è zero.`,
          `La polizia può effettuare in qualsiasi momento test dell'etilometro e test salivari per le droghe.`,
          `Le multe per eccesso di velocità vanno da NZ$30 (meno di 10 km/h oltre il limite) a NZ$630 (fino a 50 km/h oltre il limite); oltre i 40 km/h è prevista anche la sospensione della patente per 28 giorni.`,
        ],
      },
      {
        p: `Se la polizia vuole fermarLa, La segue con luci rosse e blu e sirena. Accosti in sicurezza il prima possibile e attenda in auto. Gli incidenti stradali urgenti ma non pericolosi per la vita si segnalano da cellulare al ${F.roadIncidentMobile}.`,
      },
      {
        note: `La NZTA pubblica in molte lingue il suo opuscolo «Driving in New Zealand» per i visitatori e mette online il New Zealand Road Code completo.`,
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
        q: "Posso guidare in Nuova Zelanda con la mia patente italiana?",
        a: "Sì, se è in corso di validità. Se non è in inglese, porti con sé una traduzione inglese riconosciuta o un permesso internazionale di guida insieme alla patente originale.",
      },
      {
        q: "Qual è il limite alcolemico in Nuova Zelanda?",
        a: "250 microgrammi per litro di aria espirata (50 mg per 100 ml di sangue) per i conducenti dai 20 anni in su, zero per i conducenti sotto i 20 anni.",
      },
      {
        q: "Da che parte si guida?",
        a: "A sinistra. A ogni incrocio e quando si immette in una strada tenga la sinistra.",
      },
    ],
  },

  /* ── Fumo e alcol ── */
  {
    slug: "fumo-e-alcol",
    enSlug: "smoking-and-alcohol",
    nav: "Fumo, svapo e alcol",
    title: "Fumo, svapo e alcol in Nuova Zelanda: le regole",
    description:
      "Alcol, tabacco e vape dai 18 anni; per i visitatori il documento valido è il passaporto. Divieto di fumo all'interno dei locali e divieti locali di alcol.",
    related: ["guidare-in-nuova-zelanda", "giorni-festivi", "dichiarazione-di-arrivo"],
    blocks: [
      { h2: "Acquistare alcol: dai 18 anni, con il passaporto" },
      {
        p: `L'età minima legale per l'acquisto è di 18 anni. Chi dimostra 25 anni o meno può dover presentare un documento che attesti l'età. Sono accettati soltanto il passaporto, la patente neozelandese o la Kiwi Access Card. Una patente straniera non è nell'elenco: porti quindi con sé il passaporto se intende bere qualcosa.`,
      },
      {
        ul: [
          `Bar, pub e club devono chiudere al più tardi alle 4; supermercati e negozi di alcolici vendono alcol dalle 7 alle 23 (i council possono stabilire orari diversi).`,
          `Le persone ubriache non possono essere servite né ammesse nei locali con licenza.`,
          `Chi usa un documento falso per dimostrare l'età rischia una multa di NZ$250.`,
          `Ai minori di 18 anni l'alcol può essere dato solo dai genitori o tutori, o con il loro esplicito consenso.`,
        ],
      },
      { h2: "Zone di divieto di alcol" },
      {
        p: `Nella maggior parte delle città vigono divieti di consumo di alcol in determinati luoghi pubblici, ad esempio in centro o intorno agli stadi. Chi beve lì o ha con sé un contenitore aperto rischia una multa di NZ$250 o l'arresto, e una zona di divieto può comprendere anche i parcheggi, non solo strade e parchi. Anche bere sui mezzi pubblici, taxi compresi, può comportare una multa.`,
      },
      {
        p: `Ogni council stabilisce autonomamente zone e orari. A Hamilton, ad esempio, bere in pubblico è vietato in centro 24 ore su 24 e in tutti gli altri luoghi pubblici dalle 22 alle 6. Consulti il sito del council della città in cui si trova.`,
      },
      { h2: "Fumo e svapo" },
      {
        ul: [
          `Fumare e svapare è sempre vietato all'interno dei luoghi di lavoro, dei locali con licenza e di alcuni spazi pubblici chiusi: bar, ristoranti, caffè, casinò e club sono senza fumo al chiuso dal 2004.`,
          `Entrambi sono vietati in tutta l'area di scuole e asili, al chiuso e all'aperto.`,
          `È vietato fumare e svapare in auto con bambini a bordo.`,
          `Molti council hanno parchi, aree giochi o eventi senza fumo.`,
          `Tabacco e prodotti da svapo si possono acquistare solo dai 18 anni.`,
        ],
      },
      {
        p: `Dal 17 giugno 2025 i vape usa e getta non possono più essere venduti. La legge sulla «generazione senza fumo», che avrebbe vietato la vendita di tabacco a tutti i nati da un certo anno in poi, non è mai entrata in vigore; è stata abrogata nel 2024 e l'età minima resta quindi di 18 anni.`,
      },
      { h2: "Cosa può portare con sé" },
      {
        p: `I viaggiatori dai ${F.customsAlcoholAgeMin} anni possono importare in franchigia fino a ${F.customsWineBeerLitres} litri di vino o birra, ${F.customsSpiritsBottles} bottiglie di superalcolici o liquori (ciascuna fino a 1,125 litri) e ${F.customsCigarettes} sigarette o 50 g di prodotti del tabacco. Le quantità superiori vanno dichiarate.`,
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
        q: "A che età si può acquistare alcol in Nuova Zelanda?",
        a: "L'età minima legale per l'acquisto è di 18 anni. Ai minori di 18 anni l'alcol può essere dato solo dai genitori o tutori, o da altri con il loro consenso.",
      },
      {
        q: "Posso usare la mia patente italiana come documento al bar?",
        a: "No. Come prova dell'età valgono soltanto il passaporto, la patente neozelandese o la Kiwi Access Card.",
      },
      {
        q: "Posso fumare sulla terrazza del ristorante?",
        a: "La legge vieta di fumare e svapare al chiuso. All'aperto è consentito per legge, ma il locale può vietarlo anche lì e alcuni council hanno aree esterne senza fumo.",
      },
    ],
  },

  /* ── Aggiunte del 2026-11-15 (inglese major-airports / public-transport, verificate il 15 novembre 2026).
        Come nella versione inglese, non indicare servizi dell'aeroporto di Auckland, SkyBus,
        tariffe AirportLink né importi delle tariffe di Christchurch e Queenstown (non verificati). ── */
  {
    slug: "aeroporti-nuova-zelanda",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Aeroporti internazionali",
    title: "Gli aeroporti internazionali della Nuova Zelanda: Auckland, Wellington, Christchurch e Queenstown",
    description:
      "I quattro aeroporti con gli eGate della dogana, cosa succede all'arrivo e come raggiungere la città da ciascun aeroporto con i mezzi pubblici.",
    related: ["trasporti-pubblici", "egate-nuova-zelanda", "dichiarazione-di-arrivo", "biosicurezza"],
    blocks: [
      {
        p: `New Zealand Customs gestisce eGate in quattro aeroporti — Auckland, Wellington, Christchurch e Queenstown — sia per i viaggiatori in arrivo sia per quelli in partenza. Di questi quattro, solo Auckland gestisce passeggeri in transito.`,
      },
      { h2: "All'arrivo" },
      {
        ul: [
          `Compili la New Zealand Traveller Declaration (NZTD) prima di arrivare al controllo passaporti. Secondo la dogana viene verificata automaticamente quando scansiona il passaporto all'eGate o quando un agente di frontiera controlla il Suo passaporto; non deve stampare nulla.`,
          `La dogana avverte che controllo doganale, ritiro bagagli e controllo di biosicurezza possono richiedere più tempo del solito e che le code sono frequenti.`,
          `Tutti gli arrivi internazionali sono sottoposti a una valutazione del rischio di biosicurezza.`,
        ],
      },
      { h2: "Gli eGate saranno sostituiti entro settembre 2027" },
      {
        p: `La dogana sta sostituendo gli eGate in tutto il Paese entro settembre 2027 e avverte che ciò può comportare tempi di attesa più lunghi del solito. Chi parte dalla Nuova Zelanda in questo periodo deve, secondo la dogana, prevedere assolutamente tempo in più per la partenza e le formalità doganali.`,
      },
      { h2: "Auckland" },
      {
        p: `L'Auckland International Airport è l'unico aeroporto attraverso cui si può transitare in Nuova Zelanda, e i passeggeri in transito devono restare nell'area transiti. I trasporti pubblici tra aeroporto e città sono gestiti da Auckland Transport: l'autobus arancione AirportLink parte dalla fermata A al terminal internazionale e dalla fermata B al terminal nazionale. Percorsi e modalità di pagamento sono spiegati nella nostra pagina sui trasporti pubblici.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `L'Airport Express collega sette giorni su sette l'aeroporto di Wellington con la stazione centrale (Wellington Railway Station).`,
          `Il viaggio dura circa 25–35 minuti, a seconda del traffico.`,
          `Esca dal terminal al piano terra dalla porta E e segua le indicazioni per l'Airport Express.`,
          `Secondo il Wellington Airport, può acquistare le carte Snapper per NZ$10 o ricaricarle presso il chiosco Snapper al piano terra, vicino alla porta E (accanto agli arrivi internazionali).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Gli autobus partono dall'estremità nord degli arrivi internazionali, accanto al Novotel (uscita dalla porta 9).`,
          `La linea 3 va dall'aeroporto a Sumner passando per Avonhead e il centro città. Il Christchurch Airport la descrive come un collegamento regolare ogni 10 minuti nei giorni feriali e ogni 15 minuti nel fine settimana.`,
          `La linea 29 va dall'aeroporto in città passando per Fendalton, ogni 30 minuti sette giorni su sette.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Con un arrivo internazionale passa prima il controllo passaporti e poi ritira i bagagli.`,
          `Le fermate degli autobus pubblici si trovano davanti al terminal e sono ben segnalate; gli autobus passano circa ogni 15 minuti vicino alle aree arrivi e partenze.`,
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
    slug: "trasporti-pubblici",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Trasporti pubblici",
    title: "Trasporti pubblici in Nuova Zelanda: Auckland, Wellington, Christchurch e Queenstown",
    description:
      "Come i visitatori pagano autobus e treni in ogni città, collegamenti con l'aeroporto, tetti tariffari e il traghetto Interislander, secondo quanto indicato dalle aziende di trasporto.",
    related: ["aeroporti-nuova-zelanda", "guidare-in-nuova-zelanda", "denaro-e-mance", "telefono-e-sim"],
    blocks: [
      {
        p: `Ogni regione gestisce i propri trasporti pubblici con la propria carta. In diverse città si può pagare contactless con la carta bancaria, ma le regole cambiano da luogo a luogo. Di seguito trova quanto indicato dai singoli gestori.`,
      },
      { h2: "Auckland: dall'aeroporto alla città" },
      {
        ul: [
          `L'autobus arancione AirportLink collega l'aeroporto di Auckland con la Puhinui Station e la Manukau Bus Station.`,
          `Dalla Puhinui Station parte ogni 10 minuti dalle 4:30 alle 0:40, sette giorni su sette.`,
          `Dalla Puhinui Station al terminal internazionale servono da 18 a 20 minuti, al terminal nazionale da 13 a 17 minuti.`,
          `A Puhinui i treni della East West Line e della South City Line portano a Karanga-a-Hape, Te Waihorotiu e Waitematā.`,
          `In alternativa, la linea 38 collega l'aeroporto e Onehunga passando per il Māngere Town Centre; da Onehunga all'aeroporto servono da 30 a 35 minuti.`,
          `Se i treni non circolano per lavori, prenda un autobus sostitutivo per Puhinui.`,
        ],
      },
      { h2: "Auckland: pagare" },
      {
        p: `Auckland Transport accetta la carta AT HOP, carte di debito o di credito contactless (Visa, Mastercard, American Express, UnionPay) oppure uno smartphone o uno smartwatch.`,
      },
      {
        ul: [
          `Una carta AT HOP costa NZ$5 se acquistata di persona (con una ricarica minima di NZ$1 all'acquisto) oppure NZ$25 al distributore automatico, compresi NZ$20 di credito. È in vendita al terminal nazionale e a quello internazionale dell'aeroporto di Auckland.`,
          `I pagamenti contactless sono addebitati alla tariffa HOP per adulti.`,
          `Ogni persona deve fare check-in e check-out con la propria carta contactless o il proprio dispositivo; con il contactless non si può pagare per altri.`,
          `Con la carta AT HOP paga al massimo NZ$50 in 7 giorni. Con il pagamento contactless questo tetto settimanale non esiste; c'è invece un tetto giornaliero di NZ$20.`,
          `In caso di cambio, deve rifare il check-in entro 30 minuti dal check-out e concludere il viaggio entro 4 ore.`,
          `Fullers360 per Waiheke e i traghetti turistici sono esclusi dal pagamento contactless.`,
          `I biglietti cartacei esistono solo per treni e traghetti, non per gli autobus.`,
          `Se in un giorno i Suoi viaggi contactless superano NZ$35, sull'estratto conto possono comparire come 2 addebiti.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `L'Airport Express (AX) di Metlink circola sette giorni su sette ogni 10–20 minuti, salvo le prime corse del mattino e della sera.`,
          `Dalla stazione di Wellington all'aeroporto servono circa 25–35 minuti.`,
          `Si paga a bordo con Snapper, in contanti o contactless.`,
          `Adulti: NZ$12,00 in contanti o contactless, NZ$9,23 con la carta Snapper. Bambini: NZ$6,00 in contanti o contactless, NZ$4,62 con la carta Snapper.`,
          `L'Airport Express ha un proprio sistema contactless: alla salita avvicini una volta la carta al terminale nella parte anteriore dell'autobus; non deve fare check-out.`,
          `Gli sconti fuori dalle ore di punta e i cambi gratuiti non valgono per l'Airport Express.`,
          `Con una carta Snapper possono fare check-in fino a 5 persone.`,
        ],
      },
      {
        p: `Metlink precisa che le tessere straniere equivalenti alla SuperGold Card non danno diritto a viaggi gratuiti fuori dalle ore di punta.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Autobus e traghetti Metro di Christchurch, Selwyn e Waimakariri usano Motu Move per pagamenti e biglietti.`,
          `Si può pagare contactless con carta di credito o di debito, anche con Apple Pay e Google Pay, ma solo per una persona per carta o dispositivo.`,
          `Se non si trova a Christchurch, può ordinare le carte Motu Move online a NZ$10 l'una, con una ricarica minima di NZ$5.`,
          `Tutti i metodi di pagamento Motu Move prevedono tetti tariffari e fino a due cambi gratuiti entro 2 ore.`,
        ],
      },
      {
        note: `Secondo il Christchurch Airport, le Metrocard e i contanti sono ancora accettati sugli autobus Metro, ma saranno aboliti il 23 novembre 2026. Da quella data non potrà più pagare i viaggi Metro con la Metrocard o in contanti.`,
      },
      { h2: "Queenstown: Orbus e la Bee Card" },
      {
        ul: [
          `La rete Orbus è gestita dall'Otago Regional Council.`,
          `Una Bee Card registrata offre le tariffe più convenienti; a bordo si accettano anche i contanti.`,
          `Per le carte non registrate si applica la tariffa per adulti.`,
          `Può ottenere una Bee Card online, nel negozio PaperPlus all'interno del terminal aeroportuale oppure, in orario d'ufficio, presso la sede dell'Otago Regional Council a Frankton.`,
          `Chi cambia mezzo entro 45 minuti con la stessa Bee Card ha un cambio gratuito.`,
        ],
      },
      { h2: "Tra le isole e in treno" },
      {
        p: `Great Journeys New Zealand di KiwiRail gestisce il traghetto Interislander sullo Stretto di Cook tra Wellington e Picton (una traversata di 93 chilometri che dura tre ore e mezza) e tre linee ferroviarie: il Northern Explorer (Auckland–Wellington), il TranzAlpine (Christchurch–Greymouth) e il Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Tariffe, orari e variazioni sono pubblicati da ciascun gestore. Per il giorno del Suo viaggio verifichi la pagina del gestore interessato.`,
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

export const IT_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
