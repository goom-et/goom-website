import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Mosaic } from "./Mosaic";
import { CONTAINER } from "./layout";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-16 items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {description && <p className="text-base sm:text-lg text-muted-foreground max-w-xl">{description}</p>}
    </div>
  );
}

/** A stable small number from a string, so each page gets its own mosaic. */
function seedFrom(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h) % 997;
}

/**
 * The top of every inner page: tag, serif title and lead, left-aligned,
 * closed off by a strip of the blue mosaic. `children` renders under the
 * description (buttons, chips).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mb-14 border-b border-border sm:mb-20">
      <div className={`${CONTAINER} pb-12 pt-14 sm:pb-16 sm:pt-20`}>
        <Eyebrow className="animate-rise">{eyebrow}</Eyebrow>
        <h1
          className="mt-5 max-w-4xl text-balance text-display text-4xl sm:text-5xl lg:text-[4rem] animate-rise"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg animate-rise"
            style={{ animationDelay: "160ms" }}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 animate-rise" style={{ animationDelay: "240ms" }}>
            {children}
          </div>
        )}
      </div>
      <div className="relative h-14 overflow-hidden border-t border-border sm:h-20">
        <Mosaic cols={80} rows={4} seed={seedFrom(eyebrow)} glow={[0.82, 0.5]} />
      </div>
    </section>
  );
}
