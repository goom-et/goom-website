import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { Mosaic } from "../components/site/Mosaic";
import { Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { brandConfig } from "../brand.config";

/** The 404 and error screens: a card on the blue mosaic, like the closing CTA. */
function MosaicNotice({ children }: { children: ReactNode }) {
  return (
    <section className="relative grid min-h-[70vh] place-items-center overflow-hidden border-b border-border px-5 py-20">
      <Mosaic cols={40} rows={16} seed={404} glow={[0.5, 0.5]} />
      <div className="relative w-full max-w-md rounded-[8px] border border-black/5 bg-card p-8 text-center shadow-[0_30px_80px_-30px_rgba(10,25,120,0.6)] sm:p-10">
        {children}
      </div>
    </section>
  );
}

function NotFoundComponent() {
  return (
    <MosaicNotice>
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-5 text-balance text-display text-4xl sm:text-5xl">
        Page not found. <span className="text-muted-foreground">It may have moved.</span>
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Btn to="/" lead>
          Go home
        </Btn>
        <Btn to="/contact" variant="outline">
          Contact us
        </Btn>
      </div>
    </MosaicNotice>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <MosaicNotice>
      <Eyebrow>Something went wrong</Eyebrow>
      <h1 className="mt-5 text-display text-4xl">This page didn't load.</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Something went wrong on our end. You can try refreshing or head back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="inline-flex h-10 items-center justify-center rounded-[3px] bg-foreground px-4 label-caps text-background transition-opacity hover:opacity-85"
        >
          Try again
        </button>
        <Btn href="/" variant="outline">
          Go home
        </Btn>
      </div>
    </MosaicNotice>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Goom — Engineering Studio & Product Company" },
      {
        name: "description",
        content: "Goom builds elite software for global clients and ships proprietary SaaS",
      },
      { name: "author", content: "Goom" },
      { property: "og:title", content: "Goom — Engineering Studio & Product Company" },
      {
        property: "og:description",
        content: "Goom builds elite software for global clients and ships proprietary SaaS",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Goom — Engineering Studio & Product Company" },
      {
        name: "twitter:description",
        content: "Goom builds elite software for global clients and ships proprietary SaaS",
      },
      { property: "og:image", content: `${brandConfig.siteUrl}${brandConfig.ogImage}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: `${brandConfig.siteUrl}${brandConfig.ogImage}` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300..600;1,8..60,300..600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative bg-background">
        <Nav />
        <main className="min-h-[70vh]">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
