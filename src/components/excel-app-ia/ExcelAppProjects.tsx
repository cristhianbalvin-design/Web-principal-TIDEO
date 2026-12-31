import { Boxes, Handshake, ShieldCheck, ShoppingCart, Wallet, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { PROJECT_EXAMPLES } from "@/content/excel-app-ia";
import { Section } from "./shared";

const icons = [Boxes, Wrench, Handshake, ShoppingCart, Wallet, ShieldCheck];

/** Ejemplos de procesos que se pueden trabajar en el taller. */
export function ExcelAppProjects() {
  return (
    <Section id="proyectos" className="border-t border-hairline">
      <SectionHeader
        eyebrow="Qué puedes armar"
        title={
          <>
            Empezamos por{" "}
            <span className="font-serif-italic text-academy">un proceso de tu trabajo</span>
          </>
        }
        description="Estos son algunos ejemplos. Si el tuyo es otro, cuéntamelo y te digo qué app saldría."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECT_EXAMPLES.map((p, i) => {
          const Icon = icons[i];
          return (
            <li
              key={p.title}
              className="flex flex-col rounded-2xl border border-hairline bg-surface/40 p-6 hover:border-academy/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <Icon className="h-6 w-6 text-academy" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  {p.area}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
