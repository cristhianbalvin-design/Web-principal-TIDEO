import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { MetaPixelRouteTracker } from "@/components/site/MetaPixelRouteTracker";
import { NotFound } from "@/components/site/NotFound";
import { Preloader } from "@/components/site/Preloader";
import { isUnderLanding } from "@/lib/host-routes";
import { captureAttribution } from "@/lib/leads";
import { META_PIXEL_SNIPPET } from "@/lib/meta-pixel";
import { SITE_URL } from "@/lib/site";
import appCss from "../styles.css?url";

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#080B12" },
      { title: "TIDEO Tech & Strategy | Tecnología que entiende tu negocio" },
      { name: "description", content: "TIDEO diseña, automatiza y construye soluciones digitales para empresas que buscan ordenar procesos, integrar datos y crecer con tecnología, IA y desarrollo ágil." },
      { name: "author", content: "TIDEO Tech & Strategy" },
      { property: "og:title", content: "TIDEO Tech & Strategy" },
      { property: "og:description", content: "Tecnología que entiende tu negocio." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "apple-mobile-web-app-title", content: "TIDEO" },
      { name: "application-name", content: "TIDEO" },
      // Verificación del dominio tideo.tech en el portafolio comercial de Meta.
      { name: "facebook-domain-verification", content: "r7j4k3g6yfyerg5lee0jj0tp8m4929" },
    ],
    links: [
      {
        rel: "shortcut icon",
        href: "/favicon.ico",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [{ children: META_PIXEL_SNIPPET }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // La landing del taller recibe visitas de anuncios: se muestra de inmediato, sin la animación.
  const skipPreloader = useRouterState({
    select: (s) => isUnderLanding("/app-ia", s.location.pathname),
  });

  // Guarda los UTM de la primera página con parámetros (p. ej. llegada desde tideo.tech a OPERA).
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <MetaPixelRouteTracker />
      {!skipPreloader && <Preloader />}
      <Outlet />
    </QueryClientProvider>
  );
}
