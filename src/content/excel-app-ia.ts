/**
 * Contenido de la landing app-ia.tideo.tech: taller 1 a 1 "De Excel a tu propia app con IA".
 *
 * Reemplaza (30-dic-2026) a la página de la 2.ª edición grupal del curso, que cerró el
 * 13-dic-2026; esa versión queda en el historial de git por si se abre otro grupo.
 *
 * Editar el copy aquí, no en los componentes.
 */

export const WORKSHOP = {
  name: "Taller 1 a 1: de Excel a tu propia app con IA",
  shortName: "Taller 1 a 1",
  workHours: 5,
  consultingHours: 1,
  price: 600,
  installments: 2,
  installment: 300,
  currency: "PEN",
} as const;

export const formatPEN = (n: number) => `S/ ${n.toLocaleString("es-PE")}`;

export const SEO = {
  title: "Convierte tu Excel en tu propia app, 1 a 1 | TIDEO",
  description:
    "Taller 1 a 1: en 5 horas armamos juntos una app con los datos de tu trabajo, más 1 hora de consultoría. Sin saber programar. S/ 600 en dos pagos. Tú eliges el día y la hora.",
  ogTitle: "Convierte tu Excel en tu propia app, 1 a 1 | TIDEO",
  ogDescription:
    "En 5 horas armamos juntos una app con los datos de tu trabajo. Cuéntame qué Excel te quita más tiempo.",
} as const;

/** Mensaje de los botones de WhatsApp: la persona llega con su caso contado. */
export const WHATSAPP_MESSAGE = [
  "Hola, Cristhian. Quiero convertir un Excel en app.",
  "Lo uso para: ___",
  "Lo llenan ___ personas.",
  "Lo que más tiempo me quita es: ___",
].join("\n");

/** Mensaje para quien ya llenó el formulario: su caso va escrito. */
export function caseMessage(problem: string, users: string): string {
  return [
    "Hola, Cristhian. Acabo de llenar el formulario de tu página.",
    `Quiero convertir en app: ${problem.trim()}`,
    `Lo usan: ${users}`,
  ].join("\n");
}

/* ───────────────────────── El problema ───────────────────────── */

export const PAINS = [
  "La información está repartida entre varios Excel y nadie sabe cuál es la versión buena.",
  "Tu equipo copia datos de un archivo a otro para saber cómo va una solicitud.",
  "Solo una persona entiende el archivo, y cuando falta, el trabajo se detiene.",
] as const;

/* ───────────────────────── Cómo funciona ───────────────────────── */

export const STEPS = [
  {
    title: "Cuéntame tu Excel",
    text: "Me dices para qué lo usas, quién lo llena y qué parte te quita más tiempo. Con eso te digo qué app se puede armar en el taller.",
  },
  {
    title: "Elige el día y la hora",
    text: "Reservas con S/ 300 y el taller se hace cuando a ti te acomoda.",
  },
  {
    title: "Armamos tu app en 5 horas",
    text: "Trabajamos los dos, en vivo y por videollamada, con los datos de tu trabajo. Tú la construyes con ayuda de la IA y yo te acompaño en cada paso.",
  },
  {
    title: "Resuelve tus dudas en 1 hora más",
    text: "Tienes 1 hora de consultoría para revisar tu caso y decidir cómo sigues con tu app.",
  },
] as const;

/* ───────────────────────── Proyectos ───────────────────────── */

