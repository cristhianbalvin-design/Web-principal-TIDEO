import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Dashboard } from "@/components/powerbi-mantenimiento/Dashboard";
import {
  Hero,
  Problem,
  Indicators,
  Program,
  Audience,
  Instructor,
  Pricing,
  Faq,
} from "@/components/powerbi-mantenimiento/Sections";
import { LeadForm } from "@/components/powerbi-mantenimiento/LeadForm";
import { waProps } from "@/components/powerbi-mantenimiento/whatsapp";
import { FamilyNav } from "@/components/powerbi-mantenimiento/FamilyNav";
import { FloatingWhatsApp } from "@/components/powerbi-mantenimiento/FloatingWhatsApp";
import { COURSE } from "@/content/powerbi-mantenimiento";
import { captureOrigin } from "@/lib/whatsapp-origin";
import { jsonLdScript } from "@/lib/site";

const url = "https://powerbi-ia.tideo.tech/mantenimiento";
const description =
  "Aprende a construir un dashboard de mantenimiento de maquinaria pesada con Power BI e IA, desde los datos hasta los indicadores de flota.";
const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: COURSE.name,
  description,
  provider: { "@type": "Organization", name: "TIDEO Academy", url: "https://www.tideo.tech/" },
  offers: { "@type": "Offer", price: COURSE.price, priceCurrency: "PEN", url },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    startDate: COURSE.startDate,
    endDate: COURSE.endDate,
    courseWorkload: `PT${COURSE.hours}H`,
    ...(COURSE.venue ? { location: { "@type": "Place", name: COURSE.venue } } : {}),
  },
};
export const Route = createFileRoute("/powerbi/mantenimiento")({
  component: Landing,
  head: () => ({
    meta: [
      { title: `${COURSE.name} | TIDEO Academy` },
      { name: "description", content: description },
      { property: "og:title", content: COURSE.name },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.tideo.tech/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [jsonLdScript(courseJsonLd)],
  }),
});

function Landing() {
  useEffect(() => {
    captureOrigin();
  }, []);
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-academy/30">
      <FamilyNav />
      <main>
        <Hero />
        <Problem />
        <Dashboard />
        <Indicators />
        <Program />
        <Audience />
        <Instructor />
        <Pricing />
        <Faq />
        <LeadForm />
      </main>
      <FloatingWhatsApp />
      <Footer variant="subdomain" whatsapp={waProps("footer")} />
    </div>
  );
}
