import { FACTS as F, type LangContent } from "./_schema";
import { PT_PRACTICAL } from "./pt-practical";

/* F.decisionTypical（"72 hours"）のポルトガル語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 horas"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * ポルトガル語（/pt/、欧州ポルトガル語）。読者＝ポルトガルのパスポート保持者。
 *
 * ⚠️ 条件つき: 公式リストは "Portugal (passport holders who have the right to live
 *    permanently in Portugal)"。ポルトガルに永住する権利がある旅券保持者だけがNZeTAで足りる。
 *    その権利がない旅券保持者はビザ免除の対象外＝Visitor Visa の確認・申請が必要。
 * ⚠️ ブラジルもリスト掲載（条件なし）。本文では what-is-nzeta で1回だけ触れる。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ ポルトガルは eGate 対象。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const pt: LangContent = {
  code: "pt",
  htmlLang: "pt-PT",
  label: "Português",
  audience: "Viajantes com passaporte português",
  siteName: "Guia NZeTA",
  tagline: "A autorização de viagem da Nova Zelândia, explicada passo a passo",
  homeTitle: `NZeTA: ${F.totalApp} no total, válida ${F.validYears} anos`,
  homeDescription: `Guia em português sobre a NZeTA: taxa de pedido de ${F.feeApp} mais a taxa turística de ${F.ivl}, ou seja, ${F.totalApp} no total. Válida ${F.validYears} anos, com estadias até ${F.stayMonths} meses por entrada.`,
  homeLead: `Os titulares de passaporte português que tenham o direito de residir permanentemente em Portugal não precisam de visto para viajar para a Nova Zelândia, mas sim de uma NZeTA: é esta a condição que consta da lista oficial de países isentos de visto. Um titular de passaporte português que não tenha esse direito não está abrangido pela isenção de visto e deve consultar a ferramenta de vistos da Immigration New Zealand ou pedir um visto de visitante (Visitor Visa). A NZeTA custa ${F.feeApp} na aplicação oficial, acrescidos da taxa de ${F.ivl}, ou seja, ${F.totalApp} no total. A decisão chega normalmente no prazo de ${DECISION}.`,
  officialLinkLabel: "Pedir no site oficial da Nova Zelândia",
  sticky: {
    title: `Pedir a NZeTA — ${F.totalApp} com a taxa incluída`,
    sub: "Aplicação e site oficiais da Immigration New Zealand · guia independente",
    button: "Pedir",
  },
  disclaimer:
    "Este site é um guia independente. Não faz parte do Governo da Nova Zelândia, não trata pedidos nem cobra quaisquer taxas.",
  ui: {
    updated: "Atualizado",
    pages: "Todos os temas",
    backToTop: "Voltar ao início",
    languages: "Idioma",
    years: "anos de validade",
    monthsPerEntry: "meses por entrada",
    decision: "Decisão habitual em",
    faq: "Perguntas frequentes",
  },
  pages: [
    {
      slug: "o-que-e-a-nzeta",
      enSlug: "what-is-nzeta",
      nav: "O que é a NZeTA",
      title: "O que é a NZeTA? Uma autorização de viagem, não um visto",
      description:
        "A NZeTA é uma autorização prévia para passaportes isentos de visto. O que abrange, quem precisa dela e o que não é.",
      blocks: [
        {
          p: `A New Zealand Electronic Travel Authority (NZeTA) é uma autorização que deve ser obtida antes da partida. É exigida aos viajantes cujo passaporte pertence a um país isento de visto, aos passageiros de cruzeiros e a quem faz trânsito por Auckland.`,
        },
        {
          p: `Portugal consta da lista de países e territórios isentos de visto publicada pela Immigration New Zealand, mas com uma condição: a isenção aplica-se aos titulares de passaporte português que tenham o direito de residir permanentemente em Portugal. Quem tem passaporte português sem esse direito não está abrangido pela isenção de visto e deve verificar a sua situação na ferramenta de vistos da Immigration New Zealand ou pedir um visto de visitante (Visitor Visa). O Brasil também consta da lista, sem condições.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Não é um visto" },
        {
          p: `Este é o ponto essencial. A NZeTA permite embarcar e apresentar-se ao controlo de fronteira à chegada. A decisão sobre a entrada cabe às autoridades de fronteira da Nova Zelândia, não à NZeTA.`,
        },
        {
          ul: [
            `Fica associada eletronicamente ao passaporte: não há nada para imprimir.`,
            `É válida durante ${F.validYears} anos e permite várias entradas.`,
            `Autoriza estadias até ${F.stayMonths} meses por entrada.`,
          ],
        },
        {
          note: `A estadia de seis meses aplica-se apenas aos passaportes britânicos. Com passaporte português, o limite é de ${F.stayMonths} meses, ainda que alguns resumos indiquem o contrário.`,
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
      slug: "custo",
      enSlug: "cost",
      nav: "Custo",
      title: `Quanto custa a NZeTA? ${F.totalApp}, em duas partes`,
      description: `A taxa de pedido é de ${F.feeApp} na aplicação oficial (${F.feeWeb} através do navegador). A isto acresce a taxa IVL de ${F.ivl}.`,
      blocks: [
        {
          p: `O preço é muitas vezes indicado de forma incorreta, porque é composto por duas partes e varia consoante o canal utilizado para o pedido.`,
        },
        { h2: "As duas componentes" },
        {
          ul: [
            `Taxa de pedido: ${F.feeApp} na aplicação oficial, ${F.feeWeb} no site.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Total: ${F.totalApp} na aplicação, ${F.totalWeb} no site.`,
          ],
        },
        { h2: "Porque é que outros sites cobram mais" },
        {
          p: `Os intermediários comerciais preenchem o mesmo formulário e acrescentam uma comissão de serviço. Não decidem sobre o pedido nem o podem acelerar. Em todos os casos, decide a mesma autoridade.`,
        },
        {
          note: `A aplicação é mais barata do que o pedido através do navegador. Não se trata de um desconto de qualquer agência, mas da diferença de preço oficial.`,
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
      slug: "duracao-da-estadia",
      enSlug: "length-of-stay",
      nav: "Duração da estadia",
      title: `Quanto tempo se pode ficar com uma NZeTA? ${F.stayMonths} meses`,
      description: `Com passaporte português, é possível permanecer até ${F.stayMonths} meses por entrada e um máximo de ${F.stayMaxInTwelveMonths} meses num período de 12 meses.`,
      blocks: [
        {
          p: `É possível permanecer até ${F.stayMonths} meses por entrada. Existe, porém, um segundo limite que muitos viajantes desconhecem.`,
        },
        { h2: `Um máximo de ${F.stayMaxInTwelveMonths} meses em 12 meses` },
        {
          p: `A Nova Zelândia conta para trás a partir da data prevista de saída. Nesse período de 12 meses, a permanência no país não pode ultrapassar ${F.stayMaxInTwelveMonths} meses no total. Sair e voltar a entrar várias vezes não permite contornar este limite.`,
        },
        { h2: "O que mais as autoridades de fronteira podem pedir" },
        {
          ul: [
            `Um passaporte válido por, pelo menos, ${F.passportValidityMonths} meses após a data de saída.`,
            `Um bilhete de regresso ou de continuação da viagem.`,
            `Meios financeiros suficientes: cerca de ${F.fundsPerMonth} por mês, ou ${F.fundsPerMonthPrepaid} se o alojamento já estiver pago.`,
          ],
        },
        {
          note: `A validade do passaporte é calculada a partir da data prevista de saída, e não da data de chegada.`,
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
      slug: "trabalho-e-estudo",
      enSlug: "work-and-study",
      nav: "Trabalho e estudo",
      title: `É possível trabalhar com uma NZeTA? Não. Estudar até ${F.studyMonthsInTwelveMonths} meses? Sim`,
      description: `Uma estadia como visitante permite cursos até ${F.studyMonthsInTwelveMonths} meses. Trabalhar é proibido, e o conceito de trabalho é mais amplo do que se costuma pensar.`,
      blocks: [
        {
          p: `A NZeTA permite entrar no país como visitante. O que se pode fazer lá é determinado pelas condições da estadia como visitante, que são rigorosas.`,
        },
        { h2: "Não é permitido trabalhar" },
        {
          p: `Isto aplica-se mesmo que a atividade seja breve, pareça não remunerada ou seja paga por um empregador fora da Nova Zelândia. Se obter um ganho económico fizer parte do objetivo da viagem, é necessário um visto de trabalho.`,
        },
        { h2: `Estudar até ${F.studyMonthsInTwelveMonths} meses` },
        {
          p: `Os cursos de curta duração são permitidos. O limite é de ${F.studyMonthsInTwelveMonths} meses de estudo num período de 12 meses. Para um programa mais longo é obrigatório um visto de estudante, mesmo que a matrícula já esteja confirmada.`,
        },
        {
          ul: [
            `Assistir a uma conferência raramente levanta problemas; intervir nela mediante remuneração, sim.`,
            `O voluntariado pode ser considerado trabalho se substituir um posto remunerado.`,
            `O teletrabalho para um empregador estrangeiro não está automaticamente isento de risco.`,
          ],
        },
        {
          note: `Em caso de dúvida, convém consultar a Immigration New Zealand antes da viagem. Uma recusa de entrada na fronteira sai muito mais cara do que a consulta.`,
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
      slug: "pedido-nzeta",
      enSlug: "how-to-apply",
      nav: "Como pedir",
      title: "Como pedir a NZeTA e onde o fazer",
      description: `O pedido é feito através da aplicação ou do site oficiais da Nova Zelândia. A decisão chega normalmente no prazo de ${DECISION}.`,
      blocks: [
        {
          p: `Existem exatamente duas vias oficiais: a aplicação da Immigration New Zealand e o respetivo site. Qualquer outra opção passa por um intermediário.`,
        },
        {
          p: `Antes de pedir, é necessário confirmar a condição de elegibilidade. Os titulares de passaporte português que tenham o direito de residir permanentemente em Portugal estão abrangidos pela isenção de visto e podem pedir diretamente a NZeTA. Um titular de passaporte português sem esse direito não está abrangido pela isenção: não deve pedir uma NZeTA, mas sim consultar a ferramenta de vistos da Immigration New Zealand ou pedir um visto de visitante (Visitor Visa). Quem viaja com o passaporte de outro país deve verificar primeiro se esse país consta da lista.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "O que convém ter à mão" },
        {
          ul: [
            `O passaporte com que efetivamente se vai viajar.`,
            `Um meio de pagamento para ${F.totalApp} (aplicação) ou ${F.totalWeb} (site).`,
            `Um endereço de correio eletrónico que possa ser consultado durante a viagem.`,
          ],
        },
        { h2: "Quando pedir" },
        {
          p: `A decisão chega normalmente no prazo de ${DECISION}, mas pode demorar mais. Não se recomenda fazer o pedido no próprio dia da partida: as companhias aéreas verificam o estado da autorização no check-in.`,
        },
        {
          note: `O nome, o número do passaporte e a data de nascimento devem ser introduzidos exatamente como constam do passaporte. As discrepâncias são a causa mais frequente de problemas no embarque.`,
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
      slug: "declaracao-de-chegada",
      enSlug: "traveller-declaration",
      nav: "Declaração de chegada",
      title: "A New Zealand Traveller Declaration: obrigatória, gratuita e digital",
      description: `Além da NZeTA, todos os viajantes têm de preencher uma declaração de chegada. É gratuita e pode ser preenchida ${F.nztdHoursBefore} horas antes da partida.`,
      blocks: [
        {
          p: `A NZeTA não é o único documento. Antes da chegada, todos os viajantes têm de preencher a New Zealand Traveller Declaration (NZTD), incluindo as crianças.`,
        },
        { h2: "Gratuita e independente da NZeTA" },
        {
          p: `A declaração é gratuita. Pode ser preenchida a partir de ${F.nztdHoursBefore} horas antes da partida e substitui o antigo cartão em papel.`,
        },
        { h2: "Porque é importante" },
        {
          p: `Nela declaram-se, entre outros, os alimentos e os produtos vegetais ou animais transportados. Uma declaração inexata ou omitida é sancionada nos termos das regras de biossegurança: uma infração custa de imediato ${F.biosecurityInstantFine}.`,
        },
        {
          note: `A declaração deve ser preenchida antes do voo, e não a bordo. Sem ligação à internet, o processo torna-se desnecessariamente stressante.`,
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
      slug: "biosseguranca",
      enSlug: "biosecurity",
      nav: "Biossegurança",
      title: `Biossegurança na Nova Zelândia: ${F.biosecurityInstantFine} de imediato por uma declaração falsa`,
      description: `A Nova Zelândia controla rigorosamente os alimentos e os produtos naturais. Um artigo não declarado custa ${F.biosecurityInstantFine}, mesmo sem intenção.`,
      blocks: [
        {
          p: `A Nova Zelândia é um país insular cuja agricultura depende da ausência de determinadas pragas. Por isso, os controlos à chegada são rigorosos, e são aplicados.`,
        },
        { h2: "A coima é imediata" },
        {
          ul: [
            `Produtos de risco não declarados: coima imediata de ${F.biosecurityInstantFine}.`,
            `Casos mais graves: até ${F.biosecurityMaxFine} ou até ${F.biosecurityMaxPrisonYears} anos de prisão.`,
            `Um simples esquecimento não isenta: conta apenas se o artigo foi ou não declarado.`,
          ],
        },
        { h2: "O que costuma causar problemas" },
        {
          p: `Fruta do avião, frutos secos na bagagem de mão, mel, enchidos, botas de caminhada com terra, recordações de madeira. Em caso de dúvida, declare-se. Declarar não custa nada e, no pior dos casos, o artigo fica retido.`,
        },
        {
          note: `Antes do controlo existem contentores de biossegurança. Deitar um produto num deles é gratuito; ficar com ele sem o declarar, não.`,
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
      slug: "prazo-de-decisao",
      enSlug: "processing-time",
      nav: "Prazo de decisão",
      title: `Quanto tempo demora a NZeTA? Conte com ${DECISION}`,
      description: `A maioria dos pedidos é decidida em poucos minutos. Ainda assim, a Immigration New Zealand indica ${DECISION} como referência, e é sensato planear com base nesse prazo.`,
      blocks: [
        {
          p: `A indicação oficial é esta: até ${DECISION}. Na prática, grande parte dos pedidos é aprovada automaticamente em poucos minutos. Não é, contudo, prudente contar com isso.`,
        },
        { h2: "O que atrasa uma decisão" },
        {
          ul: [
            `Uma condenação penal declarada ou uma expulsão anterior.`,
            `Dados que não coincidem exatamente com o passaporte.`,
            `Uma fotografia que não pode ser processada.`,
            `Um pedido apresentado mesmo antes das férias, quando muitos viajantes pedem ao mesmo tempo.`,
          ],
        },
        { h2: "Quando pedir" },
        {
          p: `Logo que a viagem esteja decidida e antes de reservar algo não reembolsável. As companhias aéreas verificam a autorização eletronicamente no check-in. Enquanto não houver decisão, não é possível embarcar.`,
        },
        {
          note: `Nenhum canal oficial oferece um tratamento urgente pago. Os intermediários que prometem maior rapidez mediante um suplemento não podem alterar a ordem da fila.`,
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
      slug: "validade",
      enSlug: "validity",
      nav: "Validade",
      title: `Durante quanto tempo é válida a NZeTA? ${F.validYears} anos, entradas múltiplas`,
      description: `Uma NZeTA aprovada é válida durante ${F.validYears} anos a contar da emissão, ou até à caducidade do passaporte, se esta ocorrer antes.`,
      blocks: [
        {
          p: `Uma NZeTA aprovada é válida durante ${F.validYears} anos a contar da data de emissão, ou até à caducidade do passaporte a que está associada. Aplica-se a data que ocorrer primeiro.`,
        },
        { h2: "Entradas múltiplas" },
        {
          p: `Durante esse período, é possível entrar no país as vezes que se desejar. A duração de estadia autorizada aplica-se a cada viagem, e as autoridades de fronteira decidem de novo em cada entrada.`,
        },
        { h2: "Passaporte novo, NZeTA nova" },
        {
          p: `A autorização está associada ao passaporte com que foi pedida. Em caso de renovação do passaporte, mudança de nome ou viagem com outra nacionalidade, é necessário pedi-la de novo. Não é possível transferi-la.`,
        },
        { h2: "Passageiros de cruzeiros" },
        {
          p: `Os passageiros de cruzeiros precisam de uma NZeTA independentemente da nacionalidade, com a mesma validade. Se a viagem estiver próxima da data de caducidade, convém verificá-la antes do embarque.`,
        },
        {
          note: `A caducidade depende da data de emissão, e não da viagem. Uma NZeTA pedida há dois anos para outras férias pode já ter caducado.`,
        },
      ],
    },
    {
      slug: "transito-auckland",
      enSlug: "transit",
      nav: "Trânsito em Auckland",
      title: "É necessária uma NZeTA para uma simples escala em Auckland?",
      description:
        "Na maioria dos casos, sim. O trânsito é a situação em que a autorização mais se esquece, mesmo sem nunca sair do terminal.",
      blocks: [
        {
          p: `Na maioria dos casos, sim. O trânsito é precisamente o requisito que se esquece, porque em muitos países uma escala não exige nada. A Nova Zelândia não é um deles: a maioria dos passageiros em trânsito pelo Aeroporto Internacional de Auckland precisa de uma NZeTA.`,
        },
        { h2: "Porque corre mal com tanta frequência" },
        {
          ul: [
            `Não se entra no país, pelo que não parece uma situação que exija autorização.`,
            `A verificação é feita no aeroporto de partida, e não à chegada.`,
            `Sem autorização, a companhia aérea recusa o embarque. A viagem termina antes de começar.`,
          ],
        },
        { h2: "O que fazer" },
        {
          p: `A NZeTA deve ser pedida antes da partida, como para qualquer outro viajante: ${F.feeApp} na aplicação oficial ou ${F.feeWeb} no site, contando com as ${DECISION} que a decisão costuma demorar.`,
        },
        {
          note: `Se o itinerário mudar e a escala passar a incluir uma estadia fora do aeroporto, o viajante deixa de ser passageiro em trânsito e passa a ser visitante, aplicando-se as condições da estadia como visitante.`,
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
      slug: "perguntas-frequentes",
      enSlug: "faq",
      nav: "Perguntas frequentes",
      title: "NZeTA: perguntas frequentes",
      description:
        "Respostas breves às perguntas mais comuns sobre a autorização de viagem da Nova Zelândia.",
      blocks: [
        { h2: "É necessário visto com passaporte português?" },
        {
          p: `Depende do direito de residência. Os titulares de passaporte português que tenham o direito de residir permanentemente em Portugal estão isentos de visto: basta uma NZeTA para uma estadia turística ou de negócios. Um titular de passaporte português sem esse direito não está abrangido pela isenção de visto e deve consultar a ferramenta de vistos da Immigration New Zealand ou pedir um visto de visitante (Visitor Visa).`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `A NZeTA custa mesmo ${F.totalApp}?` },
        {
          p: `A taxa de pedido é de ${F.feeApp} na aplicação ou ${F.feeWeb} no navegador, e a taxa de ${F.ivl} é cobrada ao mesmo tempo. No total, a maioria dos viajantes paga entre ${F.totalApp} e ${F.totalWeb}.`,
        },
        { h2: "A aplicação é realmente mais barata do que o site?" },
        { p: `Sim: ${F.feeApp} contra ${F.feeWeb}, exatamente pela mesma autorização.` },
        { h2: "As crianças precisam da sua própria NZeTA?" },
        {
          p: `Sim. Cada viajante precisa da sua, incluindo os bebés, e cada uma fica associada ao respetivo passaporte.`,
        },
        { h2: "É necessária uma NZeTA para uma simples escala?" },
        {
          p: `A maioria dos passageiros em trânsito por Auckland precisa dela, mesmo sem sair do aeroporto.`,
        },
        { h2: "Tenho um passaporte novo. A NZeTA continua válida?" },
        { p: `Não. Está associada ao passaporte anterior. É necessário pedi-la de novo com o novo passaporte.` },
        { h2: "A NZeTA garante a entrada no país?" },
        {
          p: `Não. Permite viajar até à Nova Zelândia. A entrada é decidida pelas autoridades de fronteira à chegada.`,
        },
        { h2: "É possível trabalhar na Nova Zelândia com uma NZeTA?" },
        {
          p: `Não. As viagens de negócios, como reuniões e conferências, são permitidas, mas não um emprego junto de um empregador neozelandês.`,
        },
        { h2: "Durante quanto tempo se pode ficar?" },
        {
          p: `Com passaporte português, até ${F.stayMonths} meses por entrada e um máximo de ${F.stayMaxInTwelveMonths} meses num período de 12 meses. Os seis meses por entrada frequentemente citados aplicam-se apenas aos passaportes britânicos.`,
        },
      ],
    },
    {
      slug: "que-autorizacao-de-viagem",
      enSlug: "travel-authorisations-compared",
      nav: "Que autorização?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: que autorização é necessária para cada destino?",
      description:
        "Nomes parecidos, regras muito diferentes. Que sistema se aplica a cada destino e que confusões custam mesmo dinheiro.",
      blocks: [
        {
          p: `Vistas de fora, as autorizações eletrónicas de viagem parecem intermutáveis. Não o são. Cada país gere o seu próprio sistema, com a sua lista de países admitidos, o seu preço e a sua própria conceção do que é o documento: alguns são vistos e outros, expressamente, não.`,
        },
        { h2: "Nova Zelândia — NZeTA" },
        {
          p: `Com passaporte português e direito de residência permanente em Portugal: NZeTA, sem visto. ${F.totalApp} no total (${F.feeApp} de taxa de pedido mais ${F.ivl} de taxa turística), válida ${F.validYears} anos. Não é um visto. Um titular de passaporte português sem esse direito precisa de verificar a sua situação junto da Immigration New Zealand ou de pedir um visto de visitante.`,
        },
        { h2: "Austrália — eVisitor ou ETA" },
        {
          p: `A Austrália utiliza dois sistemas, consoante o passaporte. O eVisitor (subclass 651) é um visto e é gratuito. A ETA (subclass 601) é a alternativa paga e é pedida na aplicação oficial.`,
        },
        { h2: "Coreia do Sul — K-ETA" },
        {
          p: `⚠️ Atualmente, muitas nacionalidades estão temporariamente isentas da K-ETA, pelo que a primeira questão não é como pedi-la, mas sim se é necessária.`,
        },
        { h2: "Reino Unido — ETA" },
        {
          p: `Abrange estadias até 6 meses no Reino Unido, Jersey, Guernsey e na Ilha de Man. O GOV.UK indica um preço de 20 £. É pedida através do serviço oficial.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Estados Unidos — ESTA, e Canadá — eTA" },
        {
          p: `Ambos os países aplicam sistemas comparáveis aos viajantes isentos de visto. Não indicamos aqui as respetivas tarifas, porque não foi possível confirmar os montantes em vigor nas fontes oficiais ao redigir esta página, e um preço desatualizado é pior do que nenhum. Recomenda-se consultar diretamente os sites oficiais, e apenas esses: esta.cbp.dhs.gov para os Estados Unidos e canada.ca para o Canadá.`,
        },
        { h2: "As confusões que custam dinheiro" },
        {
          ul: [
            `Pressupor que uma autorização cobre uma viagem por vários países. Cada destino é independente, incluindo uma escala em que se saia do aeroporto.`,
            `Pressupor que se trata de um visto. Alguns são, outros não, e isso determina o que é permitido fazer no destino.`,
            `Pressupor que o preço anunciado é o preço final. Vários sistemas cobram uma taxa à parte ou um montante diferente consoante a forma de pedido.`,
            `Recorrer a um intermediário pago na convicção de que será mais rápido. É o mesmo formulário e a mesma decisão.`,
          ],
        },
      ],
    },
    // 入国後の実用ページ（pt-practical.ts）
    ...PT_PRACTICAL,
  ],
};
