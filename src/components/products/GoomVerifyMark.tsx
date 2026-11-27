import { cn } from "@/lib/utils";

/**
 * The Goom Verify logo: the Goom "g" in Goom Verify blue (#1D3FBF), the same
 * shape as the product's favicon. `white` for dark or blue surfaces;
 * `onWhite` pins the product blue for tiles that stay white in dark mode
 * (the theme's --verify lightens at night).
 */
export function GoomVerifyMark({
  className,
  white = false,
  onWhite = false,
}: {
  className?: string;
  white?: boolean;
  onWhite?: boolean;
}) {
  const fill = white ? "#fff" : onWhite ? "#1D3FBF" : "currentColor";
  return (
    <svg
      viewBox="0 0 28.4 41.9"
      aria-hidden="true"
      className={cn("h-6 w-auto shrink-0", className)}
      fill={fill}
      style={white || onWhite ? undefined : { color: "var(--verify)" }}
    >
      <polygon points="28.4,31.1 28.4,36.9 23.5,41.9 4.9,41.9 0,36.9 0,31.1 6.8,31.1 6.8,34.1 7.7,35.1 20.6,35.1 21.6,34.1 21.6,31.1" />
      <path d="M23.5,28.4H4.9L0,23.5V4.9L4.9,0h18.5l4.9,4.9v18.5L23.5,28.4z M7.7,21.6h12.9l1-1V7.7l-1-1H7.7l-1,1v12.9L7.7,21.6z" />
    </svg>
  );
}

/** Mark + name, for headers and cards. */
export function GoomVerifyLogo({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <GoomVerifyMark white={white} className="h-5" />
      <span className={cn("text-display text-lg tracking-tight", white ? "text-white" : "text-foreground")}>
        Goom Verify
      </span>
    </span>
  );
}
