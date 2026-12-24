import { ArrowRight, Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";

const includes = [
  "12 horas de formación práctica en vivo (4 sesiones de 3 horas)",
  "Biblioteca exclusiva de prompts C.I.A. verificados",
  "Archivos PBIX maestros, datasets reales y plantillas DAX",
  "Acceso de por vida a grabaciones en alta definición",
  "Revisión y feedback personalizado del proyecto final",
  "Certificado de finalización oficial por TIDEO Academy",
];

export function PowerBiPricingDates() {
  return (
    <section id="inversion" className="relative scroll-mt-20 py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[36rem] w-[44rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-academy/10 blur-[150px]"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          align="center"
          eyebrow="Próxima edición"
          title={
            <>
              Una metodología para{" "}
              <span className="font-serif-italic text-academy">construir con IA</span>.
            </>
          }
          description="Una edición intensiva en vivo para profesionales que ya usan Power BI y buscan incorporar IA a su trabajo analítico."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-academy/30 bg-surface/50 p-8 shadow-2xl backdrop-blur-xl sm:p-12">
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-academy/30 bg-academy/15 px-3.5 py-1.5 text-xs font-semibold text-academy">
              <Sparkles className="h-4 w-4" /> Próximas fechas por anunciar
            </div>
            <h3 className="mt-7 text-2xl font-semibold">Lo que incluye el programa</h3>
            <ul className="mt-6 space-y-4 text-sm text-foreground/90">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-academy" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#inscripcion"
              className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-full bg-academy px-7 py-4 text-sm font-semibold text-background hover:bg-academy/90"
            >
              Unirme a la lista de espera <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="rounded-3xl border border-hairline bg-surface/30 p-8 sm:p-12">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-academy">
              <Calendar className="h-4 w-4" /> Fechas y formato
            </div>
            <h3 className="mt-6 text-3xl font-semibold">Próximas fechas por anunciar</h3>
            <p className="mt-5 flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0 text-academy" /> 12 horas en vivo · 4 sesiones de 3
              horas
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Únete a la lista de espera y te avisaremos cuando se anuncien las fechas de la próxima
              edición.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
