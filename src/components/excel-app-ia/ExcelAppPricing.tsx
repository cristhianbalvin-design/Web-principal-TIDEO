import { Check, Info, Laptop } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { INCLUDES, NOT_INCLUDED, REQUIREMENTS, WORKSHOP, formatPEN } from "@/content/excel-app-ia";
import { Section, WhatsAppCta } from "./shared";

/** Inversión, qué incluye y qué se necesita. */
export function ExcelAppPricing() {
  return (
    <Section id="inversion" className="border-t border-hairline" width="max-w-5xl">
      <SectionHeader
        align="center"
        eyebrow="Inversión"
        title={
          <>
            Un solo precio, en <span className="font-serif-italic text-academy">dos pagos</span>
          </>
        }
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl border border-academy/40 bg-surface/50 p-8 shadow-2xl shadow-black/50">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-academy/20 blur-3xl"
          />
          <p className="text-xs font-mono uppercase tracking-widest text-academy">
            {WORKSHOP.shortName}
          </p>
          <p className="mt-4 text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
            {formatPEN(WORKSHOP.price)}
          </p>
          <ul className="mt-5 space-y-2 text-sm text-foreground/90">
            <li>
              <strong>{formatPEN(WORKSHOP.installment)}</strong> al reservar
            </li>
            <li>
              <strong>{formatPEN(WORKSHOP.installment)}</strong> al iniciar
            </li>
          </ul>
          <div className="mt-7">
            <WhatsAppCta button="precio">Cuéntame tu Excel</WhatsAppCta>
          </div>
          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            Primero vemos tu caso. Reservas cuando ya sabes qué app vamos a armar.
          </p>
        </div>

        <div className="lg:col-span-3 rounded-3xl border border-hairline bg-surface/30 p-8">
          <h3 className="font-semibold text-foreground">Incluye:</h3>
          <ul className="mt-5 space-y-3.5">
            {INCLUDES.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                <Check className="h-4 w-4 shrink-0 text-academy mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 border-t border-hairline pt-5 text-sm text-muted-foreground leading-relaxed">
            <Info className="h-4 w-4 shrink-0 mt-0.5" />
            {NOT_INCLUDED}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-hairline bg-background/60 p-8">
        <h3 className="flex items-center gap-2 font-semibold text-foreground">
          <Laptop className="h-5 w-5 text-academy" /> Qué necesitas
        </h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {REQUIREMENTS.map((r) => (
            <li key={r} className="flex gap-3 text-sm text-foreground/90 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-academy" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
