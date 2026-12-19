import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Guias (versão portuguesa, português europeu) — mesma estrutura que de-guides.ts.
 * ⚠️ Os números vêm de F (data/facts.ts). Não escrever valores no texto.
 * ⚠️ Leitores: titulares de passaporte português. Elegibilidade CONDICIONAL:
 *    a lista oficial indica "Portugal (passport holders who have the right to live permanently in Portugal)".
 *    Com esse direito → NZeTA sem visto; sem ele → fora da isenção de visto (Visitor Visa / ferramenta da INZ).
 *    O Brasil também consta da lista (sem condição). Portugal está na lista dos eGates.
 * ⚠️ Estadia: 3 meses por entrada (os 6 meses aplicam-se só a passaportes britânicos).
 */

/* Data de verificação das páginas de pages-guides.ts em inglês (= "15 November 2026") */
const CHECKED = "15 de novembro de 2026";
const DECISION = "72 horas"; // = F.decisionTypical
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

export const ptGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "documentos-necessarios",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Documentos necessários",
    title: "O que é necessário para pedir a NZeTA",
    description:
      "Um passaporte válido, uma fotografia do rosto, um endereço de correio eletrónico e um cartão de pagamento. Como deve ser a fotografia e que outras perguntas são feitas.",
    related: ["pedido-nzeta", "validade-do-passaporte", "criancas-e-bebes", "prazo-de-decisao"],
    blocks: [
      { p: `O pedido de NZeTA é breve. Para a maioria dos viajantes, basta ter à mão os quatro elementos indicados abaixo.` },
      {
        p: `Antes de mais, convém confirmar que o passaporte português dá acesso à NZeTA. Portugal consta da lista oficial de países e territórios isentos de visto com uma condição: abrange os titulares de passaporte que tenham o direito de residir permanentemente em Portugal. Quem tem esse direito pede uma NZeTA e não precisa de visto. Quem não o tem não está abrangido pela isenção de visto, ainda que viaje com passaporte português, e deve consultar a ferramenta da Immigration New Zealand ou pedir um visto de visitante (Visitor Visa). O Brasil também consta da lista, sem qualquer condição.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Os quatro elementos essenciais" },
      {
        ul: [
          `Um passaporte válido para a viagem — a autorização fica associada a esse passaporte.`,
          `Uma fotografia do rosto, tirada durante o próprio pedido.`,
          `Um endereço de correio eletrónico que possa ser consultado durante a viagem.`,
          `Um cartão de crédito ou de débito para o pagamento.`,
        ],
      },
      { h2: "Sobre a fotografia" },
      {
        p: `A aplicação tira a fotografia diretamente. Deve olhar-se de frente para a câmara, com iluminação uniforme, sem chapéu nem óculos de sol e com um fundo neutro. Devem evitar-se, sobretudo, sombras no rosto.`,
      },
      { h2: "Perguntas a que é necessário responder" },
      {
        ul: [
          `Antecedentes criminais, mesmo que a condenação seja antiga.`,
          `Se o requerente já foi expulso de algum país ou impedido de entrar.`,
          `O motivo da viagem e, no caso de passageiros de cruzeiro, o navio.`,
        ],
      },
      {
        note: `As respostas devem ser verdadeiras. Uma resposta que precise de ser verificada atrasa a decisão; uma resposta falsa pode levar à recusa e afetar pedidos futuros.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "verificar-estado",
    enSlug: "status-check",
    added: ADDED,
    nav: "Verificar o estado",
    title: "Como verificar o estado da NZeTA",
    description:
      "Para onde é enviada a confirmação, como verificar uma NZeTA já existente e o que fazer se o correio eletrónico não chegar.",
    related: ["prazo-de-decisao", "site-oficial", "validade", "nzeta-recusada"],
    blocks: [
      {
        p: `A decisão é enviada por correio eletrónico para o endereço indicado no pedido. Não é necessário imprimir nada — a autorização fica associada eletronicamente ao passaporte.`,
      },
      { h2: "Se o correio eletrónico não tiver chegado" },
      {
        ul: [
          `Verificar primeiro a pasta de spam ou de publicidade.`,
          `Confirmar se o endereço introduzido no pedido contém algum erro.`,
          `A Immigration New Zealand disponibiliza uma página própria para consultar o estado: nzeta.immigration.govt.nz/check-status.`,
          `Aguardar todo o prazo de tratamento antes de concluir que algo correu mal.`,
        ],
      },
      { h2: "Verificar uma NZeTA mais antiga" },
      {
        p: `Se o pedido foi feito há mais de ${F.validYears} anos, a NZeTA já caducou. Em caso de dúvida sobre a validade, a forma mais segura de a confirmar é através do canal oficial da Immigration New Zealand — e não de um site de terceiros que peça o número do passaporte.`,
      },
      {
        note: `Atenção ao local onde se introduzem os dados do passaporte. Os únicos canais autênticos são immigration.govt.nz e a aplicação oficial.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "seis-meses-em-doze-meses",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} meses em 12 meses`,
    title: `A regra que limita realmente a estadia: ${F.stayMaxInTwelveMonths} meses em 12 meses`,
    description: `Os ${F.stayMonths} meses por entrada não são tudo: no total, é possível permanecer na Nova Zelândia no máximo ${F.stayMaxInTwelveMonths} meses num período de 12 meses, independentemente do número de viagens.`,
    related: ["duracao-da-estadia", "sair-e-regressar", "prolongar-a-estadia", "nzeta-ou-visto"],
    blocks: [
      {
        p: `Muitos guias ficam por «${F.stayMonths} meses por entrada». É verdade, mas não é esse o limite em que os viajantes costumam esbarrar. A Immigration New Zealand limita também a duração total: é possível visitar a Nova Zelândia durante, no máximo, ${F.stayMaxInTwelveMonths} meses num período de ${2 * F.stayMaxInTwelveMonths} meses.`,
      },
      { h2: "Porque existem dois números" },
      {
        p: `O limite por entrada determina quanto tempo pode durar cada estadia: com passaporte português, ${F.stayMonths} meses (os ${F.stayUkMonths} meses aplicam-se apenas a passaportes britânicos). A regra dos «${F.stayMaxInTwelveMonths} meses em ${2 * F.stayMaxInTwelveMonths}» determina quanto do ano se pode passar no país no total. Ambos os limites têm de ser respeitados.`,
      },
      { h2: "O que isto significa na prática" },
      {
        ul: [
          `Duas estadias separadas de ${F.stayMonths} meses cada num ano atingem o limite máximo de ${F.stayMaxInTwelveMonths} meses.`,
          `O período é móvel e não corresponde ao ano civil — conta-se para trás a partir do dia em que se pretende entrar.`,
        ],
      },
      { h2: `Se os ${F.stayMaxInTwelveMonths} meses já tiverem sido esgotados` },
      {
        p: `A Immigration New Zealand é clara: quem já tiver permanecido ${F.stayMaxInTwelveMonths} meses na Nova Zelândia num período de 12 meses tem de pedir um visto de visitante (Visitor Visa) antes da viagem. Viajar com a NZeTA deixa de ser uma opção, e a decisão é tomada antes do embarque.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Uma NZeTA aprovada não anula esta regra. Permite viajar, mas não confirma que o limite de ${F.stayMaxInTwelveMonths} meses ainda não foi atingido.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "sair-e-regressar",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Sair e regressar",
    title: `Os ${F.stayMonths} meses recomeçam quando se sai do país por pouco tempo?`,
    description: `Uma ida à Austrália e o regresso não dão direito a novos ${F.stayMonths} meses. O que recomeça, o que não recomeça e porque é que entradas repetidas suscitam perguntas.`,
    related: ["seis-meses-em-doze-meses", "duracao-da-estadia", "prolongar-a-estadia", "validade-do-passaporte"],
    blocks: [
      {
        p: `Na entrada sem visto na Nova Zelândia, este ponto é frequentemente mal compreendido. A resposta curta é não. Uma deslocação à Austrália ou a uma ilha do Pacífico, seguida de regresso, não dá direito a ${F.stayMonths} meses novos.`,
      },
      { h2: "O que recomeça e o que não recomeça" },
      {
        ul: [
          `O prazo por entrada recomeça de facto — cada nova entrada é uma nova estadia de até ${F.stayMonths} meses.`,
          `O limite total não recomeça — mantém-se o máximo de ${F.stayMaxInTwelveMonths} meses num período de ${2 * F.stayMaxInTwelveMonths} meses.`,
          `A NZeTA não é afetada em caso algum: é válida durante ${F.validYears} anos e para várias entradas.`,
        ],
      },
      {
        p: `Sair do país não cria tempo novo. Apenas divide o tempo disponível por várias estadias. Quem já tiver usado 4 dos ${F.stayMaxInTwelveMonths} meses fica, depois de sair e voltar a entrar, com 2.`,
      },
      { h2: "O padrão conta tanto como as contas" },
      {
        p: `Os agentes de fronteira analisam o historial de viagens no seu conjunto, e não cada entrada isoladamente. Quem sai do país a cada três meses durante três dias e passa o resto do ano na Nova Zelândia vive lá, digam os carimbos o que disserem. É de esperar perguntas sobre os laços com o país de origem, o trabalho e a forma de financiar uma estadia longa.`,
      },
      { h2: "O que levar ao voltar a entrar" },
      {
        ul: [
          `O bilhete de continuação de viagem ou de regresso.`,
          `Comprovativos de meios suficientes — ${F.fundsPerMonth} por mês, ou ${F.fundsPerMonthPrepaid} por mês se o alojamento já estiver pago.`,
          `Algo que demonstre o regresso: um emprego, um contrato de arrendamento, uma matrícula, compromissos familiares.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Se o plano exigir realmente mais de ${F.stayMaxInTwelveMonths} meses por ano, deve pedir-se um visto de visitante antes da viagem, em vez de contar com entradas repetidas.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prolongar-a-estadia",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prolongar a estadia",
    title: "É possível prolongar uma estadia sem visto na Nova Zelândia?",
    description:
      "A NZeTA, em si, não pode ser prolongada. É possível pedir um visto de visitante a partir da Nova Zelândia — e o momento do pedido é determinante.",
    related: ["seis-meses-em-doze-meses", "duracao-da-estadia", "nzeta-ou-visto", "tratamento-medico"],
    blocks: [
      {
        p: `A NZeTA não é um visto e não tem um procedimento de prorrogação. A autorização, válida durante ${F.validYears} anos, diz respeito à permissão de embarcar — não à permissão de permanecer mais tempo. Quem pretenda ficar para além da estadia sem visto precisa de outro estatuto: um visto de visitante (Visitor Visa).`,
      },
      { h2: "Fazer o pedido antes de a estadia terminar" },
      {
        p: `Um pedido apresentado enquanto a permanência na Nova Zelândia ainda é legal é tratado de forma muito diferente de um pedido feito depois de terminado o período autorizado. Ultrapassado o prazo, a permanência no país passa a ser ilegal. Isso afeta pedidos futuros na Nova Zelândia e pode ter consequências noutros países. A data não deve ser ultrapassada enquanto se pondera a decisão.`,
      },
      { h2: `O limite de ${F.stayMaxInTwelveMonths} meses continua a aplicar-se` },
      {
        p: `Também um visto de visitante está sujeito ao limite total para visitantes. Segundo as regras da Immigration New Zealand, os visitantes podem permanecer na Nova Zelândia no máximo ${F.stayMaxInTwelveMonths} meses num período de ${2 * F.stayMaxInTwelveMonths} meses; uma estadia mais longa tem de ser especificamente fundamentada.`,
      },
      { h2: "O que um visto de visitante exige e a NZeTA não" },
      {
        ul: [
          `Comprovativos de meios suficientes para todo o período prolongado.`,
          `Um motivo para a estadia mais longa que seja compatível com uma visita.`,
          `Provas de que a saída do país vai ocorrer — laços com o país de origem.`,
          `Em alguns casos, documentação médica ou comprovativos de idoneidade.`,
        ],
      },
      { h2: "O que um prolongamento não dá" },
      {
        ul: [
          `O direito de trabalhar para um empregador neozelandês.`,
          `Estudos sem limite — enquanto visitante, a formação está limitada a ${F.studyMonthsInTwelveMonths} meses num período de ${2 * F.stayMaxInTwelveMonths} meses.`,
          `Um direito de residência (Residence) nem um caminho para o obter.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Os pedidos são apresentados exclusivamente à Immigration New Zealand. Nenhum terceiro pode prolongar uma estadia em nome do viajante, e nenhum serviço pago acelera a decisão.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "validade-do-passaporte",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Validade do passaporte",
    title: "Durante quanto tempo tem o passaporte de ser válido para a Nova Zelândia?",
    description: `O passaporte tem de ser válido durante, pelo menos, ${F.passportValidityMonths} meses após a data prevista de saída da Nova Zelândia — e não a partir da entrada. Um passaporte novo invalida a NZeTA.`,
    related: ["validade", "dupla-nacionalidade", "criancas-e-bebes", "duracao-da-estadia"],
    blocks: [
      {
        p: `A Immigration New Zealand exige que o passaporte seja válido durante, pelo menos, ${F.passportValidityMonths} meses para além da data em que se pretende sair da Nova Zelândia. Convém ler com atenção: conta-se a partir da saída, não da entrada. Um passaporte que caduca quatro meses depois da chegada pode não ser suficiente para uma estadia de três meses.`,
      },
      { h2: "Contar a partir do fim da viagem" },
      {
        ul: [
          `Tomar como referência a data prevista de saída da Nova Zelândia.`,
          `Acrescentar ${F.passportValidityMonths} meses.`,
          `Nessa data, o passaporte tem de continuar válido.`,
        ],
      },
      { h2: "Passaporte novo significa NZeTA nova" },
      {
        p: `A NZeTA está associada eletronicamente ao passaporte com que foi pedida. Quando o passaporte é renovado, a autorização não passa para o novo — mesmo que os ${F.validYears} anos ainda não tenham terminado. É necessário pedir uma nova antes da viagem.`,
      },
      { h2: "Viajar com o passaporte usado no pedido" },
      {
        p: `Quem tem mais de uma nacionalidade deve apresentar no check-in o passaporte a que a NZeTA está associada. Se for apresentado o outro passaporte, o sistema não encontra qualquer autorização e o embarque não é possível.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Os passaportes danificados constituem um risco próprio. Uma página de dados danificada pela água ou rasgada pode ser recusada, mesmo que a data de validade seja adequada, e o chip pode não ser lido pela aplicação NZeTA.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franquias-aduaneiras",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Franquias aduaneiras",
    title: "Franquias aduaneiras na Nova Zelândia: mercadorias, álcool, tabaco e numerário",
    description: `Mercadorias acima de ${F.customsGoodsAllowance}, mais de ${F.customsCigarettes} cigarros e numerário a partir de ${F.customsCashThreshold} têm de ser declarados à chegada.`,
    related: ["biosseguranca", "declaracao-de-chegada", "medicamentos", "dinheiro-e-gorjetas"],
    blocks: [
      {
        p: `A alfândega e a biossegurança são dois controlos distintos, cada um com as suas regras. A biossegurança trata de tudo o que possa prejudicar a natureza da Nova Zelândia; a alfândega trata de direitos, do GST e de mercadorias proibidas. É possível passar num controlo e ser retido no outro.`,
      },
      { h2: "Mercadorias compradas no estrangeiro" },
      {
        p: `As mercadorias de valor total superior a ${F.customsGoodsAllowance} adquiridas no estrangeiro ou compradas em lojas francas têm de ser declaradas — incluindo presentes. Os companheiros de viagem não podem somar as respetivas franquias para obter um valor maior.`,
      },
      { h2: "Álcool e tabaco" },
      {
        ul: [
          `As franquias de álcool e tabaco só se aplicam a partir dos ${F.customsAlcoholAgeMin} anos.`,
          `Álcool: mais de ${F.customsSpiritsBottles} garrafas de bebidas espirituosas (até 1,125 litros cada) e ${F.customsWineBeerLitres} litros de vinho ou cerveja têm de ser declarados.`,
          `Tabaco: mais de ${F.customsCigarettes} cigarros ou ${F.customsCigarettes} gramas de produtos de tabaco têm de ser declarados.`,
        ],
      },
      { h2: "Numerário" },
      {
        p: `Quem transporte ${F.customsCashThreshold} ou mais — ou o equivalente noutra moeda — tem de o declarar. Incluem-se também cheques de viagem, cheques bancários e ordens de pagamento, e não apenas notas. A declaração, em si, não constitui problema; a falta dela, sim.`,
      },
      { h2: "Quanto custa um erro" },
      {
        p: `Uma declaração falsa ou incorreta implica uma coima imediata de ${F.biosecurityInstantFine} — o mesmo valor aplicado aos bens de risco para a biossegurança não declarados.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `As compras em lojas francas feitas a caminho da Nova Zelândia também contam para a franquia de mercadorias. O facto de terem sido adquiridas na zona de segurança não altera isso.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicamentos",
    enSlug: "medicines",
    added: ADDED,
    nav: "Medicamentos",
    title: "Levar medicamentos sujeitos a receita médica para a Nova Zelândia",
    description: `São permitidas quantidades até ${F.medsMonthsPrescription} meses de medicamentos sujeitos a receita médica; no caso de estupefacientes, apenas ${F.medsMonthsControlled} mês. Ambos exigem comprovativos e declaração.`,
    related: ["franquias-aduaneiras", "declaracao-de-chegada", "cuidados-de-saude", "liquidos-bagagem-de-mao"],
    blocks: [
      {
        p: `A Nova Zelândia trata os medicamentos para uso pessoal como uma importação, e as regras dependem do medicamento em causa. Um erro neste ponto é uma das poucas formas de uma chegada simples se transformar numa longa conversa na fronteira.`,
      },
      { h2: "Os dois limites" },
      {
        ul: [
          `Medicamentos sujeitos a receita médica: até ${F.medsMonthsPrescription} meses de tratamento.`,
          `Contracetivos orais: até ${F.medsMonthsContraceptive} meses de tratamento.`,
          `Medicamentos que são também estupefacientes (controlled drugs): apenas ${F.medsMonthsControlled} mês de tratamento.`,
        ],
      },
      {
        p: `É nos estupefacientes que a questão se torna delicada. Analgésicos fortes, alguns medicamentos para a PHDA e alguns medicamentos para dormir enquadram-se nesta categoria, mesmo que no país de origem sejam receitados com toda a normalidade.`,
      },
      { h2: "O que é necessário levar" },
      {
        ul: [
          `Uma cópia da receita ou uma declaração médica que comprove o tratamento com o medicamento.`,
          `O medicamento na embalagem original rotulada — e não numa caixa de comprimidos.`,
          `No caso de estupefacientes, a declaração deve indicar o nome e a dosagem do medicamento.`,
        ],
      },
      { h2: "Declarar" },
      {
        p: `Os medicamentos são indicados na New Zealand Traveller Declaration. Os estupefacientes têm de ser declarados. A declaração não constitui problema; chegar com um estupefaciente não declarado, sim.`,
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
        note: `Se a viagem durar mais do que a quantidade permitida, deve organizar-se o tratamento na Nova Zelândia em vez de levar mais medicamentos. O que exceder a quantidade permitida é considerado importação e deixa de ser uso pessoal.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruzeiros",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Cruzeiros",
    title: "Os passageiros de cruzeiro precisam de NZeTA — seja qual for a nacionalidade",
    description:
      "Na chegada em navio de cruzeiro, a lista de países isentos de visto não é relevante: todos os passageiros precisam de NZeTA, incluindo os bebés.",
    related: ["validade", "criancas-e-bebes", "pedido-nzeta", "declaracao-de-chegada"],
    blocks: [
      {
        p: `Esta regra funciona de forma diferente do que muitos esperam. Nas viagens de avião, a NZeTA destina-se apenas a passaportes de países isentos de visto. Nos cruzeiros, aplica-se a todos — seja qual for o passaporte. Para quem viaja de cruzeiro com passaporte português, isto significa que é sempre necessária uma NZeTA, independentemente da condição de residência permanente que se aplica às viagens de avião.`,
      },
      { h2: "Porque é diferente" },
      {
        p: `Um navio de cruzeiro faz escala em vários portos em poucos dias. Em vez de controlar cada passageiro individualmente em cada porto, a Nova Zelândia exige a autorização prévia de todos os passageiros e trata a chegada do navio no seu conjunto.`,
      },
      { h2: "O que isto significa na prática" },
      {
        ul: [
          `Cada passageiro precisa da sua própria NZeTA, incluindo os bebés.`,
          `A nacionalidade não isenta — a lista de países isentos de visto não é aqui o critério.`,
          `A NZeTA deve ser pedida antes do embarque, e não apenas no primeiro porto neozelandês.`,
        ],
      },
      { h2: "Não contar com a companhia de cruzeiros" },
      {
        p: `Algumas companhias de cruzeiros lembram os passageiros, outras não — a responsabilidade é sempre do viajante. Ser impedido de embarcar no início de um cruzeiro é pior do que uma recusa no aeroporto, porque o navio parte sem o passageiro.`,
      },
      { source: INZ_NZETA },
      {
        note: `A autorização é válida durante ${F.validYears} anos. Um único pedido abrange, portanto, outros cruzeiros nesse período — desde que se mantenha o mesmo passaporte.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-recusada",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA recusada",
    title: "O que acontece se a NZeTA for recusada",
    description:
      "Uma NZeTA recusada não é o fim da viagem. Mas um novo pedido com os mesmos dados não altera o resultado. O que fazer a seguir.",
    related: ["prazo-de-decisao", "nzeta-ou-visto", "verificar-estado", "erros-comuns"],
    blocks: [
      {
        p: `A maioria dos pedidos de NZeTA é aprovada automaticamente. Quando um pedido não é aprovado, ou é encaminhado para análise manual — o que apenas demora mais — ou é recusado. São situações diferentes, que exigem respostas diferentes.`,
      },
      { h2: "Esclarecer primeiro qual é o caso" },
      {
        ul: [
          `Ainda em análise: a decisão demora normalmente ${DECISION}, por vezes mais. Deve aguardar-se, em vez de fazer um novo pedido.`,
          `Recusada: o pedido foi analisado e recusado. Outra NZeTA com os mesmos dados conduz ao mesmo resultado.`,
        ],
      },
      { h2: "Porque são recusadas as NZeTA" },
      {
        ul: [
          `O passaporte não está abrangido pela isenção de visto.`,
          `Os dados introduzidos não coincidem com os do passaporte.`,
          `Questões relativas a antecedentes criminais ou ao historial de imigração que exigem uma análise completa.`,
          `O tempo de visita disponível já foi esgotado.`,
        ],
      },
      { h2: "O que se pode fazer em alternativa" },
      {
        p: `Se a causa for um erro de introdução de dados, é legítimo corrigi-lo e fazer um novo pedido. Se a NZeTA não for uma opção, o caminho é um visto de visitante — um pedido mais completo, analisado por uma pessoa. Não se devem apresentar pedidos de NZeTA sucessivos na esperança de um resultado diferente: esse padrão passa a fazer parte do processo do requerente.`,
      },
      { h2: "Não recorrer a terceiros para «resolver» a situação" },
      {
        p: `Nenhum intermediário tem influência na decisão, e nenhum pode recorrer em nome do viajante. Os pedidos são apresentados exclusivamente à Immigration New Zealand: ${F.feeApp} na aplicação ou ${F.feeWeb} no site.`,
      },
      { source: INZ_NZETA },
      {
        note: `Mesmo uma NZeTA aprovada não garante a entrada. A decisão cabe à autoridade de fronteira à chegada, e uma recusa na fronteira é diferente de uma NZeTA recusada.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dupla-nacionalidade",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dupla nacionalidade",
    title: "Dupla nacionalidade: com que passaporte se pede a NZeTA?",
    description:
      "A NZeTA está associada a um único passaporte, e é com esse que se deve viajar. Ter uma segunda nacionalidade não é problema — apresentar o passaporte errado no check-in, sim.",
    related: ["validade-do-passaporte", "validade", "erros-comuns", "pedido-nzeta"],
    blocks: [
      {
        p: `A regra é simples: a NZeTA está associada eletronicamente ao passaporte com que foi pedida, e é exatamente com esse passaporte que se deve viajar. Tudo o resto decorre daí.`,
      },
      { h2: "Que passaporte escolher" },
      {
        ul: [
          `Tem de ser um passaporte de um país ou território isento de visto — caso contrário, a NZeTA não é possível com esse documento. O passaporte português cumpre este requisito quando o titular tem o direito de residir permanentemente em Portugal; o passaporte brasileiro cumpre-o sem condições.`,
          `Se apenas um dos passaportes for elegível, deve usar-se esse.`,
          `Se ambos forem elegíveis, deve usar-se aquele que efetivamente se leva e apresenta no check-in.`,
        ],
      },
      { h2: "Onde as coisas correm mal" },
      {
        p: `A companhia aérea compara o passaporte apresentado com o registo. Se a NZeTA estiver associada ao outro passaporte, o sistema não encontra nada — e é por isso que o pessoal do check-in se orienta.`,
      },
      { h2: "Quando se renova um dos passaportes" },
      {
        p: `Um passaporte novo implica uma NZeTA nova, mesmo que a autorização fosse válida durante ${F.validYears} anos. Isto aplica-se ao passaporte a que a NZeTA está associada.`,
      },
      { h2: "Nacionalidade neozelandesa" },
      {
        p: `Se uma das nacionalidades for a neozelandesa, viaja-se com o passaporte neozelandês e não é necessária qualquer NZeTA. Um pedido com o outro passaporte não altera isso.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "criancas-e-bebes",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Crianças e bebés",
    title: "As crianças e os bebés precisam de NZeTA própria?",
    description:
      "Sim. Cada pessoa que viaja precisa de uma NZeTA em nome próprio — incluindo os bebés que viajam ao colo dos pais, sem lugar próprio.",
    related: ["custo", "documentos-necessarios", "validade-do-passaporte", "cruzeiros"],
    blocks: [
      {
        p: `Sim — cada pessoa que viaja precisa de uma, incluindo os bebés. Não existe pedido familiar, e uma criança não pode ser incluída na autorização de um dos pais. Cada pessoa tem o seu próprio passaporte e, por conseguinte, a sua própria NZeTA.`,
      },
      { h2: "Isto aplica-se também a" },
      {
        ul: [
          `Bebés que viajam ao colo de um dos pais, sem lugar próprio.`,
          `Crianças incluídas na reserva dos pais, mas com passaporte próprio.`,
          `Passageiros de cruzeiro de qualquer idade.`,
        ],
      },
      { h2: "Pedido para uma criança" },
      {
        ul: [
          `Devem usar-se os dados do passaporte da criança, e não os de um dos pais.`,
          `Os requisitos da fotografia aplicam-se também às crianças — com especial atenção no caso dos bebés.`,
          `Cada pedido custa ${F.feeApp} na aplicação ou ${F.feeWeb} no site, a que acresce a taxa de ${F.ivl}, quando aplicável.`,
        ],
      },
      { h2: "Fazer as contas para toda a família" },
      {
        p: `Uma família de quatro pessoas apresenta quatro pedidos separados e paga quatro vezes a taxa. Quem faz todos os pedidos através da aplicação poupa, por pessoa, a diferença entre ${F.feeApp} e ${F.feeWeb} — o que, somado, faz diferença.`,
      },
      { h2: "Os passaportes das crianças caducam mais cedo" },
      {
        p: `Os passaportes das crianças são emitidos por períodos mais curtos do que os dos adultos. Uma NZeTA é válida durante ${F.validYears} anos, mas o passaporte de uma criança pode caducar antes — e, nesse caso, a NZeTA deixa também de poder ser utilizada. Convém verificar a data de validade antes de assumir que a autorização do ano anterior abrange a viagem deste ano.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "cidadaos-e-residentes-australianos",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Residência na Austrália",
    title: "Os cidadãos australianos não precisam de NZeTA, os residentes permanentes sim",
    description:
      "Os cidadãos australianos não precisam de visto nem de NZeTA para a Nova Zelândia. Quem tem apenas residência permanente na Austrália precisa de uma antes do voo.",
    related: ["dupla-nacionalidade", "o-que-e-a-nzeta", "pedido-nzeta", "que-autorizacao-de-viagem"],
    blocks: [
      {
        p: `Esta página interessa a quem vive na Austrália ou tem, além da nacionalidade portuguesa, a nacionalidade australiana. A Nova Zelândia trata de forma diferente a cidadania australiana e a residência permanente na Austrália (Permanent Residence) — convém sabê-lo antes de reservar.`,
      },
      { h2: "Para cidadãos australianos" },
      {
        p: `Não é necessário visto nem NZeTA. A Immigration New Zealand inclui os cidadãos australianos entre os viajantes que não precisam de nenhum dos dois. Viaja-se, ainda assim, com o passaporte australiano e preenche-se a declaração de chegada, como todos os outros. Quem tiver também passaporte português deve ter em conta com que passaporte viaja — ver a página sobre dupla nacionalidade.`,
      },
      { h2: "Para residentes permanentes na Austrália" },
      {
        p: `É necessária uma NZeTA. A residência permanente na Austrália não confere o mesmo direito de entrada que a cidadania, e as companhias aéreas verificam antes do embarque se a autorização existe. Com passaporte português — desde que o titular tenha o direito de residir permanentemente em Portugal — o pedido faz-se como para qualquer outro viajante: antes da viagem, e não no aeroporto.`,
      },
      {
        note: `Um visto australiano não é o mesmo que a residência permanente na Austrália. Em caso de dúvida sobre o estatuto detido, deve consultar-se a carta de concessão (grant letter) do Department of Home Affairs antes de contar com ele.`,
      },
      { h2: "Continuação da viagem para a Austrália" },
      {
        p: `Quem passa pela Nova Zelândia a caminho da Austrália ou vindo de lá precisa, para entrar na Austrália, de um visto válido emitido pelo governo australiano. A Nova Zelândia não o emite, e a NZeTA não o substitui.`,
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
    slug: "tratamento-medico",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Tratamento médico",
    title: "Viajar para a Nova Zelândia para tratamento médico? A NZeTA não basta",
    description:
      "Quando o objetivo da viagem é um tratamento médico, a Immigration New Zealand exige um Medical Treatment Visitor Visa. A NZeTA não abrange este caso.",
    related: ["cuidados-de-saude", "nzeta-ou-visto", "prolongar-a-estadia", "medicamentos"],
    blocks: [
      {
        p: `Uma NZeTA abrange visitas habituais — férias, visitas a familiares, compromissos profissionais. Quem viaja com o objetivo específico de receber tratamento está sujeito a outras regras.`,
      },
      { h2: "O que é necessário em alternativa" },
      {
        p: `A Immigration New Zealand remete os viajantes que se deslocam para tratamento médico para o Medical Treatment Visitor Visa. Trata-se de um pedido de visto com requisitos próprios, e não de algo para o qual a NZeTA possa ser utilizada.`,
      },
      { h2: "Em caso de doença durante a viagem" },
      {
        p: `É uma situação diferente. Receber tratamento por algo que acontece durante a visita não é o mesmo que viajar com o objetivo de receber tratamento. Se, por esse motivo, for necessário permanecer mais tempo do que a estadia permite, trata-se de um prolongamento — que deve ser tratado antes de terminar a estadia em curso.`,
      },
      {
        note: `O sistema público de saúde da Nova Zelândia não abrange a maioria dos visitantes. Deve contratar-se um seguro de viagem com cobertura de saúde antes da partida, seja qual for o motivo da viagem.`,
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
    slug: "nzeta-ou-visto",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA ou visto?",
    title: "NZeTA ou visto de visitante: o que é realmente necessário?",
    description: `A NZeTA abrange visitas curtas com passaporte isento de visto. Estadias mais longas, trabalho, estudos de mais de ${F.studyMonthsInTwelveMonths} meses e tratamento médico exigem um visto.`,
    related: ["o-que-e-a-nzeta", "duracao-da-estadia", "trabalho-e-estudo", "tratamento-medico"],
    blocks: [
      {
        p: `A maioria dos viajantes só precisa de responder a duas perguntas: o passaporte está abrangido pela isenção de visto, e a viagem enquadra-se numa visita? Se a resposta a ambas for sim, a NZeTA é o caminho certo. No caso do passaporte português, a primeira pergunta tem uma condição: Portugal consta da lista oficial apenas para os titulares de passaporte que tenham o direito de residir permanentemente em Portugal. Com esse direito, pede-se uma NZeTA e não é necessário visto, pelo que o decisivo é a segunda pergunta. Sem esse direito, o passaporte português não está abrangido pela isenção de visto: deve verificar-se na ferramenta da Immigration New Zealand o que é exigido ou pedir um visto de visitante (Visitor Visa). O Brasil também consta da lista, sem condições.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Uma NZeTA é suficiente quando" },
      {
        ul: [
          `Se tem um passaporte de um país ou território isento de visto — no caso de Portugal, com o direito de residir permanentemente no país.`,
          `Cada estadia não excede ${F.stayMonths} meses (os ${F.stayUkMonths} meses aplicam-se apenas a quem viaja com passaporte britânico).`,
          `Não se trabalha e os estudos não duram mais de ${F.studyMonthsInTwelveMonths} meses.`,
        ],
      },
      { h2: "É necessário um visto de visitante quando" },
      {
        ul: [
          `O passaporte não consta da lista de países isentos de visto, ou não se cumpre a condição associada (no caso de Portugal, o direito de residir permanentemente no país).`,
          `Se pretende ficar mais tempo do que a isenção de visto permite.`,
          `Já se passaram ${F.stayMaxInTwelveMonths} meses no país nos últimos 12 meses.`,
          `A viagem tem por objetivo um tratamento médico.`,
          `Se faz escala num aeroporto que não o de Auckland.`,
        ],
      },
      { h2: "A diferença de preço é grande" },
      {
        p: `Uma NZeTA custa ${F.feeApp} através da aplicação oficial, mais a taxa de ${F.ivl}, ou seja, ${F.totalApp} no total. Um visto de visitante custa bastante mais e a decisão é mais demorada. Mais uma razão para verificar, antes de pagar, o que se aplica a cada caso.`,
      },
      {
        note: `A Immigration New Zealand disponibiliza uma ferramenta de verificação que responde com precisão a esta pergunta para cada passaporte e cada viagem. Deve ser utilizada, em vez de se tirarem conclusões de um resumo — incluindo este.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts em inglês · verificado a 15 de novembro de 2026) ── */
  {
    slug: "erros-comuns",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Erros comuns",
    title: "Erros comuns na NZeTA — e como evitá-los",
    description:
      "Passaporte errado, dados que não coincidem, pedido tardio, NZTD esquecida: erros que podem impedir o embarque, cada um com base em informação oficial.",
    related: ["pedido-nzeta", "dupla-nacionalidade", "declaracao-de-chegada", "app-nzeta"],
    blocks: [
      {
        p: `Cada um dos pontos seguintes baseia-se no que a Immigration New Zealand e a alfândega neozelandesa (New Zealand Customs) publicam. A maioria é fácil de evitar quando se conhece antes de fazer o pedido.`,
      },
      { h2: "1. Pedir a NZeTA com outro passaporte" },
      {
        p: `Segundo a Immigration New Zealand, a NZeTA tem de ser pedida com um passaporte, e precisamente com aquele com que se viaja. Quem tiver mais de um passaporte deve pedi-la com o que vai apresentar no check-in.`,
      },
      { h2: "2. Dados que não coincidem com o passaporte" },
      {
        p: `Os dados da NZeTA têm de coincidir sempre com os do passaporte com que se viaja para a Nova Zelândia. Antes de submeter o pedido, devem comparar-se o nome, o número do passaporte e as datas com o próprio passaporte.`,
      },
      { h2: "3. Fazer o pedido muito perto da partida" },
      {
        p: `A Immigration New Zealand pede que se contem ${DECISION}. Segundo a própria entidade, a análise pode demorar até 3 dias, e mais se for necessária uma verificação mais aprofundada. A NZeTA deve ser pedida com boa antecedência em relação ao voo.`,
      },
      { h2: "4. Assumir que um pedido serve para toda a família" },
      {
        p: `No site, é necessário um pedido separado para cada pessoa que viaja. Na aplicação oficial, é possível pedir NZeTA para até 10 pessoas de uma só vez.`,
      },
      { h2: "5. Chegar ao check-in sem a confirmação" },
      {
        p: `Segundo a Immigration New Zealand, o correio eletrónico de confirmação da NZeTA deve estar disponível no check-in. Convém guardá-lo de forma a poder abri-lo no aeroporto.`,
      },
      { h2: "6. Utilizar um canal não oficial" },
      {
        p: `A Immigration New Zealand recomenda que a NZeTA seja pedida através do site oficial ou da aplicação oficial. Os endereços de ambos os canais constam da nossa página sobre o site e a aplicação oficiais.`,
      },
      { h2: "7. Esquecer a New Zealand Traveller Declaration" },
      {
        p: `A NZeTA e a New Zealand Traveller Declaration (NZTD) são duas coisas distintas. Segundo a New Zealand Customs, todas as pessoas que entram na Nova Zelândia têm de preencher uma NZTD.`,
      },
      { h2: "8. Confundir trânsito com escala" },
      {
        ul: [
          `O trânsito pela Nova Zelândia só é possível através do Auckland International Airport.`,
          `É obrigatório permanecer na zona de trânsito do aeroporto.`,
          `É possível permanecer em trânsito até 24 horas. Quem tiver de ficar mais de 24 horas não é passageiro em trânsito.`,
        ],
      },
      { h2: "9. Perder de vista o limite de 12 meses" },
      {
        p: `Segundo a Immigration New Zealand, é possível permanecer na Nova Zelândia no máximo ${F.stayMaxInTwelveMonths} meses num período de 12 meses. Por isso, devem somar-se as estadias anteriores antes de planear a viagem seguinte. É ainda necessário dispor de, pelo menos, ${F.fundsPerMonth} por mês, ou ${F.fundsPerMonthPrepaid} por mês se o alojamento já estiver pago.`,
      },
      {
        note: `Em caso de dúvida sobre se algum destes pontos se aplica à viagem, deve consultar-se a página da NZeTA da Immigration New Zealand antes da partida.`,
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
    nav: "A aplicação NZeTA",
    title: "A aplicação oficial NZeTA: o que permite fazer e quem a disponibiliza",
    description:
      "A aplicação gratuita NZeTA é do ministério neozelandês MBIE. Disponível para iOS e Android, até 10 pessoas por pagamento, mais barata do que o site.",
    related: ["pedido-nzeta", "site-oficial", "criancas-e-bebes", "erros-comuns"],
    blocks: [
      {
        p: `A Immigration New Zealand oferece duas formas de pedir uma NZeTA: o site e a aplicação móvel. A aplicação é disponibilizada pelo Ministry of Business, Innovation and Employment (MBIE) da Nova Zelândia, que a descreve como uma aplicação oficial e gratuita do governo neozelandês.`,
      },
      { h2: "Onde obtê-la" },
      {
        ul: [
          `Apple App Store (iOS): com o nome NZeTA, programador Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): programador Ministry Of Business, Innovation & Employment, nome do pacote nz.govt.mbie.eta.`,
          `As ligações para as duas lojas constam da página da NZeTA da Immigration New Zealand.`,
        ],
      },
      {
        p: `A transferência é gratuita. O pedido e o pagamento das taxas, incluindo a International Visitor Conservation and Tourism Levy (IVL), são feitos na aplicação.`,
      },
      { h2: "O que a aplicação permite fazer" },
      {
        ul: [
          `Digitaliza o passaporte e importa assim os dados.`,
          `Digitaliza o cartão de crédito ou de débito para o pagamento.`,
          `Permite pedir e pagar até 10 NZeTA para a família ou um grupo num único pagamento.`,
          `O MBIE apresenta a aplicação como a forma mais rápida de obter a NZeTA; o pedido deverá demorar menos de 5 minutos.`,
        ],
      },
      { h2: "Porquê a aplicação e não o site" },
      {
        p: `Segundo a Immigration New Zealand, a aplicação é mais barata do que o site e permite fazer o pedido para até 10 pessoas de uma só vez. No site, cada pessoa precisa de um pedido próprio. A Immigration New Zealand indica o preço como «a partir de ${F.feeApp}».`,
      },
      { h2: "Novidades segundo o MBIE" },
      {
        ul: [
          `Versão 1.6.0 (26 de outubro de 2025): desde 3 de novembro de 2025, os viajantes da China e dos países do Pacific Islands Forum com um visto australiano elegível podem pedir uma NZeTA para viajar da Austrália para a Nova Zelândia.`,
          `Versão 1.7.8: o ecrã de recolha dos dados do passaporte foi melhorado e há mais informação sobre a forma como a Immigration New Zealand recolhe e conserva dados, em especial dados biométricos.`,
        ],
      },
      {
        note: `O estado de um pedido pode ser consultado na página da Immigration New Zealand em nzeta.immigration.govt.nz/check-status.`,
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
    slug: "site-oficial",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Site oficial",
    title: "Site e aplicação oficiais da NZeTA: como os reconhecer",
    description:
      "Duas vias oficiais para a NZeTA: o site da Immigration New Zealand e a respetiva aplicação. Que endereços verificar e que páginas são oficiais.",
    related: ["pedido-nzeta", "app-nzeta", "verificar-estado", "declaracao-de-chegada"],
    blocks: [
      {
        p: `A Immigration New Zealand recomenda que a NZeTA seja pedida através do site oficial ou da aplicação oficial. Esta página reúne os endereços desses canais, para que seja possível confirmar onde se está antes de introduzir dados do passaporte ou do cartão.`,
      },
      { h2: "Os canais oficiais" },
      {
        ul: [
          `Informação: immigration.govt.nz — a página da NZeTA tem ligações para o formulário de pedido e para a aplicação.`,
          `Formulário de pedido: nzeta.immigration.govt.nz`,
          `Consulta do estado: nzeta.immigration.govt.nz/check-status`,
          `Aplicação: NZeTA, programador Ministry of Business, Innovation and Employment na App Store, pacote nz.govt.mbie.eta no Google Play.`,
        ],
      },
      { h2: "O preço oficial" },
      {
        p: `A Immigration New Zealand indica o preço como «a partir de ${F.feeApp}» e refere que a aplicação é mais barata do que o site. A composição da taxa de pedido e da taxa adicional é explicada na nossa página sobre o custo.`,
      },
      { h2: "Outras páginas oficiais úteis para a viagem" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Segundo a New Zealand Customs, todas as pessoas que entram na Nova Zelândia têm de apresentar uma declaração, e a sua apresentação é gratuita.`,
      },
      {
        note: `Este site é um guia independente. Não recebe pedidos nem pagamentos. Os pedidos de NZeTA são apresentados exclusivamente através do site e da aplicação oficiais acima indicados.`,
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
    slug: "novidades",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Novidades",
    title: "Novidades sobre a NZeTA e a fronteira: alterações datadas, de fontes oficiais",
    description:
      "Alterações à NZeTA, aos eGates e aos transportes dos aeroportos que afetam os visitantes na Nova Zelândia — cada uma com data e fonte oficial.",
    related: ["egate-nova-zelandia", "o-que-e-a-nzeta", "transportes-publicos", "app-nzeta"],
    blocks: [
      {
        p: `Esta página reúne alterações confirmadas em páginas oficiais do governo neozelandês e dos operadores de transportes, das mais recentes para as mais antigas. A lista não é exaustiva: só é incluído o que foi possível confirmar numa página oficial.`,
      },
      { h2: "23 de novembro de 2026 — O Metro de Christchurch deixa de aceitar Metrocards e numerário" },
      {
        p: `Nos autocarros Metro de Christchurch, os Metrocards e o numerário ainda são aceites. Segundo o Christchurch Airport, serão, no entanto, abolidos a 23 de novembro de 2026. A partir dessa data, deixa de ser possível pagar as viagens no Metro com Metrocard ou em numerário. O Metro utiliza agora o Motu Move para pagamentos e bilhetes.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Até setembro de 2027 — Substituição dos eGates" },
      {
        p: `A New Zealand Customs está a substituir os eGates em todo o país até setembro de 2027 e alerta para a possibilidade de tempos de espera superiores ao habitual. Segundo a alfândega, quem sair do país neste período deve reservar tempo adicional para a partida e para os procedimentos aduaneiros.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 de novembro de 2025 — NZeTA para nacionais da China e do Pacific Islands Forum vindos da Austrália" },
      {
        p: `Os nacionais da China ou de um país do Pacific Islands Forum que viajem da Austrália para a Nova Zelândia com um visto australiano elegível podem pedir uma NZeTA. Segundo as notas da versão 1.6.0 da aplicação NZeTA publicadas pelo MBIE, isto aplica-se a viagens a partir de 3 de novembro de 2025. Os vistos australianos elegíveis são definidos pela Immigration New Zealand; convém verificá-lo na respetiva página da NZeTA antes de fazer o pedido. Para os titulares de passaporte português, esta alteração não muda nada.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 de outubro de 2025 — eGates para mais 11 países e territórios" },
      {
        p: `A alfândega abriu os eGates aos titulares de passaporte da Argentina, do Brasil, do Chile, do México, de Hong Kong, da Malásia, de Taiwan, da Tailândia, das Filipinas, das Seicheles e de São Marinho.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Maio de 2025 — eGates para mais 11 países e territórios" },
      {
        p: `A alfândega acrescentou à lista dos eGates Andorra, a Islândia, o Liechtenstein, o Mónaco, a Noruega, a Cidade do Vaticano, Macau, Omã, o Koweit, o Bahrein e os Emirados Árabes Unidos.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 de setembro de 2024 — eGates para os 27 Estados-Membros da UE" },
      {
        p: `Desde 23 de setembro de 2024, os titulares de passaporte eletrónico dos 27 Estados-Membros da União Europeia — incluindo Portugal — podem utilizar os eGates neozelandeses à entrada e à saída.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 de maio de 2024 — Idade mínima para os eGates reduzida de 12 para ${F.egateMinAge} anos` },
      {
        p: `A alfândega reduziu a idade mínima para utilizar os eGates de 12 para ${F.egateMinAge} anos e abriu-os a mais seis países.`,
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
