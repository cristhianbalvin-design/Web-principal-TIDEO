export const COURSE = {
  name: "Power BI con IA para Mantenimiento de Maquinaria Pesada",
  startDate: "2027-01-15",
  endDate: "2027-01-16",
  dates: "Viernes 15 y sábado 16 de enero de 2027",
  schedule: "9:00 a 16:30",
  breaks: "Pausas: 10:30 y 15:15. Almuerzo: 12:45–13:45.",
  hours: 12,
  price: 650,
  /** Campaña de tipo Curso en el ERP: sin ella, el lead entra en Servicios. Cambiar en cada edición. */
  erpCampaignId: "camp_2b90650b-2997-46f0-a3d5-49c99573d701",
  certificate: "Certificado de TIDEO Tech & Strategy",
  venue: null as string | null,
  mode: "Presencial",
  days: [
    {
      title: "Día 1 · De los datos al modelo",
      method: "Manual → asistente",
      blocks: [
        ["9:00–10:30", "Power BI aplicado al mantenimiento"],
        ["10:45–12:45", "Laboratorio manual: primer dashboard"],
        ["13:45–15:15", "Calidad y limpieza de datos con IA (Power Query y código M)"],
        ["15:30–16:30", "Modelo estrella de mantenimiento, auditado con IA"],
      ],
      outcome: "Primer dashboard hecho a mano y modelo limpio, relacionado y auditado.",
    },
    {
      title: "Día 2 · De los KPIs al dashboard gerencial",
      method: "Asistente avanzado → coworker → operador",
      blocks: [
        ["9:00–10:30", "KPIs y DAX con IA, validados con cálculo manual"],
        ["10:45–12:45", "Dashboard de mantenimiento: tendencias, ranking, Pareto y storytelling"],
        [
          "13:45–15:15",
          "IA como coworker y operador: PBIP, documentación y optimización de DAX; demostración guiada de agentes y MCP con supervisión humana",
        ],
        ["15:30–16:30", "Caso final y presentación"],
      ],
      outcome: "Dashboard integral de flota auditado con IA.",
    },
  ],
} as const;

export const COURSES = [
  {
    name: COURSE.name,
    path: "mantenimiento",
    status: "Inscripciones abiertas",
    detail: `${COURSE.dates} · ${COURSE.mode} · S/ ${COURSE.price}`,
    audience: "Personal de mantenimiento que quiere partir de un primer tablero hecho a mano.",
    startDate: COURSE.startDate,
  },
  {
    name: "Power BI + IA Agéntica",
    path: "agentica",
    status: "Próximas fechas por anunciar",
    detail: "",
    audience: "Para quien ya maneja Power BI o Excel avanzado.",
    startDate: null,
  },
] as const;

/** La URL se conserva para la siguiente edición, sin anunciar una fecha ya finalizada. */
export function coursesForCatalog(today: string) {
  return COURSES.map((course) =>
    course.path === "mantenimiento" && today > COURSE.endDate
      ? { ...course, status: "Próximas fechas por anunciar", detail: "", startDate: null }
      : course,
  );
}
