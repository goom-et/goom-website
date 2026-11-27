import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghost-light" | "blue";

const variants: Record<Variant, string> = {
  primary: "bg-foreground text-background hover:opacity-85",
  outline: "border border-border bg-background text-foreground hover:bg-surface",
  light: "bg-white text-[#0b0d12] hover:bg-white/90",
  "ghost-light": "border border-white/35 text-white hover:bg-white/10",
  blue: "bg-[var(--blue)] text-white hover:brightness-110",
};

/**
 * Rectangular uppercase buttons. `to` for pages on this site, `href` for
 * anything else; links that leave the site open in a new tab and show ↗.
 * `lead` puts the → arrow before the text, as on the main call to action.
 */
export function Btn({
  to,
  href,
  children,
  variant = "primary",
  lead = false,
  icon,
  className,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: Variant;
  lead?: boolean;
  icon?: ReactNode;
  className?: string;
}) {
  const external = !!href && /^https?:/.test(href);
  const classes = cn(
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-4 label-caps transition-all duration-200",
    variants[variant],
    className,
  );
  const inner = (
    <>
      {lead && <ArrowRight className="h-3.5 w-3.5" />}
      {icon}
      <span>{children}</span>
      {external && <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  );
}
