import { useState, type ChangeEvent, type FormEvent } from "react";
import { Honeypot } from "@/components/site/Honeypot";
import { submitLead } from "@/lib/leads";
import { trackLead } from "@/lib/meta-pixel";
import { SITE_URL } from "@/lib/site";
import { COURSE } from "@/content/powerbi-mantenimiento";
import { buildLeadNotes, type FormState } from "./lead-notes";
import { waProps } from "./whatsapp";

const initial: FormState = {
  nombre: "",
  correo: "",
  whatsapp: "",
  cargo: "",
  empresa: "",
  flota: "",
  paga: "",
  participantes: "",
  experiencia: "",
  acepta_datos: false,
  acepta_comercial: false,
};
const input =
  "mt-2 w-full rounded-xl border border-hairline bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-academy";

export function LeadForm() {
  const [form, setForm] = useState(initial);
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await submitLead({
        nombre: form.nombre.trim(),
        correo: form.correo.trim(),
        telefono: form.whatsapp.trim(),
        cargo: form.cargo.trim(),
        empresa: form.empresa.trim() || undefined,
        fuente: "powerbi_mantenimiento_landing",
        canal: "powerbi_mantenimiento_landing",
        tipo_documento: form.paga === "Mi empresa" ? "RUC" : "DNI",
        campana: COURSE.erpCampaignId,
        notas: buildLeadNotes(form),
        website,
      });
      if (result.success) {
        trackLead("powerbi_mantenimiento");
        setDone(true);
      } else setError("No se pudo registrar tu solicitud. Intenta nuevamente.");
    } catch {
      setError("No se pudo registrar tu solicitud. Intenta nuevamente o escríbenos por WhatsApp.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="inscripcion" className="scroll-mt-20 border-t border-hairline py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-semibold">Inscríbete</h2>
        {done ? (
          <div role="status" className="mt-6 rounded-2xl border border-academy/30 p-6">
            <p>El equipo de ventas te contactará.</p>
            <a
              {...waProps("form-exito")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-academy underline"
            >
              Continuar por WhatsApp
            </a>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="mt-8 grid gap-5 rounded-3xl border border-academy/30 bg-surface/40 p-6 sm:grid-cols-2 sm:p-10"
          >
            <Honeypot value={website} onChange={setWebsite} />
            {(
              [
                ["nombre", "Nombre", "text"],
                ["correo", "Correo", "email"],
                ["whatsapp", "WhatsApp", "tel"],
                ["cargo", "Cargo", "text"],
              ] as const
            ).map(([name, label, type]) => (
              <label key={name} className="text-sm">
                {label} *
                <input
                  className={input}
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={change}
                  required
                />
              </label>
            ))}
            <label className="text-sm">
              ¿Quién paga? *
              <select className={input} name="paga" value={form.paga} onChange={change} required>
                <option value="">Selecciona una opción</option>
                {["Yo", "Mi empresa", "Por definir"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Empresa {form.paga === "Mi empresa" ? "*" : "(opcional)"}
              <input
                className={input}
                name="empresa"
                value={form.empresa}
                onChange={change}
                required={form.paga === "Mi empresa"}
              />
            </label>
            {form.paga === "Mi empresa" && (
              <label className="text-sm">
                Número de participantes *
                <input
                  className={input}
                  type="number"
                  min="1"
                  step="1"
                  name="participantes"
                  value={form.participantes}
                  onChange={change}
                  required
                />
              </label>
            )}
            <label className="text-sm">
              Tamaño de flota *
              <select className={input} name="flota" value={form.flota} onChange={change} required>
                <option value="">Selecciona una opción</option>
                {["No aplica", "1-10", "11-30", "31-100", "Más de 100 equipos"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Experiencia en Power BI *
              <select
                className={input}
                name="experiencia"
                value={form.experiencia}
                onChange={change}
                required
              >
                <option value="">Selecciona una opción</option>
                {["Ninguna", "Básica", "Intermedia", "Avanzada"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <span className="mt-1 block text-muted-foreground">
                Esta respuesta es informativa; no necesitas experiencia previa.
              </span>
            </label>
            <label className="flex gap-3 text-sm sm:col-span-2">
              <input
                type="checkbox"
                name="acepta_datos"
                checked={form.acepta_datos}
                onChange={change}
                required
              />{" "}
              <span>
                Acepto el tratamiento de mis datos según la{" "}
                <a className="text-academy underline" href={`${SITE_URL}/privacidad`}>
                  política de privacidad
                </a>
                . *
              </span>
            </label>
            <label className="flex gap-3 text-sm sm:col-span-2">
              <input
                type="checkbox"
                name="acepta_comercial"
                checked={form.acepta_comercial}
                onChange={change}
              />{" "}
              Acepto recibir comunicaciones comerciales (opcional).
            </label>
            {error && (
              <p role="alert" className="text-red-300 sm:col-span-2">
                {error}
              </p>
            )}
            <button
              disabled={loading}
              className="rounded-full bg-academy px-7 py-4 font-semibold text-background disabled:opacity-60 sm:col-span-2"
            >
              {loading ? "Enviando…" : "Enviar inscripción"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
