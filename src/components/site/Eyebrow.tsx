import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The small "▰ THE PROBLEM" tag that sits above section titles. */
export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 label-caps text-[10.5px]",
        tone === "light" ? "text-white" : "text-foreground",
        className,
      )}
    >
      <span className="h-2 w-3 -skew-x-[20deg] rounded-[1px] bg-[var(--blue)]" aria-hidden="true" />
      {children}
    </div>
  );
}

/** A centred serif section title: tag, a strong first part and a muted second part. */
export function CenteredTitle({
  eyebrow,
  title,
  muted,
  lead,
  tone = "default",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  muted?: ReactNode;
  lead?: ReactNode;
  tone?: "default" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "text-balance text-display text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
          eyebrow && "mt-5",
          light && "text-white",
        )}
      >
        {title}
        {muted && (
          <>
            {" "}
            <span className={light ? "text-white/45" : "text-muted-foreground"}>{muted}</span>
          </>
        )}
      </h2>
      {lead && (
        <p
          className={cn(
            "mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed",
            light ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
