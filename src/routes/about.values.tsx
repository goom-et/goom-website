import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { CenteredTitle } from "../components/site/Eyebrow";
import { CONTAINER } from "../components/site/layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about/values")({
  head: () => ({
    meta: [
      { title: "About · Values — Goom" },
      { name: "description", content: "The principles that decide what Goom builds and how." },
    ],
  }),
  component: Values,
});

const values = [
  { n: "01", t: "Ship to learn.", b: "Production beats theory. Every internal debate ends with a deployment." },
  { n: "02", t: "Senior, end to end.", b: "Whoever talks to the customer also reads the stack trace at 2am." },
  { n: "03", t: "Boring infrastructure.", b: "We pick proven primitives so we can be clever where it matters." },
  { n: "04", t: "Write less; delete more.", b: "A smaller surface area is the only sustainable speedup." },
  { n: "05", t: "Truthful timelines.", b: "We commit to dates we'd bet our reputation on, then beat them." },
  { n: "06", t: "Respect the user's attention.", b: "Performance is a feature. Latency is a tax we refuse to pass on." },
];

/** Borders for a bordered-cell grid: 1 column, 2 from sm, 3 from lg. */
function cellBorders(i: number) {
  return cn(
    i > 0 && "border-t border-border",
    // two columns
    i === 1 && "sm:border-t-0",
    i % 2 === 1 && "sm:border-l",
    // three columns
    i < 3 && "lg:border-t-0",
    i >= 3 && "lg:border-t",
    i % 3 === 0 ? "lg:border-l-0" : "lg:border-l",
  );
}

function Values() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <CenteredTitle eyebrow="Six principles" title="What decides" muted="what we build." />
          </Reveal>

          <div className="mt-14 grid border border-border sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 60} className="h-full">
                <div
                  className={cn(
                    "group relative flex h-full flex-col p-6 transition-colors duration-500 hover:bg-surface sm:min-h-[240px] sm:p-8",
                    cellBorders(i),
                  )}
                >
                  <span
                    className="pointer-events-none absolute left-0 top-0 h-[2px] w-full bg-[var(--blue)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] text-[var(--blue)]">{v.n}</span>
                  <div className="mt-auto pt-5 sm:pt-10">
                    <h3 className="text-display text-2xl sm:text-[1.75rem] leading-[1.15]">{v.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{v.b}</p>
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
