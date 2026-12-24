import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Section } from "@/components/excel-app-ia/shared";
import { coursesForCatalog } from "@/content/powerbi-mantenimiento";
import { FamilyNav } from "@/components/powerbi-mantenimiento/FamilyNav";

export const Route = createFileRoute("/powerbi/")({
  component: Catalog,
  head: () => ({
    meta: [
      { title: "Cursos de Power BI con IA | TIDEO Academy" },
      { name: "description", content: "Explora los cursos de Power BI con IA de TIDEO Academy." },
      { property: "og:url", content: "https://powerbi-ia.tideo.tech/" },
    ],
    links: [{ rel: "canonical", href: "https://powerbi-ia.tideo.tech/" }],
  }),
});

function Catalog() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const courses = coursesForCatalog(today);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <FamilyNav catalog />
      <main>
        <Section className="pt-36 md:pt-40">
          <div>
            <SectionHeader
              eyebrow="Formación aplicada"
              title="Cursos de Power BI con IA"
              description="Elige el camino que mejor se adapte a tu experiencia y a los retos de tu trabajo."
            />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <article
                key={course.path}
                className="flex h-full flex-col rounded-3xl border border-academy/30 bg-surface/40 p-7 sm:p-10"
              >
                <p className="text-sm font-semibold text-academy">{course.status}</p>
                <h2 className="mt-4 text-2xl font-semibold">{course.name}</h2>
                {course.detail && <p className="mt-4 text-muted-foreground">{course.detail}</p>}
                <p className="mt-5 text-sm text-muted-foreground">{course.audience}</p>
                <a
                  className="mt-auto inline-flex self-start pt-8 font-semibold text-academy hover:underline"
                  href={`/powerbi/${course.path}${course.path === "agentica" ? "#inscripcion" : ""}`}
                >
                  {course.path === "agentica" ? "Unirme a la lista de espera" : "Conocer el curso"}{" "}
                  →
                </a>
              </article>
            ))}
          </div>
        </Section>
        <Section className="border-t border-hairline">
          <SectionHeader eyebrow="Elige tu ruta" title="¿Cuál es para ti?" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Mantenimiento",
                path: "mantenimiento",
                rows: [
                  [
                    "Punto de partida",
                    "Un primer tablero hecho a mano, sin experiencia previa obligatoria.",
                  ],
                  ["Formato", "Presencial, en dos días."],
                  ["Público", "Personal vinculado al mantenimiento de maquinaria pesada."],
                ],
              },
              {
                title: "IA Agéntica",
                path: "agentica",
                rows: [
                  ["Punto de partida", "Experiencia previa en Power BI o Excel avanzado."],
                  ["Formato", "Virtual en vivo, en cuatro sesiones de tres horas."],
                  ["Público", "Personas que ya manejan Power BI o Excel avanzado."],
                ],
              },
            ].map((course) => (
              <article
                key={course.path}
                className="rounded-2xl border border-hairline bg-surface/30 p-6 sm:p-8"
              >
                <h3 className="text-xl font-semibold text-academy">{course.title}</h3>
                <dl className="mt-5 space-y-5">
                  {course.rows.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={`/powerbi/${course.path}`}
                  className="mt-6 inline-block text-sm font-semibold text-academy hover:underline"
                >
                  Ver curso →
                </a>
              </article>
            ))}
          </div>
        </Section>
      </main>
      <Footer variant="subdomain" />
    </div>
  );
}
