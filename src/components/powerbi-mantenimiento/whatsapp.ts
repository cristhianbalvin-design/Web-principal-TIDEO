import type { MouseEvent } from "react";
import { trackContact } from "@/lib/meta-pixel";
import { whatsappUrl } from "@/lib/site";
import { captureOrigin, messageWithRef, type WhatsAppButton } from "@/lib/whatsapp-origin";

const message =
  "Hola, quiero información sobre Power BI con IA para Mantenimiento de Maquinaria Pesada.";
export function waProps(button: WhatsAppButton) {
  return {
    href: whatsappUrl(message),
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      const origin = captureOrigin();
      e.currentTarget.href = whatsappUrl(messageWithRef(message, origin, button));
      trackContact("powerbi_mantenimiento", { button, origin });
    },
  };
}
