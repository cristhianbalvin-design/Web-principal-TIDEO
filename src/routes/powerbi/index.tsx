import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Section } from "@/components/excel-app-ia/shared";
import { coursesForCatalog } from "@/content/powerbi-mantenimiento";

export const Route = createFileRoute("/powerbi/")({
  component: Catalog,
  head: () => ({
    meta: [
      { title: "Cursos de Power BI con IA | TIDEO Academy" },
      { name: "description", content: "Explora los cursos de Power BI con IA de TIDEO Academy." },
      { property: "og:url", content: "https://powerbi.tideo.tech/" },
    ],
    links: [{ rel: "canonical", href: "https://powerbi.tideo.tech/" }],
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
      <main>
        <Section>
          <a href="https://www.tideo.tech/" className="text-sm text-academy">
            TIDEO Academy
          </a>
          <div className="mt-12">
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
                className="rounded-3xl border border-academy/30 bg-surface/40 p-7 sm:p-10"
              >
                <p className="text-sm font-semibold text-academy">{course.status}</p>
                <h2 className="mt-4 text-2xl font-semibold">{course.name}</h2>
                {course.detail && <p className="mt-4 text-muted-foreground">{course.detail}</p>}
                <p className="mt-5 text-sm text-muted-foreground">{course.audience}</p>
                <a
                  className="mt-8 inline-block font-semibold text-academy hover:underline"
                  href={`/powerbi/${course.path}`}
                >
                  Conocer el curso →
                </a>
              </article>
            ))}
          </div>
        </Section>
        <Section className="border-t border-hairline">
          <SectionHeader
            eyebrow="Elige tu ruta"
            title="¿Cuál es para ti?"
            description="Mantenimiento comienza con un primer tablero manual y está dirigido al personal de mantenimiento. IA Agéntica está pensado para quien ya maneja Power BI o Excel avanzado."
          />
        </Section>
      </main>
      <Footer variant="subdomain" />
    </div>
  );
}
