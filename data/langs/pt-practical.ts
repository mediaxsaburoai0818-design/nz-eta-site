import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versão em português europeu das páginas práticas de chegada (corresponde a data/pages-practical.ts).
 * Leitores: titulares de passaporte português (Portugal e Brasil figuram na lista de eGate).
 * Factos = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ Não acrescentar factos que não constem da versão inglesa ou da ficha de factos.
 * ⚠️ Estadia com passaporte português: 3 meses (6 meses apenas com passaporte britânico).
 * ⚠️ Carta de condução: não afirmar nada específico por nacionalidade; usa-se a redação genérica.
 * ⚠️ Valores numéricos sempre através de F.
 */
/* Páginas verificadas nas fontes oficiais em 2026-10-12 (data apresentada) */
const CHECKED = "12 de outubro de 2026";
/* Páginas verificadas em 2026-11-15 (aeroportos-nova-zelandia / transportes-publicos = major-airports / public-transport em inglês) */
const CHECKED_NOV = "15 de novembro de 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "chegada-a-nova-zelandia",
    enSlug: "arriving-in-new-zealand",
    nav: "Chegada à Nova Zelândia",
    title: "Chegada à Nova Zelândia: guia prático depois da NZeTA",
    description:
      "A NZeTA permite embarcar. O que conta depois: eGate, biossegurança, dinheiro, condução, telemóvel, saúde e feriados.",
    related: ["declaracao-de-chegada", "biosseguranca", "egate-nova-zelandia"],
    blocks: [
      {
        p: `A NZeTA determina apenas se o viajante pode embarcar. Após a aterragem aplicam-se outras regras — do controlo fronteiriço e da biossegurança à condução, ao dinheiro e aos cuidados de saúde. Cada uma das páginas seguintes foi confrontada com a informação da autoridade neozelandesa competente.`,
      },
      { h2: "Na fronteira" },
      {
        links: [
          { href: "/pt/declaracao-de-chegada/", label: "Declaração de chegada (NZTD)" },
          { href: "/pt/egate-nova-zelandia/", label: "eGate à chegada" },
          { href: "/pt/biosseguranca/", label: "Biossegurança" },
          { href: "/pt/franquias-aduaneiras/", label: "Franquias aduaneiras" },
          { href: "/pt/medicamentos/", label: "Transportar medicamentos" },
        ],
      },
      { h2: "Durante a estadia" },
      {
        links: [
          { href: "/pt/liquidos-bagagem-de-mao/", label: "Líquidos na bagagem de mão" },
          { href: "/pt/dinheiro-e-gorjetas/", label: "Dinheiro, cartões e gorjetas" },
          { href: "/pt/sem-reembolso-gst/", label: "Sem reembolso do GST" },
          { href: "/pt/telemovel-e-cartao-sim/", label: "Telemóvel e cartão SIM" },
          { href: "/pt/tomadas-e-eletricidade/", label: "Tomadas e eletricidade" },
          { href: "/pt/feriados/", label: "Feriados 2026–2027" },
          { href: "/pt/emergencias-e-seguranca/", label: "Emergências e segurança" },
          { href: "/pt/cuidados-de-saude/", label: "Saúde e ACC" },
          { href: "/pt/conduzir-na-nova-zelandia/", label: "Conduzir na Nova Zelândia" },
          { href: "/pt/tabaco-e-alcool/", label: "Tabaco, vaporizadores e álcool" },
          { href: "/pt/aeroportos-nova-zelandia/", label: "Aeroportos internacionais" },
          { href: "/pt/transportes-publicos/", label: "Transportes públicos" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nova-zelandia",
    enSlug: "egate-new-zealand",
    nav: "eGate à chegada",
    title: `eGate na Nova Zelândia: a partir dos ${F.egateMinAge} anos, também com passaporte português`,
    description: `eGates em Auckland, Wellington, Christchurch e Queenstown: passaportes eletrónicos de ${F.egateCountries} países e territórios, a partir dos ${F.egateMinAge} anos. A NZTD continua obrigatória.`,
    related: ["declaracao-de-chegada", "biosseguranca", "liquidos-bagagem-de-mao"],
    blocks: [
      {
        p: `A alfândega neozelandesa (New Zealand Customs) dispõe de eGates automáticas em quatro aeroportos — Auckland, Wellington, Christchurch e Queenstown —, tanto à entrada como à saída do país. A porta lê o passaporte eletrónico e compara biometricamente o rosto do viajante com a fotografia do passaporte.`,
      },
      { h2: "Quem pode utilizar a eGate" },
      {
        ul: [
          `É necessário ter, pelo menos, ${F.egateMinAge} anos.`,
          `É necessário um passaporte eletrónico (com o símbolo do chip na capa) emitido por um dos ${F.egateCountries} países e territórios admitidos.`,
          `Portugal figura na lista — tal como o Brasil, todos os restantes Estados-Membros da UE, o Reino Unido, a Irlanda, os Estados Unidos, o Canadá, a Austrália, o Japão e a Coreia do Sul.`,
          `As famílias com crianças com menos de 10 anos são encaminhadas para um balcão com agentes de fronteira.`,
        ],
      },
      {
        note: `A NZeTA e a eGate são coisas distintas. A NZeTA permite embarcar; a eGate é apenas a forma como o passaporte é verificado à chegada. Uma não tem qualquer consequência para a outra.`,
      },
      { h2: "A declaração de chegada continua a ser obrigatória" },
      {
        p: `Todos os passageiros que chegam têm de preencher a New Zealand Traveller Declaration (NZTD) antes do controlo de passaportes — incluindo quem utiliza a eGate. A declaração é gratuita. Fica associada ao passaporte e é verificada automaticamente quando este é lido na porta, pelo que não é necessário imprimir nada.`,
      },
      { h2: "Na eGate" },
      {
        ul: [
          `Tenha o passaporte pronto para ser lido.`,
          `Retire chapéus, lenços ou véus que cubram parte do rosto.`,
          `Pode manter os óculos se também os usar na fotografia do passaporte e se a armação for fina.`,
          `À saída, tenha à mão o passaporte e o cartão de embarque.`,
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
          label: "New Zealand Customs Service — mais onze países e territórios admitidos nas eGates (out. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Os viajantes com passaporte português podem utilizar a eGate?",
        a: `Sim. Portugal figura na lista de eGate da alfândega neozelandesa, desde que o viajante tenha um passaporte eletrónico e, pelo menos, ${F.egateMinAge} anos.`,
      },
      {
        q: "É necessária a declaração de chegada mesmo utilizando a eGate?",
        a: "Sim. Todos os viajantes têm de preencher a NZTD antes do controlo de passaportes. A eGate verifica-a automaticamente quando o passaporte é lido.",
      },
      {
        q: "Uma criança de oito anos pode utilizar a eGate?",
        a: `Não. A idade mínima é de ${F.egateMinAge} anos, e as famílias com crianças com menos de 10 anos são encaminhadas para um balcão com agentes de fronteira.`,
      },
    ],
  },

  /* ── Líquidos ── */
  {
    slug: "liquidos-bagagem-de-mao",
    enSlug: "airport-security-liquids",
    nav: "Líquidos na bagagem de mão",
    title: `Líquidos na bagagem de mão na Nova Zelândia: ${F.liquidsContainerMl} ml, só em voos internacionais`,
    description: `Voos internacionais a partir da Nova Zelândia: líquidos na bagagem de mão em recipientes até ${F.liquidsContainerMl} ml, num saco de ${F.liquidsBagLitres} litro. Voos domésticos: sem limite.`,
    related: ["transito-auckland", "egate-nova-zelandia", "biosseguranca"],
    blocks: [
      {
        p: `O controlo de segurança nos aeroportos neozelandeses é efetuado pelo Aviation Security Service (AvSec). As suas regras para pós, líquidos, aerossóis e géis aplicam-se à bagagem de mão em voos internacionais — não aos voos domésticos nem à bagagem de porão.`,
      },
      { h2: "Voos internacionais: os limites" },
      {
        ul: [
          `Cada recipiente pode ter, no máximo, ${F.liquidsContainerMl} ml — conta a capacidade do recipiente, não a quantidade que ainda contém.`,
          `Todos os recipientes têm de caber num saco de plástico transparente com fecho reutilizável de ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (cerca de ${F.liquidsBagLitres} litro).`,
          `Se um recipiente indicar mililitros e gramas, contam os mililitros.`,
          `As embalagens de aerossol devem ter a tampa colocada ou um mecanismo de bloqueio.`,
          `Tudo o que for maior deve seguir na bagagem de porão.`,
        ],
      },
      { h2: "Limite próprio para pós" },
      {
        p: `A Nova Zelândia limita também os pós inorgânicos (por exemplo, alguns cosméticos ou sais de banho) a ${F.powdersMl} ml ou ${F.powdersMl} g por pessoa — aproximadamente o volume de uma lata de bebida. Os pós não têm de ir no saco de plástico.`,
      },
      { h2: "Exceções" },
      {
        ul: [
          `Medicamentos sujeitos a receita médica necessários durante o voo: na embalagem original, em nome do passageiro (tal como consta do documento de viagem), com comprovativo médico se a necessidade não for evidente.`,
          `Alimentos, bebidas, fórmula infantil, leite e papas para uma criança pequena, em quantidade adequada à duração do voo.`,
          `Produtos dietéticos especiais, com comprovativo de um médico.`,
          `Artigos duty-free comprados na Nova Zelândia depois do controlo de segurança.`,
        ],
      },
      {
        note: `Os alimentos congelados são considerados líquidos se forem líquidos ou pastosos à temperatura ambiente. Se a viagem passar por outros países, a AvSec aconselha a verificar as regras de cada aeroporto do percurso — também para as compras duty-free feitas na Nova Zelândia.`,
      },
      { h2: "Voos domésticos" },
      {
        p: `Nos voos dentro da Nova Zelândia não existe qualquer restrição a líquidos, e os medicamentos podem ser transportados sem limitação. Alguns voos regionais em aviões com menos de 90 lugares nem sequer têm controlo de segurança.`,
      },
      {
        p: `A AvSec recomenda chegar ao aeroporto 90 minutos antes de um voo doméstico e três horas antes de um voo internacional.`,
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
        q: "Existe limite de líquidos nos voos domésticos na Nova Zelândia?",
        a: "Não. Os limites da AvSec aplicam-se apenas à bagagem de mão em voos internacionais.",
      },
      {
        q: "Posso passar o controlo com leite para bebé?",
        a: "Sim. A fórmula infantil, o leite, as papas e as bebidas para uma criança pequena são permitidos acima dos limites, em quantidade adequada à duração do voo.",
      },
      {
        q: "Uma garrafa de 200 ml meio vazia é aceite?",
        a: `Não é aceite. O que conta é a capacidade do recipiente — qualquer recipiente acima de ${F.liquidsContainerMl} ml é recusado, mesmo que contenha menos.`,
      },
    ],
  },

  /* ── Dinheiro ── */
  {
    slug: "dinheiro-e-gorjetas",
    enSlug: "money-and-tipping",
    nav: "Dinheiro, cartões e gorjetas",
    title: "Dinheiro na Nova Zelândia: numerário, cartões, GST e gorjetas",
    description: `Paga-se em dólares neozelandeses. Os preços incluem ${F.gstRate} de GST ou indicam-no, a gorjeta não é habitual e o numerário a partir de ${F.customsCashThreshold} deve ser declarado.`,
    related: ["sem-reembolso-gst", "custo", "declaracao-de-chegada"],
    blocks: [
      {
        p: `A moeda é o dólar neozelandês (NZD). Os cartões Visa e Mastercard são os mais aceites, e muitas lojas nas cidades maiores aceitam Apple Pay. Os cheques de viagem deixaram de ser aceites.`,
      },
      { h2: "Notas, moedas e arredondamento" },
      {
        ul: [
          `Notas: 5, 10, 20, 50 e 100 dólares.`,
          `Moedas: 10, 20 e 50 cêntimos, 1 e 2 dólares — não existem moedas de 1, 2 ou 5 cêntimos.`,
          `Nos pagamentos em numerário há arredondamento: a maioria das lojas arredonda para baixo os montantes terminados em 1–4 cêntimos e para cima os terminados em 6–9 cêntimos. O tratamento dos 5 cêntimos fica ao critério da loja.`,
        ],
      },
      { h2: `O GST é de ${F.gstRate}` },
      {
        p: `Sobre bens e serviços incide um imposto de ${F.gstRate}, o Goods and Services Tax (GST). Segundo a Commerce Commission, os preços têm de incluir o GST ou indicar claramente que não o incluem. O preço afixado na prateleira é, razoavelmente, o que se pode esperar pagar na caixa. Uma indicação em letra pequena de que o GST acresce não é, em regra, suficiente.`,
      },
      {
        note: `Os visitantes não podem pedir o reembolso do GST à saída do país. Quem o quiser evitar numa compra de maior valor tem de o tratar no momento da compra — ver a página sobre o reembolso do GST.`,
      },
      { h2: "Sobretaxas nos pagamentos com cartão" },
      {
        p: `Algumas lojas cobram uma sobretaxa pelos pagamentos com cartão. Nesse caso, a sobretaxa tem de ser claramente indicada — num aviso junto ao terminal ou no carrinho de compras online. Espera-se que as empresas ofereçam, pelo menos, um meio de pagamento sem sobretaxa; presencialmente, isso significa normalmente inserir ou passar o cartão de débito, em vez de pagar sem contacto.`,
      },
      { h2: "Gorjetas" },
      {
        p: `Na Nova Zelândia a gorjeta não é obrigatória, nem mesmo em restaurantes e bares. Os hotéis e restaurantes não acrescentam taxa de serviço à conta. Deixar gorjeta por um bom serviço é uma decisão inteiramente do cliente.`,
      },
      { h2: `Numerário a partir de ${F.customsCashThreshold}` },
      {
        p: `O numerário de valor igual ou superior a ${F.customsCashThreshold} (ou o equivalente em moeda estrangeira) tem de ser declarado à alfândega — à entrada e à saída. À saída, a declaração faz-se com um Border Cash Report, em papel ou online nas 72 horas anteriores à viagem.`,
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
        q: "Dá-se gorjeta na Nova Zelândia?",
        a: "Não é esperada. Segundo a Tourism New Zealand, a gorjeta não é obrigatória, nem mesmo em restaurantes e bares, e a conta não inclui taxa de serviço.",
      },
      {
        q: "Os preços são apresentados com imposto incluído?",
        a: `Em regra, sim. Os preços têm de incluir os ${F.gstRate} de GST ou indicar claramente que não os incluem.`,
      },
      {
        q: "Quanto numerário posso levar para a Nova Zelândia?",
        a: `Não existe limite máximo, mas os montantes iguais ou superiores a ${F.customsCashThreshold} (ou o equivalente em moeda estrangeira) têm de ser declarados à alfândega à entrada e à saída.`,
      },
    ],
  },

  /* ── Reembolso do GST ── */
  {
    slug: "sem-reembolso-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Sem reembolso do GST",
    title: "Reembolso do GST para turistas na Nova Zelândia? Não existe — eis a alternativa",
    description: `A Nova Zelândia não reembolsa o GST aos visitantes. Os ${F.gstRate} só podem ser evitados no momento da compra: duty-free, envio para o estrangeiro ou levantamento na zona internacional.`,
    related: ["dinheiro-e-gorjetas", "liquidos-bagagem-de-mao", "declaracao-de-chegada"],
    blocks: [
      {
        p: `Muitos países reembolsam o imposto sobre o consumo aos visitantes que partem. A Nova Zelândia não. A alfândega neozelandesa é inequívoca: não há reembolso do GST sobre bens comprados na Nova Zelândia. No aeroporto não existe balcão de reembolso nem formulário para apresentar posteriormente.`,
      },
      { h2: "Como comprar sem GST" },
      {
        p: `O GST só pode ser evitado se a questão for tratada no momento da compra. A alfândega indica três possibilidades:`,
      },
      {
        ul: [
          `Comprar numa loja duty-free.`,
          `Pedir ao comerciante que envie os bens para o estrangeiro.`,
          `Pedir ao comerciante que entregue os bens na zona restrita — por exemplo, num ponto de levantamento do terminal internacional, depois da alfândega e do controlo de segurança —, onde são levantados no momento da partida.`,
        ],
      },
      {
        p: `A administração fiscal, a Inland Revenue, trata estas vendas como isentas de GST (zero-rated): o comerciante envia os bens para o estrangeiro ou para o aeroporto, onde o viajante os levanta à partida. Antes de pagar, convém perguntar se a loja oferece esta possibilidade — nem todos os comerciantes o fazem.`,
      },
      {
        note: `Os bens comprados desta forma saem da Nova Zelândia com o viajante ou são enviados para o estrangeiro. No país de destino podem ser devidos direitos aduaneiros ou impostos, de acordo com as franquias aí aplicáveis.`,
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
        q: "Posso recuperar o GST no aeroporto de Auckland?",
        a: "Não. A Nova Zelândia não tem qualquer procedimento de reembolso do GST para visitantes. O GST só pode ser evitado no momento da compra — através das lojas duty-free, do envio pelo comerciante ou da entrega na zona restrita.",
      },
      {
        q: "O preço na loja duty-free já é sem GST?",
        a: "As vendas das lojas duty-free a viajantes internacionais em partida são isentas de GST (zero-rated) — por isso, nessas lojas vende-se sem GST.",
      },
    ],
  },

  /* ── Telemóvel ── */
  {
    slug: "telemovel-e-cartao-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Telemóvel e cartão SIM",
    title: "Telemóvel na Nova Zelândia: cartão SIM, cobertura de rede e Wi-Fi",
    description: `Para usar a rede local é necessário um cartão SIM neozelandês. Boa cobertura nas cidades, falhas no interior. O ${F.emergencyNumber} é gratuito, mesmo sem saldo.`,
    related: ["emergencias-e-seguranca", "conduzir-na-nova-zelandia", "tomadas-e-eletricidade"],
    blocks: [
      {
        p: `O conselho da Tourism New Zealand é simples: quem quiser usar chamadas e dados móveis na rede neozelandesa com um telemóvel estrangeiro deve comprar um cartão SIM de um dos operadores locais — recomenda-se um tarifário pré-pago.`,
      },
      { h2: "Antes de comprar" },
      {
        ul: [
          `Se preferir utilizar o roaming com o cartão SIM português, informe-se junto do seu operador sobre o preço antes da viagem — as tarifas de roaming são fixadas pelo operador, não pela Nova Zelândia.`,
          `Os pacotes pré-pagos diferem sobretudo no volume de dados; compare as ofertas diretamente nos sítios dos operadores.`,
        ],
      },
      { h2: "Cobertura de rede" },
      {
        p: `As cidades e localidades maiores têm boa cobertura móvel, e o 5G está disponível. Fora delas, a cobertura varia muito. Em algumas zonas rurais e remotas não há qualquer rede. No interior, não conte com o telemóvel para pedir ajuda.`,
      },
      { h2: "Wi-Fi gratuito" },
      {
        p: `Os grandes aeroportos e alguns aeroportos regionais oferecem Wi-Fi gratuito nos terminais, tal como as bibliotecas públicas de todo o país.`,
      },
      { h2: "Chamadas de emergência" },
      {
        p: `As chamadas para o ${F.emergencyNumber} são gratuitas e funcionam no telemóvel mesmo sem saldo. Quem marcar o 112 a partir de um telemóvel na Nova Zelândia é igualmente encaminhado para o ${F.emergencyNumber}.`,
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
        q: "O 112 funciona na Nova Zelândia?",
        a: `Sim. Segundo a polícia neozelandesa, uma chamada para o 112 feita de um telemóvel na Nova Zelândia é encaminhada para o ${F.emergencyNumber}.`,
      },
      {
        q: "Há rede nos trilhos pedestres?",
        a: "Muitas vezes não. Em algumas zonas rurais e remotas não existe cobertura de rede. No interior, leve um radiofarol de emergência pessoal (Personal Locator Beacon), em vez de depender do telemóvel.",
      },
    ],
  },

  /* ── Tomadas ── */
  {
    slug: "tomadas-e-eletricidade",
    enSlug: "power-plugs",
    nav: "Tomadas e eletricidade",
    title: `Tomadas na Nova Zelândia: tipo I, ${F.voltage} ${F.frequency} — é necessário adaptador`,
    description: `A Nova Zelândia utiliza fichas do tipo I com dois pinos planos inclinados, rede de ${F.voltage}, ${F.frequency}. As fichas europeias precisam de adaptador.`,
    related: ["telemovel-e-cartao-sim", "dinheiro-e-gorjetas", "o-que-e-a-nzeta"],
    blocks: [
      {
        p: `Na Nova Zelândia utiliza-se a ficha do tipo I — a mesma da Austrália e de muitas ilhas do Pacífico. Tem três pinos planos: dois inclinados, como um V invertido, e um vertical por baixo. A tensão da rede é de ${F.voltage} a ${F.frequency}.`,
      },
      { h2: "Adaptador ou transformador?" },
      {
        ul: [
          `Um adaptador apenas adapta o formato da ficha. É necessário sempre que o aparelho não tenha já uma ficha do tipo I — as fichas europeias (tipo C/F) não encaixam nas tomadas neozelandesas.`,
          `Um transformador (conversor de tensão) altera a tensão. Só é necessário se o aparelho não estiver preparado para a tensão neozelandesa.`,
          `Consulte a placa de características do aparelho ou do carregador: a Tourism New Zealand aconselha a verificar se aí consta claramente que pode funcionar em segurança até 240 volts.`,
          `Se não for o caso — por exemplo, em alguns aparelhos destinados a países com tensão mais baixa, como os Estados Unidos, o Canadá ou o Japão —, é necessário também um transformador.`,
        ],
      },
      {
        note: `Em muitas casas de banho de hotéis e motéis existe uma tomada de 110 V. Destina-se apenas a máquinas de barbear elétricas (preparada para 20 watts) — não ligue ali qualquer outro aparelho.`,
      },
      {
        p: `Os aparelhos elétricos vendidos na Nova Zelândia têm de estar preparados para a rede habitual de ${F.voltage} ${F.frequency} e assinalados em conformidade.`,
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
        q: "As fichas europeias funcionam na Nova Zelândia?",
        a: "Não diretamente. As fichas europeias (tipo C/F) precisam de um adaptador para as tomadas neozelandesas do tipo I.",
      },
      {
        q: "Uma ficha australiana funciona na Nova Zelândia?",
        a: "Sim. Ambos os países utilizam a ficha do tipo I.",
      },
    ],
  },

  /* ── Feriados ── */
  {
    slug: "feriados",
    enSlug: "public-holidays",
    nav: "Feriados 2026–2027",
    title: "Feriados na Nova Zelândia em 2026 e 2027 (e quando fecham as lojas)",
    description:
      "Feriados oficiais da Nova Zelândia em 2026 e 2027, os Anniversary Days regionais e os três dias e meio em que quase todas as lojas fecham.",
    related: ["duracao-da-estadia", "dinheiro-e-gorjetas", "conduzir-na-nova-zelandia"],
    blocks: [
      {
        p: `As datas seguintes são os feriados publicados pela Employment New Zealand. Quando um feriado calha ao fim de semana, é frequentemente transferido para a segunda-feira seguinte («Mondayisation»).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Ano Novo (New Year's Day) — quinta-feira, 1 de janeiro; dia a seguir ao Ano Novo — sexta-feira, 2 de janeiro`,
          `Waitangi Day — sexta-feira, 6 de fevereiro`,
          `Sexta-Feira Santa — 3 de abril; Segunda-Feira de Páscoa — 6 de abril`,
          `Anzac Day — sábado, 25 de abril (para a maioria dos trabalhadores, segunda-feira, 27 de abril)`,
          `King's Birthday (aniversário do Rei) — segunda-feira, 1 de junho`,
          `Matariki — sexta-feira, 10 de julho`,
          `Labour Day — segunda-feira, 26 de outubro`,
          `Dia de Natal (Christmas Day) — sexta-feira, 25 de dezembro; Boxing Day — sábado, 26 de dezembro (para a maioria dos trabalhadores, segunda-feira, 28 de dezembro)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Ano Novo — sexta-feira, 1 de janeiro; dia a seguir ao Ano Novo — sábado, 2 de janeiro (segunda-feira, 4 de janeiro)`,
          `Waitangi Day — sábado, 6 de fevereiro (segunda-feira, 8 de fevereiro)`,
          `Sexta-Feira Santa — 26 de março; Segunda-Feira de Páscoa — 29 de março`,
          `Anzac Day — domingo, 25 de abril (segunda-feira, 26 de abril)`,
          `King's Birthday — segunda-feira, 7 de junho`,
          `Matariki — sexta-feira, 25 de junho`,
          `Labour Day — segunda-feira, 25 de outubro`,
          `Dia de Natal — sábado, 25 de dezembro (segunda-feira, 27 de dezembro); Boxing Day — domingo, 26 de dezembro (terça-feira, 28 de dezembro)`,
        ],
      },
      {
        note: `Na tabela da Employment New Zealand para 2027, o Anzac Day surge como «Saturday 25 April». Contudo, 25 de abril de 2027 é um domingo; a segunda-feira, 26 de abril, como dia não útil, não é afetada por esta discrepância.`,
      },
      { h2: "Anniversary Days regionais" },
      {
        p: `Cada região tem ainda o seu próprio dia de aniversário (Anniversary Day), normalmente na segunda-feira mais próxima da data histórica. Exemplos:`,
      },
      {
        ul: [
          `Wellington — segunda-feira, 19 de janeiro de 2026 / segunda-feira, 25 de janeiro de 2027`,
          `Auckland — segunda-feira, 26 de janeiro de 2026 / segunda-feira, 1 de fevereiro de 2027`,
          `Otago — segunda-feira, 23 de março de 2026 / segunda-feira, 22 de março de 2027`,
          `Canterbury — sexta-feira, 13 de novembro de 2026 / sexta-feira, 12 de novembro de 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `A Employment New Zealand adverte que a lista regional pode conter erros e que a administração local (council) é a fonte mais fiável.`,
      },
      { h2: "Quando quase todas as lojas fecham" },
      {
        ul: [
          `Dia de Natal`,
          `Sexta-Feira Santa`,
          `Domingo de Páscoa (não é feriado, mas implica encerramento do comércio — alguns councils permitem a abertura localmente)`,
          `Anzac Day até às 13h00`,
        ],
      },
      {
        p: `Nestes dias, algumas lojas podem ainda assim abrir, por exemplo as que vendem alimentos e bebidas ou refeições prontas a consumir. Determinados destinos turísticos, como Queenstown e Taupō, beneficiam de regimes de exceção.`,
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
        q: "Quando é o Matariki?",
        a: "Na sexta-feira, 10 de julho de 2026, e na sexta-feira, 25 de junho de 2027.",
      },
      {
        q: "As lojas na Nova Zelândia estão abertas no Natal?",
        a: "Quase todas as lojas têm de fechar no Dia de Natal, na Sexta-Feira Santa, no Domingo de Páscoa e na manhã do Anzac Day. Há exceções, por exemplo para alimentos e bebidas e em alguns destinos turísticos.",
      },
    ],
  },

  /* ── Emergências ── */
  {
    slug: "emergencias-e-seguranca",
    enSlug: "emergency-and-safety",
    nav: "Emergências e segurança",
    title: `Números de emergência na Nova Zelândia: ${F.emergencyNumber}, ${F.policeNonEmergency} e segurança ao ar livre`,
    description: `${F.emergencyNumber} para polícia, bombeiros e emergência médica; ${F.policeNonEmergency} para a polícia em situações não urgentes. O que fazer em caso de sismo, tsunami e antes de uma caminhada.`,
    related: ["cuidados-de-saude", "telemovel-e-cartao-sim", "conduzir-na-nova-zelandia"],
    blocks: [
      { h2: "Números importantes" },
      {
        ul: [
          `${F.emergencyNumber} — polícia, bombeiros ou emergência médica. Gratuito, funciona também no telemóvel sem saldo. O 112 marcado de um telemóvel é igualmente encaminhado para o ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — polícia, quando não se trata de uma emergência, 24 horas por dia (ou comunicação online).`,
          `${F.roadIncidentMobile} — incidentes rodoviários urgentes, mas que não põem a vida em risco; gratuito a partir de telemóvel (não da rede fixa).`,
          `Healthline ${F.healthline} — aconselhamento de saúde gratuito, 24 horas por dia, com intérpretes.`,
        ],
      },
      {
        p: `Em caso de dúvida sobre se se trata de uma verdadeira emergência, e havendo preocupação, a polícia neozelandesa aconselha: ligue para o ${F.emergencyNumber} e pergunte à central.`,
      },
      { h2: "Sismos: Drop, Cover, Hold" },
      {
        p: `Toda a Nova Zelândia está sujeita a sismos. Quando a terra tremer: coloque-se sobre as mãos e os joelhos, proteja a cabeça e o pescoço (debaixo de uma mesa sólida, se houver uma a poucos passos) e segure-se até o sismo terminar. Não corra para o exterior nem se coloque debaixo de uma ombreira de porta.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Qualquer troço da costa pode ser afetado. Se estiver perto da costa e um sismo durar mais de um minuto ou tornar difícil manter-se de pé, dirija-se imediatamente para terreno mais elevado ou o mais para o interior possível — de preferência a pé ou de bicicleta. Não espere por um alerta oficial e nunca se aproxime para observar um tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `As autoridades podem enviar alertas para os telemóveis numa zona afetada. A mensagem chega com um sinal sonoro forte; interrompa o que estiver a fazer e siga as instruções. Não é necessário qualquer registo. A maioria dos telemóveis comprados depois de 2017 pode receber estes alertas.`,
      },
      { h2: "Antes de uma caminhada" },
      {
        ul: [
          `Escolha um percurso adequado à sua condição física e experiência e consulte a previsão do tempo — na montanha, o tempo muda rapidamente.`,
          `Leve roupa quente e comida extra.`,
          `Deixe os seus planos com uma pessoa de confiança, indicando a hora a partir da qual deve ser dado o alerta caso não regresse.`,
          `Leve um meio de pedir ajuda. A cobertura móvel é irregular; um radiofarol de emergência pessoal (Personal Locator Beacon, PLB) funciona também onde os telemóveis falham. É possível alugar PLB, nomeadamente em vários centros de visitantes do Department of Conservation.`,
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
        q: "Qual é o número de emergência na Nova Zelândia?",
        a: `${F.emergencyNumber}. Serve para a polícia, os bombeiros e a emergência médica, é gratuito e funciona no telemóvel mesmo sem saldo. O 112 marcado de um telemóvel é encaminhado para o ${F.emergencyNumber}.`,
      },
      {
        q: "O que fazer se sentir um sismo forte na praia?",
        a: "Drop, Cover, Hold até o sismo terminar — depois, dirija-se imediatamente para terreno mais elevado ou para o interior. Um sismo longo ou forte é, em si mesmo, o alerta de tsunami.",
      },
    ],
  },

  /* ── Saúde ── */
  {
    slug: "cuidados-de-saude",
    enSlug: "healthcare-for-visitors",
    nav: "Saúde e ACC",
    title: "Cuidados de saúde na Nova Zelândia para visitantes: ACC, custos e seguro",
    description:
      "A ACC pode cobrir lesões acidentais de visitantes, mas não doenças. Só existem acordos com o Reino Unido e a Austrália, não com Portugal.",
    related: ["emergencias-e-seguranca", "telemovel-e-cartao-sim", "duracao-da-estadia"],
    blocks: [
      {
        p: `O sistema público de saúde da Nova Zelândia não é gratuito para a maioria dos visitantes. O que se paga depende de duas questões distintas: se a pessoa sofreu uma lesão num acidente e se tem direito a cuidados financiados publicamente.`,
      },
      { h2: "Acidentes: a ACC" },
      {
        p: `A Nova Zelândia tem um seguro de acidentes independente da culpa, gerido pela Accident Compensation Corporation (ACC). Este pode cobrir o tratamento de lesões acidentais independentemente do estatuto de residência — portanto, também no caso de visitantes. É o médico ou o hospital que decide se é apresentado um pedido; o formulário é preenchido durante o tratamento, e a ACC tem de aceitar o pedido antes de efetuar qualquer pagamento.`,
      },
      {
        note: `A ACC aplica-se a lesões causadas por acidentes. Não é um seguro de saúde: uma doença não é um acidente e, mesmo no caso de lesões, a ACC não cobre tudo. Segundo o Governo, poderá ter de suportar parte dos custos.`,
      },
      { h2: "Doença: em regra, paga o próprio" },
      {
        p: `Os visitantes sem direito a cuidados financiados publicamente podem, ainda assim, recorrer aos serviços públicos, mas normalmente têm de os pagar. Os consultórios de medicina geral (GP) são empresas privadas, fixam os seus próprios honorários e cobram geralmente uma tarifa mais elevada aos doentes não inscritos («casual rate»). Só se podem inscrever as pessoas com direito a cuidados financiados publicamente. Pergunte o preço antes da consulta.`,
      },
      { h2: "Acordos apenas com o Reino Unido e a Austrália" },
      {
        ul: [
          `Reino Unido: os cidadãos britânicos com residência habitual no Reino Unido recebem tratamento atempado para problemas de saúde surgidos ou agravados após a chegada, nas mesmas condições que os neozelandeses. Os residentes permanentes britânicos sem cidadania não estão abrangidos.`,
          `Austrália: os australianos em visita temporária recebem o tratamento imediatamente necessário, incluindo hospitalização e medicamentos comparticipados — mas não consultas de medicina geral comparticipadas nem transporte de emergência gratuito.`,
          `Não existe acordo com nenhum outro país — também não com Portugal.`,
        ],
      },
      {
        p: `A Health New Zealand sublinha que nenhum dos dois acordos cobre tudo e que, a partir de 1 de dezembro de 2026, se altera quem tem direito a serviços de saúde financiados publicamente.`,
      },
      { h2: "Seguro de viagem" },
      {
        p: `O Governo neozelandês recomenda vivamente aos visitantes um seguro de viagem abrangente com plena cobertura de despesas médicas — sobretudo a quem não tem direito a cuidados financiados publicamente. Como não existe acordo com Portugal, esta recomendação aplica-se diretamente aos viajantes com passaporte português.`,
      },
      { h2: "Obter ajuda" },
      {
        ul: [
          `Emergência: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — aconselhamento gratuito 24 horas por dia, com intérpretes disponíveis. Indica também um serviço de medicina geral de urgência ou uma farmácia.`,
          `As intervenções de emergência médica são gratuitas na região de Wellington; noutras zonas, a St John cobra algumas intervenções.`,
          `Nas localidades maiores existem farmácias de serviço.`,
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
        q: "A ACC paga também no caso de turistas?",
        a: "A ACC pode cobrir o tratamento de lesões acidentais independentemente do estatuto de residência, desde que aceite o pedido. A ACC não cobre doenças, e poderá ter de suportar parte dos custos.",
      },
      {
        q: "O tratamento é gratuito para visitantes portugueses?",
        a: "Não. A Nova Zelândia só tem acordos de saúde com o Reino Unido e a Austrália. Os restantes visitantes pagam, em regra, os cuidados — por isso, o Governo recomenda um seguro de viagem com plena cobertura médica.",
      },
    ],
  },

  /* ── Condução ── */
  {
    slug: "conduzir-na-nova-zelandia",
    enSlug: "driving-in-new-zealand",
    nav: "Conduzir na Nova Zelândia",
    title: "Conduzir na Nova Zelândia com carta de condução estrangeira: o que os visitantes precisam",
    description:
      "Circulação pela esquerda, carta sempre consigo, sem inglês é necessária tradução ou IDP. Limites de álcool e a alteração de novembro de 2026.",
    related: ["emergencias-e-seguranca", "duracao-da-estadia", "tabaco-e-alcool", "telemovel-e-cartao-sim"],
    blocks: [
      {
        p: `Os visitantes podem conduzir na Nova Zelândia com a sua carta de condução estrangeira, desde que esteja atualizada e válida e que não lhes tenha sido retirado nem suspenso o direito de conduzir na Nova Zelândia. A NZeTA nada tem a ver com isto — não substitui a carta de condução nem a restringe.`,
      },
      { h2: "Durante quanto tempo é válida uma carta estrangeira" },
      {
        ul: [
          `Até 31 de outubro de 2026: com uma carta estrangeira de ligeiros, até 18 meses a contar da última entrada; com carta de motociclo ou de pesados, 12 meses.`,
          `A partir de 1 de novembro de 2026: para as cartas de ligeiros, o prazo passa a 12 meses a contar da data da última entrada.`,
          `Quem tiver entrado entre 1 de novembro de 2024 e 31 de outubro de 2026 continua abrangido pelo prazo de 18 meses.`,
        ],
      },
      {
        p: `Com passaporte português, pode permanecer como visitante até ${F.stayMonths} meses por entrada (os ${F.stayUkMonths} meses aplicam-se apenas aos passaportes britânicos). Estes prazos só são, portanto, relevantes para quem permaneça bastante mais tempo com outro visto.`,
      },
      { h2: "Se a carta de condução não estiver em inglês" },
      {
        p: `Nesse caso, é necessária também uma tradução exata para inglês ou uma licença internacional de condução (IDP) — e sempre a carta original. A tradução tem de ser feita por um serviço de tradução aprovado pela NZ Transport Agency (NZTA), por uma embaixada, um consulado ou uma alta comissão, ou pela entidade que emitiu a carta. Uma IDP emitida ao abrigo de uma convenção das Nações Unidas sobre circulação rodoviária é aceite como tradução; para as cartas de ligeiros, pode estar válida ou caducada há, no máximo, seis meses.`,
      },
      {
        note: `A regra é simplesmente esta: se a carta não estiver em inglês, deve ser acompanhada de uma tradução reconhecida ou de uma IDP, além do original. Para alugar um automóvel, a NZTA recomenda confirmar junto da empresa de aluguer, antes de celebrar o contrato, se a carta é adequada ao veículo pretendido. A idade mínima e as restantes condições são fixadas por cada empresa.`,
      },
      { h2: "Regras que surpreendem frequentemente os visitantes" },
      {
        ul: [
          `Circula-se pela esquerda — e é preciso manter a esquerda em cada cruzamento e ao entrar numa estrada.`,
          `No sinal STOP, pare completamente e depois ceda a passagem a todo o trânsito. Nas rotundas, circula-se no sentido dos ponteiros do relógio, cedendo a passagem ao trânsito que vem da direita.`,
          `Nas pontes de via única, a pequena seta vermelha no sinal indica qual o sentido que tem de aguardar.`,
          `Uma linha amarela contínua do seu lado da linha central significa proibição de ultrapassar.`,
          `Todos os ocupantes do veículo têm de usar cinto de segurança; as crianças com menos de 7 anos precisam de um sistema de retenção homologado.`,
          `É proibido utilizar o telemóvel na mão durante a condução — coima de NZ$150 e 20 pontos de penalização.`,
          `As velocidades são indicadas em km/h e constam da sinalização. Os veículos com mais de 3500 kg ou com reboque (incluindo caravanas) não podem exceder 90 km/h, mesmo onde o limite é 100.`,
        ],
      },
      { h2: "Álcool, drogas e excesso de velocidade" },
      {
        ul: [
          `Condutores com 20 ou mais anos: limite de 250 microgramas de álcool por litro de ar expirado (50 mg por 100 ml de sangue).`,
          `Condutores com menos de 20 anos: o limite é zero.`,
          `A polícia pode realizar a qualquer momento testes de álcool no ar expirado e testes de drogas na saliva.`,
          `As coimas por excesso de velocidade vão de NZ$30 (menos de 10 km/h acima do limite) a NZ$630 (até 50 km/h acima); acima de 40 km/h de excesso há ainda o risco de proibição de conduzir durante 28 dias.`,
        ],
      },
      {
        p: `Quando a polícia pretende mandar parar um veículo, segue-o com luzes vermelhas e azuis e sirene. Encoste em segurança à berma logo que possível e aguarde dentro do automóvel. Os incidentes rodoviários urgentes, mas que não põem a vida em risco, são comunicados a partir do telemóvel pelo ${F.roadIncidentMobile}.`,
      },
      {
        note: `A NZTA publica a sua brochura «Driving in New Zealand» para visitantes em várias línguas, bem como o New Zealand Road Code completo online.`,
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
        q: "Posso conduzir na Nova Zelândia com a minha carta de condução estrangeira?",
        a: "Sim, se estiver atualizada e válida. Se não estiver em inglês, leve consigo uma tradução para inglês reconhecida ou uma licença internacional de condução, juntamente com o original.",
      },
      {
        q: "Qual é o limite de álcool na condução na Nova Zelândia?",
        a: "250 microgramas por litro de ar expirado (50 mg por 100 ml de sangue) para condutores com 20 ou mais anos; zero para condutores com menos de 20 anos.",
      },
      {
        q: "De que lado da estrada se circula?",
        a: "Pela esquerda. Mantenha a esquerda em cada cruzamento e ao entrar numa estrada.",
      },
    ],
  },

  /* ── Tabaco e álcool ── */
  {
    slug: "tabaco-e-alcool",
    enSlug: "smoking-and-alcohol",
    nav: "Tabaco, vaporizadores e álcool",
    title: "Tabaco, vaporizadores e álcool na Nova Zelândia: as regras",
    description:
      "Álcool, tabaco e vaporizadores a partir dos 18 anos; para visitantes, o documento de identificação válido é o passaporte. Proibição de fumar no interior dos bares e proibições locais de álcool.",
    related: ["conduzir-na-nova-zelandia", "feriados", "declaracao-de-chegada"],
    blocks: [
      { h2: "Comprar álcool: a partir dos 18 anos, com passaporte" },
      {
        p: `A idade mínima legal de compra é de 18 anos. Quem aparente ter 25 anos ou menos pode ter de apresentar prova de idade. Só são aceites o passaporte, a carta de condução neozelandesa ou o Kiwi Access Card. A carta de condução estrangeira não consta da lista — leve, por isso, o passaporte se pretender consumir bebidas alcoólicas.`,
      },
      {
        ul: [
          `Bares, pubs e discotecas têm de fechar, o mais tardar, às 4h00; supermercados e lojas de bebidas alcoólicas vendem álcool entre as 7h00 e as 23h00 (os councils podem fixar outros horários).`,
          `As pessoas embriagadas não podem ser servidas nem admitidas em estabelecimentos licenciados.`,
          `Quem utilizar uma prova de idade falsificada arrisca uma coima de NZ$250.`,
          `O álcool só pode ser fornecido a menores de 18 anos pelos pais ou tutores, ou com o seu consentimento expresso.`,
        ],
      },
      { h2: "Zonas de proibição de álcool" },
      {
        p: `Na maioria das cidades existem proibições de álcool em determinados locais públicos, como o centro da cidade ou as imediações dos estádios. Quem aí beber ou tiver consigo um recipiente aberto arrisca uma coima de NZ$250 ou a detenção — e uma zona de proibição pode abranger também parques de estacionamento, não apenas ruas e parques. Beber nos transportes públicos, incluindo táxis, pode igualmente dar lugar a coima.`,
      },
      {
        p: `Cada council define as suas zonas e horários. Em Hamilton, por exemplo, é proibido beber na via pública no centro da cidade a qualquer hora e, em todos os outros locais públicos, entre as 22h00 e as 6h00. Consulte o sítio do council da cidade onde se encontra.`,
      },
      { h2: "Fumar e vaporizar" },
      {
        ul: [
          `É sempre proibido fumar e vaporizar no interior de locais de trabalho, estabelecimentos licenciados e alguns espaços públicos fechados — bares, restaurantes, cafés, casinos e discotecas são espaços sem fumo no interior desde 2004.`,
          `Ambos são proibidos em todo o recinto de escolas e creches, no interior e no exterior.`,
          `É proibido fumar e vaporizar no automóvel com crianças a bordo.`,
          `Muitos councils têm parques, parques infantis ou eventos sem fumo.`,
          `Só é possível comprar tabaco e produtos de vaporização a partir dos 18 anos.`,
        ],
      },
      {
        p: `Os vaporizadores descartáveis deixaram de poder ser vendidos a 17 de junho de 2025. A lei da «geração sem tabaco», que teria proibido a venda de tabaco a todas as pessoas nascidas a partir de determinado ano, nunca entrou em vigor; foi revogada em 2024, pelo que a idade mínima se mantém nos 18 anos.`,
      },
      { h2: "O que pode trazer consigo" },
      {
        p: `Os viajantes com ${F.customsAlcoholAgeMin} ou mais anos podem introduzir com isenção até ${F.customsWineBeerLitres} litros de vinho ou cerveja, ${F.customsSpiritsBottles} garrafas de bebidas espirituosas ou licores (até 1,125 litros cada) e ${F.customsCigarettes} cigarros ou 50 g de produtos de tabaco. O que exceder estes limites tem de ser declarado.`,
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
        q: "A partir de que idade se pode comprar álcool na Nova Zelândia?",
        a: "A idade mínima legal de compra é de 18 anos. A menores de 18 anos, só os pais ou tutores podem fornecer álcool, ou terceiros com o seu consentimento.",
      },
      {
        q: "Posso usar a minha carta de condução estrangeira como identificação num bar?",
        a: "Não. Como prova de idade só são aceites o passaporte, a carta de condução neozelandesa ou o Kiwi Access Card.",
      },
      {
        q: "Posso fumar na esplanada de um restaurante?",
        a: "A lei proíbe fumar e vaporizar no interior. No exterior é legalmente permitido, mas o estabelecimento pode proibi-lo também aí, e alguns councils têm espaços exteriores sem fumo.",
      },
    ],
  },

  /* ── 2026-11-15 acrescentadas (inglês major-airports / public-transport, verificadas a 15 de novembro de 2026).
        ⚠️ Tal como na versão inglesa, não indicar instalações do aeroporto de Auckland nem SkyBus, tarifas do AirportLink,
           nem valores das tarifas de Christchurch e Queenstown (não verificados). ── */
  {
    slug: "aeroportos-nova-zelandia",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Aeroportos internacionais",
    title: "Os aeroportos internacionais da Nova Zelândia: Auckland, Wellington, Christchurch e Queenstown",
    description:
      "Os quatro aeroportos com eGates da alfândega, o que acontece à chegada e como chegar ao centro a partir de cada aeroporto em transportes públicos.",
    related: ["transportes-publicos", "egate-nova-zelandia", "declaracao-de-chegada", "biosseguranca"],
    blocks: [
      {
        p: `A New Zealand Customs dispõe de eGates em quatro aeroportos — Auckland, Wellington, Christchurch e Queenstown —, tanto para passageiros à chegada como à partida. Destes quatro, só Auckland processa passageiros em trânsito.`,
      },
      { h2: "À chegada" },
      {
        ul: [
          `Preencha a New Zealand Traveller Declaration (NZTD) antes de chegar ao controlo de passaportes. Segundo a alfândega, é verificada automaticamente quando o passaporte é lido na eGate ou quando um agente de fronteira controla o passaporte; não é necessário imprimir nada.`,
          `A alfândega avisa que o controlo aduaneiro, a recolha de bagagem e o controlo de biossegurança podem demorar mais do que o habitual e que as filas são frequentes.`,
          `Todas as chegadas internacionais são sujeitas a uma avaliação de risco de biossegurança.`,
        ],
      },
      { h2: "As eGates serão substituídas até setembro de 2027" },
      {
        p: `A alfândega está a substituir as eGates em todo o país até setembro de 2027 e avisa que tal pode originar tempos de espera superiores ao habitual. Quem sair da Nova Zelândia durante este período deve, segundo a alfândega, prever sem falta tempo adicional para a partida e as formalidades aduaneiras.`,
      },
      { h2: "Auckland" },
      {
        p: `O Auckland International Airport é o único aeroporto através do qual é possível transitar pela Nova Zelândia, e os passageiros em trânsito têm de permanecer na zona de trânsito. Os transportes públicos entre o aeroporto e a cidade são operados pela Auckland Transport: o autocarro laranja AirportLink parte da paragem A no terminal internacional e da paragem B no terminal doméstico. Os percursos e os meios de pagamento são explicados na nossa página sobre transportes públicos.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `O Airport Express circula sete dias por semana entre o aeroporto de Wellington e a estação central (Wellington Railway Station).`,
          `A viagem demora cerca de 25–35 minutos, consoante o trânsito.`,
          `Saia do terminal no piso térreo pela porta E e siga a sinalização para o Airport Express.`,
          `Segundo o Wellington Airport, é possível comprar cartões Snapper por NZ$10 ou carregá-los no quiosque Snapper do piso térreo, junto à porta E (perto das International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Os autocarros partem da extremidade norte das International Arrivals, junto ao Novotel (saída pela porta 9).`,
          `A linha 3 liga o aeroporto a Sumner, passando por Avonhead e pelo centro da cidade. O Christchurch Airport descreve-a como uma ligação regular a cada 10 minutos nos dias úteis e a cada 15 minutos ao fim de semana.`,
          `A linha 29 liga o aeroporto à cidade, passando por Fendalton, a cada 30 minutos, sete dias por semana.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Numa chegada internacional, passa-se primeiro pelo controlo de passaportes e só depois se recolhe a bagagem.`,
          `As paragens dos autocarros públicos ficam em frente ao terminal e estão bem sinalizadas; os autocarros param cerca de 15 em 15 minutos perto da zona de chegadas e partidas.`,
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
    slug: "transportes-publicos",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Transportes públicos",
    title: "Transportes públicos na Nova Zelândia: Auckland, Wellington, Christchurch e Queenstown",
    description:
      "Como os visitantes pagam autocarros e comboios em cada cidade, ligações aos aeroportos, tetos tarifários e o ferry Interislander — segundo os operadores de transporte.",
    related: ["aeroportos-nova-zelandia", "conduzir-na-nova-zelandia", "dinheiro-e-gorjetas", "telemovel-e-cartao-sim"],
    blocks: [
      {
        p: `Cada região opera os seus próprios transportes públicos, com cartão próprio. Em várias cidades é possível pagar sem contacto com o cartão bancário, mas as regras variam de local para local. Apresenta-se em seguida o que cada operador indica.`,
      },
      { h2: "Auckland: do aeroporto para a cidade" },
      {
        ul: [
          `O autocarro laranja AirportLink liga o aeroporto de Auckland à Puhinui Station e à Manukau Bus Station.`,
          `A partir da Puhinui Station circula a cada 10 minutos, das 4h30 às 0h40, sete dias por semana.`,
          `Da Puhinui Station ao terminal internacional demora 18 a 20 minutos; ao terminal doméstico, 13 a 17 minutos.`,
          `Em Puhinui, os comboios das linhas East West Line e South City Line seguem para Karanga-a-Hape, Te Waihorotiu e Waitematā.`,
          `Em alternativa, a linha 38 liga o aeroporto a Onehunga, passando pelo Māngere Town Centre; de Onehunga ao aeroporto demora 30 a 35 minutos.`,
          `Quando não houver comboios devido a obras, utilize um autocarro de substituição até Puhinui.`,
        ],
      },
      { h2: "Auckland: pagamento" },
      {
        p: `A Auckland Transport aceita o cartão AT HOP, cartões de débito ou de crédito sem contacto (Visa, Mastercard, American Express, UnionPay) ou um smartphone ou smartwatch.`,
      },
      {
        ul: [
          `Um cartão AT HOP custa NZ$5 quando comprado presencialmente (com um carregamento mínimo de NZ$1 no ato da compra) ou NZ$25 na máquina, incluindo NZ$20 de saldo. É vendido nos terminais doméstico e internacional do aeroporto de Auckland.`,
          `Os pagamentos sem contacto são cobrados à tarifa HOP para adultos.`,
          `Cada pessoa tem de validar a entrada e a saída com o seu próprio cartão ou dispositivo sem contacto; não é possível pagar por outra pessoa sem contacto.`,
          `Com o cartão AT HOP paga-se, no máximo, NZ$50 num período de 7 dias. No pagamento sem contacto não existe este teto de 7 dias, mas sim um teto diário de NZ$20.`,
          `Nos transbordos, é necessário validar novamente a entrada nos 30 minutos seguintes à validação de saída e concluir a viagem no prazo de 4 horas.`,
          `O Fullers360 para Waiheke e os ferries turísticos estão excluídos do pagamento sem contacto.`,
          `Só há bilhetes em papel para comboios e ferries, não para autocarros.`,
          `Se as viagens sem contacto de um dia ultrapassarem NZ$35, podem surgir no extrato bancário como 2 movimentos.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `O Airport Express (AX) da Metlink circula sete dias por semana, a cada 10–20 minutos, com exceção das primeiras viagens da manhã e das da noite.`,
          `Da estação de Wellington ao aeroporto demora cerca de 25–35 minutos.`,
          `O pagamento é feito a bordo com Snapper, em numerário ou sem contacto.`,
          `Adultos: NZ$12,00 em numerário ou sem contacto, NZ$9,23 com cartão Snapper. Crianças: NZ$6,00 em numerário ou sem contacto, NZ$4,62 com cartão Snapper.`,
          `O Airport Express tem um sistema sem contacto próprio: ao entrar, aproxime o cartão uma vez do terminal à frente do autocarro; não é necessário validar a saída.`,
          `Os descontos fora das horas de ponta e os transbordos gratuitos não se aplicam ao Airport Express.`,
          `Com um cartão Snapper podem validar a entrada até 5 pessoas.`,
        ],
      },
      {
        p: `A Metlink adverte que os equivalentes estrangeiros do cartão SuperGold não dão direito a viagens gratuitas fora das horas de ponta.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Os autocarros e ferries Metro em Christchurch, Selwyn e Waimakariri utilizam o Motu Move para pagamento e bilhética.`,
          `É possível pagar sem contacto com cartão de crédito ou de débito, incluindo Apple Pay e Google Pay — mas apenas para uma pessoa por cartão ou dispositivo.`,
          `Quem não estiver em Christchurch pode encomendar cartões Motu Move online por NZ$10 cada, com um carregamento mínimo de NZ$5.`,
          `Todos os meios de pagamento Motu Move incluem tetos tarifários e até dois transbordos gratuitos no prazo de 2 horas.`,
        ],
      },
      {
        note: `Segundo o Christchurch Airport, os Metrocards e o numerário ainda são aceites nos autocarros Metro, mas serão abolidos a 23 de novembro de 2026. A partir dessa data, deixa de ser possível pagar as viagens Metro com Metrocard ou em numerário.`,
      },
      { h2: "Queenstown: Orbus e o Bee Card" },
      {
        ul: [
          `A rede Orbus é operada pelo Otago Regional Council.`,
          `Um Bee Card registado oferece as tarifas mais baixas; a bordo também se aceita numerário.`,
          `Aos cartões não registados aplica-se a tarifa de adulto.`,
          `O Bee Card pode ser obtido online, na loja PaperPlus no terminal do aeroporto ou, no horário de expediente, no escritório do Otago Regional Council em Frankton.`,
          `Quem fizer um transbordo no prazo de 45 minutos com o mesmo Bee Card tem esse transbordo gratuito.`,
        ],
      },
      { h2: "Entre as ilhas e de comboio" },
      {
        p: `A Great Journeys New Zealand, da KiwiRail, opera o ferry Interislander no estreito de Cook entre Wellington e Picton — uma travessia de 93 quilómetros que demora três horas e meia — e três linhas ferroviárias: o Northern Explorer (Auckland–Wellington), o TranzAlpine (Christchurch–Greymouth) e o Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Cada operador publica as suas tarifas, horários e alterações. Consulte o sítio do operador em causa para o dia da sua viagem.`,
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

export const PT_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
