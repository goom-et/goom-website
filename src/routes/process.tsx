import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Check, Rocket, Scale, UserCheck } from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { Reveal } from "../components/site/Reveal";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { CenteredTitle } from "../components/site/Eyebrow";
import { IsoIcon } from "../components/site/IsoIcon";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — Goom" },
      { name: "description", content: "How Goom engagements actually run, week by week." },
      { property: "og:title", content: "Process — Goom" },
      { property: "og:description", content: "Our engagement process." },
    ],
  }),
  component: Process,
});

const steps = [
  {
    n: "01",
    t: "Discovery",
    body: "One week. We map the system, the team, and the constraints. Zero slideware.",
    deliverables: [
      "System architecture audit",
      "Team & workflow mapping",
      "Constraint and risk identification",
      "Clear written scope document",
    ],
    duration: "1 week",
    highlighted: true,
  },
  {
    n: "02",
    t: "Architecture sprint",
    body: "Two weeks. We commit to a design and prove it with running code, not diagrams.",
    deliverables: [
      "Agreed technical architecture",
      "Proof-of-concept in production",
      "Data model draft",
      "Project roadmap with honest dates",
    ],
    duration: "2 weeks",
    highlighted: false,
  },
  {
    n: "03",
    t: "Build",
    body: "Six to twelve weeks. Weekly demos. Production-grade from day one.",
    deliverables: [
      "Weekly production deployments",
      "Automated test suite from day one",
      "Weekly recorded demo + async update",
      "Ongoing architecture decision log",
    ],
    duration: "6–12 weeks",
    highlighted: false,
  },
  {
    n: "04",
    t: "Transfer & evolve",
    body: "We hand the keys, document the system, and stay on call for as long as you need.",
    deliverables: [
      "Full system documentation",
      "Runbook and on-call guide",
      "Team knowledge transfer sessions",
      "30-day post-handoff support window",
    ],
    duration: "2–4 weeks",
    highlighted: false,
  },
];

const principles = [
  {
    icon: UserCheck,
    t: "Senior engineers only",
    b: "Whoever designs the system also debugs it at 2am. No handoffs to junior talent mid-build.",
  },
  {
    icon: Rocket,
    t: "Production from day one",
    b: "We deploy to production in week one — even if it's a stub. The environment is never a surprise.",
  },
  {
    icon: CalendarCheck,
    t: "Weekly demos, always",
    b: "Every Friday, something ships. Even on slow weeks, you see real progress.",
  },
  {
    icon: Scale,
    t: "Honest scope",
    b: "We tell you what won't fit before you ask. Scope creep is a communication failure we refuse to accept.",
  },
];

function Process() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title={
          <>
            How we <span className="italic">actually work.</span>
          </>
        }
        description="No magic. Just senior engineers shipping in tight loops, with the discipline that makes those loops feel slow."
      />

      {/* ── Steps: one bordered timeline ─────────────────────────────────── */}
      <section className={`${CONTAINER} pb-20 sm:pb-28`}>
        <ol className="overflow-hidden rounded-[6px] border border-border">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80}>
              <div
                className={cn(
                  "grid gap-6 p-7 sm:grid-cols-[180px_1fr] sm:gap-10 sm:p-10",
                  i > 0 && "border-t border-border",
                  s.highlighted && "bg-surface",
                )}
              >
                {/* Step number + duration */}
                <div>
                  <div className="text-display text-5xl sm:text-6xl">{s.n}</div>
                  <div className="mt-3 inline-flex items-center gap-2 label-caps text-[10px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue)]" />
                    {s.duration}
                  </div>
                  {s.highlighted && (
                    <div className="mt-3">
                      <span className="rounded-[3px] bg-[var(--blue)] px-1.5 py-0.5 label-caps text-[9.5px] text-white">
                        Starts here
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-display text-3xl sm:text-4xl">{s.t}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <div key={d} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-foreground text-background">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="text-sm leading-snug">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ── Principles: black band ───────────────────────────────────────── */}
      <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-y dark:border-white/10 dark:bg-black">
        <div className={CONTAINER}>
          <Reveal>
            <CenteredTitle
              tone="light"
              eyebrow="How we think"
              title="Principles that run"
              muted="under every engagement."
            />
          </Reveal>

          <div className="mt-14 grid border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={i * 70} className="h-full">
                <div
                  className={cn(
                    "flex h-full min-h-[280px] flex-col border-white/10 p-7 transition-colors hover:bg-white/[0.03]",
                    i > 0 && "border-t border-white/10 sm:border-t-0",
                    i % 2 === 1 && "sm:border-l",
                    i >= 2 && "sm:border-t lg:border-t-0",
                    i === 2 && "lg:border-l",
                  )}
                >
                  <IsoIcon icon={p.icon} />
                  <div className="mt-auto pt-10">
                    <h3 className="text-display text-xl">{p.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{p.b}</p>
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
