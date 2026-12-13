/** Páginas de servicio (/integracion-de-sistemas, …). La de automatización es aparte: app/automatizacion-de-procesos. */
export type ServicePageData = {
  slug: string;
  code: string;
  /** Nombre corto: menú del pie, migas y datos estructurados. */
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  itemsTitle: string;
  itemsIntro: string;
  items: { title: string; text: string }[];
  fitTitle: string;
  fit: string[];
  example: { title: string; text: string[]; href: string; link: string };
  faqs: { q: string; a: string }[];
  ctaTitle: string;
};

const COST_FAQ = {
  q: "¿Cuánto cuesta?",
  a: "La primera consultoría no se cobra: miramos tu caso y te decimos qué tiene sentido hacer. Lo único que se presupuesta es el desarrollo, y siempre a precio cerrado antes de empezar.",
};

export const services: ServicePageData[] = [
  {
    slug: "integracion-de-sistemas",
    code: "S-02",
    name: "Integración de sistemas",
    title: "Integración de sistemas para empresas en Asturias",
    description:
      "Conectamos tu ERP, tu CRM, tus hojas de cálculo y tu correo para que nadie copie datos a mano. APIs, webhooks y migraciones, desde Gijón.",
    h1: "Integración de sistemas para empresas en Asturias",
    intro:
      "Tu ERP, tu CRM, tu hoja de cálculo y tu correo dejan de ser islas. Conectamos los programas que ya usas para que el dato se escriba una vez y llegue solo a los demás.",
    itemsTitle: "Qué conectamos",
    itemsIntro:
      "La señal es siempre la misma: alguien abre dos programas a la vez y copia de uno a otro. Eso es lo que quitamos.",
    items: [
      {
        title: "Programa de gestión y CRM",
        text: "El cliente que entra por ventas aparece dado de alta en gestión, con los mismos datos. Sin teclearlo otra vez y sin dos fichas distintas de la misma empresa.",
      },
      {
        title: "Hojas de cálculo",
        text: "La hoja que todo el mundo usa puede seguir ahí. Se alimenta sola desde el programa, o al revés, y deja de haber tres versiones del mismo Excel.",
      },
      {
        title: "Formularios y correo",
        text: "Lo que llega por la web o por correo entra directo donde se trabaja, en vez de quedarse en una bandeja esperando a que alguien lo pase.",
      },
      {
        title: "Migraciones",
        text: "Si cambias de programa, pasamos los datos y comprobamos que lo que sale coincide con lo que entra antes de apagar el viejo.",
      },
    ],
    fitTitle: "Si tu programa tiene API, y si no",
    fit: [
      "Cuando el programa tiene una vía para conectarse, la usamos: es lo más estable y lo que menos se rompe. Antes de presupuestar miramos la de cada uno, porque no todas dejan hacer lo mismo.",
      "Cuando no la tiene, buscamos otra: exportaciones programadas, la base de datos o el correo. Y si no hay forma razonable, te lo decimos en el diagnóstico, no a mitad del trabajo.",
    ],
    example: {
      title: "Un ejemplo: la web del Club Voleibol Oviedo",
      text: [
        "El calendario, los resultados y las clasificaciones de los equipos del club salen de las federaciones. La web los recoge sola y los publica: nadie los copia.",
        "Los formularios de contacto, patrocinio e inscripción llegan cada uno al buzón que le toca.",
      ],
      href: "/portfolio/club-voleibol-oviedo",
      link: "Ver el trabajo del Club Voleibol Oviedo",
    },
    faqs: [
      {
        q: "¿Tengo que cambiar de programas?",
        a: "Casi nunca. Trabajamos encima de lo que ya usas. Cambiar de sistema es la última opción.",
      },
      {
        q: "¿Qué pasa si una conexión falla?",
        a: "El sistema avisa a una persona en vez de seguir como si nada. Un dato que no llega y nadie se entera es peor que copiarlo a mano.",
      },
      COST_FAQ,
      {
        q: "¿De quién es lo que construís?",
        a: "Tuyo. El código queda en tu repositorio, documentado, y puede seguir con él quien tú quieras.",
      },
    ],
    ctaTitle: "Cuéntanos qué programas no se hablan",
  },
  {
    slug: "paneles-de-control",
    code: "S-03",
    name: "Paneles de control",
    title: "Paneles de control y cuadros de mando a medida",
    description:
      "Un panel con los números que usas para decidir, al día y sin montar el Excel cada lunes. Cuadros de mando a medida para empresas, desde Gijón.",
    h1: "Paneles de control a medida para tu empresa",
    intro:
      "Un sitio donde mirar cómo va el negocio hoy, no el mes pasado. Con los números que de verdad usas para decidir y sin que nadie tenga que montarlos.",
    itemsTitle: "Qué lleva un panel que se usa",
    itemsIntro:
      "Un panel con cuarenta gráficas no lo abre nadie. Empezamos por las preguntas que te haces cada semana y ponemos solo lo que las contesta.",
    items: [
      {
        title: "Los números de siempre, solos",
        text: "Los que hoy alguien saca a mano de varios Excel. Mismos criterios, misma cuenta, pero hechos cuando abres la página.",
      },
      {
        title: "Alertas",
        text: "Si algo se sale de lo normal, te llega un aviso. No hace falta acordarse de mirar el panel para enterarse de que hay un problema.",
      },
      {
        title: "Cada uno ve lo suyo",
        text: "Dirección no necesita lo mismo que quien lleva los pedidos. Cada persona entra y ve la parte con la que trabaja.",
      },
      {
        title: "Exportables",
        text: "Cuando hay que mandar los datos a la gestoría o a un socio, se descargan ya ordenados. El panel no te encierra los datos.",
      },
    ],
    fitTitle: "Antes del panel, los datos",
    fit: [
      "Un panel bonito con datos malos engaña más que un Excel. Por eso lo primero es ver de dónde sale cada número y quién lo escribe.",
      "A veces ahí aparece el trabajo de verdad: dos programas que no se hablan o un dato que se apunta de tres maneras. Se arregla eso y el panel sale casi solo.",
    ],
    example: {
      title: "Un ejemplo: VBStats",
      text: [
        "VBStats registra cada acción de un partido de voleibol desde el móvil. Al terminar, el entrenador tiene el balance de cada jugador y la evolución del equipo sin hacer una sola cuenta.",
        "La idea es la misma en una empresa: apuntar una vez, donde se trabaja, y que el resumen esté hecho.",
      ],
      href: "/portfolio/vbstats",
      link: "Ver el trabajo de VBStats",
    },
    faqs: [
      {
        q: "¿No me vale con un Excel?",
        a: "Muchas veces sí, y te lo diremos. El panel compensa cuando montar el Excel lleva horas, lo tocan varias personas o llega tarde para decidir.",
      },
      {
        q: "¿De dónde salen los datos?",
        a: "De los programas que ya usas: gestión, CRM, tienda, hojas de cálculo. Conectarlos es parte del trabajo.",
      },
      COST_FAQ,
      {
        q: "¿Se puede ver desde el móvil?",
        a: "Sí. Se abre en el navegador, en el ordenador y en el móvil, sin instalar nada.",
      },
    ],
    ctaTitle: "Cuéntanos qué número te gustaría tener a mano",
  },
  {
    slug: "aplicaciones-a-medida",
    code: "S-04",
    name: "Aplicaciones a medida",
    title: "Desarrollo de aplicaciones a medida en Asturias",
    description:
      "Aplicaciones móviles y web a medida cuando no existe la herramienta que necesitas. En producción y con mantenimiento. Estudio en Gijón, Asturias.",
    h1: "Desarrollo de aplicaciones a medida en Asturias",
    intro:
      "Cuando no existe la herramienta que necesitas, la construimos. Móvil y web, en producción, con mantenimiento y con el código a tu nombre.",
    itemsTitle: "Qué construimos",
    itemsIntro:
      "Aplicaciones para un trabajo concreto, que usa gente que no tiene por qué saber de ordenadores.",
    items: [
      {
        title: "Aplicaciones móviles",
        text: "Para Android y iPhone, hechas con React Native: una sola base de código para los dos, así que mantenerla cuesta menos.",
      },
      {
        title: "Aplicaciones web",
        text: "Se abren en el navegador y no hay que instalar nada. Es lo que mejor encaja para el trabajo de oficina y las áreas de cliente.",
      },
      {
        title: "Herramientas internas",
        text: "Eso que hoy se lleva en un Excel que solo entiende una persona: turnos, repartos, incidencias, existencias.",
      },
      {
        title: "Webs que trabajan",
        text: "Con datos que se actualizan solos, formularios que llegan a quien toca y un panel para que la lleves tú.",
      },
    ],
    fitTitle: "Cuándo no hacerla",
    fit: [
      "Si ya hay un programa que hace bien lo que necesitas, cómpralo. Sale más barato que construirlo y te lo decimos en la primera llamada.",
      "A medida compensa cuando llevas tiempo adaptando tu forma de trabajar al programa, cuando pagas tres herramientas para usar un trozo de cada una, o cuando lo que haces no lo hace nadie más.",
    ],
    example: {
      title: "Un ejemplo: AlignMe",
      text: [
        "AlignMe lleva al móvil las hojas de rotación de voleibol. Al cerrar la alineación genera un QR y el equipo contrario la importa con escanearlo, sin papel y sin errores al copiarla.",
        "La han adoptado la Federación de Voleibol del Principado de Asturias y la de Illes Balears.",
      ],
      href: "/portfolio/alignme",
      link: "Ver el trabajo de AlignMe",
    },
    faqs: [
      COST_FAQ,
      {
        q: "¿La aplicación es mía?",
        a: "Sí. El código queda en tu repositorio, documentado, sin licencias nuestras. Si mañana quieres que la lleve otro equipo, puede hacerlo.",
      },
      {
        q: "¿Y después de publicarla?",
        a: "Nos encargamos del mantenimiento: ajustes, actualizaciones de Android y iPhone y lo que vaya cambiando en tu forma de trabajar.",
      },
      {
        q: "¿Puedo empezar por algo pequeño?",
        a: "Es lo que recomendamos. Una primera versión que resuelva el problema principal, en uso con tu equipo, y a partir de ahí se decide qué falta con datos y no con suposiciones.",
      },
    ],
    ctaTitle: "Cuéntanos qué herramienta te falta",
  },
];

export const AUTOMATION = { slug: "automatizacion-de-procesos", name: "Automatización de procesos" };

/** Todas las páginas de servicio, en el orden de la portada. */
export const serviceLinks = [AUTOMATION, ...services.map(({ slug, name }) => ({ slug, name }))];

export function getService(slug: string): ServicePageData | undefined {
  return services.find((s) => s.slug === slug);
}
