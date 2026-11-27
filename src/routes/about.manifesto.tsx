import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, HeartHandshake, Layers } from "lucide-react";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { CenteredTitle, Eyebrow } from "../components/site/Eyebrow";
import { IsoIcon } from "../components/site/IsoIcon";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about/manifesto")({
  head: () => ({
    meta: [
      { title: "About · Manifesto — Goom" },
      { name: "description", content: "The Goom manifesto — what we owe the work, the user, and each other." },
    ],
  }),
  component: Manifesto,
});

const items = [
  {
    n: "01",
    icon: BadgeCheck,
    t: "Honesty.",
    body: "We tell the truth about what software can do, what it will cost, and how long it will take. The marketing is the product.",
  },
  {
    n: "02",
    icon: HeartHandshake,
    t: "Care.",
    body: "Every system we ship is a system someone will run at 3am on a Saturday. We build for them.",
  },
  {
    n: "03",
    icon: Layers,
    t: "Compounding.",
    body: "Each project teaches the next one. Each platform makes the next product faster to build. Nothing is one-off.",
  },
];

function Manifesto() {
  return (
    <>
      {/* ── The three things: black band ──────────────────────────────── */}
      <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-y dark:border-white/10 dark:bg-black">
        <div className={CONTAINER}>
          <Reveal>
            <CenteredTitle tone="light" eyebrow="Manifesto · 001" title="We owe the work" muted="three things." />
          </Reveal>

          <div className="mt-14 grid border border-white/10 md:grid-cols-3">
            {items.map((item, i) => (
              <Reveal key={item.n} delay={i * 90} className="h-full">
                <div
                  className={cn(
                    "group flex h-full min-h-[300px] flex-col p-6 transition-colors hover:bg-white/[0.03] sm:p-8",
                    i > 0 && "border-t border-white/10 md:border-l md:border-t-0",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <IsoIcon icon={item.icon} />
                    <span className="font-mono text-[11px] text-white/40">{item.n}</span>
                  </div>
                  <div className="mt-auto pt-10">
                    <h3 className="text-display text-3xl">{item.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing quote ─────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className={CONTAINER}>
          <Reveal>
            <figure className="mx-auto max-w-4xl text-center">
              <Eyebrow>In our words</Eyebrow>
              <blockquote className="mt-6 text-balance text-display text-3xl leading-[1.2] sm:text-4xl lg:text-5xl">
                <span className="text-[var(--blue)]">“</span>The fastest way to ship is to refuse to ship anything you
                wouldn't put your name on.<span className="text-[var(--blue)]">”</span>
              </blockquote>
              <figcaption className="mt-8 label-caps text-[10.5px] text-muted-foreground">
                — Four Engineers · Goom, 2025
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
