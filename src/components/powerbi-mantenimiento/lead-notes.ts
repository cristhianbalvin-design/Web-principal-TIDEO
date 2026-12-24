export interface FormState {
  nombre: string;
  correo: string;
  whatsapp: string;
  cargo: string;
  empresa: string;
  flota: string;
  paga: string;
  participantes: string;
  experiencia: string;
  acepta_datos: boolean;
  acepta_comercial: boolean;
}

export function buildLeadNotes(form: FormState): string {
  return [
    "Curso: Power BI con IA para Mantenimiento de Maquinaria Pesada",
    `Tamaño de flota: ${form.flota}`,
    `Quién paga: ${form.paga}`,
    ...(form.paga === "Mi empresa" ? [`Participantes: ${form.participantes}`] : []),
    `Experiencia en Power BI: ${form.experiencia}`,
    `Privacidad: ${form.acepta_datos ? "Sí" : "No"}`,
    `Comunicaciones comerciales: ${form.acepta_comercial ? "Sí" : "No"}`,
  ].join(" | ");
}
