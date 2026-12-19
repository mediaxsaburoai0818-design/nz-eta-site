import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versione italiana delle guide (2026-12-19), sul modello di de-guides.ts.
 * Lettori: titolari di passaporto italiano — sulla lista dei paesi esenti dal visto
 * senza condizioni (NZeTA, nessun visto) e sulla lista eGate (fonte: nzeta-eligibility.md).
 * ⚠️ I numeri provengono da F (data/facts.ts). Non scriverli a mano.
 * ⚠️ Soggiorno: 3 mesi per ingresso (i 6 mesi valgono solo per i passaporti britannici).
 */

/* Data di verifica delle pagine provenienti da pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 novembre 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Da modificare se cambia F */
const DECISION = "72 ore";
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

export const itGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "documenti-necessari",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Documenti necessari",
    title: "Che cosa serve per richiedere la NZeTA",
    description:
      "Un passaporto valido, una foto del volto, un indirizzo e-mail e una carta di pagamento. I requisiti della foto e le domande poste durante la richiesta.",
    related: ["richiesta-nzeta", "validita-passaporto", "bambini-e-neonati", "tempi-di-elaborazione"],
    blocks: [
      { p: `La richiesta della NZeTA è breve. Alla maggior parte dei viaggiatori basta avere a portata di mano questi quattro elementi.` },
      {
        p: `Il passaporto italiano figura sulla lista ufficiale dei paesi e territori esenti dal visto, senza condizioni particolari. Con un passaporto italiano si richiede quindi una NZeTA, non un visto.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "I quattro elementi essenziali" },
      {
        ul: [
          `Un passaporto valido per tutto il viaggio: l'autorizzazione è collegata a quel documento.`,
          `Una foto del Suo volto, scattata durante la richiesta.`,
          `Un indirizzo e-mail che Lei possa consultare anche durante il viaggio.`,
          `Una carta di credito o di debito per il pagamento.`,
        ],
      },
      { h2: "La foto" },
      {
        p: `L'app scatta la foto direttamente. Guardi dritto nell'obiettivo, cerchi una luce uniforme, tolga cappello e occhiali da sole e scelga uno sfondo neutro. Eviti soprattutto le ombre sul viso.`,
      },
      { h2: "Le domande a cui dovrà rispondere" },
      {
        ul: [
          `Eventuali condanne penali, anche se risalgono a molti anni fa.`,
          `Se è mai stato espulso o respinto alla frontiera da un paese.`,
          `Lo scopo del viaggio e, per chi viaggia in crociera, la nave.`,
        ],
      },
      {
        note: `Risponda con sincerità. Una risposta che richiede una verifica rallenta la decisione; una risposta falsa, invece, può portare al rifiuto e pesare sulle richieste future.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "verifica-stato",
    enSlug: "status-check",
    added: ADDED,
    nav: "Verifica dello stato",
    title: "Come verificare lo stato della Sua NZeTA",
    description:
      "Dove viene inviata la conferma, come controllare una NZeTA già rilasciata e che cosa fare se l'e-mail non arriva.",
    related: ["tempi-di-elaborazione", "sito-ufficiale", "validita", "nzeta-rifiutata"],
    blocks: [
      {
        p: `La decisione viene inviata per e-mail all'indirizzo indicato nella richiesta. Non occorre stampare nulla: l'autorizzazione è collegata elettronicamente al Suo passaporto.`,
      },
      { h2: "Se l'e-mail non è arrivata" },
      {
        ul: [
          `Controlli innanzitutto la cartella della posta indesiderata o delle promozioni.`,
          `Verifichi che l'indirizzo inserito nella richiesta non contenga errori di battitura.`,
          `Immigration New Zealand mette a disposizione una pagina apposita per la verifica dello stato: nzeta.immigration.govt.nz/check-status.`,
          `Attenda l'intero tempo di elaborazione prima di concludere che qualcosa sia andato storto.`,
        ],
      },
      { h2: "Verificare una NZeTA meno recente" },
      {
        p: `Se ha presentato la richiesta più di ${F.validYears} anni fa, la NZeTA è scaduta. Se non è sicuro che la Sua sia ancora valida, il modo più sicuro per saperlo è il canale ufficiale di Immigration New Zealand, non un sito di terzi che Le chiede il numero di passaporto.`,
      },
      {
        note: `Faccia attenzione a dove inserisce i dati del passaporto. I canali autentici sono soltanto immigration.govt.nz e l'app ufficiale.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "sei-mesi-in-dodici-mesi",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} mesi su 12`,
    title: `La regola che limita davvero il soggiorno: ${F.stayMaxInTwelveMonths} mesi su 12`,
    description: `I ${F.stayMonths} mesi per ingresso non sono tutto: in totale si possono trascorrere in Nuova Zelanda al massimo ${F.stayMaxInTwelveMonths} mesi nell'arco di 12 mesi, indipendentemente dal numero di viaggi.`,
    related: ["durata-del-soggiorno", "uscire-e-rientrare", "prolungare-il-soggiorno", "nzeta-o-visto"],
    blocks: [
      {
        p: `Molte guide si fermano a «${F.stayMonths} mesi per ingresso». È corretto, ma non è il limite su cui i viaggiatori inciampano davvero. Immigration New Zealand limita anche la durata complessiva: nell'arco di ${2 * F.stayMaxInTwelveMonths} mesi si può visitare la Nuova Zelanda per un massimo di ${F.stayMaxInTwelveMonths} mesi.`,
      },
      { h2: "Perché i numeri sono due" },
      {
        p: `Il limite per ingresso stabilisce quanto può durare un singolo soggiorno: con un passaporto italiano ${F.stayMonths} mesi (i ${F.stayUkMonths} mesi valgono solo per i passaporti britannici). La regola dei «${F.stayMaxInTwelveMonths} mesi su ${2 * F.stayMaxInTwelveMonths}» stabilisce quanta parte dell'anno si può trascorrere complessivamente nel paese. Vanno rispettati entrambi i limiti.`,
      },
      { h2: "Che cosa significa in pratica" },
      {
        ul: [
          `Due soggiorni separati di ${F.stayMonths} mesi ciascuno nello stesso anno La portano al limite di ${F.stayMaxInTwelveMonths} mesi.`,
          `Il periodo è mobile, non coincide con l'anno solare: si calcola a ritroso dal giorno in cui intende entrare.`,
        ],
      },
      { h2: `Se ha già esaurito i Suoi ${F.stayMaxInTwelveMonths} mesi` },
      {
        p: `Immigration New Zealand è chiara: chi negli ultimi 12 mesi ha già trascorso ${F.stayMaxInTwelveMonths} mesi in Nuova Zelanda deve richiedere un visto per visitatori (Visitor Visa) prima di partire. Viaggiare con la NZeTA non è più un'opzione, e la decisione arriva prima dell'imbarco.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Una NZeTA approvata non annulla questa regola. Le consente di imbarcarsi, ma non attesta che Lei non abbia già esaurito i Suoi ${F.stayMaxInTwelveMonths} mesi.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "uscire-e-rientrare",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Uscire e rientrare",
    title: `Uscire brevemente dal paese fa ripartire i ${F.stayMonths} mesi?`,
    description: `Una puntata in Australia e ritorno non Le dà altri ${F.stayMonths} mesi. Che cosa riparte da zero, che cosa no, e perché gli ingressi ripetuti suscitano domande.`,
    related: ["sei-mesi-in-dodici-mesi", "durata-del-soggiorno", "prolungare-il-soggiorno", "validita-passaporto"],
    blocks: [
      {
        p: `Nell'ingresso in Nuova Zelanda senza visto, questo punto viene spesso frainteso. La risposta breve è no: una puntata in Australia o in un'isola del Pacifico, seguita dal rientro, non Le procura ${F.stayMonths} mesi nuovi.`,
      },
      { h2: "Che cosa riparte e che cosa no" },
      {
        ul: [
          `Il limite per ingresso riparte davvero: ogni nuovo ingresso è un nuovo soggiorno fino a ${F.stayMonths} mesi.`,
          `Il limite complessivo no: resta di massimo ${F.stayMaxInTwelveMonths} mesi nell'arco di ${2 * F.stayMaxInTwelveMonths} mesi.`,
          `La Sua NZeTA non ne è toccata in alcun caso: vale ${F.validYears} anni e per più ingressi.`,
        ],
      },
      {
        p: `Uscire dal paese, quindi, non crea tempo nuovo: suddivide soltanto il tempo che ha già in più soggiorni. Se ha usato 4 dei Suoi ${F.stayMaxInTwelveMonths} mesi, dopo l'uscita e il rientro gliene restano 2.`,
      },
      { h2: "Lo schema conta quanto il calcolo" },
      {
        p: `Gli agenti di frontiera valutano il Suo modo di viaggiare nel complesso, non ogni ingresso isolatamente. Chi esce ogni tre mesi per tre giorni e trascorre il resto dell'anno in Nuova Zelanda, di fatto vi abita, qualunque cosa dicano i timbri. Si aspetti domande sui Suoi legami con l'Italia, sul Suo lavoro e su come finanzia un soggiorno lungo.`,
      },
      { h2: "Che cosa avere con sé al rientro" },
      {
        ul: [
          `Il biglietto per la prosecuzione del viaggio o per il ritorno.`,
          `La prova di disporre di mezzi sufficienti: ${F.fundsPerMonth} al mese, oppure ${F.fundsPerMonthPrepaid} al mese se l'alloggio è già pagato.`,
          `Qualcosa che dimostri che tornerà a casa: un impiego, un contratto di affitto, un'iscrizione a un corso di studi, impegni familiari.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Se il Suo progetto richiede davvero più di ${F.stayMaxInTwelveMonths} mesi all'anno, richieda un visto per visitatori prima di partire invece di affidarsi a ingressi ripetuti.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prolungare-il-soggiorno",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prolungare il soggiorno",
    title: "Si può prolungare un soggiorno senza visto in Nuova Zelanda?",
    description:
      "La NZeTA in sé non si proroga. È possibile richiedere un visto per visitatori dalla Nuova Zelanda, e in questo caso i tempi sono decisivi.",
    related: ["sei-mesi-in-dodici-mesi", "durata-del-soggiorno", "nzeta-o-visto", "cure-mediche"],
    blocks: [
      {
        p: `La NZeTA non è un visto e non prevede una procedura di proroga. L'autorizzazione, valida ${F.validYears} anni, riguarda il permesso di imbarcarsi, non quello di restare più a lungo. Chi vuole rimanere oltre il soggiorno senza visto ha bisogno di un altro titolo: un visto per visitatori (Visitor Visa).`,
      },
      { h2: "Presenti la richiesta prima che il soggiorno finisca" },
      {
        p: `Una richiesta presentata mentre si soggiorna ancora regolarmente in Nuova Zelanda viene trattata in modo molto diverso da una presentata dopo la scadenza del soggiorno consentito. Una volta superato il termine, la Sua presenza nel paese diventa irregolare. Questo incide sulle richieste future in Nuova Zelanda e può avere conseguenze anche in altri paesi. Non lasci passare la data mentre sta ancora valutando.`,
      },
      { h2: `Il limite di ${F.stayMaxInTwelveMonths} mesi resta valido` },
      {
        p: `Anche il visto per visitatori è soggetto al limite complessivo previsto per i visitatori. Secondo Immigration New Zealand, i visitatori possono trovarsi in Nuova Zelanda per un massimo di ${F.stayMaxInTwelveMonths} mesi nell'arco di ${2 * F.stayMaxInTwelveMonths} mesi; un soggiorno più lungo deve essere giustificato in modo specifico.`,
      },
      { h2: "Che cosa richiede il visto per visitatori, ma non la NZeTA" },
      {
        ul: [
          `La prova di disporre di mezzi sufficienti per l'intero periodo prolungato.`,
          `Un motivo del soggiorno più lungo compatibile con una visita.`,
          `Prove che lascerà il paese: i legami con il Suo paese d'origine.`,
          `In alcuni casi, documentazione medica o certificati relativi alla condotta.`,
        ],
      },
      { h2: "Che cosa la proroga non Le dà" },
      {
        ul: [
          `Il diritto di lavorare per un datore di lavoro neozelandese.`,
          `La possibilità di studiare senza limiti: come visitatore, lo studio è limitato a ${F.studyMonthsInTwelveMonths} mesi nell'arco di ${2 * F.stayMaxInTwelveMonths} mesi.`,
          `Un diritto di residenza (Residence) o una via per ottenerlo.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Le richieste si presentano esclusivamente a Immigration New Zealand. Nessun intermediario può prolungare un soggiorno per Suo conto e nessun servizio a pagamento accelera la decisione.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "validita-passaporto",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Validità del passaporto",
    title: "Per quanto tempo deve essere ancora valido il passaporto per la Nuova Zelanda?",
    description: `Il passaporto deve essere valido per almeno ${F.passportValidityMonths} mesi dopo la data prevista di partenza dalla Nuova Zelanda, non da quella di arrivo. Un nuovo passaporto rende inutilizzabile la NZeTA.`,
    related: ["validita", "doppia-cittadinanza", "bambini-e-neonati", "durata-del-soggiorno"],
    blocks: [
      {
        p: `Immigration New Zealand richiede che il passaporto sia valido per almeno ${F.passportValidityMonths} mesi oltre la data in cui intende lasciare la Nuova Zelanda. Legga con attenzione: il calcolo parte dalla partenza, non dall'arrivo. Un passaporto che scade quattro mesi dopo l'atterraggio può non bastare se Lei resta tre mesi.`,
      },
      { h2: "Calcoli partendo dalla fine del viaggio" },
      {
        ul: [
          `Prenda la data prevista di partenza dalla Nuova Zelanda.`,
          `Aggiunga ${F.passportValidityMonths} mesi.`,
          `In quella data il passaporto deve essere ancora valido.`,
        ],
      },
      { h2: "Nuovo passaporto, nuova NZeTA" },
      {
        p: `La NZeTA è collegata elettronicamente al passaporto con cui ha presentato la richiesta. Se rinnova il passaporto, l'autorizzazione non passa al nuovo documento, anche se i suoi ${F.validYears} anni non sono ancora trascorsi. Dovrà richiederne una nuova prima del viaggio.`,
      },
      { h2: "Viaggi con il passaporto usato per la richiesta" },
      {
        p: `Se ha più di una cittadinanza, il passaporto che presenta al check-in deve essere quello collegato alla Sua NZeTA. Se presenta l'altro passaporto, il sistema non trova alcuna autorizzazione e Lei non può imbarcarsi.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Un passaporto danneggiato è un rischio a sé. Una pagina dei dati rovinata dall'acqua o strappata può essere rifiutata anche se la data di scadenza va bene, e il chip potrebbe non essere leggibile dall'app NZeTA.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franchigie-doganali",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Franchigie doganali",
    title: "Franchigie doganali in Nuova Zelanda: merci, alcol, tabacco e contanti",
    description: `Merci di valore superiore a ${F.customsGoodsAllowance}, più di ${F.customsCigarettes} sigarette e contanti a partire da ${F.customsCashThreshold} vanno dichiarati all'arrivo.`,
    related: ["biosicurezza", "dichiarazione-di-arrivo", "medicinali", "denaro-e-mance"],
    blocks: [
      {
        p: `Dogana e biosicurezza sono due controlli distinti, ciascuno con le proprie regole. La biosicurezza riguarda tutto ciò che potrebbe danneggiare la natura neozelandese; la dogana riguarda dazi, GST e merci vietate. Si può superare un controllo ed essere fermati all'altro.`,
      },
      { h2: "Merci acquistate all'estero" },
      {
        p: `Le merci acquistate all'estero o in duty free per un valore complessivo superiore a ${F.customsGoodsAllowance} vanno dichiarate, regali compresi. I compagni di viaggio non possono sommare le rispettive franchigie per raggiungere un importo maggiore.`,
      },
      { h2: "Alcol e tabacco" },
      {
        ul: [
          `Le franchigie per alcol e tabacco si applicano solo dai ${F.customsAlcoholAgeMin} anni in su.`,
          `Alcol: oltre ${F.customsSpiritsBottles} bottiglie di superalcolici (fino a 1,125 litri ciascuna) e ${F.customsWineBeerLitres} litri di vino o birra occorre dichiarare.`,
          `Tabacco: oltre ${F.customsCigarettes} sigarette o ${F.customsCigarettes} grammi di prodotti del tabacco occorre dichiarare.`,
        ],
      },
      { h2: "Contanti" },
      {
        p: `Chi porta con sé ${F.customsCashThreshold} o più, o il controvalore in un'altra valuta, deve dichiararlo. Rientrano nel conteggio anche traveller's cheque, assegni circolari e vaglia, non solo le banconote. Dichiararli non è un problema; non farlo sì.`,
      },
      { h2: "Quanto costa un errore" },
      {
        p: `Una dichiarazione falsa o inesatta comporta una sanzione immediata di ${F.biosecurityInstantFine}, lo stesso importo previsto per i beni a rischio di biosicurezza non dichiarati.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Anche gli acquisti duty free fatti durante il viaggio verso la Nuova Zelanda rientrano nella franchigia per le merci. Il fatto di averli acquistati nell'area sterile dell'aeroporto non cambia nulla.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicinali",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medicinali",
    title: "Portare medicinali soggetti a prescrizione in Nuova Zelanda",
    description: `Sono ammesse scorte di medicinali soggetti a prescrizione fino a ${F.medsMonthsPrescription} mesi; per le sostanze controllate solo ${F.medsMonthsControlled} mese. In entrambi i casi servono documenti e dichiarazione.`,
    related: ["franchigie-doganali", "dichiarazione-di-arrivo", "assistenza-sanitaria", "liquidi-bagaglio-a-mano"],
    blocks: [
      {
        p: `La Nuova Zelanda considera i medicinali per uso personale come un'importazione, e le regole dipendono dal tipo di medicinale. Sbagliare qui è uno dei pochi modi in cui un arrivo semplice si trasforma in un lungo colloquio alla frontiera.`,
      },
      { h2: "I due limiti" },
      {
        ul: [
          `Medicinali soggetti a prescrizione: scorte fino a ${F.medsMonthsPrescription} mesi.`,
          `Contraccettivi orali: scorte fino a ${F.medsMonthsContraceptive} mesi.`,
          `Medicinali che sono anche sostanze controllate (controlled drugs): scorta di soli ${F.medsMonthsControlled} mese.`,
        ],
      },
      {
        p: `Il punto delicato sono le sostanze controllate. Vi rientrano antidolorifici forti, alcuni farmaci per l'ADHD e alcuni sonniferi, anche se nel paese d'origine vengono prescritti abitualmente.`,
      },
      { h2: "Che cosa deve avere con sé" },
      {
        ul: [
          `Una copia della ricetta o una lettera del medico che attesti la Sua terapia con quel medicinale.`,
          `Il medicinale nella confezione originale etichettata, non in un portapillole.`,
          `Per le sostanze controllate, la lettera dovrebbe indicare il nome e il dosaggio del medicinale.`,
        ],
      },
      { h2: "La dichiarazione" },
      {
        p: `I medicinali vanno indicati nella New Zealand Traveller Declaration. Le sostanze controllate devono essere dichiarate. Dichiararle non è un problema; arrivare con una sostanza controllata non dichiarata sì.`,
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
        note: `Se il viaggio dura più a lungo di quanto copra la quantità consentita, organizzi la terapia in Nuova Zelanda invece di portarne di più. Ciò che supera la quantità consentita è considerato importazione, non più uso personale.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "crociere",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Crociere",
    title: "I passeggeri delle crociere hanno bisogno della NZeTA, qualunque sia la cittadinanza",
    description:
      "Per chi arriva con una nave da crociera la lista dei paesi esenti dal visto non conta: ogni passeggero ha bisogno di una NZeTA, neonati compresi.",
    related: ["validita", "bambini-e-neonati", "richiesta-nzeta", "dichiarazione-di-arrivo"],
    blocks: [
      {
        p: `Questa regola funziona diversamente da quanto molti si aspettano. In aereo, la NZeTA è riservata ai passaporti dei paesi esenti dal visto. In crociera vale per tutti, qualunque passaporto si abbia. Per Lei, titolare di passaporto italiano, il risultato non cambia: in entrambi i casi Le serve una NZeTA.`,
      },
      { h2: "Perché è diverso" },
      {
        p: `Una nave da crociera tocca più porti in pochi giorni. Invece di controllare ogni passeggero in ogni porto, la Nuova Zelanda richiede l'autorizzazione in anticipo a tutti i passeggeri e gestisce l'arrivo della nave nel suo insieme.`,
      },
      { h2: "Che cosa significa in pratica" },
      {
        ul: [
          `Ogni passeggero ha bisogno della propria NZeTA, neonati compresi.`,
          `La cittadinanza non esonera: qui il criterio non è la lista dei paesi esenti dal visto.`,
          `Richieda la NZeTA prima di imbarcarsi, non al primo porto neozelandese.`,
        ],
      },
      { h2: "Non si affidi alla compagnia di navigazione" },
      {
        p: `Alcune compagnie lo ricordano ai passeggeri, altre no: in ogni caso la responsabilità è Sua. Vedersi negare l'imbarco all'inizio di una crociera è peggio di un respingimento in aeroporto, perché la nave salpa senza di Lei.`,
      },
      { source: INZ_NZETA },
      {
        note: `L'autorizzazione vale ${F.validYears} anni. Una sola richiesta copre quindi anche altre crociere in quel periodo, purché Lei abbia ancora lo stesso passaporto.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-rifiutata",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA rifiutata",
    title: "Che cosa succede se la Sua NZeTA viene rifiutata",
    description:
      "Una NZeTA rifiutata non significa la fine del viaggio. Una nuova richiesta con gli stessi dati, però, non cambia l'esito. I passi successivi.",
    related: ["tempi-di-elaborazione", "nzeta-o-visto", "verifica-stato", "errori-comuni"],
    blocks: [
      {
        p: `La maggior parte delle richieste di NZeTA viene approvata automaticamente. Quando una richiesta non viene approvata, o passa a un esame manuale, che richiede semplicemente più tempo, oppure viene rifiutata. Sono due situazioni diverse, che richiedono reazioni diverse.`,
      },
      { h2: "Chiarisca prima in quale caso si trova" },
      {
        ul: [
          `Ancora in esame: la decisione richiede di solito ${DECISION}, a volte di più. Attenda invece di presentare una nuova richiesta.`,
          `Rifiutata: la Sua richiesta è stata esaminata e respinta. Un'altra NZeTA con gli stessi dati porterà allo stesso risultato.`,
        ],
      },
      { h2: "Perché le NZeTA vengono rifiutate" },
      {
        ul: [
          `Il passaporto non rientra nell'esenzione dal visto.`,
          `I dati inseriti non corrispondono a quelli del passaporto.`,
          `Risposte su precedenti penali o sui trascorsi in materia di immigrazione che richiedono un esame completo.`,
          `Ha già esaurito il tempo a disposizione come visitatore.`,
        ],
      },
      { h2: "Che cosa può fare invece" },
      {
        p: `Se la causa è un errore di inserimento, è legittimo correggerlo e presentare una nuova richiesta. Se la NZeTA non è possibile nel Suo caso, la strada è il visto per visitatori: una richiesta più articolata, esaminata da un funzionario. Non presenti una richiesta di NZeTA dopo l'altra sperando in un esito diverso: questo comportamento entra esso stesso a far parte del Suo fascicolo.`,
      },
      { h2: "Non si affidi a terzi per «sistemare» la situazione" },
      {
        p: `Nessun intermediario ha voce in capitolo sulla decisione, e nessuno può presentare ricorso per Suo conto. Le richieste si presentano esclusivamente a Immigration New Zealand: ${F.feeApp} tramite l'app o ${F.feeWeb} tramite il sito web.`,
      },
      { source: INZ_NZETA },
      {
        note: `Anche una NZeTA approvata non garantisce l'ingresso. La decisione spetta all'autorità di frontiera all'arrivo, e un respingimento alla frontiera è cosa diversa da una NZeTA rifiutata.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "doppia-cittadinanza",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Doppia cittadinanza",
    title: "Doppia cittadinanza: con quale passaporto richiedere la NZeTA?",
    description:
      "La NZeTA è legata a un solo passaporto, ed è con quello che deve viaggiare. Avere una seconda cittadinanza non è un problema; presentare il passaporto sbagliato al check-in sì.",
    related: ["validita-passaporto", "validita", "errori-comuni", "richiesta-nzeta"],
    blocks: [
      {
        p: `La regola è semplice: la NZeTA è collegata elettronicamente al passaporto con cui ha presentato la richiesta, e deve viaggiare proprio con quel passaporto. Tutto il resto ne discende.`,
      },
      { h2: "Quale passaporto scegliere" },
      {
        ul: [
          `Deve essere il passaporto di un paese o territorio esente dal visto, altrimenti la NZeTA non è possibile con quel documento. Il passaporto italiano soddisfa questo requisito.`,
          `Se solo uno dei Suoi passaporti è idoneo, usi quello.`,
          `Se lo sono entrambi, usi quello che porterà effettivamente con sé e presenterà al check-in.`,
        ],
      },
      { h2: "Dove si sbaglia" },
      {
        p: `La compagnia aerea confronta il passaporto che Lei ha in mano con il registro. Se la NZeTA è collegata all'altro passaporto, il sistema non trova nulla, ed è proprio su questo che si basa il personale al check-in.`,
      },
      { h2: "Se rinnova uno dei passaporti" },
      {
        p: `Un nuovo passaporto significa una nuova NZeTA, anche se l'autorizzazione sarebbe altrimenti valida ${F.validYears} anni. Questo vale per il passaporto a cui è collegata la NZeTA.`,
      },
      { h2: "Cittadinanza neozelandese" },
      {
        p: `Se una delle Sue cittadinanze è quella neozelandese, viaggia con il passaporto neozelandese e non ha bisogno di alcuna NZeTA. Una richiesta presentata con l'altro passaporto non cambia le cose.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "bambini-e-neonati",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Bambini e neonati",
    title: "Bambini e neonati hanno bisogno di una propria NZeTA?",
    description:
      "Sì. Ogni persona che viaggia ha bisogno di una NZeTA a proprio nome, compresi i neonati che viaggiano in braccio ai genitori senza un posto proprio.",
    related: ["costo", "documenti-necessari", "validita-passaporto", "crociere"],
    blocks: [
      {
        p: `Sì: ogni persona che viaggia ne ha bisogno, neonati compresi. Non esiste una richiesta familiare e un figlio non può essere inserito nell'autorizzazione di un genitore. Ogni persona ha il proprio passaporto e quindi anche la propria NZeTA.`,
      },
      { h2: "La regola vale anche per" },
      {
        ul: [
          `I neonati che viaggiano in braccio a un genitore senza un posto proprio.`,
          `I bambini inseriti nella prenotazione dei genitori ma titolari di un proprio passaporto.`,
          `I passeggeri delle crociere di qualsiasi età.`,
        ],
      },
      { h2: "La richiesta per un minore" },
      {
        ul: [
          `Usi i dati del passaporto del bambino, non quelli di un genitore.`,
          `I requisiti della foto valgono anche per i bambini: con i neonati presti particolare attenzione.`,
          `Ogni richiesta costa ${F.feeApp} tramite l'app o ${F.feeWeb} tramite il sito web, più il contributo di ${F.ivl}, dove dovuto.`,
        ],
      },
      { h2: "Faccia i conti per tutta la famiglia" },
      {
        p: `Una famiglia di quattro persone presenta quattro richieste separate e paga quattro volte il contributo. Chi presenta ogni richiesta tramite l'app risparmia per ciascuna persona la differenza tra ${F.feeApp} e ${F.feeWeb}, e la somma si fa sentire.`,
      },
      { h2: "I passaporti dei minori scadono prima" },
      {
        p: `I passaporti dei minori hanno una validità più breve di quelli degli adulti. Una NZeTA vale ${F.validYears} anni, ma il passaporto di un bambino può scadere prima, e a quel punto anche la NZeTA non è più utilizzabile. Controlli la data di scadenza prima di dare per scontato che l'autorizzazione dell'anno scorso copra anche il viaggio di quest'anno.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "cittadini-e-residenti-australiani",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Residenza in Australia",
    title: "I cittadini australiani non hanno bisogno della NZeTA, i residenti permanenti sì",
    description:
      "I cittadini australiani non hanno bisogno né di visto né di NZeTA per la Nuova Zelanda. Chi ha solo la residenza permanente in Australia deve ottenerne una prima della partenza.",
    related: ["doppia-cittadinanza", "cos-e-la-nzeta", "richiesta-nzeta", "quale-autorizzazione-di-viaggio"],
    blocks: [
      {
        p: `Questa pagina La riguarda se vive in Australia o se possiede la cittadinanza australiana oltre a quella italiana. La Nuova Zelanda tratta in modo diverso la cittadinanza australiana e la residenza permanente in Australia (Permanent Residence): è bene saperlo prima di prenotare.`,
      },
      { h2: "Se è cittadino australiano" },
      {
        p: `Non ha bisogno né di un visto né di una NZeTA. Immigration New Zealand include i cittadini australiani tra i viaggiatori che non necessitano di nessuno dei due. Viaggia comunque con il passaporto australiano e compila, come tutti, la dichiarazione di arrivo. Se ha anche un passaporto italiano, conta il passaporto con cui viaggia: veda la pagina sulla doppia cittadinanza.`,
      },
      { h2: "Se è residente permanente in Australia" },
      {
        p: `Ha bisogno di una NZeTA. La residenza permanente in Australia non comporta lo stesso diritto di ingresso della cittadinanza, e le compagnie aeree verificano prima dell'imbarco che l'autorizzazione esista. Con il passaporto italiano la richiede come qualsiasi altro viaggiatore: prima del viaggio, non in aeroporto.`,
      },
      {
        note: `Un visto australiano non equivale alla residenza permanente in Australia. Se non è sicuro di che cosa possiede, controlli la lettera di concessione (grant letter) del Department of Home Affairs prima di farvi affidamento.`,
      },
      { h2: "Proseguire verso l'Australia" },
      {
        p: `Se transita per la Nuova Zelanda diretto in Australia o di ritorno da lì, per entrare in Australia Le serve un visto valido rilasciato dal governo australiano. La Nuova Zelanda non lo rilascia e la NZeTA non lo sostituisce.`,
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
    slug: "cure-mediche",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Cure mediche",
    title: "In Nuova Zelanda per cure mediche? La NZeTA non basta",
    description:
      "Se lo scopo del viaggio è sottoporsi a cure mediche, Immigration New Zealand richiede un Medical Treatment Visitor Visa. La NZeTA non copre questo caso.",
    related: ["assistenza-sanitaria", "nzeta-o-visto", "prolungare-il-soggiorno", "medicinali"],
    blocks: [
      {
        p: `La NZeTA copre le visite ordinarie: vacanze, visite a familiari, impegni di lavoro. Chi si reca nel paese appositamente per farsi curare rientra in regole diverse.`,
      },
      { h2: "Che cosa serve invece" },
      {
        p: `Immigration New Zealand indirizza chi viaggia per sottoporsi a cure mediche al Medical Treatment Visitor Visa. Si tratta di una richiesta di visto con requisiti propri, non di qualcosa per cui si possa usare la NZeTA.`,
      },
      { h2: "Se si ammala durante il viaggio" },
      {
        p: `È una situazione diversa. Curarsi per qualcosa che accade durante la visita non equivale a viaggiare allo scopo di curarsi. Se per questo motivo deve restare più a lungo di quanto il soggiorno consenta, si tratta di una proroga, da affrontare prima che il soggiorno in corso finisca.`,
      },
      {
        note: `Il sistema sanitario pubblico neozelandese non copre la maggior parte dei visitatori. Stipuli un'assicurazione di viaggio con copertura sanitaria prima della partenza, qualunque sia il motivo del viaggio.`,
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
    slug: "nzeta-o-visto",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA o visto?",
    title: "NZeTA o visto per visitatori: che cosa Le serve davvero?",
    description: `La NZeTA copre le visite brevi con un passaporto esente dal visto. Soggiorni più lunghi, lavoro, studio oltre ${F.studyMonthsInTwelveMonths} mesi e cure mediche richiedono un visto.`,
    related: ["cos-e-la-nzeta", "durata-del-soggiorno", "lavoro-e-studio", "cure-mediche"],
    blocks: [
      {
        p: `La maggior parte dei viaggiatori deve rispondere solo a due domande: il mio passaporto rientra nell'esenzione dal visto, e il mio viaggio rientra nei limiti di un soggiorno da visitatore? Se la risposta è sì a entrambe, la NZeTA è la strada giusta. Il passaporto italiano figura senza condizioni sulla lista ufficiale dei paesi esenti dal visto: per Lei, quindi, conta la seconda domanda.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "La NZeTA basta se" },
      {
        ul: [
          `Ha un passaporto di un paese o territorio esente dal visto.`,
          `Resta ogni volta fino a ${F.stayMonths} mesi (i ${F.stayUkMonths} mesi valgono solo per chi viaggia con passaporto britannico).`,
          `Non lavora e gli eventuali studi non superano ${F.studyMonthsInTwelveMonths} mesi.`,
        ],
      },
      { h2: "Le serve invece un visto per visitatori se" },
      {
        ul: [
          `Il Suo passaporto non è sulla lista dei paesi esenti dal visto.`,
          `Vuole restare più a lungo di quanto consenta l'esenzione dal visto.`,
          `Negli ultimi 12 mesi è già stato nel paese per ${F.stayMaxInTwelveMonths} mesi.`,
          `Viaggia per sottoporsi a cure mediche.`,
          `Fa scalo in un aeroporto diverso da Auckland.`,
        ],
      },
      { h2: "La differenza di prezzo è notevole" },
      {
        p: `Una NZeTA costa ${F.feeApp} tramite l'app ufficiale più il contributo di ${F.ivl}, quindi ${F.totalApp} in tutto. Un visto per visitatori costa molto di più e richiede tempi di decisione più lunghi. Un motivo in più per verificare che cosa vale nel Suo caso prima di pagare.`,
      },
      {
        note: `Immigration New Zealand offre uno strumento di verifica che risponde con precisione a questa domanda per il Suo passaporto e il Suo viaggio. Lo usi invece di trarre conclusioni da un riepilogo, compreso questo.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts inglese, verificato il 15 November 2026) ── */
  {
    slug: "errori-comuni",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Errori comuni",
    title: "Gli errori tipici con la NZeTA e come evitarli",
    description:
      "Passaporto sbagliato, dati non corrispondenti, richiesta troppo tardiva, NZTD dimenticata: errori che possono costarLe l'imbarco, ciascuno tratto da indicazioni ufficiali.",
    related: ["richiesta-nzeta", "doppia-cittadinanza", "dichiarazione-di-arrivo", "app-nzeta"],
    blocks: [
      {
        p: `Ciascuno dei punti che seguono si basa su quanto pubblicato da Immigration New Zealand e dalla dogana neozelandese (New Zealand Customs). La maggior parte si evita facilmente se li si conosce prima di presentare la richiesta.`,
      },
      { h2: "1. Richiedere la NZeTA con un altro passaporto" },
      {
        p: `Secondo Immigration New Zealand, la NZeTA va richiesta con un passaporto, e precisamente con quello con cui si viaggia. Se ha più di un passaporto, la richieda con quello che presenterà al check-in.`,
      },
      { h2: "2. Dati che non corrispondono al passaporto" },
      {
        p: `I dati della NZeTA devono sempre corrispondere a quelli del passaporto con cui si reca in Nuova Zelanda. Prima dell'invio, confronti nome, numero di passaporto e date con il passaporto stesso.`,
      },
      { h2: "3. Richiederla a ridosso della partenza" },
      {
        p: `Immigration New Zealand chiede di prevedere ${DECISION}. Secondo quanto indicato, l'esame può richiedere fino a 3 giorni, e di più se occorrono verifiche approfondite. Richieda la NZeTA con largo anticipo rispetto al volo.`,
      },
      { h2: "4. Pensare che una richiesta valga per tutta la famiglia" },
      {
        p: `Sul sito web serve una richiesta separata per ogni persona che viaggia. Nell'app ufficiale può richiedere contemporaneamente la NZeTA per un massimo di 10 persone.`,
      },
      { h2: "5. Presentarsi al check-in senza conferma" },
      {
        p: `Secondo Immigration New Zealand, al check-in deve avere con sé l'e-mail di conferma della NZeTA. La conservi in modo da poterla aprire in aeroporto.`,
      },
      { h2: "6. Usare un canale non ufficiale" },
      {
        p: `Immigration New Zealand raccomanda di richiedere la NZeTA tramite il sito web ufficiale o l'app ufficiale. Gli indirizzi di entrambi i canali sono riportati nella nostra pagina dedicata al sito ufficiale e all'app.`,
      },
      { h2: "7. Dimenticare la New Zealand Traveller Declaration" },
      {
        p: `La NZeTA e la New Zealand Traveller Declaration (NZTD) sono due adempimenti distinti. Secondo New Zealand Customs, chiunque entri in Nuova Zelanda deve compilare una NZTD.`,
      },
      { h2: "8. Confondere un transito con uno scalo" },
      {
        ul: [
          `Il transito attraverso la Nuova Zelanda è possibile solo tramite l'Auckland International Airport.`,
          `Deve restare nell'area di transito dell'aeroporto.`,
          `Può restare in transito fino a 24 ore. Chi deve fermarsi più di 24 ore non è un passeggero in transito.`,
        ],
      },
      { h2: "9. Perdere di vista il limite dei 12 mesi" },
      {
        p: `Secondo Immigration New Zealand, nell'arco di 12 mesi si può soggiornare in Nuova Zelanda per un massimo di ${F.stayMaxInTwelveMonths} mesi. Sommi quindi i soggiorni precedenti prima di pianificare il prossimo viaggio. Inoltre deve disporre di almeno ${F.fundsPerMonth} al mese, oppure ${F.fundsPerMonthPrepaid} al mese se l'alloggio è già pagato.`,
      },
      {
        note: `Se non è sicuro che uno di questi punti riguardi il Suo viaggio, consulti la pagina NZeTA di Immigration New Zealand prima della partenza.`,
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
    slug: "app-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "L'app NZeTA",
    title: "L'app ufficiale NZeTA: che cosa fa e chi la pubblica",
    description:
      "L'app gratuita NZeTA è pubblicata dal ministero neozelandese MBIE. Per iOS e Android, fino a 10 persone con un solo pagamento, più economica del sito web.",
    related: ["richiesta-nzeta", "sito-ufficiale", "bambini-e-neonati", "errori-comuni"],
    blocks: [
      {
        p: `Immigration New Zealand offre due modi per richiedere una NZeTA: il sito web e l'app per dispositivi mobili. L'app è pubblicata dal Ministry of Business, Innovation and Employment (MBIE) neozelandese, che la descrive come l'app gratuita e ufficiale del governo della Nuova Zelanda.`,
      },
      { h2: "Dove scaricarla" },
      {
        ul: [
          `Apple App Store (iOS): elencata come NZeTA, sviluppatore Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): sviluppatore Ministry Of Business, Innovation & Employment, nome del pacchetto nz.govt.mbie.eta.`,
          `I link a entrambi gli store si trovano nella pagina NZeTA di Immigration New Zealand.`,
        ],
      },
      {
        p: `Il download è gratuito. La richiesta e il pagamento delle tariffe, compreso l'International Visitor Conservation and Tourism Levy (IVL), avvengono nell'app.`,
      },
      { h2: "Che cosa fa l'app" },
      {
        ul: [
          `Scansiona il passaporto e ne acquisisce i dati.`,
          `Scansiona la carta di credito o di debito per il pagamento.`,
          `Consente di richiedere e pagare fino a 10 NZeTA per familiari o gruppi con un unico pagamento.`,
          `L'MBIE la definisce il modo più rapido per ottenere la NZeTA; la richiesta dovrebbe richiedere meno di 5 minuti.`,
        ],
      },
      { h2: "Perché l'app invece del sito web" },
      {
        p: `Secondo Immigration New Zealand, l'app costa meno del sito web e permette di presentare la richiesta per un massimo di 10 persone contemporaneamente. Sul sito web, invece, ogni persona ha bisogno di una richiesta separata. Immigration New Zealand indica il prezzo come «a partire da ${F.feeApp}».`,
      },
      { h2: "Novità secondo l'MBIE" },
      {
        ul: [
          `Versione 1.6.0 (26 ottobre 2025): dal 3 novembre 2025 i viaggiatori provenienti dalla Cina e dai paesi del Pacific Islands Forum titolari di un visto australiano idoneo possono richiedere una NZeTA per il viaggio dall'Australia alla Nuova Zelanda.`,
          `Versione 1.7.8: è stata migliorata la schermata di acquisizione dei dati del passaporto e sono state aggiunte informazioni su come Immigration New Zealand raccoglie e conserva i dati, in particolare quelli biometrici.`,
        ],
      },
      {
        note: `Lo stato di una richiesta si può verificare sulla pagina di Immigration New Zealand all'indirizzo nzeta.immigration.govt.nz/check-status.`,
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
    slug: "sito-ufficiale",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Sito ufficiale",
    title: "Sito web e app ufficiali della NZeTA: come riconoscerli",
    description:
      "Due canali ufficiali per la NZeTA: il sito web di Immigration New Zealand e la sua app. A quali indirizzi fare attenzione e quali pagine sono ufficiali.",
    related: ["richiesta-nzeta", "app-nzeta", "verifica-stato", "dichiarazione-di-arrivo"],
    blocks: [
      {
        p: `Immigration New Zealand raccomanda di richiedere la NZeTA tramite il sito web ufficiale o l'app ufficiale. In questa pagina trova gli indirizzi di questi canali, così da poter verificare dove si trova prima di inserire i dati del passaporto o della carta.`,
      },
      { h2: "I canali ufficiali" },
      {
        ul: [
          `Informazioni: immigration.govt.nz — la pagina NZeTA rimanda al modulo di richiesta e all'app.`,
          `Modulo di richiesta: nzeta.immigration.govt.nz`,
          `Verifica dello stato: nzeta.immigration.govt.nz/check-status`,
          `App: NZeTA, sviluppatore Ministry of Business, Innovation and Employment nell'App Store, pacchetto nz.govt.mbie.eta su Google Play.`,
        ],
      },
      { h2: "Il prezzo ufficiale" },
      {
        p: `Immigration New Zealand indica il prezzo come «a partire da ${F.feeApp}» e precisa che l'app costa meno del sito web. Come si compongono la tariffa di richiesta e il contributo è spiegato nella nostra pagina sui costi.`,
      },
      { h2: "Altre pagine ufficiali utili per il viaggio" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Secondo New Zealand Customs, chiunque entri in Nuova Zelanda deve presentare una dichiarazione, e la presentazione è gratuita.`,
      },
      {
        note: `Questo sito è una guida indipendente. Non riceve richieste né pagamenti. Le richieste di NZeTA si presentano esclusivamente tramite il sito web e l'app ufficiali indicati sopra.`,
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
    slug: "novita",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Novità",
    title: "Novità su NZeTA e frontiera: cambiamenti datati da fonti ufficiali",
    description:
      "Cambiamenti relativi a NZeTA, eGate e trasporti aeroportuali che riguardano i visitatori in Nuova Zelanda, ciascuno con data e fonte ufficiale.",
    related: ["egate-nuova-zelanda", "cos-e-la-nzeta", "trasporti-pubblici", "app-nzeta"],
    blocks: [
      {
        p: `Qui sono riportati i cambiamenti che abbiamo verificato sulle pagine ufficiali del governo neozelandese e degli operatori dei trasporti, a partire dai più recenti. L'elenco non è completo: vi compare solo ciò che abbiamo potuto confermare su una pagina ufficiale.`,
      },
      { h2: "23 novembre 2026 — Christchurch Metro non accetta più Metrocard né contanti" },
      {
        p: `Sugli autobus Metro di Christchurch la Metrocard e i contanti sono ancora accettati. Secondo il Christchurch Airport, però, verranno eliminati il 23 novembre 2026. Da quella data non sarà più possibile pagare le corse Metro con la Metrocard o in contanti. Per pagamenti e biglietti Metro utilizza ormai Motu Move.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Fino a settembre 2027 — sostituzione degli eGate" },
      {
        p: `New Zealand Customs sostituirà gli eGate in tutto il paese entro settembre 2027 e avverte che ciò potrebbe causare attese più lunghe del solito. Chi parte in questo periodo, secondo la dogana, deve assolutamente prevedere tempo aggiuntivo per la partenza e i controlli doganali.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 novembre 2025 — NZeTA per i cittadini della Cina e del Pacific Islands Forum in arrivo dall'Australia" },
      {
        p: `I cittadini della Cina o di un paese del Pacific Islands Forum che viaggiano dall'Australia alla Nuova Zelanda con un visto australiano idoneo possono richiedere una NZeTA. Secondo le note di versione dell'MBIE per la versione 1.6.0 dell'app NZeTA, ciò vale per i viaggi a partire dal 3 novembre 2025. Quali visti australiani siano idonei lo stabilisce Immigration New Zealand; lo verifichi sulla sua pagina NZeTA prima di presentare la richiesta. Per i titolari di passaporto italiano non cambia nulla.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 ottobre 2025 — eGate aperti ad altri 11 paesi e territori" },
      {
        p: `La dogana ha aperto i suoi eGate ai titolari di passaporto di Argentina, Brasile, Cile, Messico, Hong Kong, Malaysia, Taiwan, Thailandia, Filippine, Seychelles e San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Maggio 2025 — eGate aperti ad altri 11 paesi e territori" },
      {
        p: `La dogana ha aggiunto alla lista eGate Andorra, Islanda, Liechtenstein, Monaco, Norvegia, Città del Vaticano, Macao, Oman, Kuwait, Bahrein ed Emirati Arabi Uniti.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 settembre 2024 — eGate aperti a tutti i 27 Stati membri dell'UE" },
      {
        p: `Dal 23 settembre 2024 i titolari di un passaporto elettronico di uno qualsiasi dei 27 Stati membri dell'Unione europea, quindi anche dell'Italia, possono utilizzare gli eGate neozelandesi sia all'arrivo sia alla partenza.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 maggio 2024 — età minima per gli eGate abbassata da 12 a ${F.egateMinAge} anni` },
      {
        p: `La dogana ha abbassato l'età minima per gli eGate da 12 a ${F.egateMinAge} anni e ha aperto i varchi ad altri sei paesi.`,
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
