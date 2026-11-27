import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA } from "../components/site/ClosingCTA";
import {
  Check,
  Zap,
  Globe,
  ShieldCheck,
  Database,
  MonitorSmartphone,
  BrainCircuit,
  Activity,
  GitMerge,
  BarChart3,
} from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { Reveal } from "../components/site/Reveal";
import { CenteredTitle, Eyebrow } from "../components/site/Eyebrow";
import { Mosaic } from "../components/site/Mosaic";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — Goom" },
      {
        name: "description",
        content:
          "A studio built like infrastructure — composable, observable, and unreasonably fast.",
      },
      { property: "og:title", content: "Capabilities — Goom" },
      { property: "og:description", content: "Composable, observable, and unreasonably fast." },
    ],
  }),
  component: Capabilities,
});

const capabilities = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Sub-50ms response times",
    desc: "Average response time across every system we run, globally. Not a benchmark — a measured production baseline.",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Global edge delivery",
    desc: "Deployed across 4 active regions with automated failover, CDN-native routing, and zero-cold-start serverless.",
  },
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Realtime pipelines",
    desc: "Event-driven backends and streaming architectures that process millions of events with predictable tail latency.",
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: "Data-first architecture",
    desc: "Postgres, Redis, Clickhouse — chosen for the workload, not the trend. Schema correctness and migration discipline by default.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "99.99% uptime, 12 months",
    desc: "SOC 2 mindset from day one. Zero-trust pipelines, encrypted everything, automated rollback in under 3 minutes.",
  },
  {
    icon: <MonitorSmartphone className="h-5 w-5" />,
    title: "Performance-first frontend",
    desc: "LCP under 1.2s, INP under 200ms. React and TypeScript with a discipline around bundle size and render paths.",
  },
  {
    icon: <BrainCircuit className="h-5 w-5" />,
    title: "AI & LLM orchestration",
    desc: "Evaluation suites before any model change. Guardrails, cost discipline, and observability baked into every pipeline.",
  },
  {
    icon: <GitMerge className="h-5 w-5" />,
    title: "Daily production deploys",
    desc: "Feature flags, automated test coverage above 92%, and staging environments that mirror production exactly.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Full observability",
    desc: "Every system ships with structured logging, distributed tracing, and alerting. On-call is never a surprise.",
  },
];

const stack = [
  {
    k: "Languages",
    logos: [
      { name: "TypeScript", slug: "typescript" },
      { name: "Rust", slug: "rust" },
      { name: "Go", slug: "go" },
      { name: "Python", slug: "python" },
    ],
  },
  {
    k: "Datastores",
    logos: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Redis", slug: "redis" },
      { name: "ClickHouse", slug: "clickhouse" },
      { name: "Kafka", slug: "apachekafka" },
    ],
  },
  {
    k: "Infrastructure",
    logos: [
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "AWS", slug: "amazonaws" },
    ],
  },
  {
    k: "AI & LLM",
    logos: [
      { name: "OpenAI", slug: "openai" },
      { name: "Anthropic", slug: "anthropic" },
      { name: "Hugging Face", slug: "huggingface" },
      { name: "LangChain", slug: "langchain" },
    ],
  },
];

const cadenceStats = [
  { v: "15", k: "Deploys this week" },
  { v: "100%", k: "Straight to production" },
  { v: "<3 min", k: "Rollback window" },
];

