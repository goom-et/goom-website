import { brandConfig } from "../../brand.config";

/**
 * Goom brand assets — the pixel "goom" logo, paths from brand.config.ts.
 *
 * LogoMark     → the standalone pixel 'g' mark (tight spaces)
 * Wordmark     → the 'goom' wordmark
 * FullLogo     → same as the wordmark (the new set has no 'goom.et' version)
 * LogoBadge    → the mark in a rounded square (small brand tiles)
 *
 * `tone="invert"` applies CSS invert for use on dark (foreground) backgrounds.
 */

type Tone = "default" | "invert" | "white";

const toneClass = (tone: Tone) =>
  tone === "white"
    ? "brightness-0 invert" // Always white (on surfaces that stay dark in both themes)
    : tone === "invert"
      ? "brightness-0 invert dark:invert-0" // White in light mode (on dark bg), Black in dark mode (on light bg)
      : "dark:brightness-0 dark:invert"; // Black in light mode (on light bg), White in dark mode (on dark bg)

/** The standalone icon mark — used in the nav and tight spots. */
export function LogoMark({
  className = "h-7 w-auto",
  tone = "default",
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <img
      src={brandConfig.logos.mark}
      alt={brandConfig.companyName}
      className={`object-contain ${toneClass(tone)} ${className}`}
      draggable={false}
    />
  );
}

/** The main wordmark. */
export function Wordmark({
  className = "h-5 w-auto",
  tone = "default",
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <img
      src={brandConfig.logos.wordmark}
      alt={brandConfig.companyName}
      className={`object-contain ${toneClass(tone)} ${className}`}
      draggable={false}
    />
  );
}

/** The full logo — use in the footer brand area. */
export function FullLogo({
  className = "h-6 w-auto",
  tone = "default",
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <img
      src={brandConfig.logos.full}
      alt={brandConfig.companyName}
      className={`object-contain ${toneClass(tone)} ${className}`}
      draggable={false}
    />
  );
}

/**
 * @deprecated Use LogoMark instead.
 * Kept for backward compat with any existing imports of StarMark.
 */
export function StarMark({
  className = "h-7 w-7",
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "invert";
}) {
  return <LogoMark className={className} tone={tone} />;
}

/**
 * The mark in a rounded square: the dark badge on light pages and the white
 * badge in dark mode, swapped by the theme class.
 */
export function LogoBadge({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <img
        src={brandConfig.logos.badge}
        alt={brandConfig.companyName}
        className="absolute inset-0 h-full w-full dark:hidden"
        draggable={false}
      />
      <img
        src={brandConfig.logos.badgeWhite}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full dark:block"
        draggable={false}
      />
    </span>
  );
}
