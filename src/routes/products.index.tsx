import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { Reveal } from "../components/site/Reveal";
import { Btn } from "../components/site/Btn";
import { GoomVerifyOverview } from "../components/products/GoomVerifyOverview";
import { CONTAINER } from "../components/site/layout";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Goom" },
      {
        name: "description",
        content:
          "Software Goom builds, ships and runs itself — starting with Goom Verify, payment verification for Ethiopian businesses.",
      },
      { property: "og:title", content: "Products — Goom" },
      { property: "og:description", content: "Software we build, ship and run ourselves." },
    ],
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Software we build <span className="italic">and run ourselves.</span>
          </>
        }
        description="Client work keeps us sharp. Our own products keep us honest — we live with every decision in production."
      />

      <section className={`${CONTAINER} pb-20 sm:pb-28`}>
        <Reveal>
          <GoomVerifyOverview />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-4 flex flex-col gap-5 rounded-[6px] border border-dashed border-border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border border-border">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="label-caps text-[10px] text-muted-foreground">In the works</p>
                <p className="mt-1 text-display text-2xl">Next product, coming soon.</p>
                <p className="mt-1 max-w-lg text-sm text-muted-foreground">
                  Built to the same rule as our client work: it has to hold up in production without
                  us babysitting it.
                </p>
              </div>
            </div>
            <Btn to="/contact" variant="outline" className="shrink-0">
              Talk to us
            </Btn>
          </div>
        </Reveal>
      </section>

      <ClosingCTA />
    </>
  );
}
