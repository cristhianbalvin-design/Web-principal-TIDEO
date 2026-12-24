import { SectionHeader } from "@/components/site/SectionHeader";
import { Section, PrimaryCta } from "@/components/excel-app-ia/shared";
import { COURSE } from "@/content/powerbi-mantenimiento";
import { waProps } from "./whatsapp";
import instructorPhoto from "@/assets/instructor-cristhian-balvin.jpg";
import {
  CalendarDays,
  Clock,
  MapPin,
  Monitor,
  Wallet,
  Tags,
  CalendarX2,
  Gauge,
  Copy,
  ClipboardList,
  FileWarning,
  Activity,
  Timer,
  Wrench,
  AlertTriangle,
  ListChecks,
  BarChart3,
  CircleDollarSign,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { DashboardPreview } from "./Dashboard";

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
  [
    "¿Entregan certificado?",
    `Sí. Al culminar el curso recibes un ${COURSE.certificate.replace(/^Certificado/, "certificado")}.`,
  ],
];
const indicatorIcons = [
  Activity,
  Timer,
  Wrench,
  AlertTriangle,
  ListChecks,
  ClipboardList,
  BarChart3,
  CircleDollarSign,
];
const problems = [
  {
    icon: Tags,
    title: "Códigos inconsistentes",
    detail: "Fragmentan el historial y ocultan los equipos críticos.",
  },
  {
    icon: CalendarX2,
    title: "Fechas incorrectas",
    detail: "Alteran las tendencias y el cumplimiento preventivo.",
  },
  {
    icon: Gauge,
    title: "Horómetros erróneos",
    detail: "Distorsionan el MTBF y el costo por hora máquina.",
  },
  {
    icon: Copy,
    title: "Registros duplicados",
    detail: "Inflan el número de fallas y los costos registrados.",
  },
  {
    icon: ClipboardList,
    title: "OT incompletas",
    detail: "Ocultan trabajo pendiente y afectan el cálculo del backlog.",
  },
  {
    icon: FileWarning,
    title: "Costos como texto",
    detail: "Impiden sumar correctamente el costo de mantenimiento.",
  },
];
export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/3 -z-10 h-[30rem] w-[42rem] max-w-full rounded-full bg-academy/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-amber/10 blur-[100px]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-academy">
            {COURSE.name}
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-5xl">
            ¿Qué equipos están afectando más la disponibilidad y el costo de mantenimiento de tu
            flota?
          </h1>
          <p className="mt-6 text-xl font-medium leading-snug sm:text-2xl">
            {COURSE.promise.start} <span className="text-academy">{COURSE.promise.end}</span>
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Construye un dashboard de mantenimiento con Power BI e IA, desde un primer tablero
            manual hasta una vista gerencial.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2 text-sm text-foreground/90">
            {[
              { icon: CalendarDays, label: COURSE.dates },
              { icon: Clock, label: COURSE.schedule },
              { icon: Monitor, label: COURSE.mode },
              { icon: MapPin, label: COURSE.venue ?? "Sede por confirmar" },
              { icon: Wallet, label: `S/ ${COURSE.price} por persona` },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2"
              >
                <Icon aria-hidden className="h-4 w-4 shrink-0 text-academy" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <PrimaryCta>
              Quiero inscribirme <ArrowRight className="h-4 w-4" />
            </PrimaryCta>
            <a
              {...waProps("pregunta-proyecto")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-academy underline underline-offset-4"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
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
        {problems.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="rounded-2xl border border-hairline bg-surface/40 p-6">
            <Icon aria-hidden className="h-5 w-5 text-academy" />
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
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
      <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {indicators.map(([k, v], index) => {
          const Icon = indicatorIcons[index];
          return (
            <div key={k} className="rounded-xl border border-hairline p-5">
              <Icon aria-hidden className="mb-4 h-5 w-5 text-academy" />
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{v}</dd>
            </div>
          );
        })}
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
          <article
            key={day.title}
            className="rounded-2xl border border-hairline bg-surface/30 p-6 sm:p-8"
          >
            <h3 className="text-xl font-semibold">{day.title}</h3>
            <p className="mt-2 text-sm text-academy">{day.method}</p>
            <ul className="mt-7">
              {day.blocks.map(([time, title]) => (
                <li
                  key={time}
                  className="grid grid-cols-[6.3rem_minmax(0,1fr)] gap-3 border-l border-academy/30 pb-6 pl-4 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)]"
                >
                  <strong className="text-xs font-mono text-academy">{time}</strong>
                  <span className="text-sm leading-relaxed">{title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-xl border border-academy/25 bg-academy/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-academy">
                Entregable del día
              </p>
              <p className="mt-2 text-sm leading-relaxed">{day.outcome}</p>
            </div>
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
          <p className="mt-4 text-sm font-medium text-academy">{COURSE.certificate}</p>
        </div>
      </div>
    </Section>
  );
}

export function Pricing() {
  return (
    <Section className="border-t border-hairline">
      <SectionHeader eyebrow="Inversión" title="Una experiencia práctica para tu flota" />
      <div className="mt-10 grid gap-8 rounded-3xl border border-academy/30 bg-surface/40 p-7 shadow-2xl shadow-black/30 md:grid-cols-2 md:items-center sm:p-10">
        <div>
          <p className="text-sm text-muted-foreground">Inversión por persona</p>
          <p className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            S/ {COURSE.price}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-academy" /> {COURSE.hours} horas
              presenciales en 2 días
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-academy" /> Proyecto final: tablero de
              0 a 100, 100% con IA
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-academy" /> {COURSE.certificate}
            </li>
          </ul>
        </div>
        <div className="space-y-5">
          <PrimaryCta>
            Quiero inscribirme <ArrowRight className="h-4 w-4" />
          </PrimaryCta>
          <p className="text-sm leading-relaxed text-muted-foreground">
            ¿Vienen varios de tu empresa? Escríbenos para coordinar la inscripción.
          </p>
          <a
            {...waProps("pregunta-proyecto")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-academy hover:underline"
          >
            Consultar inscripción de empresa <ArrowRight className="h-4 w-4" />
          </a>
        </div>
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
