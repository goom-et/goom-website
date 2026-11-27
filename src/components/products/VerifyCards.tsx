import { ArrowRightLeft, Check, Copy, X, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { goomVerify } from "@/lib/products";

/**
 * Small pieces of Goom Verify's interface, drawn as white cards for the
 * product overview. Figures are illustrative and match the product's own
 * website.
 */

export type ResultTone = "ok" | "bad" | "warn" | "dup";

const TONES: Record<ResultTone, { icon: LucideIcon; hex: string; cssVar: string }> = {
  ok: { icon: Check, hex: "#007d50", cssVar: "var(--ok)" },
  bad: { icon: X, hex: "#cc2827", cssVar: "var(--bad)" },
  warn: { icon: ArrowRightLeft, hex: "#b17000", cssVar: "var(--warn)" },
  dup: { icon: Copy, hex: "#7c3aed", cssVar: "var(--dup)" },
};

/**
 * A payment result chip in the product's own status colours.
 * `onWhite` pins the light-mode colours for cards that stay white at night.
 */
export function ResultBadge({
  tone,
  children,
  onWhite = false,
  className,
}: {
  tone: ResultTone;
  children: ReactNode;
  onWhite?: boolean;
  className?: string;
}) {
  const t = TONES[tone];
  const color = onWhite ? t.hex : t.cssVar;
  const Icon = t.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold",
        className,
      )}
      style={{ color, backgroundColor: `color-mix(in oklab, ${color} 12%, transparent)` }}
    >
      <Icon className="h-3 w-3" strokeWidth={3} />
      {children}
    </span>
  );
}

type CardProps = { className?: string; style?: CSSProperties };

export function VerifiedCard({ className, style }: CardProps) {
  return (
    <div className={cn("float-card w-52 p-4 text-left", className)} style={style}>
      <p className="text-[11px] text-neutral-500">telebirr · 21:15</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight">
        1,250.00 <span className="text-sm font-normal text-neutral-500">ETB</span>
      </p>
      <ResultBadge tone="ok" onWhite className="mt-2.5">
        Verified
      </ResultBadge>
    </div>
  );
}

export function FoundAtBankChip({ className, style }: CardProps) {
  return (
    <div
      className={cn("float-card flex items-center gap-2.5 !rounded-full py-2 pl-2 pr-4 text-left", className)}
      style={style}
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#007d50] text-white">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
      <span>
        <span className="block text-[10px] text-neutral-500">Found at the bank</span>
        <span className="block font-mono text-xs font-semibold">CK47R9T2QA</span>
      </span>
    </div>
  );
}

export function ReconciledCard({ className, style }: CardProps) {
  return (
    <div className={cn("float-card w-56 p-4 text-left", className)} style={style}>
      <p className="flex items-center justify-between text-[11px] text-neutral-500">
        Tonight · reconciled
        <span className="grid h-4 w-4 place-items-center rounded-full bg-[#007d50] text-white">
          <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
        </span>
      </p>
      <p className="mt-1 text-xl font-semibold tracking-tight">
        34,030.00 <span className="text-xs font-normal text-neutral-500">ETB</span>
      </p>
      <p className="mt-1 text-[11px] text-neutral-500">75 payments · 2 duplicates blocked</p>
    </div>
  );
}

export function AlreadyUsedCard({ className, style }: CardProps) {
  return (
    <div className={cn("float-card w-52 p-4 text-left", className)} style={style}>
      <p className="text-[11px] text-neutral-500">CBE transfer · 21:32</p>
      <p className="mt-1 font-mono text-sm font-semibold tracking-tight">FT26323MH8R6</p>
      <ResultBadge tone="dup" onWhite className="mt-2.5">
        Already used
      </ResultBadge>
    </div>
  );
}

/** The six supported banks and wallets as overlapping logos on white discs. */
export function BankStack({ ring = "white", size = "md" }: { ring?: string; size?: "sm" | "md" }) {
  const disc = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const img = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className="flex -space-x-2" aria-hidden="true">
      {goomVerify.banks.map((b) => (
        <span
          key={b.name}
          className={cn(
            "grid place-items-center overflow-hidden rounded-full border-2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]",
            disc,
          )}
          style={{ borderColor: ring }}
        >
          <img src={b.logo} alt="" className={cn("object-contain", img)} loading="lazy" />
        </span>
      ))}
    </div>
  );
}
