import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/excel-app-ia/shared";
import { waProps } from "./whatsapp";

export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      setPastHero(!!hero && hero.getBoundingClientRect().bottom <= 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <a
      {...waProps("flotante")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ${pastHero ? "flex" : "hidden md:flex"}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
