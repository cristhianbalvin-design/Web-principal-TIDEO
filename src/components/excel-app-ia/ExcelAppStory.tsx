import { FileSpreadsheet, Repeat, UserX } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { PAINS, STEPS } from "@/content/excel-app-ia";
import { Section, WhatsAppCta } from "./shared";

const icons = [FileSpreadsheet, Repeat, UserX];

/** El problema y cómo funciona el taller. */
export function ExcelAppStory() {
  return (
    <>
      <Section id="problema" className="border-t border-hairline">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            eyebrow="¿Te suena familiar?"
            title={
              <>
                Tu Excel ya hace el trabajo de{" "}
                <span className="font-serif-italic text-academy">un sistema</span>
              </>
            }
            description="Conoces tu proceso mejor que nadie. Con ayuda de la IA, tú puedes armar la app que necesita."
          />
          <ul className="space-y-3">
            {PAINS.map((text, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={text}
                  className="flex items-start gap-4 rounded-xl border border-hairline bg-surface/40 p-4"
                >
                  <Icon className="w-5 h-5 text-academy shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                    {text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section id="como-funciona" className="border-t border-hairline">
        <SectionHeader
          align="center"
          eyebrow="Cómo funciona"
          title={
            <>
              De tu Excel a tu app en{" "}
              <span className="font-serif-italic text-academy">cuatro pasos</span>
            </>
          }
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-hairline bg-surface/40 p-6 hover:border-academy/40 transition-colors"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-academy/40 bg-academy/10 font-mono text-sm text-academy">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex justify-center">
          <WhatsAppCta button="pasos">Cuéntame tu Excel</WhatsAppCta>
        </div>
      </Section>
    </>
  );
}
