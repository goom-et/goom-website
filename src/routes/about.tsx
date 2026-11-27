import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { Eyebrow } from "../components/site/Eyebrow";
import { Mosaic } from "../components/site/Mosaic";
import { Btn } from "../components/site/Btn";
import { CONTAINER } from "../components/site/layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Goom" },
      { name: "description", content: "Goom — a small engineering studio founded in 2025. Story, values, and manifesto." },
      { property: "og:title", content: "About — Goom" },
      { property: "og:description", content: "Four engineers. One standard. Built to last." },
    ],
  }),
  component: AboutLayout,
});

const tabs = [
  { to: "/about", label: "Overview" },
  { to: "/about/story", label: "Story" },
  { to: "/about/values", label: "Values" },
  { to: "/about/manifesto", label: "Manifesto" },
] as const;

function AboutLayout() {
  const location = useLocation();
  return (
    <>
      {/* ── Hero: tag, serif title, lead, then a strip of the mosaic ───── */}
      <section className="border-b border-border">
        <div className={`${CONTAINER} pb-12 pt-14 sm:pb-16 sm:pt-20`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 animate-rise">
            <Eyebrow>About · Goom</Eyebrow>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            <span className="label-caps text-[10.5px] text-muted-foreground">Est. 2025 · Addis Ababa</span>
          </div>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1fr_0.55fr] lg:gap-16">
            <h1
              className="text-display text-4xl sm:text-5xl lg:text-[4rem] animate-rise"
              style={{ animationDelay: "80ms" }}
            >
              Four engineers.
              <br />
              <span className="italic">One standard.</span>
              <br />
              Built to last.
            </h1>
            <p
              className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg animate-rise"
              style={{ animationDelay: "160ms" }}
            >
              A small engineering studio, founded in 2025. We take on the hard problems and stay until the systems run
              quietly — then hand them over for good.
            </p>
          </div>
        </div>
        <div className="relative h-14 overflow-hidden border-t border-border sm:h-20">
          <Mosaic cols={80} rows={4} seed={409} glow={[0.82, 0.5]} />
        </div>
      </section>

      {/* ── Tab strip: square bordered tabs, sticky under the nav ──────── */}
      <section className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className={`${CONTAINER} flex items-center`}>
          <nav className="no-scrollbar flex items-stretch overflow-x-auto border-l border-border" aria-label="About sections">
            {tabs.map((t) => {
              const active = location.pathname === t.to || (t.to === "/about" && location.pathname === "/about/");
              return (
                <Link
                  key={t.to}
                  to={t.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative shrink-0 border-r border-border px-4 py-3.5 label-caps transition-colors sm:px-6 ${
                    active ? "bg-surface text-foreground" : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"
                  }`}
                >
                  {t.label}
                  {active && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--blue)]" />}
                </Link>
              );
            })}
          </nav>
          <Btn to="/contact" className="ml-auto hidden h-8 px-3 sm:inline-flex">
            Work with us
          </Btn>
        </div>
      </section>

      <Outlet />
    </>
  );
}
