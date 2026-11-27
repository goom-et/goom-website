import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { Eyebrow } from "../components/site/Eyebrow";
import { Mosaic } from "../components/site/Mosaic";
import { CONTAINER } from "../components/site/layout";

export const Route = createFileRoute("/about/press")({
  head: () => ({
    meta: [
      { title: "About · Press — Goom" },
      { name: "description", content: "Press resources, mentions, and brand assets for Goom." },
    ],
  }),
  component: Press,
});

const mentions = [
  { src: "TechBrief", t: "The studio betting on senior-only engineering", d: "2026 · 05" },
  { src: "Builder Weekly", t: "Inside the studio shipping at startup speed for enterprise scale", d: "2026 · 04" },
  { src: "The Stack", t: "Sub-second dispatch: rewiring fleets in realtime", d: "2026 · 03" },
  { src: "Distributed", t: "Why senior-only engineering teams keep winning", d: "2026 · 02" },
];

const assets = [
  { t: "Brand kit", d: "Logos, wordmark, and clearspace rules (SVG · PNG)" },
  { t: "Studio imagery", d: "Workspace and systems diagrams for press use" },
  { t: "Team portraits", d: "High-resolution editorial portraits" },
];

function Press() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16`}>
          {/* Mentions */}
          <div>
            <Reveal>
              <Eyebrow>Press · In the wild</Eyebrow>
            </Reveal>
            <Reveal delay={100} className="mt-6 block">
              <ul className="border-t border-border">
                {mentions.map((m) => (
                  <li key={m.t} className="border-b border-border">
                    <a
                      href="#"
                      className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 py-6 transition-colors hover:bg-surface sm:items-center sm:gap-6 sm:px-4 sm:py-8"
                    >
                      <span className="pt-1 font-mono text-[11px] text-muted-foreground sm:pt-0">{m.d}</span>
                      <span>
                        <span className="block text-display text-2xl leading-tight sm:text-3xl">{m.t}</span>
                        <span className="mt-2 block label-caps text-[10px] text-muted-foreground">{m.src}</span>
                      </span>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--blue)] sm:mt-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Assets + inquiries */}
          <div>
            <Reveal>
              <Eyebrow>Brand assets</Eyebrow>
            </Reveal>
            <Reveal delay={100} className="mt-6 block">
              <ul className="divide-y divide-border rounded-[6px] border border-border">
                {assets.map((a) => (
                  <li key={a.t}>
                    <a href="#" className="group flex items-center gap-4 p-5 transition-colors hover:bg-surface">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border border-border transition-colors group-hover:border-transparent group-hover:bg-[var(--blue)] group-hover:text-white">
                        <Download className="h-4 w-4" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium">{a.t}</span>
                        <span className="block text-xs text-muted-foreground">{a.d}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200} className="mt-4 block">
              <div className="relative grid min-h-[220px] place-items-center overflow-hidden rounded-[6px] p-5">
                <Mosaic cols={18} rows={10} seed={71} glow={[0.5, 0.5]} />
                <div className="float-card relative w-full max-w-xs p-5">
                  <p className="flex items-center gap-2 label-caps text-[10px] text-neutral-500">
                    <Mail className="h-3.5 w-3.5" /> Press inquiries
                  </p>
                  <a
                    href="mailto:press@goom.et"
                    className="mt-3 block text-display text-2xl text-[#0b0d12] transition-colors hover:text-[#4361ff]"
                  >
                    press@goom.et
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