function Capabilities() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={
          <>
            A studio built like <span className="italic">infrastructure.</span>
          </>
        }
        description="Composable, observable, and unreasonably fast. Every number below is measured in production — not on a benchmark."
      />

      {/* ── Capabilities: a bordered grid of cells ─────────────────────── */}
      <section className={`${CONTAINER} pb-20 sm:pb-28`}>
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 70} className="h-full bg-background">
              <div className="group flex h-full min-h-[250px] flex-col p-7 transition-colors duration-300 hover:bg-surface sm:p-8">
                <div className="grid h-10 w-10 place-items-center rounded-[4px] border border-border transition-colors group-hover:border-transparent group-hover:bg-[var(--blue)] group-hover:text-white">
                  {c.icon}
                </div>
                <h3 className="mt-8 text-display text-2xl">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Full stack: black band with a bordered logo table ──────────── */}
      <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-y dark:border-white/10 dark:bg-black">
        <div className={CONTAINER}>
          <Reveal>
            <CenteredTitle
              tone="light"
              eyebrow="Full stack"
              title="Tools chosen for"
              muted="the job, not the hype."
              lead="Proven primitives. Boring infrastructure. Clever where it actually matters."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-14 divide-y divide-white/10 border border-white/10">
              {stack.map((group) => (
                <div key={group.k} className="grid items-stretch sm:grid-cols-[200px_1fr]">
                  <div className="flex items-center border-b border-white/10 px-6 py-5 sm:border-b-0 sm:border-r sm:py-8">
                    <span className="label-caps text-white/50">{group.k}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4">
                    {group.logos.map((logo, i) => (
                      <div
                        key={logo.name}
                        className={cn(
                          "group flex flex-col items-center justify-center gap-3 border-white/10 px-4 py-7 transition-colors hover:bg-white/[0.04]",
                          i % 2 === 1 && "border-l",
                          i === 2 && "sm:border-l",
                          i >= 2 && "border-t sm:border-t-0",
                        )}
                      >
                        <img
                          src={`https://cdn.simpleicons.org/${logo.slug}/ffffff`}
                          alt={logo.name}
                          className="h-8 w-8 opacity-50 transition-opacity group-hover:opacity-100"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                        <span className="text-center text-xs leading-tight text-white/50 transition-colors group-hover:text-white/80">
                          {logo.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ship cadence ─────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div
          className={cn(CONTAINER, "grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16")}
        >
          {/* Left: the deploy chart on the blue mosaic */}
          <Reveal>
            <div className="relative grid min-h-[440px] place-items-center overflow-hidden rounded-[4px] p-5 sm:p-8">
              <Mosaic cols={26} rows={18} seed={83} glow={[0.5, 0.5]} />
              <div className="float-card relative w-full max-w-md p-6">
                <div className="label-caps text-[10px] text-neutral-500">
                  Deploy cadence · trailing 14 weeks
                </div>

                <div className="mt-6 flex h-32 items-end gap-1.5">
                  {[4, 7, 5, 9, 8, 11, 7, 12, 10, 13, 12, 14, 13, 15].map((h, i, arr) => (
                    <div
                      key={i}
                      className={cn(
                        "flex-1 rounded-t-[2px] transition-colors",
                        i === arr.length - 1
                          ? "bg-[#4361ff]"
                          : "bg-neutral-200 hover:bg-neutral-300",
                      )}
                      style={{ height: `${(h / 15) * 100}%` }}
                      title={`Week ${i + 1}: ${h} deploys`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between label-caps text-[9px] text-neutral-400">
                  <span>14 wks ago</span>
                  <span className="text-[#4361ff]">This week ↑</span>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-neutral-200 pt-5">
                  {cadenceStats.map((st) => (
                    <div key={st.k}>
                      <div className="text-display text-2xl sm:text-3xl">{st.v}</div>
                      <div className="mt-1 text-[11px] leading-tight text-neutral-500">{st.k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: copy + checklist */}
          <Reveal delay={100}>
            <Eyebrow>Weekly by default</Eyebrow>
            <h2 className="mt-5 text-display text-4xl sm:text-5xl">
              Production every <span className="italic">Friday. Always.</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Not to staging. Not to a sandbox. To production. The cadence enforces everything else
              — tests, feature flags, observability.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Automated test coverage on every PR",
                "Staging mirrors production exactly",
                "Feature flags for safe dark launches",
                "Rollback in under 3 minutes",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-foreground text-background">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
