import { Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { Btn } from "./Btn";
import { Mosaic } from "./Mosaic";
import { brandConfig } from "../../brand.config";

/**
 * Shared closing CTA used at the bottom of every page: a card on the blue
 * mosaic, like the homepage hero.
 */
export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden border-t border-border">
      <Mosaic cols={40} rows={14} seed={11} glow={[0.5, 0.5]} />
      <div className="relative flex justify-center px-5 py-20 sm:py-28">
        <Reveal className="w-full max-w-xl">
          <div className="rounded-[8px] border border-black/5 bg-card p-7 text-center shadow-[0_30px_80px_-30px_rgba(10,25,120,0.6)] sm:p-10">
            <div className="inline-flex items-center gap-2 label-caps text-[10.5px] text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Accepting new projects
            </div>
            <h2 className="mt-5 text-display text-4xl sm:text-5xl">
              Let's build <span className="text-muted-foreground">the next one.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              We partner with ambitious teams to engineer systems that hold up. No fluff, just senior engineering.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Btn to="/contact" lead>
                Start a project
              </Btn>
              <Btn href={`mailto:${brandConfig.contact.email}`} variant="outline" icon={<Mail className="h-3.5 w-3.5" />}>
                <span className="normal-case tracking-normal">{brandConfig.contact.email}</span>
              </Btn>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
