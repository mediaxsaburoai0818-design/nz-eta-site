import { FACTS as F, type LangContent } from "./_schema";
import { IT_PRACTICAL } from "./it-practical";

/* F.decisionTypical（"72 hours"）のイタリア語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 ore"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * イタリア語（/it/）。読者＝イタリアのパスポート保持者（サンマリノ・バチカン・スイスも対象国として言及）。
 *
 * ⚠️ イタリアはビザ免除の対象（条件なし）なので、NZeTAで足りる（ビザは不要）。
 *    サンマリノ・バチカン市国・スイスも同じく条件なしで対象。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ イタリア旅券は eGate 対象。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const it: LangContent = {
  code: "it",
  htmlLang: "it",
  label: "Italiano",
  audience: "Viaggiatori con passaporto italiano (e di San Marino, Città del Vaticano o Svizzera)",
  siteName: "Guida NZeTA",
  tagline: "L’autorizzazione di viaggio per la Nuova Zelanda, spiegata passo per passo",
  homeTitle: `NZeTA per chi ha il passaporto italiano: ${F.totalApp} in totale, valida ${F.validYears} anni`,
  homeDescription: `Guida in italiano alla NZeTA: diritti di richiesta ${F.feeApp} più la tassa IVL di ${F.ivl}, per un totale di ${F.totalApp}. Valida ${F.validYears} anni, soggiorni fino a ${F.stayMonths} mesi per ingresso.`,
  homeLead: `Con un passaporto italiano non Le serve un visto per la Nuova Zelanda, ma una NZeTA. L’Italia figura senza condizioni nell’elenco ufficiale dei Paesi esenti dal visto. La NZeTA costa ${F.feeApp} tramite l’app ufficiale, a cui si aggiunge la tassa di ${F.ivl}: in totale ${F.totalApp}. L’esito arriva di norma entro ${DECISION}.`,
  officialLinkLabel: "Presentare la richiesta sul sito ufficiale neozelandese",
  sticky: {
    title: `Richiedere la NZeTA — ${F.totalApp} tassa inclusa`,
    sub: "App e sito ufficiali di Immigration New Zealand · guida indipendente",
    button: "Richiedi ora",
  },
  disclaimer:
    "Questo sito è una guida indipendente. Non facciamo parte del governo neozelandese, non gestiamo richieste e non riscuotiamo alcun importo.",
  ui: {
    updated: "Aggiornato il",
    pages: "Tutti gli argomenti",
    backToTop: "Torna su",
    languages: "Lingua",
    years: "anni di validità",
    monthsPerEntry: "mesi per ingresso",
    decision: "Esito di norma entro",
    faq: "Domande frequenti",
  },
  pages: [
    {
      slug: "cos-e-la-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Che cos’è la NZeTA",
      title: "Che cos’è la NZeTA? Un’autorizzazione di viaggio, non un visto",
      description:
        "La NZeTA è un’autorizzazione preventiva per i passaporti esenti dal visto. Che cosa copre, chi deve richiederla e che cosa invece non è.",
      blocks: [
        {
          p: `La New Zealand Electronic Travel Authority (NZeTA) è un’autorizzazione da ottenere prima della partenza. Riguarda chi viaggia con il passaporto di un Paese esente dal visto — come l’Italia —, i passeggeri delle navi da crociera e chi transita per Auckland.`,
        },
        {
          p: `L’Italia figura senza condizioni particolari nell’elenco dei Paesi e territori esenti dal visto pubblicato da Immigration New Zealand. Lo stesso vale per San Marino, la Città del Vaticano e la Svizzera. Chi invece viaggia con il passaporto di un Paese non presente nell’elenco deve richiedere un visto per visitatori: conta la cittadinanza indicata sul passaporto, non il Paese di residenza.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Non è un visto" },
        {
          p: `È il punto più importante. La NZeTA Le consente di imbarcarsi e di presentarsi al controllo all’arrivo. L’ingresso nel Paese lo decidono le autorità di frontiera neozelandesi, non la NZeTA.`,
        },
        {
          ul: [
            `È collegata elettronicamente al passaporto: non c’è nulla da stampare.`,
            `È valida ${F.validYears} anni e consente più ingressi.`,
            `Permette soggiorni fino a ${F.stayMonths} mesi per ingresso.`,
          ],
        },
        {
          note: `Il soggiorno di sei mesi vale solo per i passaporti britannici. Con un passaporto italiano il limite è di ${F.stayMonths} mesi, anche se alcuni riepiloghi in rete affermano il contrario.`,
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
      slug: "costo",
      enSlug: "cost",
      nav: "Costo",
      title: `Quanto costa la NZeTA? ${F.totalApp}, in due parti`,
      description: `I diritti di richiesta ammontano a ${F.feeApp} nell’app ufficiale (${F.feeWeb} dal browser). A questi si aggiunge la tassa IVL di ${F.ivl}.`,
      blocks: [
        {
          p: `Il prezzo viene spesso riportato in modo errato, perché si compone di due voci e cambia a seconda del canale con cui si presenta la richiesta.`,
        },
        { h2: "Le due voci di costo" },
        {
          ul: [
            `Diritti di richiesta: ${F.feeApp} tramite l’app ufficiale, ${F.feeWeb} tramite il sito web.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Totale: ${F.totalApp} tramite l’app, ${F.totalWeb} tramite il sito web.`,
          ],
        },
        { h2: "Perché altri siti chiedono di più" },
        {
          p: `Gli intermediari commerciali compilano lo stesso modulo e aggiungono una commissione di servizio. Non decidono sulla richiesta e non possono accelerarla. In entrambi i casi l’esito dipende dalla stessa autorità.`,
        },
        {
          note: `L’app costa meno della richiesta dal browser. Non si tratta di uno sconto offerto da un’agenzia, ma della differenza di prezzo ufficiale.`,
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
      slug: "durata-del-soggiorno",
      enSlug: "length-of-stay",
      nav: "Durata del soggiorno",
      title: `Quanto si può restare con la NZeTA? ${F.stayMonths} mesi`,
      description: `Con un passaporto italiano può restare fino a ${F.stayMonths} mesi per ingresso, e al massimo ${F.stayMaxInTwelveMonths} mesi nell’arco di 12 mesi.`,
      blocks: [
        {
          p: `Per ogni ingresso può soggiornare fino a ${F.stayMonths} mesi. Esiste però un secondo limite, che molti viaggiatori trascurano.`,
        },
        { h2: `Al massimo ${F.stayMaxInTwelveMonths} mesi in 12 mesi` },
        {
          p: `La Nuova Zelanda calcola a ritroso a partire dalla data di partenza prevista. In quel periodo di 12 mesi non deve aver trascorso nel Paese più di ${F.stayMaxInTwelveMonths} mesi in totale. Uscire e rientrare più volte non permette di aggirare questo limite.`,
        },
        { h2: "Che cosa possono chiedere inoltre le autorità di frontiera" },
        {
          ul: [
            `Un passaporto ancora valido per almeno ${F.passportValidityMonths} mesi dopo la data di partenza.`,
            `La prova di un biglietto di ritorno o di prosecuzione del viaggio.`,
            `Mezzi di sostentamento: circa ${F.fundsPerMonth} al mese, oppure ${F.fundsPerMonthPrepaid} se l’alloggio è già pagato.`,
          ],
        },
        {
          note: `La validità del passaporto si calcola dalla data di partenza prevista, non dalla data di arrivo.`,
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
      slug: "lavoro-e-studio",
      enSlug: "work-and-study",
      nav: "Lavoro e studio",
      title: `Si può lavorare con la NZeTA? No — studiare fino a ${F.studyMonthsInTwelveMonths} mesi, sì`,
      description: `Un soggiorno come visitatore consente corsi fino a ${F.studyMonthsInTwelveMonths} mesi. Lavorare non è consentito, e il concetto di lavoro è più ampio di quanto molti pensino.`,
      blocks: [
        {
          p: `La NZeTA La fa entrare nel Paese come visitatore. Sono le condizioni del soggiorno da visitatore a stabilire che cosa può fare sul posto, e sono restrittive.`,
        },
        { h2: "Lavorare non è consentito" },
        {
          p: `Ciò vale anche se l’attività è breve, sembra non retribuita o è pagata da un datore di lavoro con sede fuori dalla Nuova Zelanda. Se il guadagno fa parte dello scopo del viaggio, serve un visto di lavoro.`,
        },
        { h2: `Studiare fino a ${F.studyMonthsInTwelveMonths} mesi` },
        {
          p: `I corsi brevi sono possibili. Il limite è di ${F.studyMonthsInTwelveMonths} mesi di studio nell’arco di 12 mesi. Per programmi più lunghi è necessario un visto per studenti; un’iscrizione già confermata non cambia le cose.`,
        },
        {
          ul: [
            `Partecipare a una conferenza di solito non pone problemi; intervenirvi dietro compenso, sì.`,
            `Il volontariato può essere considerato lavoro se sostituisce un posto retribuito.`,
            `Lavorare da remoto per un datore di lavoro estero non è automaticamente privo di rischi.`,
          ],
        },
        {
          note: `In caso di dubbio, chieda informazioni a Immigration New Zealand prima della partenza. Un respingimento alla frontiera costa molto più della domanda.`,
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
      slug: "richiesta-nzeta",
      enSlug: "how-to-apply",
      nav: "Come richiederla",
      title: "Come richiedere la NZeTA — e dove",
      description: `La richiesta si presenta tramite l’app o il sito ufficiali della Nuova Zelanda. L’esito arriva di norma entro ${DECISION}.`,
      blocks: [
        {
          p: `Le vie ufficiali sono esattamente due: l’app di Immigration New Zealand e il suo sito web. Tutto il resto passa per un intermediario.`,
        },
        {
          p: `I passaporti italiani figurano senza condizioni nell’elenco dei Paesi esenti dal visto, quindi chi li possiede può richiedere direttamente la NZeTA. Se viaggia con il passaporto di un altro Paese, verifichi prima che sia presente nell’elenco; in caso contrario occorre richiedere un visto per visitatori.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Che cosa tenere a portata di mano" },
        {
          ul: [
            `Il passaporto con cui viaggerà effettivamente.`,
            `Un mezzo di pagamento per ${F.totalApp} (app) o ${F.totalWeb} (sito web).`,
            `Un indirizzo e-mail che possa consultare anche durante il viaggio.`,
          ],
        },
        { h2: "Quando presentare la richiesta" },
        {
          p: `L’esito arriva di norma entro ${DECISION}, ma può richiedere più tempo. Non presenti la richiesta il giorno della partenza: le compagnie aeree verificano lo stato dell’autorizzazione al check-in.`,
        },
        {
          note: `Inserisca nome, numero di passaporto e data di nascita esattamente come compaiono sul passaporto. Le discrepanze sono la causa più frequente di problemi all’imbarco.`,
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
      slug: "dichiarazione-di-arrivo",
      enSlug: "traveller-declaration",
      nav: "Dichiarazione di arrivo",
      title: "La New Zealand Traveller Declaration: obbligatoria, gratuita, digitale",
      description: `Oltre alla NZeTA, tutti i viaggiatori devono compilare una dichiarazione di arrivo. È gratuita e si può compilare a partire da ${F.nztdHoursBefore} ore prima della partenza.`,
      blocks: [
        {
          p: `La NZeTA non è l’unico documento. Prima dell’arrivo tutti i viaggiatori devono compilare la New Zealand Traveller Declaration (NZTD), bambini compresi.`,
        },
        { h2: "Gratuita e distinta dalla NZeTA" },
        {
          p: `La dichiarazione è gratuita. Si può compilare a partire da ${F.nztdHoursBefore} ore prima della partenza e sostituisce la vecchia scheda cartacea.`,
        },
        { h2: "Perché è importante" },
        {
          p: `Nella dichiarazione indica, tra l’altro, gli alimenti e i prodotti di origine vegetale o animale che porta con sé. Dichiarazioni inesatte od omesse sono sanzionate in base alle norme di biosicurezza: un’infrazione costa immediatamente ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Compili la dichiarazione prima del volo, non a bordo. Senza connessione diventa inutilmente stressante.`,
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
      slug: "biosicurezza",
      enSlug: "biosecurity",
      nav: "Biosicurezza",
      title: `Biosicurezza in Nuova Zelanda: ${F.biosecurityInstantFine} subito in caso di dichiarazione errata`,
      description: `La Nuova Zelanda controlla in modo rigoroso alimenti e prodotti naturali. Un oggetto non dichiarato costa ${F.biosecurityInstantFine}, anche senza intenzione.`,
      blocks: [
        {
          p: `La Nuova Zelanda è un arcipelago la cui agricoltura dipende dall’assenza di determinati organismi nocivi. I controlli all’arrivo sono quindi severi, e vengono applicati.`,
        },
        { h2: "La sanzione è immediata" },
        {
          ul: [
            `Merci a rischio non dichiarate: sanzione immediata di ${F.biosecurityInstantFine}.`,
            `Casi più gravi: fino a ${F.biosecurityMaxFine} o fino a ${F.biosecurityMaxPrisonYears} anni di reclusione.`,
            `La svista non protegge: conta soltanto se l’oggetto è stato dichiarato o no.`,
          ],
        },
        { h2: "Che cosa crea problemi con regolarità" },
        {
          p: `Frutta presa in aereo, frutta secca e a guscio nel bagaglio a mano, miele, salumi, scarponi da trekking con residui di terra, souvenir in legno. Nel dubbio: dichiari. La dichiarazione in sé non costa nulla e, nel caso peggiore, l’oggetto viene trattenuto.`,
        },
        {
          note: `Prima del controllo ci sono appositi contenitori per la biosicurezza. Gettarvi un prodotto è gratuito; tenerlo senza dichiararlo no.`,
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
      slug: "tempi-di-elaborazione",
      enSlug: "processing-time",
      nav: "Tempi di elaborazione",
      title: `Quanto tempo serve per la NZeTA? Calcoli ${DECISION}`,
      description: `La maggior parte delle richieste viene decisa in pochi minuti. Immigration New Zealand indica comunque ${DECISION} come riferimento, ed è su questo che conviene pianificare.`,
      blocks: [
        {
          p: `L’indicazione ufficiale è: fino a ${DECISION}. Nella pratica, buona parte delle richieste viene approvata automaticamente in pochi minuti. Non è però su questo che conviene fare affidamento.`,
        },
        { h2: "Che cosa ritarda l’esito" },
        {
          ul: [
            `Una condanna penale dichiarata o un precedente provvedimento di espulsione.`,
            `Dati che non corrispondono esattamente a quelli del passaporto.`,
            `Una foto che non può essere elaborata.`,
            `Una richiesta presentata a ridosso delle vacanze, quando molti la presentano contemporaneamente.`,
          ],
        },
        { h2: "Quando presentare la richiesta" },
        {
          p: `Non appena il viaggio è deciso, e prima di prenotare qualsiasi cosa non rimborsabile. Le compagnie aeree verificano l’autorizzazione elettronicamente al check-in. Finché non c’è un esito, non può imbarcarsi.`,
        },
        {
          note: `Nessun canale ufficiale offre un’elaborazione urgente a pagamento. Chi promette tempi più rapidi dietro supplemento non può modificare in alcun modo la coda.`,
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
      slug: "validita",
      enSlug: "validity",
      nav: "Validità",
      title: `Quanto dura la NZeTA? ${F.validYears} anni, ingressi multipli`,
      description: `Una NZeTA approvata è valida ${F.validYears} anni dal rilascio, oppure fino alla scadenza del passaporto se questa arriva prima.`,
      blocks: [
        {
          p: `Una NZeTA approvata è valida ${F.validYears} anni dalla data di rilascio, oppure fino alla scadenza del passaporto a cui è collegata. Vale la prima delle due date.`,
        },
        { h2: "Ingressi multipli" },
        {
          p: `In questo periodo può entrare nel Paese tutte le volte che desidera. A ciascun soggiorno si applica la durata consentita, e le autorità di frontiera decidono di nuovo a ogni ingresso.`,
        },
        { h2: "Nuovo passaporto, nuova NZeTA" },
        {
          p: `L’autorizzazione è legata al passaporto usato per la richiesta. Se rinnova il passaporto, cambia nome o viaggia con un’altra cittadinanza, deve presentare una nuova richiesta. Non è previsto alcun trasferimento.`,
        },
        { h2: "Passeggeri delle crociere" },
        {
          p: `I passeggeri delle crociere hanno bisogno di una NZeTA qualunque sia la loro cittadinanza, con la stessa durata di validità. Se il viaggio è vicino alla data di scadenza, la verifichi prima dell’imbarco.`,
        },
        {
          note: `La scadenza dipende dalla data di rilascio, non dal Suo viaggio. Una NZeTA richiesta due anni fa per un’altra vacanza potrebbe essere appena scaduta.`,
        },
      ],
    },
    {
      slug: "transito-auckland",
      enSlug: "transit",
      nav: "Transito ad Auckland",
      title: "Serve la NZeTA anche solo per uno scalo ad Auckland?",
      description:
        "Nella maggior parte dei casi sì. Il transito è la situazione in cui l’autorizzazione viene dimenticata più spesso, anche se non si esce mai dal terminal.",
      blocks: [
        {
          p: `Nella maggior parte dei casi sì. Il transito è proprio il requisito che si tende a dimenticare, perché in molti Paesi uno scalo non richiede nulla. La Nuova Zelanda non è tra questi: la maggior parte dei passeggeri in transito all’aeroporto internazionale di Auckland ha bisogno di una NZeTA.`,
        },
        { h2: "Perché va storto così spesso" },
        {
          ul: [
            `Non entra nel Paese: non sembra una situazione che richieda un’autorizzazione.`,
            `Il controllo avviene all’aeroporto di partenza, non all’arrivo.`,
            `Senza autorizzazione la compagnia aerea nega l’imbarco. Il viaggio finisce prima di cominciare.`,
          ],
        },
        { h2: "Che cosa fare" },
        {
          p: `Richieda la NZeTA prima della partenza, come qualsiasi altro viaggiatore: ${F.feeApp} nell’app ufficiale o ${F.feeWeb} tramite il sito web, e tenga conto delle ${DECISION} che di norma servono per l’esito.`,
        },
        {
          note: `Se l’itinerario cambia e lo scalo diventa un soggiorno fuori dall’aeroporto, non è più un passeggero in transito ma un visitatore: si applicano allora le condizioni del soggiorno da visitatore.`,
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
      slug: "domande-frequenti",
      enSlug: "faq",
      nav: "Domande frequenti",
      title: "NZeTA: domande frequenti",
      description:
        "Risposte brevi alle domande più frequenti sull’autorizzazione di viaggio per la Nuova Zelanda.",
      blocks: [
        { h2: "Con il passaporto italiano serve un visto?" },
        {
          p: `No. L’Italia figura senza condizioni nell’elenco ufficiale dei Paesi esenti dal visto: per un soggiorno turistico o d’affari basta la NZeTA. Chi ha la cittadinanza di un Paese non presente nell’elenco deve invece richiedere un visto per visitatori.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `La NZeTA costa davvero ${F.totalApp}?` },
        {
          p: `I diritti di richiesta ammontano a ${F.feeApp} nell’app o ${F.feeWeb} dal browser, e la tassa di ${F.ivl} viene riscossa contestualmente. In totale la maggior parte dei viaggiatori paga tra ${F.totalApp} e ${F.totalWeb}.`,
        },
        { h2: "L’app costa davvero meno del sito web?" },
        { p: `Sì, NZ$6 in meno, per esattamente la stessa autorizzazione.` },
        { h2: "I bambini hanno bisogno di una propria NZeTA?" },
        {
          p: `Sì. Ogni viaggiatore ne ha bisogno, neonati compresi, ciascuno collegato al proprio passaporto.`,
        },
        { h2: "Serve la NZeTA anche solo per uno scalo?" },
        {
          p: `La maggior parte dei passeggeri in transito ad Auckland ne ha bisogno, anche senza uscire dall’aeroporto.`,
        },
        { h2: "Ho un nuovo passaporto. La mia NZeTA è ancora valida?" },
        { p: `No. È legata al vecchio passaporto. Presenti una nuova richiesta con il nuovo passaporto.` },
        { h2: "La NZeTA garantisce l’ingresso nel Paese?" },
        {
          p: `No. Le consente di raggiungere la Nuova Zelanda. Sull’ingresso decidono le autorità di frontiera all’arrivo.`,
        },
        { h2: "Posso lavorare in Nuova Zelanda con la NZeTA?" },
        {
          p: `No. Le visite d’affari come riunioni e conferenze sono consentite, un impiego presso un datore di lavoro neozelandese no.`,
        },
        { h2: "Quanto posso restare?" },
        {
          p: `Con un passaporto italiano fino a ${F.stayMonths} mesi per ingresso, e al massimo ${F.stayMaxInTwelveMonths} mesi nell’arco di 12 mesi. I sei mesi per ingresso spesso citati valgono solo per i passaporti britannici.`,
        },
      ],
    },
    {
      slug: "quale-autorizzazione-di-viaggio",
      enSlug: "travel-authorisations-compared",
      nav: "Quale autorizzazione?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: quale autorizzazione per quale destinazione?",
      description:
        "Nomi simili, regole molto diverse. Quale sistema vale per quale destinazione, e quali confusioni costano davvero denaro.",
      blocks: [
        {
          p: `Viste dall’esterno, le autorizzazioni di viaggio elettroniche sembrano intercambiabili. Non lo sono. Ogni Paese gestisce un proprio sistema, con un proprio elenco di Paesi ammessi, un proprio prezzo e una propria idea di che cosa sia il documento: alcune sono visti, altre esplicitamente no.`,
        },
        { h2: "Nuova Zelanda — NZeTA" },
        {
          p: `Con un passaporto italiano: NZeTA, nessun visto. ${F.totalApp} in totale (${F.feeApp} di diritti di richiesta più ${F.ivl} di tassa), valida ${F.validYears} anni.`,
        },
        { h2: "Australia — eVisitor o ETA" },
        {
          p: `L’Australia utilizza due sistemi a seconda del passaporto. L’eVisitor (subclass 651) è un visto ed è gratuito. L’ETA (subclass 601) è l’alternativa a pagamento e si richiede tramite l’app ufficiale.`,
        },
        { h2: "Corea del Sud — K-ETA" },
        {
          p: `⚠️ Al momento molte nazionalità sono temporaneamente esentate dalla K-ETA. La prima domanda, quindi, non è come richiederla, ma se Le serve davvero. Lo verifichi sul sito ufficiale della K-ETA prima di pagare.`,
        },
        { h2: "Regno Unito — ETA" },
        {
          p: `Per soggiorni fino a 6 mesi nel Regno Unito, a Jersey, a Guernsey e sull’Isola di Man. GOV.UK indica un costo di £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Stati Uniti — ESTA, e Canada — eTA" },
        {
          p: `Entrambi i Paesi applicano sistemi analoghi per i viaggiatori esenti dal visto. Qui non indichiamo le relative tariffe, perché durante la stesura di questa pagina non abbiamo potuto verificare gli importi attuali sulle fonti ufficiali. Consulti direttamente i siti ufficiali, e solo quelli: esta.cbp.dhs.gov per gli Stati Uniti, canada.ca per il Canada.`,
        },
        { h2: "Le confusioni che costano denaro" },
        {
          ul: [
            `Pensare che un’autorizzazione copra un viaggio in più Paesi. Ogni destinazione è a sé, compreso uno scalo in cui si esce dall’aeroporto.`,
            `Pensare che si tratti di un visto. Alcune lo sono, altre no, e da questo dipende che cosa può fare sul posto.`,
            `Pensare che il prezzo indicato sia quello finale. Diversi sistemi applicano una tassa separata.`,
            `Rivolgersi a un intermediario a pagamento credendo che sia più veloce. Il modulo è lo stesso, e lo è anche l’esito.`,
          ],
        },
      ],
    },
    // 入国後の実用ページ（it-practical.ts）
    ...IT_PRACTICAL,
  ],
};
