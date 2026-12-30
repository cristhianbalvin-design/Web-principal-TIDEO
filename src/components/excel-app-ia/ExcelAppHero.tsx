import { CalendarDays, Clock, MessagesSquare, UserCheck } from "lucide-react";
import { WORKSHOP, formatPEN } from "@/content/excel-app-ia";
import { ExcelToApp } from "./mockups/ExcelToApp";
import { WhatsAppCta } from "./shared";

const facts = [
  { icon: Clock, label: "5 horas para armar tu app" },
  { icon: MessagesSquare, label: "1 hora de consultoría" },
  { icon: CalendarDays, label: "Tú eliges el día y la hora" },
  { icon: UserCheck, label: "Sin saber programar" },
];

export function ExcelAppHero() {
  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[30rem] rounded-full bg-academy/15 blur-[120px] -z-10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full bg-amber/10 blur-[100px] -z-10"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-academy/30 bg-academy/10 backdrop-blur-md shadow-[0_0_20px_-4px_rgba(249,115,22,0.3)]">
            <span className="flex h-2 w-2 rounded-full bg-academy animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-academy">
              {WORKSHOP.shortName}
            </span>
          </div>

          <h1 className="mt-7 text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-[1.08] text-gradient text-balance">
            Convierte tu Excel en tu{" "}
            <span className="font-serif-italic text-academy">propia app</span>, 1 a 1
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-foreground/90 leading-relaxed max-w-3xl mx-auto">
            En 5 horas armamos juntos una app con los datos de tu trabajo. Después tienes 1 hora de
            consultoría para resolver tus dudas. No necesitas saber programar.
          </p>

          <p className="mt-7 text-sm text-muted-foreground">
            <strong className="text-3xl font-semibold text-foreground align-middle">
              {formatPEN(WORKSHOP.price)}
            </strong>{" "}
            en dos pagos de {formatPEN(WORKSHOP.installment)}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppCta button="hero">Cuéntame tu Excel</WhatsAppCta>
            <a
              href="#como-funciona"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-surface/40 px-7 py-4 text-base font-medium text-foreground hover:bg-surface/80 transition-colors"
            >
              Ver cómo funciona
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs md:text-sm text-muted-foreground">
            {facts.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface/60 border border-hairline"
              >
                <Icon className="w-3.5 h-3.5 text-academy" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 md:mt-20 max-w-6xl mx-auto">
          <ExcelToApp />
        </div>
      </div>
    </section>
  );
}
