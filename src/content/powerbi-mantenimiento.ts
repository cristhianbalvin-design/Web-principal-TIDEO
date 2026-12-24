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
  promise: {
    start: "El primer día construyes tu tablero a mano.",
    end: "El último día lo haces de 0 a 100, 100% con IA.",
  },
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
      title: "Día 2 · Tu tablero de 0 a 100, 100% con IA",
      method: "Asistente avanzado → coworker → operador",
      blocks: [
        ["9:00–10:30", "KPIs y DAX con IA, validados con cálculo manual"],
        ["10:45–12:45", "Dashboard de mantenimiento: tendencias, ranking, Pareto y storytelling"],
        [
          "13:45–15:15",
          "Reto final 0 a 100: datos, modelo y medidas con IA, trabajando con PBIP y una demostración guiada de agentes y MCP",
        ],
        [
          "15:30–16:30",
          "Reto final 0 a 100: tablero, auditoría y presentación. Tú diriges y validas; la IA construye",
        ],
      ],
      outcome:
        "Dashboard integral de flota construido de 0 a 100 con IA, validado por ti y listo para presentar.",
    },
  ],
} as const;

export const COURSES = [
  {
    name: COURSE.name,
    path: "mantenimiento",
    status: "Inscripciones abiertas",
    detail: `${COURSE.dates} · ${COURSE.mode} · S/ ${COURSE.price}`,
    audience:
      "Para personal de mantenimiento: empiezas con un tablero hecho a mano y terminas haciéndolo de 0 a 100, 100% con IA.",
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
