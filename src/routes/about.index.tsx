import { createFileRoute } from "@tanstack/react-router";
import { Globe, Package, Quote, Users, Zap } from "lucide-react";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { Eyebrow } from "../components/site/Eyebrow";
import { IsoIcon } from "../components/site/IsoIcon";
import { CONTAINER } from "../components/site/layout";
import { CountUp } from "../hooks/use-count-up";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about/")({
  head: () => ({
    meta: [
      { title: "About · Overview — Goom" },
      { name: "description", content: "Goom at a glance — thesis, beliefs, and a short timeline." },
    ],
  }),
  component: AboutOverview,
});

const stats = [
  { icon: Users, v: "4", k: "Engineers", sub: "Small team. High ownership." },
  { icon: Globe, v: "3+", k: "Continents served", sub: "Clients across multiple time zones" },
  { icon: Package, v: "1", k: "Product shipped", sub: "Goom Verify. More in progress." },
  { icon: Zap, v: "2025", k: "Founded", sub: "Addis Ababa, Ethiopia" },
];

const beliefs = [
  "Senior engineers, end to end.",
  "Speed and craft are the same discipline.",
  "Boring infrastructure beats clever infrastructure.",
  "Latency is a feature — not a footnote.",
];

const timeline = [
  {
    y: "2023–24",
    t: "Before Goom",
    b: "Four engineers, scattered across different companies, kept solving the same class of problems. The pattern was clear before the company was.",
  },
  {
    y: "2025",
    t: "Studio opens",
    b: "Goom founded in Addis Ababa. A team of four SWEs. One rule: everything we ship must hold in production without us babysitting it.",
  },
  {
    y: "2025",
    t: "First clients",
    b: "Early engagements across multiple continents. Word spreads quietly — not through marketing, through the work itself.",
  },
  {
    y: "Now",
    t: "Building deeper",
    b: "Active client engagements. Goom Verify, our first product, is out — more in development. Engineering that compounds with every project.",
  },
];

/** Borders for a bordered-cell grid: 2 columns below lg, 4 from lg. */
function cellBorders(i: number) {
  return cn(
    i % 2 === 1 && "border-l border-border",
    i >= 2 && "border-t border-border lg:border-t-0",
    i === 2 && "lg:border-l",
  );
}

function AboutOverview() {
  return (
    <>
      {/* ── Opening statement ─────────────────────────────────────────── */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className={CONTAINER}>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.5fr] lg:gap-24">
            <Reveal>
              <Eyebrow>Who we are</Eyebrow>
              <p className="mt-6 text-display text-2xl leading-[1.25] sm:text-[2rem]">
                We are four engineers who build software that companies run on. Systems designed to be{" "}
                <span className="italic">inherited</span>, not rewritten. Infrastructure that holds at 3am without anyone
                holding it.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-pretty text-base leading-relaxed text-muted-foreground">
                Founded in 2025 in Addis Ababa. We take on the hard parts and stay until they run quietly — then hand over
                systems the client can own indefinitely.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Numbers: bordered-cell grid ───────────────────────────────── */}
      <section className="border-b border-border">
        <div className={CONTAINER}>
          <div className="grid grid-cols-2 border-x border-border lg:grid-cols-4">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.k} delay={i * 60} className="h-full">
                  <div className={cn("group flex h-full flex-col p-5 transition-colors hover:bg-surface sm:p-8", cellBorders(i))}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="label-caps text-[10px] text-muted-foreground">{s.k}</p>
                      <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-[var(--blue)]" />
                    </div>
                    <p className="mt-6 text-display text-5xl tabular-nums sm:text-6xl">
                      <CountUp value={s.v} />
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">{s.sub}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How we think: black band ──────────────────────────────────── */}
      <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-y dark:border-white/10 dark:bg-black">
        <div className={CONTAINER}>
          <Reveal>
            <Eyebrow tone="light">How we think</Eyebrow>
          </Reveal>
          <div className="mt-10 grid border border-white/10 lg:grid-cols-2">
            {/* Thesis */}
            <Reveal className="h-full">
              <div className="flex h-full min-h-[320px] flex-col p-6 sm:p-10">
                <div className="flex items-start justify-between">
                  <p className="label-caps text-[10px] text-white/50">Our thesis</p>
                  <IsoIcon icon={Quote} />
                </div>
                <p className="mt-auto pt-10 text-display text-2xl leading-[1.3] sm:text-[1.75rem]">
                  Software is judged years after it ships. We build for the second year — not the launch. Small teams.
                  Honest scope. Systems the client can own without us.
                </p>
              </div>
            </Reveal>

            {/* Beliefs */}
            <Reveal delay={80} className="h-full">
              <ul className="flex h-full flex-col divide-y divide-white/10 border-t border-white/10 lg:border-l lg:border-t-0">
                {beliefs.map((b, i) => (
                  <li key={b} className="flex flex-1 items-center gap-5 px-6 py-5 sm:px-8">
                    <span className="w-6 shrink-0 font-mono text-[11px] text-[var(--blue)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-display text-lg sm:text-xl">{b}</span>
                  </li>
                ))}
                <li className="flex flex-1 items-center gap-5 bg-white/[0.04] px-6 py-5 sm:px-8">
                  <span className="w-6 shrink-0" aria-hidden="true" />
                  <span className="text-display text-lg text-white/70">Write less; delete more.</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Timeline: bordered cells with a blue marker line ──────────── */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className={CONTAINER}>
          <Reveal>
            <div className="flex items-center gap-6">
              <Eyebrow>Timeline</Eyebrow>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
              <span className="label-caps text-[10.5px] text-muted-foreground">2025 → Now</span>
            </div>
          </Reveal>

          <div className="mt-12 grid border border-border sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((e, i) => (
              <Reveal key={e.t} delay={i * 70} className="h-full">
                <div
                  className={cn(
                    "group relative flex h-full min-h-[240px] flex-col p-6 transition-colors hover:bg-surface sm:p-8",
                    i > 0 && "border-t border-border",
                    i === 1 && "sm:border-l sm:border-t-0",
                    i === 2 && "lg:border-l lg:border-t-0",
                    i === 3 && "sm:border-l lg:border-t-0",
                  )}
                >
                  <span
                    className={cn(
                      "absolute left-0 top-0 h-[2px] w-full",
                      e.y === "Now" ? "bg-[var(--blue)]" : "bg-transparent group-hover:bg-[var(--blue)]",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn("h-2 w-2", e.y === "Now" ? "bg-[var(--blue)] animate-pulse-dot" : "bg-foreground")}
                    aria-hidden="true"
                  />
                  <p className={cn("mt-5 text-display text-4xl", e.y === "Now" ? "text-[var(--blue)]" : "text-foreground/25")}>
                    {e.y}
                  </p>
                  <div className="mt-auto pt-8">
                    <h3 className="text-display text-xl">{e.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
