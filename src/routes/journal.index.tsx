import { createFileRoute } from "@tanstack/react-router";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Clock } from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { Reveal } from "../components/site/Reveal";
import { Btn } from "../components/site/Btn";
import { CONTAINER } from "../components/site/layout";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — Goom" },
      { name: "description", content: "Notes from the Goom engineering team — practice over theory." },
      { property: "og:title", content: "Journal — Goom" },
      { property: "og:description", content: "Engineering notes from Goom." },
    ],
  }),
  component: Journal,
});

function Journal() {
  return (
    <>
      <PageHero
        eyebrow="JOURNAL"
        title={<>Field notes <span className="italic">coming soon.</span></>}
        description="Our engineering journal is currently inactive while we focus on client delivery. Direct updates will resume here."
      />

      <section className={`${CONTAINER} pb-20 sm:pb-28`}>
        <Reveal>
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-[6px] border border-dashed border-border px-6 py-12 text-center sm:px-12 sm:py-16">
            <span className="grid h-11 w-11 place-items-center rounded-[4px] border border-border text-[var(--blue)]">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-display text-3xl sm:text-4xl">Journal Inactive</h2>
            <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
              We are not publishing new field reports at this time. Check back soon or view our work and services.
            </p>
            <Btn to="/services" lead className="mt-8">
              Explore Our Services
            </Btn>
          </div>
        </Reveal>
      </section>
      <ClosingCTA />
    </>
  );
}
