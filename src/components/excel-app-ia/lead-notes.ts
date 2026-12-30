import { WORKSHOP, excelUsersLabel, type ExcelUsers } from "@/content/excel-app-ia";

export interface ExcelAppFormState {
  nombre: string;
  correo: string;
  whatsapp: string;
  ocupacion: string;
  problema: string;
  personas: ExcelUsers | "";
  acepta_datos: boolean;
  acepta_comercial: boolean;
}

/** Notas que llegan al CRM: todo lo que el formulario pregunta y no tiene campo propio. */
export function buildLeadNotes(f: ExcelAppFormState): string {
  return [
    WORKSHOP.name,
    `Proceso a convertir en app: ${f.problema.trim()}`,
    `Personas que usan el Excel: ${excelUsersLabel(f.personas)}`,
    `Acepta comunicaciones comerciales: ${f.acepta_comercial ? "Sí" : "No"}`,
    "Origen: app-ia.tideo.tech",
  ].join(" | ");
}
