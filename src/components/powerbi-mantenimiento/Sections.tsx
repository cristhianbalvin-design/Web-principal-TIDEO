import { SectionHeader } from "@/components/site/SectionHeader";
import { Section, PrimaryCta } from "@/components/excel-app-ia/shared";
import { COURSE } from "@/content/powerbi-mantenimiento";
import { waProps } from "./whatsapp";
import instructorPhoto from "@/assets/instructor-cristhian-balvin.jpg";

const indicators = [
  [
    "Disponibilidad mecánica",
    "Tiempo disponible de los equipos dividido entre el tiempo programado.",
  ],
  [
    "MTBF",
    "Tiempo operativo entre fallas dividido entre el número de fallas, para el periodo y alcance definidos.",
  ],
  ["MTTR", "Tiempo total de reparación dividido entre el número de reparaciones."],
  ["Número de fallas", "Conteo de eventos de falla registrados en el periodo."],
  [
    "Cumplimiento preventivo",
    "Órdenes preventivas ejecutadas dentro del plazo sobre las programadas.",
  ],
  ["Backlog", "Trabajo de mantenimiento pendiente, expresado por ejemplo en horas estimadas."],
  [
    "Preventivo vs. correctivo",
    "Distribución del trabajo de mantenimiento por tipo, usando una misma unidad de medida.",
  ],
  [
    "Costo por hora máquina",
    "Costo de mantenimiento dividido entre las horas de operación de los equipos.",
  ],
];
const faq = [
  [
    "¿Necesito saber Power BI?",
    "No se exige experiencia; partimos de un primer tablero hecho a mano.",
  ],
  ["¿Sirve una Mac?", "Se requiere Windows con Power BI Desktop instalado y probado."],
  ["¿Puede inscribirme mi empresa?", "Sí, aceptamos inscripciones de personas y empresas."],
  ["¿Usaré datos de mi empresa?", "El curso utiliza una empresa ficticia y su carpeta de caso."],
  ["¿Dónde es?", "Sede por confirmar; se avisará a los inscritos."],
];
export function Hero() {
  return (
    <Section>
      <p className="text-sm font-semibold uppercase tracking-widest text-academy">{COURSE.name}</p>
      <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        ¿Qué equipos están afectando más la disponibilidad y el costo de mantenimiento de tu flota?
      </h1>
      <p className="mt-7 text-lg text-muted-foreground">
        Construye un dashboard de mantenimiento con Power BI e IA, desde un primer tablero manual
        hasta una vista gerencial.
      </p>
      <p className="mt-5 font-medium">
        {COURSE.dates} · {COURSE.mode} · S/ {COURSE.price} por persona
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {COURSE.schedule} · {COURSE.venue ?? "Sede por confirmar"}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <PrimaryCta>Quiero inscribirme</PrimaryCta>
        <a
          {...waProps("pregunta-proyecto")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-academy underline"
        >
          Consultar por WhatsApp
        </a>
      </div>
    </Section>
  );
}

export function Problem() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader
        eyebrow="El problema"
        title="Un buen análisis empieza por datos confiables"
        description="Los registros de mantenimiento suelen necesitar revisión antes de construir indicadores."
      />
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          "Códigos inconsistentes",
          "Fechas incorrectas",
          "Horómetros erróneos",
          "Registros duplicados",
          "OT incompletas",
          "Costos como texto",
        ].map((x) => (
          <div key={x} className="rounded-xl border border-hairline bg-surface/40 p-5">
            {x}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Indicators() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader eyebrow="Indicadores" title="Mide lo que importa" />
      <dl className="mt-10 grid gap-4 md:grid-cols-2">
        {indicators.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-hairline p-5">
            <dt className="font-semibold">{k}</dt>
            <dd className="mt-2 text-sm text-muted-foreground">{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Program() {
  return (
    <Section id="programa" className="border-t border-hairline">
      <SectionHeader
        eyebrow="Programa"
        title="Dos días, del dato al tablero"
        description={`${COURSE.hours} horas de clase: 6 por día, más almuerzo y dos pausas.`}
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {COURSE.days.map((day) => (
          <article key={day.title} className="rounded-2xl border border-hairline p-6">
            <h3 className="text-xl font-semibold">{day.title}</h3>
            <p className="mt-2 text-sm text-academy">{day.method}</p>
            <ul className="mt-5 space-y-4">
              {day.blocks.map(([time, title]) => (
                <li key={time}>
                  <strong className="text-academy">{time}</strong> · {title}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">Cierre: {day.outcome}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{COURSE.breaks}</p>
    </Section>
  );
}

export function Audience() {
  return (
    <Section className="border-t border-hairline">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">¿Para quién es?</h2>
          <p className="mt-4 text-muted-foreground">
            Supervisores, planificadores, analistas, jefes y personal vinculado al mantenimiento de
            maquinaria pesada. Aceptamos personas y empresas.
          </p>
          <p className="mt-4 text-muted-foreground">
            Herramientas: Power BI Desktop, ChatGPT, Claude y Gemini.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Qué traer</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Laptop con Windows y Power BI Desktop instalado y probado.</li>
            <li>Cuentas activas en ChatGPT, Claude y Gemini.</li>
            <li>Carpeta del caso descargada.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Instructor() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader eyebrow="Docente" title="Aprende con Cristhian Balvin" />
      <div className="mt-10 grid items-center gap-8 md:grid-cols-[220px_1fr]">
        <img
          src={instructorPhoto}
          alt="Cristhian Balvin"
          className="w-full max-w-[220px] rounded-2xl"
          loading="lazy"
        />
        <div>
          <p className="text-academy">
            Fundador de TIDEO · Especialista en Business Intelligence e IA
          </p>
          <p className="mt-4 text-muted-foreground">
            Consultor y formador en analítica de datos, Business Intelligence y arquitectura de
            soluciones digitales. Con más de 10 años de experiencia transformando operaciones
            complejas en dashboards interactivos y modelos de decisión, lidera la integración de
            agentes y modelos de IA en flujos reales de trabajo en TIDEO.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Pricing() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader
        eyebrow="Inversión"
        title={`S/ ${COURSE.price} por persona`}
        description="¿Vienen varios de tu empresa? Escríbenos para coordinar la inscripción."
      />
      <div className="mt-7">
        <PrimaryCta>Ir a inscripción</PrimaryCta>
      </div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader eyebrow="Preguntas frecuentes" title="Antes de inscribirte" />
      <div className="mt-10 space-y-3">
        {faq.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-hairline p-5">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-3 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
