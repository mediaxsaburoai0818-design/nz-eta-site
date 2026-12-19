import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versión en español de las guías (2026-12-19), sobre el modelo de de-guides.ts.
 * Lectores: titulares de pasaporte de España y de Chile — ambos en la lista de exención
 * de visado (NZeTA, sin visado) y ambos en la lista eGate (fuente: nzeta-eligibility.md).
 * ⚠️ En Latinoamérica solo Argentina, Chile, México y Uruguay están en la lista de exención;
 *    el resto de nacionalidades hispanohablantes (p. ej. Colombia, Perú) necesitan visado de visitante.
 * ⚠️ Las cifras vienen de F (data/facts.ts). No escribirlas a mano.
 * ⚠️ Estancia: 3 meses por entrada (los 6 meses solo valen para pasaportes británicos).
 */

/* Fecha de verificación de las páginas procedentes de pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 de noviembre de 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Cambiar si cambia F */
const DECISION = "72 horas";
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

export const esGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "documentos-necesarios",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Documentos necesarios",
    title: "Qué necesita para solicitar la NZeTA",
    description:
      "Un pasaporte válido, una foto de su rostro, una dirección de correo electrónico y una tarjeta de pago. Cómo debe ser la foto y qué otras preguntas se le harán.",
    related: ["solicitar-nzeta", "validez-del-pasaporte", "ninos-y-bebes", "plazo-de-tramitacion"],
    blocks: [
      { p: `La solicitud de la NZeTA es breve. A la mayoría de los viajeros les basta con tener a mano estos cuatro elementos.` },
      {
        p: `Los pasaportes de España y de Chile figuran en la lista oficial de países y territorios exentos de visado: con ellos se solicita una NZeTA, no un visado. Tenga en cuenta que, de los países hispanohablantes de Latinoamérica, solo Argentina, Chile, México y Uruguay están en esa lista. Las demás nacionalidades latinoamericanas de habla hispana (por ejemplo, Colombia o Perú) no lo están y necesitan un visado de visitante (Visitor Visa) para Nueva Zelanda.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Los cuatro elementos esenciales" },
      {
        ul: [
          `Un pasaporte válido para su viaje: la autorización queda vinculada a él.`,
          `Una foto de su rostro, que se toma durante la solicitud.`,
          `Una dirección de correo electrónico que pueda consultar durante el viaje.`,
          `Una tarjeta de crédito o débito para el pago.`,
        ],
      },
      { h2: "Sobre la foto" },
      {
        p: `La aplicación toma la foto directamente. Mire de frente a la cámara, procure una iluminación uniforme, quítese el sombrero y las gafas de sol y colóquese ante un fondo neutro. Evite sobre todo las sombras en el rostro.`,
      },
      { h2: "Preguntas que tendrá que responder" },
      {
        ul: [
          `Antecedentes penales, aunque la condena sea antigua.`,
          `Si ha sido expulsado de algún país o se le ha prohibido la entrada.`,
          `El motivo del viaje y, si viaja en crucero, el nombre del barco.`,
        ],
      },
      {
        note: `Responda con veracidad. Una respuesta que deba comprobarse retrasa la decisión; una respuesta falsa, en cambio, puede provocar la denegación y afectar a solicitudes posteriores.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "consultar-estado",
    enSlug: "status-check",
    added: ADDED,
    nav: "Consultar el estado",
    title: "Cómo consultar el estado de su NZeTA",
    description:
      "A dónde se envía la confirmación, cómo comprobar una NZeTA ya concedida y qué hacer si el correo electrónico no llega.",
    related: ["plazo-de-tramitacion", "web-oficial", "validez", "nzeta-denegada"],
    blocks: [
      {
        p: `La decisión se envía por correo electrónico a la dirección que indicó en la solicitud. No necesita imprimir nada: la autorización queda vinculada electrónicamente a su pasaporte.`,
      },
      { h2: "Si el correo electrónico no ha llegado" },
      {
        ul: [
          `Revise primero la carpeta de correo no deseado o de promociones.`,
          `Compruebe si la dirección que escribió en la solicitud contiene algún error.`,
          `Immigration New Zealand dispone de una página propia para consultar el estado: nzeta.immigration.govt.nz/check-status.`,
          `Espere a que transcurra todo el plazo de tramitación antes de suponer que algo ha fallado.`,
        ],
      },
      { h2: "Comprobar una NZeTA anterior" },
      {
        p: `Si presentó la solicitud hace más de ${F.validYears} años, la NZeTA ha caducado. Si no está seguro de que la suya siga vigente, lo más fiable es comprobarlo por el canal oficial de Immigration New Zealand, y no en una web de terceros que le pida el número de pasaporte.`,
      },
      {
        note: `Fíjese bien en dónde introduce los datos de su pasaporte. Los únicos canales auténticos son immigration.govt.nz y la aplicación oficial.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "seis-meses-en-doce-meses",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} meses en 12 meses`,
    title: `La regla que de verdad limita su estancia: ${F.stayMaxInTwelveMonths} meses en 12 meses`,
    description: `Los ${F.stayMonths} meses por entrada no lo son todo: en total no puede pasar más de ${F.stayMaxInTwelveMonths} meses en Nueva Zelanda dentro de un periodo de 12 meses, sea cual sea el número de viajes.`,
    related: ["duracion-de-la-estancia", "salir-y-volver", "prolongar-la-estancia", "nzeta-o-visado"],
    blocks: [
      {
        p: `Muchas guías se quedan en «${F.stayMonths} meses por entrada». Es cierto, pero no es el límite con el que los viajeros suelen toparse. Immigration New Zealand también limita la duración total: puede visitar Nueva Zelanda un máximo de ${F.stayMaxInTwelveMonths} meses dentro de un periodo de ${2 * F.stayMaxInTwelveMonths} meses.`,
      },
      { h2: "Por qué hay dos cifras" },
      {
        p: `El límite por entrada determina cuánto puede durar cada estancia: con pasaporte español o chileno, ${F.stayMonths} meses (los ${F.stayUkMonths} meses solo se aplican a los pasaportes británicos). La regla de «${F.stayMaxInTwelveMonths} meses en ${2 * F.stayMaxInTwelveMonths}» determina cuánto del año puede pasar en el país en total. Debe respetar ambos límites.`,
      },
      { h2: "Qué significa en la práctica" },
      {
        ul: [
          `Dos estancias separadas de ${F.stayMonths} meses cada una en un mismo año le sitúan en el máximo de ${F.stayMaxInTwelveMonths} meses.`,
          `El periodo es móvil, no un año natural: se cuenta hacia atrás desde el día en que desea entrar.`,
        ],
      },
      { h2: `Si ya ha agotado sus ${F.stayMaxInTwelveMonths} meses` },
      {
        p: `Immigration New Zealand es clara al respecto: quien ya haya pasado ${F.stayMaxInTwelveMonths} meses en Nueva Zelanda dentro de un periodo de 12 meses debe solicitar un visado de visitante (Visitor Visa) antes de viajar. Llegar con la NZeTA deja de ser una opción, y la decisión se toma antes de embarcar.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Una NZeTA aprobada no anula esta regla. Le permite viajar, pero no certifica que aún no haya agotado su cupo de ${F.stayMaxInTwelveMonths} meses.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "salir-y-volver",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Salir y volver a entrar",
    title: `¿Vuelven a empezar sus ${F.stayMonths} meses si sale del país un tiempo breve?`,
    description: `Una escapada a Australia y vuelta no le da ${F.stayMonths} meses nuevos. Qué se reinicia, qué no y por qué las entradas repetidas suscitan preguntas.`,
    related: ["seis-meses-en-doce-meses", "duracion-de-la-estancia", "prolongar-la-estancia", "validez-del-pasaporte"],
    blocks: [
      {
        p: `Este punto se malinterpreta a menudo en la entrada sin visado a Nueva Zelanda. La respuesta corta es no. Una escapada a Australia o a una isla del Pacífico con regreso posterior no le proporciona ${F.stayMonths} meses nuevos.`,
      },
      { h2: "Qué se reinicia y qué no" },
      {
        ul: [
          `El plazo por entrada sí se reinicia: cada nueva entrada es una nueva estancia de hasta ${F.stayMonths} meses.`,
          `El límite total no: sigue siendo de un máximo de ${F.stayMaxInTwelveMonths} meses dentro de ${2 * F.stayMaxInTwelveMonths} meses.`,
          `Su NZeTA no se ve afectada en ningún caso: es válida ${F.validYears} años y para varias entradas.`,
        ],
      },
      {
        p: `Salir del país, por tanto, no crea tiempo nuevo. Solo reparte el tiempo que ya tiene entre varias estancias. Si ha consumido 4 de sus ${F.stayMaxInTwelveMonths} meses, tras salir y volver a entrar le quedarán 2.`,
      },
      { h2: "El patrón cuenta tanto como el cálculo" },
      {
        p: `Los agentes de fronteras valoran su historial de viajes en conjunto, no cada entrada por separado. Quien sale tres días cada tres meses y pasa el resto del año en Nueva Zelanda vive allí, digan lo que digan los sellos. Cuente con preguntas sobre sus vínculos con su país de residencia, su trabajo y cómo financia una estancia larga.`,
      },
      { h2: "Qué debe llevar al volver a entrar" },
      {
        ul: [
          `Su billete de continuación o de regreso.`,
          `Pruebas de medios suficientes: ${F.fundsPerMonth} al mes, o ${F.fundsPerMonthPrepaid} al mes si el alojamiento ya está pagado.`,
          `Algo que demuestre que va a regresar: un empleo, un contrato de alquiler, una matrícula, obligaciones familiares.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Si su plan exige realmente más de ${F.stayMaxInTwelveMonths} meses al año, solicite un visado de visitante antes de viajar en lugar de confiar en entradas repetidas.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "prolongar-la-estancia",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Prolongar la estancia",
    title: "¿Se puede prolongar una estancia sin visado en Nueva Zelanda?",
    description:
      "La NZeTA en sí no se puede prorrogar. Lo que sí es posible es solicitar un visado de visitante desde Nueva Zelanda, y en ese caso el momento es decisivo.",
    related: ["seis-meses-en-doce-meses", "duracion-de-la-estancia", "nzeta-o-visado", "tratamiento-medico"],
    blocks: [
      {
        p: `La NZeTA no es un visado y no tiene procedimiento de prórroga. Su autorización, válida ${F.validYears} años, se refiere al permiso para embarcar, no al permiso para quedarse más tiempo. Quien quiera permanecer más allá de la estancia sin visado necesita otra condición de estancia: un visado de visitante (Visitor Visa).`,
      },
      { h2: "Solicítelo antes de que termine su estancia" },
      {
        p: `Una solicitud presentada mientras sigue en Nueva Zelanda de forma legal se trata de manera muy distinta a una presentada después de que haya vencido la estancia autorizada. En cuanto supera el plazo, se encuentra en el país de forma irregular. Eso repercute en futuras solicitudes en Nueva Zelanda y puede tener consecuencias también en otros países. No deje pasar la fecha mientras aún lo está pensando.`,
      },
      { h2: `El límite de ${F.stayMaxInTwelveMonths} meses sigue vigente` },
      {
        p: `También el visado de visitante está sujeto al límite total para visitantes. Según las normas de Immigration New Zealand, los visitantes pueden estar en Nueva Zelanda un máximo de ${F.stayMaxInTwelveMonths} meses dentro de un periodo de ${2 * F.stayMaxInTwelveMonths} meses; una estancia más larga debe justificarse expresamente.`,
      },
      { h2: "Lo que exige un visado de visitante y la NZeTA no" },
      {
        ul: [
          `Pruebas de medios suficientes para todo el periodo prolongado.`,
          `Un motivo para la estancia más larga que sea propio de una visita.`,
          `Pruebas de que saldrá del país: vínculos con su país de origen.`,
          `En algunos casos, documentación médica o certificados de buena conducta.`,
        ],
      },
      { h2: "Lo que una prórroga no le da" },
      {
        ul: [
          `El derecho a trabajar para un empleador neozelandés.`,
          `Estudios sin límite: como visitante, la formación está limitada a ${F.studyMonthsInTwelveMonths} meses dentro de ${2 * F.stayMaxInTwelveMonths} meses.`,
          `Un derecho de residencia (Residence) ni una vía para obtenerlo.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Las solicitudes se presentan exclusivamente ante Immigration New Zealand. Ningún tercero puede prolongar una estancia en su nombre, y ningún servicio de pago acelera la decisión.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "validez-del-pasaporte",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Validez del pasaporte",
    title: "¿Cuánta validez debe tener su pasaporte para Nueva Zelanda?",
    description: `Su pasaporte debe seguir siendo válido al menos ${F.passportValidityMonths} meses después de la salida prevista de Nueva Zelanda, no desde la entrada. Un pasaporte nuevo invalida la NZeTA.`,
    related: ["validez", "doble-nacionalidad", "ninos-y-bebes", "duracion-de-la-estancia"],
    blocks: [
      {
        p: `Immigration New Zealand exige que su pasaporte siga siendo válido al menos ${F.passportValidityMonths} meses después de la fecha en que tiene previsto salir de Nueva Zelanda. Léalo con atención: se cuenta desde la salida, no desde la entrada. Un pasaporte que caduca cuatro meses después de aterrizar puede no ser suficiente si va a quedarse tres meses.`,
      },
      { h2: "Calcule desde el final del viaje" },
      {
        ul: [
          `Tome la fecha prevista de salida de Nueva Zelanda.`,
          `Súmele ${F.passportValidityMonths} meses.`,
          `En esa fecha, su pasaporte debe seguir siendo válido.`,
        ],
      },
      { h2: "Pasaporte nuevo, NZeTA nueva" },
      {
        p: `La NZeTA queda vinculada electrónicamente al pasaporte con el que presentó la solicitud. Si renueva el pasaporte, la autorización no se traslada al nuevo, aunque sus ${F.validYears} años de validez no hayan terminado. Tendrá que solicitar una nueva antes de viajar.`,
      },
      { h2: "Viaje con el pasaporte con el que hizo la solicitud" },
      {
        p: `Si tiene más de una nacionalidad, el pasaporte que presente al facturar debe ser aquel al que está vinculada su NZeTA. Si presenta el otro, el sistema no encontrará ninguna autorización y no podrá embarcar.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Los pasaportes deteriorados son un riesgo aparte. Una página de datos dañada por el agua o rasgada puede ser rechazada aunque la fecha de caducidad sea correcta, y es posible que la aplicación NZeTA no pueda leer el chip.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "franquicias-aduaneras",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Franquicias aduaneras",
    title: "Franquicias aduaneras en Nueva Zelanda: mercancías, alcohol, tabaco y efectivo",
    description: `Debe declarar a su llegada las mercancías por encima de ${F.customsGoodsAllowance}, más de ${F.customsCigarettes} cigarrillos y el efectivo a partir de ${F.customsCashThreshold}.`,
    related: ["bioseguridad", "declaracion-de-llegada", "medicamentos", "dinero-y-propinas"],
    blocks: [
      {
        p: `La aduana y la bioseguridad son dos controles distintos, cada uno con sus propias normas. La bioseguridad se ocupa de todo lo que podría dañar la naturaleza de Nueva Zelanda; la aduana, de los aranceles, el GST y las mercancías prohibidas. Puede superar un control y quedar retenido en el otro.`,
      },
      { h2: "Mercancías compradas en el extranjero" },
      {
        p: `Debe declarar las mercancías adquiridas en el extranjero o compradas libres de impuestos cuyo valor total supere ${F.customsGoodsAllowance}, regalos incluidos. Los acompañantes no pueden sumar sus franquicias para alcanzar un importe mayor.`,
      },
      { h2: "Alcohol y tabaco" },
      {
        ul: [
          `Las franquicias de alcohol y tabaco solo se aplican a partir de los ${F.customsAlcoholAgeMin} años.`,
          `Alcohol: deben declararse más de ${F.customsSpiritsBottles} botellas de bebidas espirituosas (de hasta 1,125 litros cada una) y ${F.customsWineBeerLitres} litros de vino o cerveza.`,
          `Tabaco: deben declararse más de ${F.customsCigarettes} cigarrillos o ${F.customsCigarettes} gramos de productos de tabaco.`,
        ],
      },
      { h2: "Efectivo" },
      {
        p: `Quien lleve ${F.customsCashThreshold} o más, o su equivalente en otra moneda, debe declararlo. Esto incluye también cheques de viaje, cheques bancarios y giros, no solo billetes. Declararlo no supone ningún problema; no hacerlo, sí.`,
      },
      { h2: "Lo que cuesta un error" },
      {
        p: `Una declaración falsa o incorrecta conlleva una multa inmediata de ${F.biosecurityInstantFine}, el mismo importe que por no declarar mercancías de riesgo en el control de bioseguridad.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Las compras libres de impuestos realizadas de camino a Nueva Zelanda también cuentan para la franquicia de mercancías. Haberlas hecho en la zona de seguridad no cambia nada.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicamentos",
    enSlug: "medicines",
    added: ADDED,
    nav: "Viajar con medicamentos",
    title: "Llevar medicamentos con receta a Nueva Zelanda",
    description: `Se permite llevar hasta ${F.medsMonthsPrescription} meses de tratamiento con medicamentos con receta, y solo ${F.medsMonthsControlled} mes en el caso de sustancias controladas. En ambos casos se necesitan justificantes y declaración.`,
    related: ["franquicias-aduaneras", "declaracion-de-llegada", "atencion-sanitaria", "liquidos-equipaje-de-mano"],
    blocks: [
      {
        p: `Nueva Zelanda trata los medicamentos para uso personal como una importación, y las normas dependen del medicamento de que se trate. Equivocarse aquí es una de las pocas maneras de convertir una llegada sin complicaciones en una larga conversación en la frontera.`,
      },
      { h2: "Los dos límites" },
      {
        ul: [
          `Medicamentos con receta: hasta ${F.medsMonthsPrescription} meses de tratamiento.`,
          `Anticonceptivos orales: hasta ${F.medsMonthsContraceptive} meses de tratamiento.`,
          `Medicamentos que son a la vez sustancias controladas (controlled drugs): solo ${F.medsMonthsControlled} mes de tratamiento.`,
        ],
      },
      {
        p: `Las sustancias controladas son el punto delicado. Entran en esta categoría los analgésicos potentes, algunos medicamentos para el TDAH y algunos somníferos, aunque en su país se receten con total normalidad.`,
      },
      { h2: "Qué debe llevar consigo" },
      {
        ul: [
          `Una copia de la receta o un informe médico que indique que está en tratamiento con ese medicamento.`,
          `El medicamento en su envase original etiquetado, no en un pastillero.`,
          `En el caso de sustancias controladas, el informe debe indicar el nombre y la dosis del medicamento.`,
        ],
      },
      { h2: "Declarar" },
      {
        p: `Los medicamentos se indican en la New Zealand Traveller Declaration. Las sustancias controladas deben declararse. Declararlas no supone ningún problema; llegar con una sustancia controlada sin declarar, sí.`,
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
        note: `Si su viaje dura más de lo que alcanza la cantidad permitida, organice el tratamiento en Nueva Zelanda en lugar de llevar más. Lo que supera la cantidad permitida se considera importación y deja de ser uso personal.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruceros",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Cruceros",
    title: "Los pasajeros de crucero necesitan una NZeTA, sea cual sea su nacionalidad",
    description:
      "Si llega en crucero, la lista de países exentos de visado no cuenta: todos los pasajeros necesitan una NZeTA, también los bebés.",
    related: ["validez", "ninos-y-bebes", "solicitar-nzeta", "declaracion-de-llegada"],
    blocks: [
      {
        p: `Esta regla funciona de forma distinta a lo que muchos esperan. En los viajes en avión, la NZeTA solo está pensada para pasaportes de países exentos de visado. En los cruceros se aplica a todos, sea cual sea su pasaporte. Para usted, como titular de pasaporte español o chileno, el resultado no cambia: necesita una NZeTA en ambos casos.`,
      },
      { h2: "Por qué es distinto" },
      {
        p: `Un crucero hace escala en varios puertos en pocos días. En lugar de controlar a cada pasajero en cada puerto, Nueva Zelanda exige la autorización por adelantado a todos los pasajeros y tramita la llegada del barco en su conjunto.`,
      },
      { h2: "Qué significa en la práctica" },
      {
        ul: [
          `Cada pasajero necesita su propia NZeTA, también los bebés.`,
          `La nacionalidad no exime: aquí la lista de países exentos de visado no es el criterio.`,
          `Solicite la NZeTA antes de embarcar, no en el primer puerto neozelandés.`,
        ],
      },
      { h2: "No confíe en la naviera" },
      {
        p: `Algunas navieras se lo recuerdan a sus pasajeros y otras no; en cualquier caso, la responsabilidad es suya. Que no le dejen embarcar al inicio de un crucero es peor que un rechazo en el aeropuerto, porque el barco zarpa sin usted.`,
      },
      { source: INZ_NZETA },
      {
        note: `La autorización es válida ${F.validYears} años. Una sola solicitud cubre, por tanto, otros cruceros dentro de ese periodo, siempre que conserve el mismo pasaporte.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-denegada",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA denegada",
    title: "Qué ocurre si le deniegan la NZeTA",
    description:
      "Una NZeTA denegada no es el final del viaje. Pero una nueva solicitud con los mismos datos no cambia el resultado. Qué hacer a continuación.",
    related: ["plazo-de-tramitacion", "nzeta-o-visado", "consultar-estado", "errores-frecuentes"],
    blocks: [
      {
        p: `La mayoría de las solicitudes de NZeTA se aprueban de forma automática. Cuando una no se aprueba, o bien pasa a revisión manual (que simplemente tarda más), o bien se deniega. Son dos cosas distintas y requieren respuestas diferentes.`,
      },
      { h2: "Aclare primero en qué caso se encuentra" },
      {
        ul: [
          `Aún en tramitación: la decisión suele tardar ${DECISION}, a veces más. Espere en lugar de volver a solicitarla.`,
          `Denegada: su solicitud se ha examinado y se ha rechazado. Otra NZeTA con los mismos datos llevará al mismo resultado.`,
        ],
      },
      { h2: "Por qué se deniegan las NZeTA" },
      {
        ul: [
          `Su pasaporte no está incluido en la exención de visado.`,
          `Los datos introducidos no coinciden con el pasaporte.`,
          `Respuestas sobre antecedentes penales o historial migratorio que requieren un examen completo.`,
          `Ya ha agotado su cupo de tiempo como visitante.`,
        ],
      },
      { h2: "Qué puede hacer en su lugar" },
      {
        p: `Si se trata de un error al introducir los datos, es legítimo corregirlo y volver a solicitarla. Si la NZeTA no es una opción para usted, la vía es un visado de visitante: una solicitud más detallada que examina una persona. No presente una solicitud de NZeTA tras otra con la esperanza de obtener otro resultado: ese patrón pasa a formar parte de su expediente.`,
      },
      { h2: "No deje que terceros lo «arreglen»" },
      {
        p: `Ningún intermediario influye en la decisión, y ninguno puede recurrir en su nombre. Las solicitudes se presentan exclusivamente ante Immigration New Zealand: ${F.feeApp} en la aplicación o ${F.feeWeb} en la web.`,
      },
      { source: INZ_NZETA },
      {
        note: `Tampoco una NZeTA aprobada garantiza la entrada. Esa decisión la toma la autoridad de fronteras a su llegada, y un rechazo en la frontera es algo distinto de una NZeTA denegada.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "doble-nacionalidad",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Doble nacionalidad",
    title: "Doble nacionalidad: ¿con qué pasaporte solicitar la NZeTA?",
    description:
      "La NZeTA depende de un único pasaporte, y con ese debe viajar. Tener una segunda nacionalidad no es un problema; presentar el pasaporte equivocado al facturar, sí.",
    related: ["validez-del-pasaporte", "validez", "errores-frecuentes", "solicitar-nzeta"],
    blocks: [
      {
        p: `La regla es sencilla: la NZeTA queda vinculada electrónicamente al pasaporte con el que presentó la solicitud, y debe viajar exactamente con ese pasaporte. Todo lo demás se deriva de ahí.`,
      },
      { h2: "Qué pasaporte elegir" },
      {
        ul: [
          `Debe ser un pasaporte de un país o territorio exento de visado; de lo contrario, la NZeTA no es posible con ese documento. Los pasaportes de España y de Chile cumplen este requisito.`,
          `Si solo uno de sus pasaportes cumple el requisito, use ese.`,
          `Si ambos lo cumplen, use el que realmente vaya a llevar y presentar al facturar.`,
        ],
      },
      { h2: "Dónde falla" },
      {
        p: `La aerolínea comprueba el pasaporte que usted lleva en la mano con el registro. Si la NZeTA está vinculada a su otro pasaporte, el sistema no encuentra nada, y eso es lo que tiene en cuenta el personal de facturación.`,
      },
      { h2: "Si renueva uno de los pasaportes" },
      {
        p: `Un pasaporte nuevo implica una NZeTA nueva, aunque la autorización fuera a ser válida ${F.validYears} años. Esto se aplica al pasaporte al que está vinculada la NZeTA.`,
      },
      { h2: "Nacionalidad neozelandesa" },
      {
        p: `Si una de sus nacionalidades es la neozelandesa, viaje con el pasaporte neozelandés: no necesita ninguna NZeTA. Solicitarla con su otro pasaporte no cambia nada.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "ninos-y-bebes",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Niños y bebés",
    title: "¿Necesitan los niños y los bebés su propia NZeTA?",
    description:
      "Sí. Toda persona que viaja necesita una NZeTA a su nombre, también los bebés que vuelan en el regazo de sus padres sin asiento propio.",
    related: ["coste", "documentos-necesarios", "validez-del-pasaporte", "cruceros"],
    blocks: [
      {
        p: `Sí: toda persona que viaja necesita una, también los bebés. No existe una solicitud familiar, y un niño no puede incluirse en la autorización de uno de sus padres. Cada persona tiene su propio pasaporte y, por tanto, su propia NZeTA.`,
      },
      { h2: "Esto también se aplica a" },
      {
        ul: [
          `Los bebés que vuelan en el regazo de uno de sus padres sin asiento propio.`,
          `Los niños incluidos en la reserva de sus padres que tienen pasaporte propio.`,
          `Los pasajeros de crucero de cualquier edad.`,
        ],
      },
      { h2: "Solicitud para un niño" },
      {
        ul: [
          `Utilice los datos del pasaporte del niño, no los de uno de sus padres.`,
          `Los requisitos de la foto también se aplican a los niños; preste especial atención en el caso de los bebés.`,
          `Cada solicitud cuesta ${F.feeApp} en la aplicación o ${F.feeWeb} en la web, más la tasa de ${F.ivl} cuando corresponda.`,
        ],
      },
      { h2: "Haga las cuentas para toda la familia" },
      {
        p: `Una familia de cuatro miembros presenta cuatro solicitudes independientes y paga cuatro veces la tasa. Quien presenta cada solicitud a través de la aplicación se ahorra por persona la diferencia entre ${F.feeApp} y ${F.feeWeb}, y eso suma.`,
      },
      { h2: "Los pasaportes infantiles caducan antes" },
      {
        p: `Los pasaportes de los niños se expiden por periodos más cortos que los de los adultos. Una NZeTA es válida ${F.validYears} años, pero el pasaporte de un niño puede caducar antes, y entonces la NZeTA tampoco puede utilizarse. Compruebe la fecha de caducidad antes de dar por hecho que la autorización del año pasado cubre también el viaje de este año.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "ciudadanos-y-residentes-australianos",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Residencia en Australia",
    title: "Los ciudadanos australianos no necesitan NZeTA; los residentes permanentes, sí",
    description:
      "Los ciudadanos australianos no necesitan ni visado ni NZeTA para Nueva Zelanda. Quien solo tiene la residencia permanente en Australia necesita una antes de volar.",
    related: ["doble-nacionalidad", "que-es-la-nzeta", "solicitar-nzeta", "que-autorizacion-de-viaje"],
    blocks: [
      {
        p: `Esta página le interesa si vive en Australia o si, además de la española o la chilena, tiene la nacionalidad australiana. Nueva Zelanda trata de forma distinta la ciudadanía australiana y la residencia permanente en Australia (Permanent Residence), y conviene saberlo antes de reservar.`,
      },
      { h2: "Si es ciudadano australiano" },
      {
        p: `No necesita ni visado ni NZeTA. Immigration New Zealand incluye a los ciudadanos australianos entre los viajeros que no necesitan ninguna de las dos cosas. Aun así, viaja con su pasaporte australiano y rellena la declaración de llegada como todos los demás. Si también tiene pasaporte español o chileno, todo depende de con qué pasaporte viaje: consulte la página sobre doble nacionalidad.`,
      },
      { h2: "Si es residente permanente en Australia" },
      {
        p: `Necesita una NZeTA. La residencia permanente en Australia no conlleva el mismo derecho de entrada que la ciudadanía, y las aerolíneas comprueban antes del embarque que tiene la autorización. Con su pasaporte español o chileno la solicita como cualquier otro viajero: antes del viaje, no en el aeropuerto.`,
      },
      {
        note: `Un visado australiano no es lo mismo que la residencia permanente en Australia. Si no está seguro de lo que tiene, consulte la carta de concesión (grant letter) del Department of Home Affairs antes de contar con ello.`,
      },
      { h2: "Continuación del viaje a Australia" },
      {
        p: `Si pasa por Nueva Zelanda de camino a Australia o desde allí, para entrar en Australia necesita un visado válido expedido por el Gobierno australiano. Nueva Zelanda no lo expide, y la NZeTA no lo sustituye.`,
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
    slug: "tratamiento-medico",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Tratamiento médico",
    title: "¿Viaja a Nueva Zelanda para recibir tratamiento médico? La NZeTA no basta",
    description:
      "Si el motivo del viaje es un tratamiento médico, Immigration New Zealand exige un Medical Treatment Visitor Visa. La NZeTA no lo cubre.",
    related: ["atencion-sanitaria", "nzeta-o-visado", "prolongar-la-estancia", "medicamentos"],
    blocks: [
      {
        p: `Una NZeTA cubre las visitas habituales: vacaciones, visitas familiares, citas de negocios. Quien viaja expresamente para recibir tratamiento está sujeto a otras normas.`,
      },
      { h2: "Qué se necesita en su lugar" },
      {
        p: `Immigration New Zealand remite a los viajeros que acuden para recibir tratamiento médico al Medical Treatment Visitor Visa. Se trata de una solicitud de visado con requisitos propios, no de algo para lo que pueda utilizarse la NZeTA.`,
      },
      { h2: "Si enferma durante el viaje" },
      {
        p: `Es una situación distinta. Recibir tratamiento por algo que ocurre durante su visita no es lo mismo que viajar con el fin de recibir tratamiento. Si por ese motivo tiene que quedarse más tiempo del que permite su estancia, se trata de una prórroga, y debe plantearla antes de que termine su estancia actual.`,
      },
      {
        note: `El sistema sanitario público de Nueva Zelanda no cubre a la mayoría de los visitantes. Contrate un seguro de viaje con cobertura médica antes de salir, sea cual sea el motivo de su viaje.`,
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
    slug: "nzeta-o-visado",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "¿NZeTA o visado?",
    title: "NZeTA o visado de visitante: ¿qué necesita realmente?",
    description: `La NZeTA cubre visitas cortas con un pasaporte exento de visado. Las estancias más largas, el trabajo, los estudios de más de ${F.studyMonthsInTwelveMonths} meses y el tratamiento médico requieren un visado.`,
    related: ["que-es-la-nzeta", "duracion-de-la-estancia", "trabajar-y-estudiar", "tratamiento-medico"],
    blocks: [
      {
        p: `La mayoría de los viajeros solo tiene que responder a dos preguntas: ¿está mi pasaporte incluido en la exención de visado?, y ¿encaja mi viaje en el marco de una visita? Si la respuesta a ambas es sí, la NZeTA es la vía adecuada. Los pasaportes de España y de Chile figuran en la lista oficial de países exentos de visado, así que para usted lo decisivo es la segunda pregunta. Atención: de los países hispanohablantes de Latinoamérica, solo Argentina, Chile, México y Uruguay están en esa lista. Si su pasaporte es de otro país latinoamericano de habla hispana (por ejemplo, Colombia o Perú), necesita un visado de visitante (Visitor Visa) para Nueva Zelanda, no una NZeTA.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Una NZeTA es suficiente si" },
      {
        ul: [
          `Tiene un pasaporte de un país o territorio exento de visado.`,
          `Se queda hasta ${F.stayMonths} meses por estancia (los ${F.stayUkMonths} meses solo se aplican a quienes viajan con pasaporte británico).`,
          `No trabaja y sus estudios no duran más de ${F.studyMonthsInTwelveMonths} meses.`,
        ],
      },
      { h2: "Necesita en cambio un visado de visitante si" },
      {
        ul: [
          `Su pasaporte no figura en la lista de países exentos de visado.`,
          `Quiere quedarse más tiempo del que permite la exención de visado.`,
          `Ya ha pasado ${F.stayMaxInTwelveMonths} meses en el país en los últimos 12 meses.`,
          `Viaja para recibir tratamiento médico.`,
          `Hace escala en un aeropuerto distinto del de Auckland.`,
        ],
      },
      { h2: "La diferencia de precio es grande" },
      {
        p: `Una NZeTA cuesta ${F.feeApp} a través de la aplicación oficial más la tasa de ${F.ivl}, es decir, ${F.totalApp} en total. Un visado de visitante cuesta bastante más y se resuelve con más lentitud. Una razón más para comprobar qué le corresponde antes de pagar.`,
      },
      {
        note: `Immigration New Zealand ofrece una herramienta de comprobación que responde con precisión a esta pregunta para su pasaporte y su viaje. Utilícela en lugar de sacar conclusiones de un resumen, incluido este.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts en inglés · verificado el 15 de noviembre de 2026) ── */
  {
    slug: "errores-frecuentes",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Errores frecuentes",
    title: "Errores habituales con la NZeTA y cómo evitarlos",
    description:
      "Pasaporte equivocado, datos que no coinciden, solicitud tardía, NZTD olvidada: errores que pueden costarle el embarque, cada uno basado en indicaciones oficiales.",
    related: ["solicitar-nzeta", "doble-nacionalidad", "declaracion-de-llegada", "app-nzeta"],
    blocks: [
      {
        p: `Cada uno de los puntos siguientes se basa en lo que publican Immigration New Zealand y la aduana neozelandesa (New Zealand Customs). La mayoría son fáciles de evitar si los conoce antes de presentar la solicitud.`,
      },
      { h2: "1. Solicitar la NZeTA con otro pasaporte" },
      {
        p: `Según Immigration New Zealand, debe solicitar la NZeTA con un pasaporte, y precisamente con el mismo con el que va a viajar. Si tiene más de un pasaporte, solicítela con el que presentará al facturar.`,
      },
      { h2: "2. Datos que no coinciden con el pasaporte" },
      {
        p: `Los datos de su NZeTA deben coincidir siempre con los del pasaporte con el que viaja a Nueva Zelanda. Antes de enviar la solicitud, compare el nombre, el número de pasaporte y las fechas con el propio pasaporte.`,
      },
      { h2: "3. Solicitarla poco antes del vuelo" },
      {
        p: `Immigration New Zealand pide que se reserven ${DECISION}. Según sus propias indicaciones, la revisión puede tardar hasta 3 días, y más si hay que hacer comprobaciones adicionales. Solicite la NZeTA con bastante antelación al vuelo.`,
      },
      { h2: "4. Suponer que una solicitud sirve para toda la familia" },
      {
        p: `En la web, cada persona que viaja necesita su propia solicitud. En la aplicación oficial puede solicitar NZeTA para hasta 10 personas a la vez.`,
      },
      { h2: "5. Presentarse a facturar sin la confirmación" },
      {
        p: `Según Immigration New Zealand, debe llevar consigo al facturar el correo electrónico de confirmación de su NZeTA. Guárdelo de forma que pueda abrirlo en el aeropuerto.`,
      },
      { h2: "6. Utilizar un canal no oficial" },
      {
        p: `Immigration New Zealand recomienda solicitar la NZeTA a través de la web oficial o de la aplicación oficial. Encontrará las direcciones de ambos canales en nuestra página sobre la web y la aplicación oficiales.`,
      },
      { h2: "7. Olvidar la New Zealand Traveller Declaration" },
      {
        p: `La NZeTA y la New Zealand Traveller Declaration (NZTD) son dos trámites distintos. Según New Zealand Customs, toda persona que entra en Nueva Zelanda debe completar una NZTD.`,
      },
      { h2: "8. Confundir un tránsito con una escala" },
      {
        ul: [
          `Solo es posible transitar por Nueva Zelanda a través del Auckland International Airport.`,
          `Debe permanecer en la zona de tránsito del aeropuerto.`,
          `Puede permanecer en tránsito hasta 24 horas. Quien tenga que quedarse más de 24 horas no es un pasajero en tránsito.`,
        ],
      },
      { h2: "9. Perder de vista el límite de 12 meses" },
      {
        p: `Según Immigration New Zealand, puede estar en Nueva Zelanda un máximo de ${F.stayMaxInTwelveMonths} meses dentro de un periodo de 12 meses. Sume, por tanto, sus estancias anteriores antes de planificar el próximo viaje. Además, debe disponer de al menos ${F.fundsPerMonth} al mes, o ${F.fundsPerMonthPrepaid} al mes si su alojamiento ya está pagado.`,
      },
      {
        note: `Si no está seguro de si alguno de estos puntos afecta a su viaje, consulte la página de la NZeTA de Immigration New Zealand antes de salir.`,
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
    nav: "La aplicación NZeTA",
    title: "La aplicación oficial NZeTA: qué permite hacer y quién la publica",
    description:
      "La aplicación gratuita NZeTA la publica el ministerio neozelandés MBIE. Disponible para iOS y Android, hasta 10 personas por pago y más barata que la web.",
    related: ["solicitar-nzeta", "web-oficial", "ninos-y-bebes", "errores-frecuentes"],
    blocks: [
      {
        p: `Immigration New Zealand ofrece dos vías para solicitar una NZeTA: la web y la aplicación móvil. La aplicación la publica el Ministry of Business, Innovation and Employment (MBIE) de Nueva Zelanda, que la describe como la aplicación oficial y gratuita del Gobierno neozelandés.`,
      },
      { h2: "Dónde conseguirla" },
      {
        ul: [
          `Apple App Store (iOS): figura como NZeTA, desarrollador Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): desarrollador Ministry Of Business, Innovation & Employment, nombre de paquete nz.govt.mbie.eta.`,
          `En la página de la NZeTA de Immigration New Zealand encontrará enlaces a ambas tiendas.`,
        ],
      },
      {
        p: `La descarga es gratuita. La solicitud y el pago de las tasas, incluida la International Visitor Conservation and Tourism Levy (IVL), se hacen dentro de la aplicación.`,
      },
      { h2: "Qué permite hacer la aplicación" },
      {
        ul: [
          `Escanea su pasaporte y así incorpora sus datos.`,
          `Escanea su tarjeta de crédito o débito para el pago.`,
          `Permite solicitar y pagar hasta 10 NZeTA para una familia o un grupo en un único pago.`,
          `El MBIE la presenta como la vía más rápida para obtener la NZeTA; la solicitud debería llevar menos de 5 minutos.`,
        ],
      },
      { h2: "Por qué la aplicación y no la web" },
      {
        p: `Según Immigration New Zealand, la aplicación es más barata que la web y permite solicitar para hasta 10 personas a la vez. En la web, cada persona necesita su propia solicitud. Immigration New Zealand indica el precio como «desde ${F.feeApp}».`,
      },
      { h2: "Novedades según el MBIE" },
      {
        ul: [
          `Versión 1.6.0 (26 de octubre de 2025): desde el 3 de noviembre de 2025, los viajeros de China y de los países del Pacific Islands Forum con un visado australiano válido para ello pueden solicitar una NZeTA para viajar de Australia a Nueva Zelanda.`,
          `Versión 1.7.8: se ha mejorado la pantalla de captura de los datos del pasaporte y hay más información sobre cómo Immigration New Zealand recoge y almacena los datos, en particular los biométricos.`,
        ],
      },
      {
        note: `Puede consultar el estado de una solicitud en la página de Immigration New Zealand nzeta.immigration.govt.nz/check-status.`,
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
    slug: "web-oficial",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Web oficial",
    title: "Web y aplicación oficiales de la NZeTA: cómo reconocerlas",
    description:
      "Dos vías oficiales para obtener la NZeTA: la web de Immigration New Zealand y su aplicación. En qué direcciones fijarse y qué páginas son oficiales.",
    related: ["solicitar-nzeta", "app-nzeta", "consultar-estado", "declaracion-de-llegada"],
    blocks: [
      {
        p: `Immigration New Zealand recomienda solicitar la NZeTA a través de la web oficial o de la aplicación oficial. En esta página figuran las direcciones de esos canales para que pueda comprobar dónde se encuentra antes de introducir los datos de su pasaporte o de su tarjeta.`,
      },
      { h2: "Los canales oficiales" },
      {
        ul: [
          `Información: immigration.govt.nz; la página de la NZeTA enlaza con el formulario de solicitud y con la aplicación.`,
          `Formulario de solicitud: nzeta.immigration.govt.nz`,
          `Consulta del estado: nzeta.immigration.govt.nz/check-status`,
          `Aplicación: NZeTA, desarrollador Ministry of Business, Innovation and Employment en la App Store; paquete nz.govt.mbie.eta en Google Play.`,
        ],
      },
      { h2: "El precio oficial" },
      {
        p: `Immigration New Zealand indica el precio como «desde ${F.feeApp}» y señala que la aplicación es más barata que la web. Cómo se componen la tasa de solicitud y el gravamen se explica en nuestra página sobre el coste.`,
      },
      { h2: "Otras páginas oficiales para su viaje" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Según New Zealand Customs, toda persona que entra en Nueva Zelanda debe presentar una declaración, y presentarla es gratuito.`,
      },
      {
        note: `Este sitio web es una guía independiente. No tramita solicitudes ni acepta pagos. Las solicitudes de NZeTA se presentan exclusivamente a través de la web y la aplicación oficiales indicadas arriba.`,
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
    slug: "novedades",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Novedades",
    title: "Novedades sobre la NZeTA y la frontera: cambios fechados de fuentes oficiales",
    description:
      "Cambios en la NZeTA, los eGates y el transporte desde los aeropuertos que afectan a los visitantes en Nueva Zelanda, cada uno con su fecha y su fuente oficial.",
    related: ["egate-nueva-zelanda", "que-es-la-nzeta", "transporte-publico", "app-nzeta"],
    blocks: [
      {
        p: `Aquí figuran los cambios que hemos verificado en páginas oficiales del Gobierno neozelandés y de los operadores de transporte, del más reciente al más antiguo. La lista no es exhaustiva: solo se incluye lo que hemos podido confirmar en una página oficial.`,
      },
      { h2: "23 de noviembre de 2026 — Metro de Christchurch deja de aceptar Metrocard y efectivo" },
      {
        p: `En los autobuses de Metro de Christchurch todavía se aceptan la Metrocard y el efectivo. Sin embargo, según el aeropuerto de Christchurch, se suprimirán el 23 de noviembre de 2026. A partir de esa fecha no podrá pagar los trayectos de Metro con Metrocard ni en efectivo. Metro utiliza ya Motu Move para los pagos y los billetes.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Hasta septiembre de 2027 — Sustitución de los eGates" },
      {
        p: `New Zealand Customs está sustituyendo los eGates en todo el país hasta septiembre de 2027 y advierte de que los tiempos de espera pueden ser más largos de lo habitual. Según la aduana, quien salga del país durante ese periodo debe prever sin falta tiempo adicional para la salida y los trámites aduaneros.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 de noviembre de 2025 — NZeTA para nacionales de China y del Pacific Islands Forum que llegan desde Australia" },
      {
        p: `Los nacionales de China o de un país del Pacific Islands Forum que viajen de Australia a Nueva Zelanda con un visado australiano válido para ello pueden solicitar una NZeTA. Según las notas de la versión 1.6.0 de la aplicación NZeTA publicadas por el MBIE, esto se aplica a los viajes a partir del 3 de noviembre de 2025. Qué visados australianos dan derecho a ello lo determina Immigration New Zealand; compruébelo en su página de la NZeTA antes de solicitarla. Para quienes viajan con pasaporte español o chileno, esto no cambia nada.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 de octubre de 2025 — eGates para 11 países y territorios más" },
      {
        p: `La aduana abrió sus eGates a los titulares de pasaportes de Argentina, Brasil, Chile, México, Hong Kong, Malasia, Taiwán, Tailandia, Filipinas, Seychelles y San Marino.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mayo de 2025 — eGates para 11 países y territorios más" },
      {
        p: `La aduana añadió a la lista de eGates Andorra, Islandia, Liechtenstein, Mónaco, Noruega, la Ciudad del Vaticano, Macao, Omán, Kuwait, Baréin y los Emiratos Árabes Unidos.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 de septiembre de 2024 — eGates para los 27 Estados miembros de la UE" },
      {
        p: `Desde el 23 de septiembre de 2024, los titulares de un pasaporte electrónico de cualquiera de los 27 Estados miembros de la Unión Europea, España incluida, pueden utilizar los eGates neozelandeses tanto a la llegada como a la salida.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 de mayo de 2024 — Edad mínima para los eGates rebajada de 12 a ${F.egateMinAge} años` },
      {
        p: `La aduana rebajó la edad mínima para utilizar los eGates de 12 a ${F.egateMinAge} años y abrió las puertas a seis países más.`,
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
