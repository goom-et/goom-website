/**
 * BRAND CONFIGURATION
 * 
 * Central hub for brand variables. Use this file to easily swap out
 * logos, change the company name, or update contact links.
 * 
 * ==========================================
 * NOTE: HOW TO CHANGE FONTS AND COLORS
 * ==========================================
 * To ensure maximum performance and compatibility with Tailwind CSS,
 * brand colors and typography are managed via CSS variables in:
 * 
 *    👉 `src/styles.css`
 * 
 * Look at the top of `src/styles.css` to change the `--font-display` 
 * and `--font-sans` variables. Look inside the `:root` block to change 
 * core colors like `--background`, `--foreground`, the `--blue` accent and
 * the Goom Verify product colour `--verify`. (`--lime` is a legacy alias of
 * `--blue` kept for older class names.)
 */

export const brandConfig = {
  // Brand Identity
  companyName: "Goom",
  legalName: "Goom Engineering Studio",
  tagline: "Software Engineering Studio",
  
  // The public address of the site, used for absolute links such as the
  // share image. Change it to "https://goom.et" once that domain points here.
  siteUrl: "https://goom-ten.vercel.app",

  // Logos (Paths should point to files in the public/ folder).
  // The pixel "goom" logo, Nov 2026. Dark versions are #0E0E10 on transparent;
  // Brand.tsx turns them white in dark mode.
  logos: {
    // The standalone pixel "g" mark (tight spaces, phone menu bar)
    mark: "/logo/goom-mark.svg",

    // The "goom" wordmark (menu bar, footer)
    wordmark: "/logo/goom-wordmark.svg",

    // The new set has no separate "goom.et" logo, so the full logo is the wordmark
    full: "/logo/goom-wordmark.svg",

    // The mark in a rounded square: dark badge for light pages, white badge for dark
    badge: "/logo/goom-badge.svg",
    badgeWhite: "/logo/goom-badge-white.svg",
  },

  // Link-preview image (1200 × 630) shown when the site is shared
  ogImage: "/og-image.png",

  // Contact. Phone only for now: goom.et isn't registered yet, so @goom.et
  // email addresses would bounce. Add an `email` here once mail works, and add
  // company social links only for accounts that really exist.
  contact: {
    phone: "+251 99 430 3183",
    phoneHref: "tel:+251994303183",
  },
} as const;
