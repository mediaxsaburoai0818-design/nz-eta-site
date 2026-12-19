import { FACTS as F, type LangContent } from "./_schema";
import { ES_PRACTICAL } from "./es-practical";

/* F.decisionTypical（"72 hours"）のスペイン語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 horas"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * スペイン語（/es/）。読者＝スペイン・チリのパスポート保持者。
 *
 * ⚠️ 両国ともビザ免除の対象なので、NZeTAで足りる（ビザは不要）。
 * ⚠️ 中南米のスペイン語圏でリスト掲載はアルゼンチン・チリ・メキシコ・ウルグアイのみ。
 *    コロンビア・ペルー等それ以外はリスト外＝NZeTAではなく Visitor Visa が必要。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ スペイン・チリとも eGate 対象。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const es: LangContent = {
  code: "es",
  htmlLang: "es",
  label: "Español",
  audience: "Viajeros con pasaporte de España o de Chile",
  siteName: "Guía NZeTA",
  tagline: "La autorización de viaje de Nueva Zelanda, explicada paso a paso",
  homeTitle: `NZeTA: ${F.totalApp} en total, válida ${F.validYears} años`,
  homeDescription: `Guía en español de la NZeTA: tasa de solicitud de ${F.feeApp} más el impuesto de ${F.ivl}, es decir, ${F.totalApp} en total. Válida ${F.validYears} años, con estancias de hasta ${F.stayMonths} meses por entrada.`,
  homeLead: `Con pasaporte español o chileno no necesita visado para viajar a Nueva Zelanda, sino una NZeTA: ambos países figuran en la lista oficial de países exentos de visado. Atención: de los países hispanohablantes de América Latina, solo Argentina, Chile, México y Uruguay están en esa lista; los ciudadanos de otros países, como Colombia o Perú, necesitan un visado de visitante (Visitor Visa) en lugar de una NZeTA. La NZeTA cuesta ${F.feeApp} en la aplicación oficial, más el impuesto de ${F.ivl}, es decir, ${F.totalApp} en total. La resolución suele llegar en un plazo de ${DECISION}.`,
  officialLinkLabel: "Solicitar en el sitio oficial de Nueva Zelanda",
  sticky: {
    title: `Solicitar la NZeTA — ${F.totalApp} con impuesto incluido`,
    sub: "Aplicación y sitio oficiales de Immigration New Zealand · guía independiente",
    button: "Solicitar",
  },
  disclaimer:
    "Este sitio es una guía independiente. No formamos parte del Gobierno de Nueva Zelanda, no tramitamos solicitudes ni cobramos ninguna tasa.",
  ui: {
    updated: "Actualizado",
    pages: "Todos los temas",
    backToTop: "Volver arriba",
    languages: "Idioma",
    years: "años de validez",
    monthsPerEntry: "meses por entrada",
    decision: "Resolución habitual en",
    faq: "Preguntas frecuentes",
  },
  pages: [
    {
      slug: "que-es-la-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Qué es la NZeTA",
      title: "¿Qué es la NZeTA? Una autorización de viaje, no un visado",
      description:
        "La NZeTA es una autorización previa para pasaportes exentos de visado. Qué cubre, quién la necesita y qué no es.",
      blocks: [
        {
          p: `La New Zealand Electronic Travel Authority (NZeTA) es una autorización que debe obtenerse antes de salir de viaje. La necesitan los viajeros cuyo pasaporte pertenece a un país exento de visado —como España y Chile—, así como los pasajeros de cruceros y quienes hacen tránsito por Auckland.`,
        },
        {
          p: `España y Chile figuran en la lista de países y territorios exentos de visado que publica Immigration New Zealand. De los países hispanohablantes de América Latina, solo Argentina, Chile, México y Uruguay están incluidos. Los ciudadanos de otros países latinoamericanos de habla hispana, como Colombia o Perú, no figuran en la lista y deben solicitar un visado de visitante (Visitor Visa) en lugar de una NZeTA. Lo que cuenta es la nacionalidad del pasaporte, no el idioma.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "No es un visado" },
        {
          p: `Este es el punto clave. La NZeTA le permite embarcar y presentarse al control fronterizo a su llegada. La decisión de entrada la toman las autoridades fronterizas de Nueva Zelanda, no la NZeTA.`,
        },
        {
          ul: [
            `Está vinculada electrónicamente a su pasaporte: no hay nada que imprimir.`,
            `Es válida durante ${F.validYears} años y permite varias entradas.`,
            `Autoriza estancias de hasta ${F.stayMonths} meses por entrada.`,
          ],
        },
        {
          note: `La estancia de seis meses solo se aplica a los pasaportes británicos. Con pasaporte español o chileno, el límite es de ${F.stayMonths} meses, aunque algunos resúmenes digan lo contrario.`,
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
      slug: "coste",
      enSlug: "cost",
      nav: "Coste",
      title: `¿Cuánto cuesta la NZeTA? ${F.totalApp}, en dos partes`,
      description: `La tasa de solicitud es de ${F.feeApp} en la aplicación oficial (${F.feeWeb} a través del navegador). A ello se suma el impuesto IVL de ${F.ivl}.`,
      blocks: [
        {
          p: `El precio suele indicarse mal, porque se compone de dos partes y varía según el canal de solicitud.`,
        },
        { h2: "Los dos componentes" },
        {
          ul: [
            `Tasa de solicitud: ${F.feeApp} en la aplicación oficial, ${F.feeWeb} en el sitio web.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Total: ${F.totalApp} en la aplicación, ${F.totalWeb} en el sitio web.`,
          ],
        },
        { h2: "Por qué otros sitios cobran más" },
        {
          p: `Los intermediarios comerciales rellenan el mismo formulario y añaden una comisión de servicio. No deciden sobre la solicitud ni pueden acelerarla. En todos los casos, resuelve la misma administración.`,
        },
        {
          note: `La aplicación es más barata que la solicitud por navegador. No se trata de un descuento de ninguna agencia, sino de la diferencia de precio oficial.`,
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
      slug: "duracion-de-la-estancia",
      enSlug: "length-of-stay",
      nav: "Duración de la estancia",
      title: `¿Cuánto tiempo puede quedarse con una NZeTA? ${F.stayMonths} meses`,
      description: `Con pasaporte español o chileno puede permanecer hasta ${F.stayMonths} meses por entrada y un máximo de ${F.stayMaxInTwelveMonths} meses en un periodo de 12 meses.`,
      blocks: [
        {
          p: `Puede permanecer hasta ${F.stayMonths} meses por entrada. Pero existe un segundo límite que muchos viajeros desconocen.`,
        },
        { h2: `Un máximo de ${F.stayMaxInTwelveMonths} meses en 12 meses` },
        {
          p: `Nueva Zelanda cuenta hacia atrás desde la fecha prevista de salida. En ese periodo de 12 meses, no debe haber permanecido en el país más de ${F.stayMaxInTwelveMonths} meses en total. Salir y volver a entrar varias veces no permite eludir este límite.`,
        },
        { h2: "Qué más pueden pedirle las autoridades fronterizas" },
        {
          ul: [
            `Un pasaporte con una validez de al menos ${F.passportValidityMonths} meses después de la fecha de salida.`,
            `Un billete de vuelta o de continuación del viaje.`,
            `Medios económicos suficientes: unos ${F.fundsPerMonth} al mes, o ${F.fundsPerMonthPrepaid} si el alojamiento ya está pagado.`,
          ],
        },
        {
          note: `La validez del pasaporte se calcula a partir de la fecha prevista de salida, no de la fecha de llegada.`,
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
      slug: "trabajar-y-estudiar",
      enSlug: "work-and-study",
      nav: "Trabajar y estudiar",
      title: `¿Se puede trabajar con una NZeTA? No. ¿Estudiar hasta ${F.studyMonthsInTwelveMonths} meses? Sí`,
      description: `Una estancia como visitante permite cursos de hasta ${F.studyMonthsInTwelveMonths} meses. Trabajar está prohibido, y el concepto de trabajo es más amplio de lo que se suele pensar.`,
      blocks: [
        {
          p: `La NZeTA le permite entrar en el país como visitante. Lo que puede hacer allí lo determinan las condiciones de la estancia como visitante, y son estrictas.`,
        },
        { h2: "No está permitido trabajar" },
        {
          p: `Esto se aplica aunque la actividad sea breve, parezca no remunerada o la pague un empleador fuera de Nueva Zelanda. Si obtener un beneficio económico forma parte del propósito del viaje, se necesita un visado de trabajo.`,
        },
        { h2: `Estudiar hasta ${F.studyMonthsInTwelveMonths} meses` },
        {
          p: `Los cursos cortos están permitidos. El límite es de ${F.studyMonthsInTwelveMonths} meses de estudios en un periodo de 12 meses. Para un programa más largo es obligatorio un visado de estudiante, aunque ya tenga la matrícula confirmada.`,
        },
        {
          ul: [
            `Asistir a una conferencia no suele plantear problemas; intervenir en ella a cambio de una remuneración, sí.`,
            `El voluntariado puede considerarse trabajo si sustituye a un puesto remunerado.`,
            `El teletrabajo para un empleador extranjero no está automáticamente libre de riesgo.`,
          ],
        },
        {
          note: `En caso de duda, consulte a Immigration New Zealand antes de viajar. Una denegación de entrada en la frontera sale mucho más cara que la consulta.`,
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
      slug: "solicitar-nzeta",
      enSlug: "how-to-apply",
      nav: "Cómo solicitarla",
      title: "Cómo solicitar la NZeTA y dónde hacerlo",
      description: `La solicitud se hace a través de la aplicación o del sitio web oficiales de Nueva Zelanda. La resolución suele llegar en un plazo de ${DECISION}.`,
      blocks: [
        {
          p: `Existen exactamente dos vías oficiales: la aplicación de Immigration New Zealand y su sitio web. Cualquier otra opción pasa por un intermediario.`,
        },
        {
          p: `Los pasaportes de España y de Chile figuran en la lista de países exentos de visado, por lo que sus titulares pueden solicitar directamente la NZeTA. Si viaja con el pasaporte de otro país, compruebe primero que figura en esa lista. De los países hispanohablantes de América Latina, solo Argentina, Chile, México y Uruguay están incluidos; los ciudadanos de otros, como Colombia o Perú, deben solicitar un visado de visitante (Visitor Visa) en lugar de una NZeTA.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "Qué debe tener a mano" },
        {
          ul: [
            `El pasaporte con el que realmente va a viajar.`,
            `Un medio de pago para ${F.totalApp} (aplicación) o ${F.totalWeb} (sitio web).`,
            `Una dirección de correo electrónico que pueda consultar durante el viaje.`,
          ],
        },
        { h2: "Cuándo solicitarla" },
        {
          p: `La resolución suele llegar en un plazo de ${DECISION}, pero puede tardar más. No la solicite el mismo día de la salida: las aerolíneas comprueban el estado de la autorización al facturar.`,
        },
        {
          note: `Introduzca su nombre, número de pasaporte y fecha de nacimiento exactamente como aparecen en el pasaporte. Las discrepancias son la causa más habitual de problemas al embarcar.`,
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
      slug: "declaracion-de-llegada",
      enSlug: "traveller-declaration",
      nav: "Declaración de llegada",
      title: "La New Zealand Traveller Declaration: obligatoria, gratuita y digital",
      description: `Además de la NZeTA, todos los viajeros deben completar una declaración de llegada. Es gratuita y puede completarse ${F.nztdHoursBefore} horas antes de la salida.`,
      blocks: [
        {
          p: `La NZeTA no es el único documento. Antes de llegar, todos los viajeros deben completar la New Zealand Traveller Declaration (NZTD), incluidos los niños.`,
        },
        { h2: "Gratuita e independiente de la NZeTA" },
        {
          p: `La declaración es gratuita. Puede completarse a partir de ${F.nztdHoursBefore} horas antes de la salida y sustituye a la antigua tarjeta en papel.`,
        },
        { h2: "Por qué es importante" },
        {
          p: `En ella se declaran, entre otras cosas, los alimentos y los productos vegetales o animales que lleva consigo. Una declaración inexacta u omitida se sanciona conforme a las normas de bioseguridad: una infracción cuesta en el acto ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Complete la declaración antes del vuelo, no a bordo. Sin conexión, el trámite se vuelve innecesariamente estresante.`,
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
      slug: "bioseguridad",
      enSlug: "biosecurity",
      nav: "Bioseguridad",
      title: `Bioseguridad en Nueva Zelanda: ${F.biosecurityInstantFine} en el acto por una declaración falsa`,
      description: `Nueva Zelanda controla estrictamente los alimentos y los productos naturales. Un artículo no declarado cuesta ${F.biosecurityInstantFine}, aunque no haya intención.`,
      blocks: [
        {
          p: `Nueva Zelanda es un país insular cuya agricultura depende de la ausencia de determinadas plagas. Por eso los controles a la llegada son estrictos, y se aplican.`,
        },
        { h2: "La multa es inmediata" },
        {
          ul: [
            `Productos de riesgo no declarados: multa inmediata de ${F.biosecurityInstantFine}.`,
            `Casos más graves: hasta ${F.biosecurityMaxFine} o hasta ${F.biosecurityMaxPrisonYears} años de prisión.`,
            `Un simple descuido no le exime: solo cuenta si lo ha declarado o no.`,
          ],
        },
        { h2: "Lo que suele causar problemas" },
        {
          p: `Fruta del avión, frutos secos en el equipaje de mano, miel, embutidos, botas de montaña con tierra, recuerdos de madera. En caso de duda, declárelo. Declarar no cuesta nada y, en el peor de los casos, el artículo se retiene.`,
        },
        {
          note: `Antes del control hay contenedores de bioseguridad. Tirar un producto en ellos es gratis; quedárselo sin declararlo, no.`,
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
      slug: "plazo-de-tramitacion",
      enSlug: "processing-time",
      nav: "Plazo de tramitación",
      title: `¿Cuánto tarda la NZeTA? Cuente con ${DECISION}`,
      description: `La mayoría de las solicitudes se resuelven en pocos minutos. Aun así, Immigration New Zealand indica ${DECISION} como referencia, y conviene organizarse sobre esa base.`,
      blocks: [
        {
          p: `La indicación oficial es esta: hasta ${DECISION}. En la práctica, gran parte de las solicitudes se aprueban automáticamente en pocos minutos. Sin embargo, no conviene contar con ello.`,
        },
        { h2: "Qué retrasa una resolución" },
        {
          ul: [
            `Una condena penal declarada o una expulsión anterior.`,
            `Datos que no coinciden exactamente con el pasaporte.`,
            `Una foto que no puede procesarse.`,
            `Una solicitud presentada justo antes de las vacaciones, cuando muchos viajeros la solicitan a la vez.`,
          ],
        },
        { h2: "Cuándo solicitarla" },
        {
          p: `En cuanto tenga decidido el viaje y antes de reservar nada que no sea reembolsable. Las aerolíneas comprueban la autorización electrónicamente al facturar. Mientras no haya una resolución, no podrá embarcar.`,
        },
        {
          note: `Ningún canal oficial ofrece una tramitación urgente de pago. Los intermediarios que prometen mayor rapidez a cambio de un suplemento no pueden alterar el orden de la cola.`,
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
      slug: "validez",
      enSlug: "validity",
      nav: "Validez",
      title: `¿Cuánto tiempo es válida la NZeTA? ${F.validYears} años, entradas múltiples`,
      description: `Una NZeTA aprobada es válida durante ${F.validYears} años desde su expedición, o hasta que caduque su pasaporte si esto ocurre antes.`,
      blocks: [
        {
          p: `Una NZeTA aprobada es válida durante ${F.validYears} años desde la fecha de expedición, o hasta la caducidad del pasaporte al que está vinculada. Se aplica la fecha que llegue primero.`,
        },
        { h2: "Entradas múltiples" },
        {
          p: `Durante ese periodo puede entrar en el país tantas veces como desee. La duración de estancia autorizada se aplica a cada viaje, y las autoridades fronterizas vuelven a decidir en cada entrada.`,
        },
        { h2: "Pasaporte nuevo, NZeTA nueva" },
        {
          p: `La autorización está vinculada al pasaporte con el que se solicitó. Si renueva el pasaporte, cambia de nombre o viaja con otra nacionalidad, debe volver a solicitarla. No existe la posibilidad de transferirla.`,
        },
        { h2: "Pasajeros de cruceros" },
        {
          p: `Los pasajeros de cruceros necesitan una NZeTA sea cual sea su nacionalidad, con la misma validez. Si su viaje se acerca a la fecha de caducidad, compruébela antes de embarcar.`,
        },
        {
          note: `La caducidad depende de la fecha de expedición, no de su viaje. Una NZeTA solicitada hace dos años para otras vacaciones puede haber caducado ya.`,
        },
      ],
    },
    {
      slug: "transito-auckland",
      enSlug: "transit",
      nav: "Tránsito por Auckland",
      title: "¿Necesita una NZeTA para una simple escala en Auckland?",
      description:
        "En la mayoría de los casos, sí. El tránsito es cuando más se olvida la autorización, aunque no se salga nunca de la terminal.",
      blocks: [
        {
          p: `En la mayoría de los casos, sí. El tránsito es precisamente el requisito que se olvida, porque en muchos países una escala no exige nada. Nueva Zelanda no es uno de ellos: la mayoría de los pasajeros en tránsito por el aeropuerto internacional de Auckland necesitan una NZeTA.`,
        },
        { h2: "Por qué sale mal con tanta frecuencia" },
        {
          ul: [
            `No entra en el país, así que no parece una situación que exija autorización.`,
            `La comprobación se hace en el aeropuerto de salida, no a la llegada.`,
            `Sin autorización, la aerolínea deniega el embarque. El viaje termina antes de empezar.`,
          ],
        },
        { h2: "Qué hacer" },
        {
          p: `Solicite la NZeTA antes de salir, como cualquier otro viajero: ${F.feeApp} en la aplicación oficial o ${F.feeWeb} en el sitio web, y prevea las ${DECISION} que suele tardar la resolución.`,
        },
        {
          note: `Si cambia su itinerario y la escala se convierte en una estancia fuera del aeropuerto, ya no es un pasajero en tránsito sino un visitante, y se aplican las condiciones de la estancia como visitante.`,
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
      slug: "preguntas-frecuentes",
      enSlug: "faq",
      nav: "Preguntas frecuentes",
      title: "NZeTA: preguntas frecuentes",
      description:
        "Respuestas breves a las preguntas más habituales sobre la autorización de viaje de Nueva Zelanda.",
      blocks: [
        { h2: "¿Necesito visado con pasaporte español o chileno?" },
        {
          p: `No. España y Chile figuran en la lista oficial de países exentos de visado, por lo que una NZeTA basta para una estancia turística o de negocios. De los países hispanohablantes de América Latina, solo Argentina, Chile, México y Uruguay están en la lista; los ciudadanos de otros países, como Colombia o Perú, deben solicitar un visado de visitante (Visitor Visa) en lugar de una NZeTA.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `¿De verdad cuesta ${F.totalApp} la NZeTA?` },
        {
          p: `La tasa de solicitud es de ${F.feeApp} en la aplicación o ${F.feeWeb} en el navegador, y el impuesto de ${F.ivl} se cobra al mismo tiempo. En total, la mayoría de los viajeros pagan entre ${F.totalApp} y ${F.totalWeb}.`,
        },
        { h2: "¿La aplicación es realmente más barata que el sitio web?" },
        { p: `Sí: ${F.feeApp} frente a ${F.feeWeb}, por exactamente la misma autorización.` },
        { h2: "¿Los niños necesitan su propia NZeTA?" },
        {
          p: `Sí. Cada viajero necesita la suya, incluidos los bebés, y cada una está vinculada a su propio pasaporte.`,
        },
        { h2: "¿Necesito una NZeTA para una simple escala?" },
        {
          p: `La mayoría de los pasajeros en tránsito por Auckland la necesitan, aunque no salgan del aeropuerto.`,
        },
        { h2: "Tengo un pasaporte nuevo. ¿Sigue siendo válida mi NZeTA?" },
        { p: `No. Está vinculada al pasaporte anterior. Vuelva a solicitarla con el nuevo.` },
        { h2: "¿La NZeTA garantiza la entrada en el país?" },
        {
          p: `No. Le permite viajar hasta Nueva Zelanda. La entrada la deciden las autoridades fronterizas a su llegada.`,
        },
        { h2: "¿Puedo trabajar en Nueva Zelanda con una NZeTA?" },
        {
          p: `No. Los viajes de negocios, como reuniones y conferencias, están permitidos, pero no un empleo con un empleador neozelandés.`,
        },
        { h2: "¿Cuánto tiempo puedo quedarme?" },
        {
          p: `Con pasaporte español o chileno, hasta ${F.stayMonths} meses por entrada y un máximo de ${F.stayMaxInTwelveMonths} meses en un periodo de 12 meses. Los seis meses por entrada que se citan a menudo solo se aplican a los pasaportes británicos.`,
        },
      ],
    },
    {
      slug: "que-autorizacion-de-viaje",
      enSlug: "travel-authorisations-compared",
      nav: "¿Qué autorización?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: ¿qué autorización necesita para cada destino?",
      description:
        "Nombres parecidos, normas muy distintas. Qué sistema se aplica a cada destino y qué confusiones cuestan dinero de verdad.",
      blocks: [
        {
          p: `Vistas desde fuera, las autorizaciones electrónicas de viaje parecen intercambiables. No lo son. Cada país gestiona su propio sistema, con su propia lista de países admitidos, su propio precio y su propia idea de lo que es el documento: algunos son visados y otros, expresamente, no.`,
        },
        { h2: "Nueva Zelanda — NZeTA" },
        {
          p: `Con pasaporte español o chileno: NZeTA, sin visado. ${F.totalApp} en total (${F.feeApp} de tasa de solicitud más ${F.ivl} de impuesto), válida ${F.validYears} años. No es un visado. Los ciudadanos de países hispanohablantes de América Latina distintos de Argentina, Chile, México y Uruguay necesitan un visado de visitante.`,
        },
        { h2: "Australia — eVisitor o ETA" },
        {
          p: `Australia utiliza dos sistemas según el pasaporte. El eVisitor (subclass 651) es un visado y es gratuito. La ETA (subclass 601) es la alternativa de pago y se solicita en la aplicación oficial.`,
        },
        { h2: "Corea del Sur — K-ETA" },
        {
          p: `⚠️ Actualmente muchas nacionalidades están exentas temporalmente de la K-ETA, de modo que la primera pregunta no es cómo solicitarla, sino si la necesita.`,
        },
        { h2: "Reino Unido — ETA" },
        {
          p: `Cubre estancias de hasta 6 meses en el Reino Unido, Jersey, Guernsey y la Isla de Man. GOV.UK indica un precio de 20 £. Se solicita a través del servicio oficial.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Estados Unidos — ESTA, y Canadá — eTA" },
        {
          p: `Ambos países aplican sistemas comparables para los viajeros exentos de visado. No indicamos aquí sus tarifas porque no pudimos verificar los importes vigentes en las fuentes oficiales al redactar esta página, y un precio desactualizado es peor que ninguno. Consulte directamente los sitios oficiales, y solo ellos: esta.cbp.dhs.gov para Estados Unidos y canada.ca para Canadá.`,
        },
        { h2: "Las confusiones que cuestan dinero" },
        {
          ul: [
            `Suponer que una autorización cubre un viaje por varios países. Cada destino es independiente, incluida una escala en la que salga del aeropuerto.`,
            `Suponer que se trata de un visado. Algunos lo son y otros no, y eso determina lo que puede hacer en destino.`,
            `Suponer que el precio anunciado es el precio final. Varios sistemas cobran un impuesto aparte o un importe distinto según cómo se solicite.`,
            `Recurrir a un intermediario de pago creyendo que será más rápido. Es el mismo formulario y la misma resolución.`,
          ],
        },
      ],
    },
    // 入国後の実用ページ（es-practical.ts）
    ...ES_PRACTICAL,
  ],
};
