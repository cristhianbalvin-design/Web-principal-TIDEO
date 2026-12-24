import { Section } from "@/components/excel-app-ia/shared";
import { SectionHeader } from "@/components/site/SectionHeader";

const kpis = [
  ["Disponibilidad", "90 %"],
  ["MTBF", "90 h"],
  ["MTTR", "10 h"],
  ["Costo total", "S/ 120 000"],
  ["Horas de parada", "100 h"],
  ["Cumplimiento preventivo", "80 %"],
];
const equipment = [
  ["Excavadoras", 4],
  ["Cargadores frontales", 3],
  ["Volquetes", 1],
  ["Tractores sobre orugas", 1],
  ["Motoniveladoras", 1],
  ["Retroexcavadoras", 0],
] as const;

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-[#101a28] p-5">
      <h3 className="font-semibold text-white">{title}</h3>
      {children}
    </div>
  );
}

export function Dashboard() {
  return (
    <Section className="overflow-hidden border-t border-hairline">
      <SectionHeader
        eyebrow="El resultado"
        title="Un tablero para conversar con los datos de tu flota"
        description="Una vista de ejemplo para explorar los indicadores y las preguntas que trabajarás durante el curso."
      />
      <div className="mt-12 overflow-hidden rounded-3xl border border-academy/30 bg-[#080f19] p-4 shadow-2xl shadow-black/50 sm:p-8">
        <div className="flex flex-wrap justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-academy">
              TIDEO Academy · Flota
            </p>
            <h3 className="mt-2 text-xl font-semibold">Panel de mantenimiento</h3>
          </div>
          <span className="self-start rounded-full border border-academy/30 px-3 py-1 text-xs text-academy">
            Datos ficticios del caso
          </span>
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            01 · Resumen ejecutivo
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {kpis.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-[#101a28] p-4">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-2 text-xl font-semibold text-white sm:text-2xl">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            1 000 h programadas · 900 h operativas · 10 fallas y reparaciones · 8 de 10 preventivos
            cumplidos
          </p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Panel title="02 · Confiabilidad">
            <p className="mt-2 text-xs text-slate-400">Tendencia de fallas: 4 → 3 → 3</p>
            <svg
              viewBox="0 0 300 95"
              className="mt-4 h-24 w-full"
              role="img"
              aria-label="Tendencia de fallas en tres periodos: 4, 3 y 3"
            >
              <path d="M10 80 H290 M10 45 H290 M10 10 H290" stroke="#334155" fill="none" />
              <polyline points="20,20 150,50 280,50" stroke="#fb923c" strokeWidth="4" fill="none" />
              <g fill="#fb923c">
                <circle cx="20" cy="20" r="5" />
                <circle cx="150" cy="50" r="5" />
                <circle cx="280" cy="50" r="5" />
              </g>
            </svg>
            <p className="mt-2 text-xs font-semibold text-slate-300">
              Pareto · fallas por equipo crítico
            </p>
            <div className="mt-3 space-y-2">
              {equipment.map(([name, n]) => (
                <div
                  key={name}
                  className="grid grid-cols-[minmax(0,1fr)_3rem_1rem] items-center gap-2 text-xs text-slate-300"
                >
                  <span>{name}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-slate-700">
                    <span
                      className="block h-full rounded-full bg-orange-400"
                      style={{ width: `${n * 25}%` }}
                    />
                  </span>
                  <span>{n}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Excavadoras y cargadores concentran 7 de 10 fallas (70 %).
            </p>
          </Panel>
          <Panel title="03 · Mantenimiento">
            <p className="mt-2 text-sm text-slate-400">20 OT: 10 preventivas y 10 correctivas</p>
            <div
              className="mt-5 flex h-5 overflow-hidden rounded-full"
              aria-label="50 % preventivo y 50 % correctivo"
            >
              <span className="w-1/2 bg-orange-400" />
              <span className="w-1/2 bg-sky-400" />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-300">
              <span>Preventivo · 50 %</span>
              <span>Correctivo · 50 %</span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900 p-4">
                <p className="text-xs text-slate-400">Backlog</p>
                <p className="mt-1 text-xl font-semibold">40 h</p>
              </div>
              <div className="rounded-xl bg-slate-900 p-4">
                <p className="text-xs text-slate-400">Cumplimiento</p>
                <p className="mt-1 text-xl font-semibold">8 / 10</p>
              </div>
            </div>
          </Panel>
          <Panel title="04 · Costos">
            <p className="mt-2 text-xs text-slate-400">Costo por equipo · S/ miles</p>
            <div className="mt-4 space-y-3">
              {[
                ["Excavadoras", 40],
                ["Cargadores frontales", 30],
                ["Volquetes", 20],
                ["Tractores sobre orugas", 15],
                ["Motoniveladoras", 10],
                ["Retroexcavadoras", 5],
              ].map(([name, value]) => (
                <div
                  key={name}
                  className="grid grid-cols-[minmax(0,1fr)_4rem_2rem] items-center gap-2 text-xs text-slate-300"
                >
                  <span>{name}</span>
                  <span className="h-2 rounded-full bg-slate-700">
                    <span
                      className="block h-full rounded-full bg-sky-400"
                      style={{ width: `${(Number(value) / 40) * 100}%` }}
                    />
                  </span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-slate-300">
              Por tipo: preventivo S/ 40 000 · correctivo S/ 80 000
            </p>
            <p className="mt-2 text-sm text-slate-300">
              S/ 120 000 / 900 h máquina ={" "}
              <strong className="text-white">S/ 133,33 por hora</strong>
            </p>
          </Panel>
        </div>
      </div>
    </Section>
  );
}
