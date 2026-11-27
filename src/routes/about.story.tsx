import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { Eyebrow } from "../components/site/Eyebrow";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about/story")({
  head: () => ({
    meta: [
      { title: "About · Story — Goom" },
      { name: "description", content: "How Goom came to be — and where it's going." },
    ],
  }),
  component: Story,
});

const chapters = [
  {
    y: "2023–24",
    t: "Before Goom",
    body: "Four engineers, working across different companies and continents, kept running into the same class of problems. Bad architecture, bloated teams, and software that couldn't survive the people who built it. The pattern was obvious before the company was.",
  },
  {
    y: "2025",
    t: "Founded in Addis Ababa",
    body: "Goom opens — a software engineering studio of four. One rule from day one: everything we ship must hold in production without us holding it. No juniors. No exceptions. Four engineers, full ownership.",
  },
  {
    y: "2025",
    t: "First engagements",
    body: "Early client work across multiple continents. Not loud, not marketed heavily — the work did the talking. Each project deepened the playbook for the next.",
  },
  {
    y: "Now",
    t: "Building deeper",
    body: "Active client engagements across regions. Our first product, Goom Verify, is out: payment verification for Ethiopian businesses. More in development. Engineering that compounds with every engagement.",
  },
];

function Story() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <Eyebrow>Story</Eyebrow>
          </Reveal>

          {/* Chapters: year column | chapter, in bordered rows */}
          <ol className="mt-10 border-t border-border">
            {chapters.map((c, i) => {
              const now = c.y === "Now";
              return (
                <Reveal
                  as="li"
                  key={c.y + c.t}
                  delay={i * 80}
                  className="group relative grid gap-4 border-b border-border py-10 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-14 lg:grid-cols-[280px_1fr]"
                >
                  <div className="flex items-start gap-3">
                    <span className="relative mt-3 grid h-2.5 w-2.5 place-items-center" aria-hidden="true">
                      <span className={cn("h-2.5 w-2.5", now ? "bg-[var(--blue)]" : "bg-foreground")} />
                      {now && <span className="absolute h-2.5 w-2.5 bg-[var(--blue)]/50 animate-ping-soft" />}
                    </span>
                    <span
                      className={cn(
                        "text-display text-4xl sm:text-5xl",
                        now ? "text-[var(--blue)]" : "text-foreground/25 transition-colors group-hover:text-foreground/50",
                      )}
                    >
                      {c.y}
                    </span>
                  </div>
                  <div>
                    <p className="label-caps text-[10px] text-muted-foreground">Chapter {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-display text-3xl sm:text-4xl">{c.t}</h3>
                    <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {c.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
