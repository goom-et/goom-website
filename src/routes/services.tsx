import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Code2,
  Layers,
  Cpu,
  Shield,
  Sparkles,
  Activity,
  Users,
  PackageCheck,
  Repeat,
} from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { CenteredTitle } from "../components/site/Eyebrow";
import { IsoIcon } from "../components/site/IsoIcon";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Goom" },
      {
        name: "description",
        content:
          "High-impact software engineering, custom enterprise solutions, and scalable architecture.",
      },
      { property: "og:title", content: "Services — Goom" },
      { property: "og:description", content: "Engineering services for teams that ship." },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "High-impact engineering",
    desc: "Embedded senior teams that ship production systems alongside yours — not slide decks.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Custom enterprise solutions",
    desc: "Bespoke platforms for finance, logistics, and operations — built around your reality.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Scalable architecture",
    desc: "Cloud-native foundations engineered for the load you'll have in three years, not three months.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Security & compliance",
    desc: "SOC 2 mindset by default. Zero-trust patterns, audited pipelines, encrypted everything.",
  },
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Realtime systems",
    desc: "Event-driven backends, streaming pipelines, and sub-second user experiences.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "AI orchestration",
    desc: "LLM pipelines that ship — evaluations, guardrails, observability, and cost discipline.",
  },
];

const models = [
  {
    tag: "01",
    icon: Users,
    name: "Embedded",
    body: "Senior engineers integrated into your team for a quarter or longer. We work inside your org — your tools, your standup, your codebase.",
    bullets: [
      "Inside your Slack & tooling",
      "Weekly demos, always",
      "Code review & architecture input",
    ],
    inverted: true,
  },
  {
    tag: "02",
    icon: PackageCheck,
    name: "Build & transfer",
    body: "We build the system end-to-end, ship it to production, and hand the keys over with full documentation and a 30-day support window.",
    bullets: [
      "Full-stack ownership",
      "Docs, runbooks, on-call guide",
      "30-day post-handoff support",
    ],
    inverted: false,
  },
  {
    tag: "03",
    icon: Repeat,
    name: "Studio retainer",
    body: "Ongoing capacity for evolving products. A long-term relationship with a fixed monthly allocation and no handoff overhead.",
    bullets: [
      "Priority access to the team",
      "Flexible scope, fixed cadence",
      "Compounds month over month",
    ],
    inverted: false,
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            For teams that ship <span className="italic">seriously.</span>
          </>
        }
        description="We embed with your engineering org, or run the build end-to-end. Either way, we ship."
      />

      {/* ── Services: a bordered grid of cells ─────────────────────────── */}
      <section className={`${CONTAINER} pb-20 sm:pb-28`}>
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 70} className="h-full bg-background">
              <Link
                to="/contact"
                className="group flex h-full min-h-[260px] flex-col p-7 transition-colors duration-300 hover:bg-surface sm:p-8"
              >
                <div className="grid h-10 w-10 place-items-center rounded-[4px] border border-border transition-colors group-hover:border-transparent group-hover:bg-[var(--blue)] group-hover:text-white">
                  {s.icon}
                </div>
                <h3 className="mt-8 text-display text-2xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 label-caps text-muted-foreground transition-colors group-hover:text-foreground">
                  Start a project <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Engagement models: black band ──────────────────────────────── */}
      <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-y dark:border-white/10 dark:bg-black">
        <div className={CONTAINER}>
          <Reveal>
            <CenteredTitle
              tone="light"
              eyebrow="Engagement models"
              title="Three ways"
              muted="to work with us."
            />
          </Reveal>

          <div className="mt-14 grid border border-white/10 md:grid-cols-3">
            {models.map((m, i) => (
              <Reveal key={m.tag} delay={i * 90} className="h-full">
                <div
                  className={cn(
                    "flex h-full min-h-[420px] flex-col p-7 transition-colors hover:bg-white/[0.03] sm:p-8",
                    i > 0 && "border-t border-white/10 md:border-l md:border-t-0",
                    m.inverted && "bg-white/[0.04]",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <IsoIcon icon={m.icon} />
                    <span className="label-caps text-white/40">{m.tag}</span>
                  </div>
                  <h3 className="mt-8 text-display text-3xl">{m.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">{m.body}</p>
                  <ul className="mt-auto space-y-2.5 pt-8">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm text-white/80">
                        <span className="h-px w-4 shrink-0 bg-[var(--blue)]" />
                        {b}
                      </li>
                    ))}
                  </ul>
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