export const PROJECT_EXAMPLES = [
  {
    area: "Logística",
    title: "Control de inventarios",
    text: "Productos, entradas, salidas y aviso cuando algo está por agotarse.",
  },
  {
    area: "Mantenimiento",
    title: "Órdenes de trabajo",
    text: "Qué equipo falló, quién lo atiende y en qué estado está.",
  },
  {
    area: "Ventas",
    title: "Seguimiento de clientes",
    text: "Clientes, oportunidades y la próxima tarea de cada vendedor.",
  },
  {
    area: "Compras",
    title: "Solicitudes de compra",
    text: "Quién pidió, quién aprueba y cuánto falta para recibirlo.",
  },
  {
    area: "Finanzas",
    title: "Cuentas por cobrar",
    text: "Facturas pendientes, fechas de vencimiento y compromisos de pago.",
  },
  {
    area: "Calidad y seguridad",
    title: "Inspecciones",
    text: "Hallazgos, responsables y acciones por cerrar.",
  },
] as const;

/* ───────────────────────── Para quién ───────────────────────── */

export const AUDIENCE_YES = [
  "Llevas algo importante de tu trabajo en Excel y ya te queda corto.",
  "Eres jefe de área, supervisor, analista o dueño de un negocio y conoces bien tu proceso.",
  "Quieres hacer tu propia app y entenderla, para poder seguir mejorándola.",
] as const;

export const AUDIENCE_NO =
  "Si necesitas un sistema completo para toda la empresa, el taller no alcanza. Cuéntanos tu caso y vemos un proyecto a medida.";

/* ───────────────────────── Inversión ───────────────────────── */

export const INCLUDES = [
  "5 horas de trabajo 1 a 1 para armar tu app.",
  "1 hora de consultoría sobre tu caso.",
  "El día y la hora que elijas.",
  "Tu app hecha con los datos de tu trabajo.",
  "Boleta o factura.",
] as const;

export const NOT_INCLUDED =
  "Las conexiones con otros sistemas, como WhatsApp, no están incluidas. Tampoco los planes de pago de las herramientas que elijas usar.";

export const REQUIREMENTS = [
  "Una computadora con internet estable.",
  "El Excel que quieres convertir, o una copia con datos de ejemplo.",
  "Ganas de construir: no necesitas saber programar.",
] as const;

/* ───────────────────────── Preguntas ───────────────────────── */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "¿Cuánto cuesta y cómo se paga?",
    a: "Cuesta S/ 600, en dos pagos: S/ 300 al reservar y S/ 300 al iniciar. Te damos boleta o factura.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. Tú conoces el proceso y la IA escribe el código. Yo te acompaño para pedirle bien las cosas, revisar lo que hace y corregirlo.",
  },
  {
    q: "¿Cuándo se hace el taller?",
    a: "Tú propones el día y la hora, y lo confirmamos por WhatsApp.",
  },
  {
    q: "¿Qué tan completa queda la app en 5 horas?",
    a: "Depende de tu caso. Por eso primero me cuentas tu Excel y te digo qué se puede armar en ese tiempo, antes de que reserves.",
  },
  {
    q: "¿Puedo usar los datos de mi empresa?",
    a: "Sí, si tienes autorización para usarlos. Si prefieres, trabajamos con una copia del Excel con datos de ejemplo.",
  },
  {
    q: "¿Tengo que pagar algo más?",
    a: "El taller no incluye los planes de pago de las herramientas. Varias tienen un plan gratuito con límites. Antes de empezar te digo si tu caso necesita uno de pago.",
  },
  {
    q: "¿Se puede conectar con WhatsApp u otro sistema?",
    a: "Las conexiones con otros sistemas no están incluidas en el taller. Si tu caso las necesita, lo vemos aparte.",
  },
];

/* ───────────────────────── Formulario ───────────────────────── */

export const EXCEL_USERS = [
  { value: "solo_yo", label: "Solo yo" },
  { value: "2_a_5", label: "De 2 a 5 personas" },
  { value: "6_a_15", label: "De 6 a 15 personas" },
  { value: "mas_de_15", label: "Más de 15 personas" },
] as const;

export type ExcelUsers = (typeof EXCEL_USERS)[number]["value"];

export const excelUsersLabel = (v: ExcelUsers | "") =>
  EXCEL_USERS.find((o) => o.value === v)?.label ?? "Sin indicar";
