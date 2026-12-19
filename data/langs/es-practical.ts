import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versión en español de las páginas prácticas de llegada (corresponde a data/pages-practical.ts).
 * Lectores: titulares de pasaporte de España y Chile (ambos en la lista de exención de visado y en la lista de eGate).
 * Hechos = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ No añadir hechos que no estén en la versión inglesa o en la ficha de hechos.
 * ⚠️ Estancia con pasaporte español o chileno: 3 meses (6 meses solo con pasaporte británico).
 * ⚠️ Permiso de conducir: no afirmar nada específico por nacionalidad; se usa la redacción genérica.
 * ⚠️ Cifras siempre a través de F.
 */
/* Páginas verificadas en fuentes oficiales el 2026-10-12 (fecha mostrada) */
const CHECKED = "12 de octubre de 2026";
/* Páginas verificadas el 2026-11-15 (aeropuertos-nueva-zelanda / transporte-publico = major-airports / public-transport en inglés) */
const CHECKED_NOV = "15 de noviembre de 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "llegada-a-nueva-zelanda",
    enSlug: "arriving-in-new-zealand",
    nav: "Llegada a Nueva Zelanda",
    title: "Llegada a Nueva Zelanda: guía práctica después de la NZeTA",
    description:
      "La NZeTA le permite embarcar. Lo que cuenta después: eGate, bioseguridad, dinero, conducción, teléfono móvil, salud y días festivos.",
    related: ["declaracion-de-llegada", "bioseguridad", "egate-nueva-zelanda"],
    blocks: [
      {
        p: `La NZeTA solo determina si usted puede embarcar. Una vez que aterriza, rigen otras normas: desde el control fronterizo y la bioseguridad hasta la conducción, el dinero y la atención sanitaria. Cada una de las páginas siguientes se ha contrastado con el organismo neozelandés competente.`,
      },
      { h2: "En la frontera" },
      {
        links: [
          { href: "/es/declaracion-de-llegada/", label: "Declaración de llegada (NZTD)" },
          { href: "/es/egate-nueva-zelanda/", label: "eGate a la llegada" },
          { href: "/es/bioseguridad/", label: "Bioseguridad" },
          { href: "/es/franquicias-aduaneras/", label: "Franquicias aduaneras" },
          { href: "/es/medicamentos/", label: "Viajar con medicamentos" },
        ],
      },
      { h2: "Durante su estancia" },
      {
        links: [
          { href: "/es/liquidos-equipaje-de-mano/", label: "Líquidos en el equipaje de mano" },
          { href: "/es/dinero-y-propinas/", label: "Dinero, tarjetas y propinas" },
          { href: "/es/sin-devolucion-gst/", label: "Sin devolución del GST" },
          { href: "/es/movil-y-tarjeta-sim/", label: "Teléfono móvil y tarjeta SIM" },
          { href: "/es/enchufes-y-electricidad/", label: "Enchufes y electricidad" },
          { href: "/es/dias-festivos/", label: "Días festivos 2026–2027" },
          { href: "/es/emergencias-y-seguridad/", label: "Emergencias y seguridad" },
          { href: "/es/atencion-sanitaria/", label: "Salud y ACC" },
          { href: "/es/conducir-en-nueva-zelanda/", label: "Conducir en Nueva Zelanda" },
          { href: "/es/tabaco-y-alcohol/", label: "Tabaco, vapeo y alcohol" },
          { href: "/es/aeropuertos-nueva-zelanda/", label: "Aeropuertos internacionales" },
          { href: "/es/transporte-publico/", label: "Transporte público" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-nueva-zelanda",
    enSlug: "egate-new-zealand",
    nav: "eGate a la llegada",
    title: `eGate en Nueva Zelanda: desde los ${F.egateMinAge} años, también con pasaporte español o chileno`,
    description: `eGates en Auckland, Wellington, Christchurch y Queenstown: pasaportes electrónicos de ${F.egateCountries} países y territorios, desde los ${F.egateMinAge} años. La NZTD sigue siendo obligatoria.`,
    related: ["declaracion-de-llegada", "bioseguridad", "liquidos-equipaje-de-mano"],
    blocks: [
      {
        p: `El servicio de aduanas de Nueva Zelanda (New Zealand Customs) gestiona puertas automáticas eGate en cuatro aeropuertos —Auckland, Wellington, Christchurch y Queenstown—, tanto para la entrada como para la salida del país. La puerta lee su pasaporte electrónico y compara biométricamente su rostro con la fotografía del pasaporte.`,
      },
      { h2: "Quién puede utilizar el eGate" },
      {
        ul: [
          `Debe tener al menos ${F.egateMinAge} años.`,
          `Necesita un pasaporte electrónico (con el símbolo del chip en la cubierta) de uno de los ${F.egateCountries} países y territorios admitidos.`,
          `España y Chile figuran en la lista, al igual que Argentina, México y Uruguay, todos los demás Estados de la UE, el Reino Unido, Irlanda, Estados Unidos, Canadá, Australia, Japón y Corea del Sur.`,
          `Las familias con niños menores de 10 años son dirigidas a un mostrador atendido por agentes fronterizos.`,
        ],
      },
      {
        note: `La NZeTA y el eGate son cosas distintas. La NZeTA le permite embarcar; el eGate es solo la forma en que se controla su pasaporte a la llegada. Una cosa no implica nada sobre la otra.`,
      },
      { h2: "La declaración de llegada sigue siendo obligatoria" },
      {
        p: `Todos los viajeros que llegan deben completar la New Zealand Traveller Declaration (NZTD) antes del control de pasaportes, también quienes utilizan el eGate. Es gratuita. La declaración queda vinculada a su pasaporte y se comprueba automáticamente al escanearlo en la puerta, por lo que no necesita imprimir nada.`,
      },
      { h2: "En la puerta" },
      {
        ul: [
          `Tenga el pasaporte preparado para escanearlo.`,
          `Quítese sombreros, bufandas o velos que cubran parte del rostro.`,
          `Puede mantener las gafas si también las lleva en la foto del pasaporte y la montura es fina.`,
          `A la salida, tenga preparados el pasaporte y la tarjeta de embarque.`,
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
          label: "New Zealand Customs Service — once países y territorios más admitidos en los eGates (oct. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "¿Pueden utilizar el eGate los viajeros con pasaporte español o chileno?",
        a: `Sí. España y Chile figuran en la lista de eGate de las aduanas neozelandesas, siempre que usted tenga un pasaporte electrónico y al menos ${F.egateMinAge} años.`,
      },
      {
        q: "¿Necesito la declaración de llegada si utilizo el eGate?",
        a: "Sí. Todos los viajeros deben completar la NZTD antes del control de pasaportes. El eGate la comprueba automáticamente al escanear el pasaporte.",
      },
      {
        q: "¿Puede mi hijo de ocho años utilizar el eGate?",
        a: `No. La edad mínima es de ${F.egateMinAge} años, y las familias con niños menores de 10 años son dirigidas a un mostrador atendido por agentes fronterizos.`,
      },
    ],
  },

  /* ── Líquidos ── */
  {
    slug: "liquidos-equipaje-de-mano",
    enSlug: "airport-security-liquids",
    nav: "Líquidos en el equipaje de mano",
    title: `Líquidos en el equipaje de mano en Nueva Zelanda: ${F.liquidsContainerMl} ml, solo en vuelos internacionales`,
    description: `Vuelos internacionales desde Nueva Zelanda: líquidos en el equipaje de mano en envases de hasta ${F.liquidsContainerMl} ml, una bolsa de ${F.liquidsBagLitres} litro. Vuelos nacionales: sin límite.`,
    related: ["transito-auckland", "egate-nueva-zelanda", "bioseguridad"],
    blocks: [
      {
        p: `El control de seguridad en los aeropuertos neozelandeses lo realiza el Aviation Security Service (AvSec). Sus normas sobre polvos, líquidos, aerosoles y geles se aplican al equipaje de mano en vuelos internacionales, no a los vuelos nacionales ni al equipaje facturado.`,
      },
      { h2: "Vuelos internacionales: los límites" },
      {
        ul: [
          `Cada envase puede contener como máximo ${F.liquidsContainerMl} ml; cuenta el tamaño del envase, no la cantidad que quede dentro.`,
          `Todos los envases deben caber en una bolsa de plástico con cierre de ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (aproximadamente ${F.liquidsBagLitres} litro).`,
          `Si un envase indica mililitros y gramos, cuentan los mililitros.`,
          `Los aerosoles deben llevar el tapón puesto o un bloqueo.`,
          `Todo lo que supere estos límites debe ir en el equipaje facturado.`,
        ],
      },
      { h2: "Un límite propio para los polvos" },
      {
        p: `Nueva Zelanda limita además los polvos inorgánicos (por ejemplo, algunos cosméticos o sales de baño) a ${F.powdersMl} ml o ${F.powdersMl} g por persona, aproximadamente el tamaño de una lata de refresco. Los polvos no tienen que ir en la bolsa de plástico.`,
      },
      { h2: "Excepciones" },
      {
        ul: [
          `Medicamentos con receta que necesite durante el vuelo: en su envase original, a su nombre (tal como figura en el documento de viaje) y con justificante médico si la necesidad no es evidente.`,
          `Comida, bebida, leche de fórmula, leche y papillas para un niño pequeño, en una cantidad razonable para el vuelo.`,
          `Productos dietéticos especiales, con justificante médico.`,
          `Artículos libres de impuestos comprados en Nueva Zelanda después del control de seguridad.`,
        ],
      },
      {
        note: `Los alimentos congelados también se consideran líquidos si a temperatura ambiente son líquidos o untables. Si su viaje continúa por otros países, AvSec recomienda comprobar las normas de cada aeropuerto del trayecto, también para las compras libres de impuestos hechas en Nueva Zelanda.`,
      },
      { h2: "Vuelos nacionales" },
      {
        p: `En los vuelos dentro de Nueva Zelanda no hay restricciones para los líquidos, y puede llevar medicamentos sin limitación. Algunos vuelos regionales con aviones de menos de 90 plazas ni siquiera tienen control de seguridad.`,
      },
      {
        p: `AvSec recomienda estar en el aeropuerto 90 minutos antes de un vuelo nacional y tres horas antes de un vuelo internacional.`,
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
        q: "¿Hay un límite de líquidos en los vuelos nacionales de Nueva Zelanda?",
        a: "No. Los límites de AvSec solo se aplican al equipaje de mano en vuelos internacionales.",
      },
      {
        q: "¿Puedo pasar leche para bebé por el control?",
        a: "Sí. La leche de fórmula, la leche, las papillas y las bebidas para un niño pequeño se permiten por encima de los límites, en una cantidad razonable para el vuelo.",
      },
      {
        q: "¿Cuenta un frasco de 200 ml medio vacío?",
        a: `No se lo dejarán pasar. Lo decisivo es el tamaño del envase: se rechaza cualquier envase de más de ${F.liquidsContainerMl} ml, aunque contenga menos.`,
      },
    ],
  },

  /* ── Dinero ── */
  {
    slug: "dinero-y-propinas",
    enSlug: "money-and-tipping",
    nav: "Dinero, tarjetas y propinas",
    title: "Dinero en Nueva Zelanda: efectivo, tarjetas, GST y propinas",
    description: `Se paga en dólares neozelandeses. Los precios incluyen el ${F.gstRate} de GST o lo indican, la propina no es habitual y el efectivo desde ${F.customsCashThreshold} debe declararse.`,
    related: ["sin-devolucion-gst", "coste", "declaracion-de-llegada"],
    blocks: [
      {
        p: `La moneda es el dólar neozelandés (NZD). Visa y Mastercard son las tarjetas más aceptadas, y muchos comercios de las ciudades grandes admiten Apple Pay. Los cheques de viaje ya no se aceptan.`,
      },
      { h2: "Billetes, monedas y redondeo" },
      {
        ul: [
          `Billetes: 5, 10, 20, 50 y 100 dólares.`,
          `Monedas: 10, 20 y 50 céntimos, 1 y 2 dólares; no existen monedas de 1, 2 ni 5 céntimos.`,
          `En los pagos en efectivo se redondea: la mayoría de los comercios redondean a la baja los importes que terminan en 1–4 céntimos y al alza los que terminan en 6–9 céntimos. Cómo se tratan los 5 céntimos lo decide cada comercio.`,
        ],
      },
      { h2: `El GST es del ${F.gstRate}` },
      {
        p: `Los bienes y servicios están gravados con un ${F.gstRate} de Goods and Services Tax (GST). Según la Commerce Commission, los precios deben incluir el GST o indicar claramente que no lo incluyen. Usted puede esperar razonablemente pagar en caja el precio que figura en el estante. Una mención en letra pequeña de que el GST se añade aparte no suele ser suficiente.`,
      },
      {
        note: `Los visitantes no pueden recuperar el GST al salir del país. Quien quiera evitarlo en una compra importante debe gestionarlo en el momento de la compra; consulte la página sobre la devolución del GST.`,
      },
      { h2: "Recargos por pago con tarjeta" },
      {
        p: `Algunos comercios cobran un recargo por los pagos con tarjeta. En ese caso debe indicarse claramente, con un cartel junto al terminal o en el carrito de compra en línea. Se espera que las empresas ofrezcan al menos una forma de pago sin recargo; en la tienda, eso suele significar insertar o deslizar la tarjeta de débito en lugar de pagar sin contacto.`,
      },
      { h2: "Propinas" },
      {
        p: `En Nueva Zelanda la propina no es obligatoria, tampoco en restaurantes y bares. Los hoteles y restaurantes no añaden un cargo por servicio a la cuenta. Dejar propina por un buen servicio es decisión exclusivamente suya.`,
      },
      { h2: `Efectivo desde ${F.customsCashThreshold}` },
      {
        p: `El efectivo por importe de ${F.customsCashThreshold} o más (o su equivalente en moneda extranjera) debe declararse en la aduana, tanto a la entrada como a la salida. A la salida se hace mediante un Border Cash Report, en papel o en línea dentro de las 72 horas anteriores al viaje.`,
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
        q: "¿Se deja propina en Nueva Zelanda?",
        a: "No se espera. Según Tourism New Zealand, la propina no es obligatoria ni siquiera en restaurantes y bares, y la cuenta no incluye cargo por servicio.",
      },
      {
        q: "¿Los precios incluyen impuestos?",
        a: `Por lo general, sí. Los precios deben incluir el ${F.gstRate} de GST o indicar claramente que no lo incluyen.`,
      },
      {
        q: "¿Cuánto efectivo puedo llevar a Nueva Zelanda?",
        a: `No hay límite, pero ${F.customsCashThreshold} o más (o su equivalente en moneda extranjera) deben declararse en la aduana a la entrada y a la salida.`,
      },
    ],
  },

  /* ── Devolución del GST ── */
  {
    slug: "sin-devolucion-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Sin devolución del GST",
    title: "¿Devolución del GST para turistas en Nueva Zelanda? No existe: estas son las alternativas",
    description: `Nueva Zelanda no devuelve el GST a los visitantes. El ${F.gstRate} solo puede evitarse en el momento de la compra: libre de impuestos, envío al extranjero o recogida en zona restringida.`,
    related: ["dinero-y-propinas", "liquidos-equipaje-de-mano", "declaracion-de-llegada"],
    blocks: [
      {
        p: `Muchos países devuelven el impuesto sobre las ventas a los visitantes que salen del país. Nueva Zelanda no. Las aduanas neozelandesas lo dicen sin ambigüedad: no hay devolución del GST por los bienes comprados en Nueva Zelanda. En el aeropuerto no existe ningún mostrador de devolución ni formulario para solicitarla después.`,
      },
      { h2: "Cómo comprar sin GST" },
      {
        p: `El GST solo puede evitarse si se gestiona en el momento de la compra. La aduana indica tres posibilidades:`,
      },
      {
        ul: [
          `Comprar en una tienda libre de impuestos (duty free).`,
          `Pedir al comerciante que envíe la mercancía al extranjero.`,
          `Pedir al comerciante que entregue la mercancía en la zona restringida —por ejemplo, en un punto de recogida de la terminal internacional después de la aduana y el control de seguridad—, donde usted la recoge al salir.`,
        ],
      },
      {
        p: `La administración tributaria, Inland Revenue, trata estas ventas como exentas de GST (zero-rated): el comerciante envía la mercancía al extranjero o la remite al aeropuerto, donde usted la recoge a su salida. Pregunte antes de pagar si la tienda ofrece esta opción; no todos los comerciantes lo hacen.`,
      },
      {
        note: `Las mercancías compradas de esta forma salen de Nueva Zelanda con usted o se envían al extranjero. En su país de destino pueden devengarse derechos de aduana o impuestos, según las franquicias que allí rijan.`,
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
        q: "¿Puedo recuperar el GST en el aeropuerto de Auckland?",
        a: "No. Nueva Zelanda no tiene un procedimiento de devolución del GST para visitantes. El GST solo puede evitarse en el momento de la compra: en tiendas libres de impuestos, mediante envío por parte del comerciante o con entrega en la zona restringida.",
      },
      {
        q: "¿El precio en la tienda libre de impuestos ya está sin GST?",
        a: "Las ventas de las tiendas libres de impuestos a viajeros internacionales que salen del país están exentas de GST (zero-rated); por eso allí se vende sin GST.",
      },
    ],
  },

  /* ── Teléfono móvil ── */
  {
    slug: "movil-y-tarjeta-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Teléfono móvil y tarjeta SIM",
    title: "El móvil en Nueva Zelanda: tarjeta SIM, cobertura y wifi",
    description: `Para la red local necesita una SIM neozelandesa. Buena cobertura en las ciudades, zonas sin señal en el campo. El ${F.emergencyNumber} es gratuito incluso sin saldo.`,
    related: ["emergencias-y-seguridad", "conducir-en-nueva-zelanda", "enchufes-y-electricidad"],
    blocks: [
      {
        p: `El consejo de Tourism New Zealand es sencillo: quien quiera usar llamadas y datos móviles en la red neozelandesa con un teléfono extranjero debe comprar una tarjeta SIM de uno de los operadores locales; se recomienda una tarifa de prepago.`,
      },
      { h2: "Antes de comprar" },
      {
        ul: [
          `Si prefiere usar la itinerancia (roaming) con la SIM de su país, consulte el precio con su propio operador antes de viajar: las tarifas de itinerancia las fija él, no Nueva Zelanda.`,
          `Los paquetes de prepago se diferencian sobre todo en el volumen de datos; compare las ofertas directamente en las páginas de los operadores.`,
        ],
      },
      { h2: "Cobertura" },
      {
        p: `Las ciudades y localidades grandes tienen una buena cobertura móvil y disponen de 5G. Fuera de ellas, la cobertura varía mucho. En algunas zonas rurales y remotas no hay señal en absoluto. En zonas aisladas no confíe en poder pedir ayuda con el móvil.`,
      },
      { h2: "Wifi gratuito" },
      {
        p: `Los grandes aeropuertos y algunos aeropuertos regionales ofrecen wifi gratuito en sus terminales, al igual que las bibliotecas públicas de todo el país.`,
      },
      { h2: "Llamadas de emergencia" },
      {
        p: `Las llamadas al ${F.emergencyNumber} son gratuitas y funcionan desde el móvil incluso sin saldo. Quien marque el 112 desde un móvil en Nueva Zelanda también es conectado con el ${F.emergencyNumber}.`,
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
        q: "¿Funciona el 112 en Nueva Zelanda?",
        a: `Sí. Según la policía neozelandesa, una llamada al 112 desde un móvil en Nueva Zelanda se transfiere al ${F.emergencyNumber}.`,
      },
      {
        q: "¿Tendré cobertura en los senderos?",
        a: "A menudo no. En algunas zonas rurales y remotas no hay cobertura. En zonas aisladas lleve una radiobaliza de localización personal (Personal Locator Beacon) en lugar de confiar en el móvil.",
      },
    ],
  },

  /* ── Enchufes ── */
  {
    slug: "enchufes-y-electricidad",
    enSlug: "power-plugs",
    nav: "Enchufes y electricidad",
    title: `Enchufes en Nueva Zelanda: tipo I, ${F.voltage} ${F.frequency}, se necesita adaptador`,
    description: `Nueva Zelanda usa enchufes de tipo I con dos clavijas planas inclinadas, red de ${F.voltage} y ${F.frequency}. Los enchufes europeos necesitan adaptador.`,
    related: ["movil-y-tarjeta-sim", "dinero-y-propinas", "que-es-la-nzeta"],
    blocks: [
      {
        p: `En Nueva Zelanda se utiliza el enchufe de tipo I, el mismo que en Australia y en muchas islas del Pacífico. Tiene tres clavijas planas: dos inclinadas en forma de V invertida y una vertical debajo. La tensión de red es de ${F.voltage} a ${F.frequency}.`,
      },
      { h2: "¿Adaptador o transformador?" },
      {
        ul: [
          `Un adaptador solo cambia la forma del enchufe. Lo necesita salvo que su aparato ya tenga un enchufe de tipo I; los enchufes europeos (tipo C/F) no encajan en las tomas neozelandesas.`,
          `Un transformador (convertidor de tensión) cambia la tensión. Solo lo necesita si su aparato no está preparado para la tensión neozelandesa.`,
          `Mire la placa de características del aparato o del cargador: Tourism New Zealand recomienda comprobar que indique claramente que puede funcionar de forma segura hasta 240 voltios.`,
          `Si no es así —por ejemplo, en algunos aparatos para países con tensión más baja, como Estados Unidos, Canadá o Japón—, necesitará además un transformador.`,
        ],
      },
      {
        note: `En muchos baños de hoteles y moteles hay una toma de 110 V. Está pensada solo para máquinas de afeitar eléctricas (diseñada para 20 vatios); no conecte allí ningún otro aparato.`,
      },
      {
        p: `Los aparatos eléctricos que se venden en Nueva Zelanda deben estar diseñados para la red habitual de ${F.voltage} ${F.frequency} y llevar la marca correspondiente.`,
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
        q: "¿Sirven los enchufes europeos en Nueva Zelanda?",
        a: "No. Los enchufes europeos (tipo C/F) necesitan un adaptador para las tomas neozelandesas de tipo I.",
      },
      {
        q: "¿Funciona un enchufe australiano en Nueva Zelanda?",
        a: "Sí. Ambos países utilizan el enchufe de tipo I.",
      },
    ],
  },

  /* ── Días festivos ── */
  {
    slug: "dias-festivos",
    enSlug: "public-holidays",
    nav: "Días festivos 2026–2027",
    title: "Días festivos en Nueva Zelanda en 2026 y 2027 (y cuándo cierran las tiendas)",
    description:
      "Días festivos oficiales de Nueva Zelanda en 2026 y 2027, los Anniversary Days regionales y los tres días y medio en que cierran casi todas las tiendas.",
    related: ["duracion-de-la-estancia", "dinero-y-propinas", "conducir-en-nueva-zelanda"],
    blocks: [
      {
        p: `Las fechas siguientes son los días festivos publicados por Employment New Zealand. Cuando un festivo cae en fin de semana, a menudo se traslada al lunes siguiente («Mondayisation»).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Año Nuevo (New Year's Day): jueves 1 de enero; día siguiente a Año Nuevo: viernes 2 de enero`,
          `Waitangi Day: viernes 6 de febrero`,
          `Viernes Santo: 3 de abril; Lunes de Pascua: 6 de abril`,
          `Anzac Day: sábado 25 de abril (para la mayoría de los trabajadores, lunes 27 de abril)`,
          `King's Birthday (cumpleaños del rey): lunes 1 de junio`,
          `Matariki: viernes 10 de julio`,
          `Labour Day: lunes 26 de octubre`,
          `Navidad (Christmas Day): viernes 25 de diciembre; Boxing Day: sábado 26 de diciembre (para la mayoría de los trabajadores, lunes 28 de diciembre)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Año Nuevo: viernes 1 de enero; día siguiente a Año Nuevo: sábado 2 de enero (lunes 4 de enero)`,
          `Waitangi Day: sábado 6 de febrero (lunes 8 de febrero)`,
          `Viernes Santo: 26 de marzo; Lunes de Pascua: 29 de marzo`,
          `Anzac Day: domingo 25 de abril (lunes 26 de abril)`,
          `King's Birthday: lunes 7 de junio`,
          `Matariki: viernes 25 de junio`,
          `Labour Day: lunes 25 de octubre`,
          `Navidad: sábado 25 de diciembre (lunes 27 de diciembre); Boxing Day: domingo 26 de diciembre (martes 28 de diciembre)`,
        ],
      },
      {
        note: `En la tabla de Employment New Zealand para 2027, el Anzac Day figura como «Saturday 25 April». Sin embargo, el 25 de abril de 2027 es domingo; el lunes 26 de abril no laborable no se ve afectado.`,
      },
      { h2: "Anniversary Days regionales" },
      {
        p: `Cada región tiene además su propio día de aniversario (Anniversary Day), normalmente el lunes más próximo a la fecha histórica. Algunos ejemplos:`,
      },
      {
        ul: [
          `Wellington: lunes 19 de enero de 2026 / lunes 25 de enero de 2027`,
          `Auckland: lunes 26 de enero de 2026 / lunes 1 de febrero de 2027`,
          `Otago: lunes 23 de marzo de 2026 / lunes 22 de marzo de 2027`,
          `Canterbury: viernes 13 de noviembre de 2026 / viernes 12 de noviembre de 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand advierte de que la lista regional puede contener errores y de que el ayuntamiento local (council) es la fuente más fiable.`,
      },
      { h2: "Cuándo cierran casi todas las tiendas" },
      {
        ul: [
          `Navidad`,
          `Viernes Santo`,
          `Domingo de Pascua (no es festivo, pero las tiendas cierran; algunos councils permiten la apertura en su zona)`,
          `Anzac Day hasta las 13:00`,
        ],
      },
      {
        p: `En estos días algunas tiendas pueden abrir de todos modos, por ejemplo las de alimentación y bebidas o las de comida preparada. Ciertos destinos turísticos, como Queenstown y Taupō, tienen regímenes de excepción.`,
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
        q: "¿Cuándo es Matariki?",
        a: "El viernes 10 de julio de 2026 y el viernes 25 de junio de 2027.",
      },
      {
        q: "¿Abren las tiendas en Nueva Zelanda en Navidad?",
        a: "Casi todas las tiendas deben cerrar el día de Navidad, el Viernes Santo, el Domingo de Pascua y la mañana del Anzac Day. Hay excepciones, por ejemplo para alimentación y bebidas, así como en algunos destinos turísticos.",
      },
    ],
  },

  /* ── Emergencias ── */
  {
    slug: "emergencias-y-seguridad",
    enSlug: "emergency-and-safety",
    nav: "Emergencias y seguridad",
    title: `Números de emergencia en Nueva Zelanda: ${F.emergencyNumber}, ${F.policeNonEmergency} y seguridad al aire libre`,
    description: `${F.emergencyNumber} para policía, bomberos y ambulancia; ${F.policeNonEmergency} para la policía cuando no es una emergencia. Qué hacer ante un terremoto, un tsunami y antes de una caminata.`,
    related: ["atencion-sanitaria", "movil-y-tarjeta-sim", "conducir-en-nueva-zelanda"],
    blocks: [
      { h2: "Números importantes" },
      {
        ul: [
          `${F.emergencyNumber}: policía, bomberos o ambulancia. Gratuito y funciona desde el móvil incluso sin saldo. El 112 marcado desde un móvil también se transfiere al ${F.emergencyNumber}.`,
          `${F.policeNonEmergency}: policía cuando no es una emergencia, las 24 horas (o aviso en línea).`,
          `${F.roadIncidentMobile}: incidentes de tráfico urgentes pero que no ponen en peligro la vida, gratuito desde el móvil (no desde teléfono fijo).`,
          `Healthline ${F.healthline}: asesoramiento sanitario gratuito las 24 horas, con intérpretes.`,
        ],
      },
      {
        p: `Si no está seguro de que se trate de una verdadera emergencia y está preocupado, la policía neozelandesa aconseja llamar al ${F.emergencyNumber} y preguntar en la central.`,
      },
      { h2: "Terremotos: Drop, Cover, Hold" },
      {
        p: `Toda Nueva Zelanda tiene riesgo sísmico. Si tiembla: póngase a gatas, protéjase la cabeza y el cuello (debajo de una mesa resistente si tiene una a pocos pasos) y agárrese hasta que termine el temblor. No salga corriendo al exterior ni se coloque bajo el marco de una puerta.`,
      },
      { h2: "Tsunamis: Long or Strong, Get Gone" },
      {
        p: `Cualquier tramo de costa puede verse afectado. Si está cerca de la costa y un terremoto dura más de un minuto o le impide mantenerse en pie, diríjase de inmediato a un terreno elevado o lo más tierra adentro posible, preferiblemente a pie o en bicicleta. No espere a una alerta oficial y nunca vaya a ver un tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Las autoridades pueden enviar alertas a los móviles que se encuentren en una zona afectada. El mensaje llega con una señal acústica fuerte; interrumpa lo que esté haciendo y siga las instrucciones. No es necesario registrarse. La mayoría de los móviles comprados después de 2017 pueden recibir estas alertas.`,
      },
      { h2: "Antes de una caminata" },
      {
        ul: [
          `Elija una ruta adecuada a su condición física y experiencia y consulte el tiempo: en la montaña cambia rápidamente.`,
          `Lleve ropa de abrigo y comida de reserva.`,
          `Deje sus planes a una persona de confianza, con una hora a partir de la cual deba dar la alarma si usted no ha vuelto.`,
          `Lleve un medio para pedir ayuda. La cobertura móvil es irregular; una radiobaliza de localización personal (Personal Locator Beacon, PLB) funciona también donde los móviles fallan. Los PLB pueden alquilarse, entre otros lugares, en varios centros de visitantes del Department of Conservation.`,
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
        q: "¿Cuál es el número de emergencia en Nueva Zelanda?",
        a: `El ${F.emergencyNumber}. Sirve para policía, bomberos y ambulancia, es gratuito y funciona desde el móvil incluso sin saldo. El 112 marcado desde un móvil se transfiere al ${F.emergencyNumber}.`,
      },
      {
        q: "¿Qué hago si siento un terremoto fuerte en la playa?",
        a: "Drop, Cover, Hold hasta que termine el temblor y, a continuación, diríjase de inmediato a un terreno elevado o tierra adentro. Un terremoto largo o fuerte es en sí mismo la alerta de tsunami.",
      },
    ],
  },

  /* ── Salud ── */
  {
    slug: "atencion-sanitaria",
    enSlug: "healthcare-for-visitors",
    nav: "Salud y ACC",
    title: "Atención sanitaria en Nueva Zelanda para visitantes: ACC, costes y seguro",
    description:
      "La ACC puede cubrir las lesiones por accidente de los visitantes, pero no las enfermedades. Solo hay acuerdos recíprocos con el Reino Unido y Australia.",
    related: ["emergencias-y-seguridad", "movil-y-tarjeta-sim", "duracion-de-la-estancia"],
    blocks: [
      {
        p: `El sistema sanitario público de Nueva Zelanda no es gratuito para la mayoría de los visitantes. Lo que usted paga depende de dos cuestiones distintas: si ha sufrido una lesión en un accidente y si tiene derecho a la atención financiada con fondos públicos.`,
      },
      { h2: "Accidentes: la ACC" },
      {
        p: `Nueva Zelanda cuenta con un seguro de accidentes sin culpa gestionado por la Accident Compensation Corporation (ACC). Puede cubrir el tratamiento de lesiones por accidente con independencia de la situación de residencia, es decir, también a los visitantes. Quien decide si se presenta una solicitud es su médico o el hospital; usted rellena el formulario de solicitud durante el tratamiento, y la ACC debe aceptarla antes de pagar.`,
      },
      {
        note: `La ACC se aplica a las lesiones causadas por accidentes. No es un seguro de enfermedad: una enfermedad no es un accidente y, aun en caso de lesión, la ACC no lo cubre todo. Según el Gobierno, es posible que usted tenga que asumir parte de los costes.`,
      },
      { h2: "Enfermedad: normalmente paga usted" },
      {
        p: `Los visitantes sin derecho a la atención financiada con fondos públicos pueden utilizar los servicios públicos, pero normalmente deben pagarlos. Las consultas de medicina general (GP) son empresas privadas, fijan sus propias tarifas y suelen cobrar a los pacientes no inscritos una tarifa más alta («casual rate»). Solo pueden inscribirse las personas con derecho a la atención financiada con fondos públicos. Pregunte el precio antes de la cita.`,
      },
      { h2: "Acuerdos solo con el Reino Unido y Australia" },
      {
        ul: [
          `Reino Unido: los ciudadanos británicos con residencia habitual en el Reino Unido reciben tratamiento oportuno para dolencias que hayan surgido o se hayan agravado después de su llegada, en las mismas condiciones que los neozelandeses. Los residentes permanentes británicos sin ciudadanía no están incluidos.`,
          `Australia: los australianos de visita temporal reciben el tratamiento inmediatamente necesario, incluidos el hospital y los medicamentos subvencionados, pero no consultas de medicina general subvencionadas ni traslado gratuito en ambulancia.`,
          `No existe acuerdo con ningún otro país, por lo que tampoco con España ni con Chile.`,
        ],
      },
      {
        p: `Health New Zealand señala que ninguno de los dos acuerdos lo cubre todo y que a partir del 1 de diciembre de 2026 cambia quién tiene derecho a los servicios sanitarios financiados con fondos públicos.`,
      },
      { h2: "Seguro de viaje" },
      {
        p: `El Gobierno neozelandés recomienda encarecidamente a los visitantes un seguro de viaje completo con plena cobertura médica, sobre todo si no tienen derecho a la atención financiada con fondos públicos. Como no hay acuerdo con España ni con Chile, esto afecta directamente a los viajeros con pasaporte español o chileno.`,
      },
      { h2: "Cómo obtener ayuda" },
      {
        ul: [
          `Emergencias: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline}, asesoramiento gratuito las 24 horas, con intérpretes. También le indica un servicio médico de urgencias o una farmacia.`,
          `Los servicios de ambulancia son gratuitos en la región de Wellington; en otros lugares, St John cobra por algunos servicios.`,
          `En las localidades grandes hay farmacias de guardia.`,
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
        q: "¿La ACC paga también a los turistas?",
        a: "La ACC puede cubrir el tratamiento de lesiones por accidente con independencia de la situación de residencia, una vez que acepta la solicitud. No cubre enfermedades, y es posible que usted tenga que pagar parte de los costes.",
      },
      {
        q: "¿Es gratuita la atención para los visitantes de España o Chile?",
        a: "No. Nueva Zelanda solo tiene acuerdos sanitarios recíprocos con el Reino Unido y Australia. Los demás visitantes suelen pagar ellos mismos; por eso el Gobierno recomienda un seguro de viaje con plena cobertura médica.",
      },
    ],
  },

  /* ── Conducir ── */
  {
    slug: "conducir-en-nueva-zelanda",
    enSlug: "driving-in-new-zealand",
    nav: "Conducir en Nueva Zelanda",
    title: "Conducir en Nueva Zelanda con permiso extranjero: lo que necesitan los visitantes",
    description:
      "Circulación por la izquierda, el permiso siempre encima y, si no está en inglés, traducción o permiso internacional. Límites de alcohol y el cambio de noviembre de 2026.",
    related: ["emergencias-y-seguridad", "duracion-de-la-estancia", "tabaco-y-alcohol", "movil-y-tarjeta-sim"],
    blocks: [
      {
        p: `Los visitantes pueden conducir en Nueva Zelanda con su permiso de conducir extranjero mientras esté vigente y sea válido, y siempre que no se les haya retirado o suspendido el derecho a conducir en Nueva Zelanda. La NZeTA no tiene nada que ver con esto: no sustituye al permiso de conducir ni lo limita.`,
      },
      { h2: "Cuánto tiempo vale un permiso extranjero" },
      {
        ul: [
          `Hasta el 31 de octubre de 2026: con un permiso extranjero de turismo, hasta 18 meses desde la última entrada; con permiso de motocicleta o de camión, 12 meses.`,
          `Desde el 1 de noviembre de 2026: para los permisos de turismo, el plazo se reduce a 12 meses desde el día de la última entrada.`,
          `Si usted entró entre el 1 de noviembre de 2024 y el 31 de octubre de 2026, sigue aplicándosele el plazo de 18 meses.`,
        ],
      },
      {
        p: `Con pasaporte español o chileno puede permanecer como visitante hasta ${F.stayMonths} meses por entrada (los ${F.stayUkMonths} meses solo se aplican a los pasaportes británicos). Por tanto, estos plazos solo son relevantes si permanece mucho más tiempo con otro visado.`,
      },
      { h2: "Si su permiso no está en inglés" },
      {
        p: `En ese caso necesita además una traducción exacta al inglés o un permiso internacional de conducir (IDP), y siempre también el permiso original. La traducción debe proceder de un servicio de traducción autorizado por la NZ Transport Agency (NZTA), de una embajada, un consulado o una alta comisión, o de la autoridad que expidió su permiso. Un IDP expedido conforme a una convención de las Naciones Unidas sobre circulación vial se acepta como traducción; para los permisos de turismo puede estar vigente o caducado desde hace como máximo seis meses.`,
      },
      {
        note: `La regla es simplemente esta: si el permiso no está en inglés, debe ir acompañado de una traducción reconocida o de un IDP, además del original. Si piensa alquilar un coche, la NZTA recomienda consultar con la empresa de alquiler antes de firmar el contrato si su permiso es adecuado para el vehículo que desea. La edad mínima y otras condiciones las fija cada empresa.`,
      },
      { h2: "Normas que suelen sorprender a los visitantes" },
      {
        ul: [
          `Se circula por la izquierda, y hay que mantenerse a la izquierda en cada cruce y al incorporarse a una calle.`,
          `En una señal de stop hay que detenerse por completo y ceder el paso a todo el tráfico. En las rotondas se circula en el sentido de las agujas del reloj y se cede el paso al tráfico que viene por la derecha.`,
          `En los puentes de un solo carril, la pequeña flecha roja de la señal indica qué sentido debe esperar.`,
          `Una línea amarilla continua en su lado de la línea central significa prohibido adelantar.`,
          `Todos los ocupantes del vehículo deben llevar el cinturón abrochado; los niños menores de 7 años necesitan un sistema de retención infantil homologado.`,
          `Está prohibido usar el móvil en la mano mientras se conduce: multa de NZ$150 y 20 puntos de demérito.`,
          `Las velocidades se indican en km/h y figuran en las señales. Los vehículos de más de 3500 kg o con remolque (también caravanas) pueden circular como máximo a 90 km/h, incluso donde se permite 100.`,
        ],
      },
      { h2: "Alcohol, drogas y exceso de velocidad" },
      {
        ul: [
          `Conductores de 20 años o más: límite de 250 microgramos de alcohol por litro de aire espirado (50 mg por 100 ml de sangre).`,
          `Conductores menores de 20 años: el límite es cero.`,
          `La policía puede realizar en cualquier momento pruebas de alcoholemia en aire espirado y de drogas en saliva.`,
          `Las multas por exceso de velocidad van de NZ$30 (menos de 10 km/h por encima del límite) a NZ$630 (hasta 50 km/h por encima); si se superan los 40 km/h, puede imponerse además una prohibición de conducir de 28 días.`,
        ],
      },
      {
        p: `Si la policía quiere que se detenga, circulará detrás de usted con luces rojas y azules y sirena. Deténgase en el arcén en cuanto pueda hacerlo con seguridad y espere dentro del coche. Los incidentes de tráfico urgentes pero que no ponen en peligro la vida se comunican desde el móvil al ${F.roadIncidentMobile}.`,
      },
      {
        note: `La NZTA publica su folleto «Driving in New Zealand» para visitantes en muchos idiomas, así como el New Zealand Road Code completo en línea.`,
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
        q: "¿Puedo conducir en Nueva Zelanda con mi permiso de conducir extranjero?",
        a: "Sí, si está vigente y es válido. Si no está en inglés, lleve una traducción al inglés reconocida o un permiso internacional de conducir junto con el original.",
      },
      {
        q: "¿Qué límite de alcohol rige en Nueva Zelanda?",
        a: "250 microgramos por litro de aire espirado (50 mg por 100 ml de sangre) para los conductores de 20 años o más; cero para los menores de 20.",
      },
      {
        q: "¿Por qué lado se circula?",
        a: "Por la izquierda. Manténgase a la izquierda en cada cruce y al incorporarse a una calle.",
      },
    ],
  },

  /* ── Tabaco y alcohol ── */
  {
    slug: "tabaco-y-alcohol",
    enSlug: "smoking-and-alcohol",
    nav: "Tabaco, vapeo y alcohol",
    title: "Tabaco, vapeo y alcohol en Nueva Zelanda: las normas",
    description:
      "Alcohol, tabaco y vapeadores a partir de los 18 años; para los visitantes, el documento válido es el pasaporte. Prohibido fumar dentro de los bares y zonas locales sin alcohol.",
    related: ["conducir-en-nueva-zelanda", "dias-festivos", "declaracion-de-llegada"],
    blocks: [
      { h2: "Comprar alcohol: desde los 18 años, con pasaporte" },
      {
        p: `La edad mínima legal para comprar es de 18 años. A quien aparente 25 años o menos se le puede pedir que acredite su edad. Solo se aceptan el pasaporte, el permiso de conducir neozelandés o la Kiwi Access Card. Un permiso de conducir extranjero no figura en la lista, así que lleve el pasaporte si quiere tomar algo.`,
      },
      {
        ul: [
          `Los bares, pubs y discotecas deben cerrar como muy tarde a las 4:00; los supermercados y las tiendas de bebidas alcohólicas venden alcohol entre las 7:00 y las 23:00 (los councils pueden fijar otros horarios).`,
          `No se puede servir a personas ebrias ni permitirles la entrada en locales con licencia.`,
          `Quien utilice un documento de edad falsificado se expone a una multa de NZ$250.`,
          `A los menores de 18 años solo pueden darles alcohol sus padres o tutores, o terceros con su consentimiento expreso.`,
        ],
      },
      { h2: "Zonas de prohibición de alcohol" },
      {
        p: `En la mayoría de las ciudades está prohibido consumir alcohol en determinados lugares públicos, como el centro urbano o los alrededores de los estadios. Quien beba allí o lleve un envase abierto se expone a una multa de NZ$250 o a ser detenido, y una zona de prohibición puede incluir también aparcamientos, no solo calles y parques. Beber en el transporte público, incluidos los taxis, también puede acarrear una multa.`,
      },
      {
        p: `Cada council fija sus propias zonas y horarios. En Hamilton, por ejemplo, está prohibido beber en público en el centro las 24 horas y en todos los demás lugares públicos de 22:00 a 6:00. Consulte la web del council de la ciudad en la que se encuentre.`,
      },
      { h2: "Fumar y vapear" },
      {
        ul: [
          `Está prohibido fumar y vapear en todo momento en el interior de los lugares de trabajo, de los locales con licencia y de algunos espacios públicos cerrados: bares, restaurantes, cafeterías, casinos y discotecas son espacios sin humo en su interior desde 2004.`,
          `Ambas cosas están prohibidas en todo el recinto de colegios y guarderías, tanto dentro como fuera.`,
          `Está prohibido fumar y vapear en el coche cuando hay niños a bordo.`,
          `Muchos councils tienen parques, parques infantiles o eventos sin humo.`,
          `El tabaco y los productos de vapeo solo pueden comprarse a partir de los 18 años.`,
        ],
      },
      {
        p: `Desde el 17 de junio de 2025 está prohibida la venta de vapeadores desechables. La ley de la «generación sin humo», que habría prohibido la venta de tabaco a todas las personas nacidas a partir de un determinado año, nunca llegó a entrar en vigor; fue derogada en 2024, por lo que la edad mínima sigue siendo de 18 años.`,
      },
      { h2: "Lo que traiga usted" },
      {
        p: `Los viajeros a partir de ${F.customsAlcoholAgeMin} años pueden introducir libres de impuestos hasta ${F.customsWineBeerLitres} litros de vino o cerveza, ${F.customsSpiritsBottles} botellas de bebidas espirituosas o licor (de hasta 1,125 litros cada una) y ${F.customsCigarettes} cigarrillos o 50 g de productos de tabaco. Lo que supere estas cantidades debe declararse.`,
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
        q: "¿A partir de qué edad se puede comprar alcohol en Nueva Zelanda?",
        a: "La edad mínima legal para comprar es de 18 años. A los menores de 18 solo pueden darles alcohol sus padres o tutores, o terceros con su consentimiento.",
      },
      {
        q: "¿Puedo usar mi permiso de conducir extranjero como documento de identidad en un bar?",
        a: "No. Como acreditación de la edad solo se aceptan el pasaporte, el permiso de conducir neozelandés o la Kiwi Access Card.",
      },
      {
        q: "¿Puedo fumar en la terraza de un restaurante?",
        a: "La ley prohíbe fumar y vapear en espacios interiores. En el exterior está permitido por ley, pero el establecimiento puede prohibirlo también allí, y algunos councils tienen zonas exteriores sin humo.",
      },
    ],
  },

  /* ── Añadidas el 2026-11-15 (major-airports / public-transport en inglés; verificadas el 15 de noviembre de 2026).
        ⚠️ Igual que en la versión inglesa, no se indican las instalaciones del aeropuerto de Auckland ni SkyBus,
           las tarifas de AirportLink ni los importes de las tarifas de Christchurch y Queenstown (no verificados). ── */
  {
    slug: "aeropuertos-nueva-zelanda",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Aeropuertos internacionales",
    title: "Los aeropuertos internacionales de Nueva Zelanda: Auckland, Wellington, Christchurch y Queenstown",
    description:
      "Los cuatro aeropuertos con eGates de la aduana, qué ocurre a la llegada y cómo llegar a la ciudad desde cada uno de ellos en transporte público.",
    related: ["transporte-publico", "egate-nueva-zelanda", "declaracion-de-llegada", "bioseguridad"],
    blocks: [
      {
        p: `New Zealand Customs gestiona eGates en cuatro aeropuertos —Auckland, Wellington, Christchurch y Queenstown—, tanto para los viajeros que llegan como para los que salen. De estos cuatro, solo Auckland atiende a pasajeros en tránsito.`,
      },
      { h2: "A la llegada" },
      {
        ul: [
          `Complete la New Zealand Traveller Declaration (NZTD) antes de llegar al control de pasaportes. Según la aduana, se comprueba automáticamente cuando escanea su pasaporte en el eGate o cuando un agente fronterizo lo revisa; no necesita imprimir nada.`,
          `La aduana advierte de que el control aduanero, la recogida de equipajes y el control de bioseguridad pueden tardar más de lo habitual y de que las colas son frecuentes.`,
          `Todas las llegadas internacionales pasan por una evaluación de riesgos de bioseguridad.`,
        ],
      },
      { h2: "Los eGates se sustituirán hasta septiembre de 2027" },
      {
        p: `La aduana está sustituyendo los eGates en todo el país hasta septiembre de 2027 y advierte de que ello puede provocar esperas más largas de lo habitual. Quien salga de Nueva Zelanda durante este periodo debe, según la aduana, prever sin falta tiempo adicional para la salida y los trámites aduaneros.`,
      },
      { h2: "Auckland" },
      {
        p: `El Auckland International Airport es el único aeropuerto por el que se puede transitar en Nueva Zelanda, y los pasajeros en tránsito deben permanecer en la zona de tránsito. El transporte público entre el aeropuerto y la ciudad lo gestiona Auckland Transport: el autobús naranja AirportLink sale de la parada A en la terminal internacional y de la parada B en la terminal nacional. Las rutas y las formas de pago se explican en nuestra página sobre el transporte público.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `El Airport Express circula los siete días de la semana entre el aeropuerto de Wellington y la estación central (Wellington Railway Station).`,
          `El trayecto dura unos 25–35 minutos, según el tráfico.`,
          `Salga de la terminal por la puerta E de la planta baja y siga las indicaciones hacia el Airport Express.`,
          `Según Wellington Airport, puede comprar tarjetas Snapper por NZ$10 o recargarlas en el quiosco de Snapper de la planta baja, junto a la puerta E (cerca de International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Los autobuses salen del extremo norte de International Arrivals, junto al Novotel (salida por la puerta 9).`,
          `La línea 3 va del aeropuerto a Sumner pasando por Avonhead y el centro. Christchurch Airport la describe como un servicio regular cada 10 minutos entre semana y cada 15 minutos los fines de semana.`,
          `La línea 29 va del aeropuerto a la ciudad pasando por Fendalton, cada 30 minutos, los siete días de la semana.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `En una llegada internacional, primero pasa el control de pasaportes y después recoge su equipaje.`,
          `Las paradas de los autobuses públicos están delante de la terminal y bien señalizadas; los autobuses paran aproximadamente cada 15 minutos cerca de la zona de llegadas y salidas.`,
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
    slug: "transporte-publico",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Transporte público",
    title: "Transporte público en Nueva Zelanda: Auckland, Wellington, Christchurch y Queenstown",
    description:
      "Cómo pagan los visitantes el autobús y el tren en cada ciudad, conexiones con el aeropuerto, topes tarifarios y el ferri Interislander, según los operadores.",
    related: ["aeropuertos-nueva-zelanda", "conducir-en-nueva-zelanda", "dinero-y-propinas", "movil-y-tarjeta-sim"],
    blocks: [
      {
        p: `Cada región gestiona su propio transporte público con su propia tarjeta. En varias ciudades se puede pagar sin contacto con la tarjeta bancaria, pero las normas varían de un lugar a otro. A continuación se recoge lo que indica cada operador.`,
      },
      { h2: "Auckland: del aeropuerto a la ciudad" },
      {
        ul: [
          `El autobús naranja AirportLink une el aeropuerto de Auckland con Puhinui Station y Manukau Bus Station.`,
          `Desde Puhinui Station sale cada 10 minutos, de 4:30 a 0:40, los siete días de la semana.`,
          `De Puhinui Station a la terminal internacional se tarda de 18 a 20 minutos, y a la terminal nacional, de 13 a 17 minutos.`,
          `En Puhinui, los trenes de la East West Line y la South City Line van a Karanga-a-Hape, Te Waihorotiu y Waitematā.`,
          `Como alternativa, la línea 38 circula entre el aeropuerto y Onehunga pasando por el Māngere Town Centre; de Onehunga al aeropuerto se tarda de 30 a 35 minutos.`,
          `Cuando no circulan trenes por obras, tome un autobús sustitutorio hasta Puhinui.`,
        ],
      },
      { h2: "Auckland: cómo pagar" },
      {
        p: `Auckland Transport acepta la tarjeta AT HOP, tarjetas de débito o crédito sin contacto (Visa, Mastercard, American Express, UnionPay) o un smartphone o reloj inteligente.`,
      },
      {
        ul: [
          `La tarjeta AT HOP cuesta NZ$5 si se compra en persona (con una recarga mínima de NZ$1 en el momento de la compra) o NZ$25 en la máquina, incluidos NZ$20 de saldo. Se vende en las terminales nacional e internacional del aeropuerto de Auckland.`,
          `Los pagos sin contacto se cobran a la tarifa HOP para adultos.`,
          `Cada persona debe validar la entrada y la salida con su propia tarjeta o dispositivo sin contacto; no se puede pagar por otros sin contacto.`,
          `Con la tarjeta AT HOP paga como máximo NZ$50 en 7 días. Con el pago sin contacto no existe este tope de 7 días, sino un tope diario de NZ$20.`,
          `En los transbordos debe volver a validar en un plazo de 30 minutos desde la salida y terminar el viaje en un plazo de 4 horas.`,
          `Fullers360 a Waiheke y los ferris turísticos están excluidos del pago sin contacto.`,
          `Solo hay billetes de papel para trenes y ferris, no para autobuses.`,
          `Si sus viajes sin contacto superan NZ$35 en un día, pueden aparecer en el extracto bancario como 2 cargos.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `El Airport Express (AX) de Metlink circula los siete días de la semana cada 10–20 minutos, salvo los primeros servicios de la mañana y los últimos de la noche.`,
          `De la estación de Wellington al aeropuerto se tarda unos 25–35 minutos.`,
          `Se paga a bordo con Snapper, en efectivo o sin contacto.`,
          `Adultos: NZ$12,00 en efectivo o sin contacto, NZ$9,23 con tarjeta Snapper. Niños: NZ$6,00 en efectivo o sin contacto, NZ$4,62 con tarjeta Snapper.`,
          `El Airport Express tiene su propio sistema sin contacto: al subir, acerque una vez la tarjeta al terminal situado en la parte delantera del autobús; no es necesario validar la salida.`,
          `Los descuentos fuera de las horas punta y los transbordos gratuitos no se aplican al Airport Express.`,
          `Con una tarjeta Snapper pueden validar hasta 5 personas.`,
        ],
      },
      {
        p: `Metlink advierte de que los equivalentes extranjeros de la tarjeta SuperGold no dan derecho a viajes gratuitos fuera de las horas punta.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Los autobuses y ferris Metro de Christchurch, Selwyn y Waimakariri utilizan Motu Move para el pago y los billetes.`,
          `Puede pagar sin contacto con tarjeta de crédito o débito, también con Apple Pay y Google Pay, pero solo para una persona por tarjeta o dispositivo.`,
          `Si no se encuentra en Christchurch, puede pedir tarjetas Motu Move en línea por NZ$10 cada una, con una recarga mínima de NZ$5.`,
          `Todas las formas de pago de Motu Move admiten topes tarifarios y hasta dos transbordos gratuitos en un plazo de 2 horas.`,
        ],
      },
      {
        note: `Según Christchurch Airport, las Metrocards y el efectivo todavía se aceptan en los autobuses Metro, pero se suprimirán el 23 de noviembre de 2026. A partir de esa fecha ya no podrá pagar los viajes de Metro con Metrocard ni en efectivo.`,
      },
      { h2: "Queenstown: Orbus y la Bee Card" },
      {
        ul: [
          `La red Orbus la gestiona el Otago Regional Council.`,
          `Una Bee Card registrada ofrece las tarifas más económicas; a bordo también se acepta efectivo.`,
          `A las tarjetas no registradas se les aplica la tarifa de adulto.`,
          `Puede obtener una Bee Card en línea, en la tienda PaperPlus de la terminal del aeropuerto o, en horario de oficina, en la oficina del Otago Regional Council en Frankton.`,
          `Quien haga transbordo en un plazo de 45 minutos con la misma Bee Card tiene un transbordo gratuito.`,
        ],
      },
      { h2: "Entre las islas y en tren" },
      {
        p: `Great Journeys New Zealand, de KiwiRail, opera el ferri Interislander por el estrecho de Cook entre Wellington y Picton —una travesía de 93 kilómetros que dura tres horas y media— y tres rutas ferroviarias: el Northern Explorer (Auckland–Wellington), el TranzAlpine (Christchurch–Greymouth) y el Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Cada operador publica sus propias tarifas, horarios y cambios. Consulte la página del operador correspondiente para el día de su viaje.`,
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

export const ES_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
