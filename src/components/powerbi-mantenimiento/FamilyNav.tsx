import { useEffect, useState } from "react";
import isotipo from "@/assets/tideo-isotipo.png";

export function FamilyNav({ catalog = false }: { catalog?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = catalog
    ? [
        { href: "/powerbi/mantenimiento", label: "Mantenimiento" },
        { href: "/powerbi/agentica", label: "IA Agéntica" },
      ]
    : [
        { href: "/powerbi", label: "Cursos Power BI" },
        { href: "#programa", label: "Programa" },
        { href: "/powerbi/agentica", label: "IA Agéntica" },
      ];
  const cta = catalog ? "/powerbi/mantenimiento#inscripcion" : "#inscripcion";
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors motion-reduce:transition-none ${scrolled || open ? "border-b border-hairline bg-background/90 shadow-lg shadow-black/20 backdrop-blur-xl" : "bg-background/80 backdrop-blur-xl"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <a
          href="/powerbi"
          className="flex min-w-0 items-center gap-3"
          aria-label="TIDEO Academy, cursos de Power BI"
        >
          <img src={isotipo} alt="" className="h-6 w-6 object-contain" />
          <span className="font-semibold">
            TIDEO{" "}
            <span className="ml-1 rounded-full border border-academy/30 bg-academy/15 px-2 py-0.5 text-[11px] uppercase text-academy">
              Academy
            </span>
          </span>
        </a>
        <nav aria-label="Navegación Power BI" className="hidden items-center gap-7 text-sm lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={cta}
          className="hidden shrink-0 rounded-full bg-academy px-5 py-2 text-sm font-medium text-background shadow-[0_0_24px_-4px_rgba(249,115,22,0.45)] hover:bg-academy/90 sm:inline-flex"
        >
          Inscribirme →
        </a>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="powerbi-menu"
          className="rounded-lg p-2 text-muted-foreground lg:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>
      {open && (
        <nav
          id="powerbi-menu"
          aria-label="Menú Power BI"
          className="space-y-3 border-b border-hairline bg-background/95 px-6 py-4 lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm text-muted-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={cta}
            onClick={() => setOpen(false)}
            className="block rounded-full bg-academy px-4 py-2.5 text-center text-sm font-semibold text-background"
          >
            Inscribirme →
          </a>
        </nav>
      )}
    </header>
  );
}
