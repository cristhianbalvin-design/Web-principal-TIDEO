import { describe, expect, it } from "vitest";
import { buildLeadNotes, type FormState } from "../src/components/powerbi-mantenimiento/lead-notes";
import { COURSE, COURSES, coursesForCatalog } from "../src/content/powerbi-mantenimiento";

const form: FormState = {
  nombre: "Ana",
  correo: "ana@example.com",
  whatsapp: "999",
  cargo: "Analista",
  empresa: "Empresa",
  flota: "11-30",
  paga: "Mi empresa",
  participantes: "3",
  experiencia: "Ninguna",
  acepta_datos: true,
  acepta_comercial: false,
};
describe("curso de mantenimiento", () => {
  it("conserva en notas los datos adicionales y consentimientos", () => {
    expect(buildLeadNotes(form)).toContain("Tamaño de flota: 11-30");
    expect(buildLeadNotes(form)).toContain("Quién paga: Mi empresa");
    expect(buildLeadNotes(form)).toContain("Participantes: 3");
    expect(buildLeadNotes(form)).toContain("Experiencia en Power BI: Ninguna");
    expect(buildLeadNotes(form)).toContain("Privacidad: Sí");
    expect(buildLeadNotes(form)).toContain("Comunicaciones comerciales: No");
    expect(buildLeadNotes({ ...form, paga: "Yo" })).not.toContain("Participantes:");
  });
  it("no publica fechas pasadas al cierre de esta edición del catálogo", () => {
    for (const date of ["2026-12-23", "2027-01-16", "2027-01-17", "2030-01-01"]) {
      for (const course of coursesForCatalog(date))
        if (course.startDate) expect(COURSE.endDate >= date).toBe(true);
    }
    expect(coursesForCatalog("2027-01-17")[0]).toMatchObject({
      startDate: null,
      detail: "",
      status: "Próximas fechas por anunciar",
    });
    expect(COURSES.find((c) => c.path === "agentica")?.startDate).toBeNull();
    expect(COURSE.venue).toBeNull();
  });
});
