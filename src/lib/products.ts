/**
 * PRODUCTS
 *
 * Goom's own products, as shown on the homepage and /products. Each product
 * gets a short overview here and a link to its own website for the details,
 * sign-up and support — this site does not repeat the product's full pages.
 * To add a product, add an entry to `products` and give it an overview block.
 *
 * Goom Verify copy is taken from the product's own website
 * (goomverify-web/dashboard), where every claim is something the product does
 * today. Keep it that way: no feature goes here before it ships.
 */

/** The Goom Verify website. Change this one line if the product moves domain. */
const GOOM_VERIFY_SITE = "https://goomverify.vercel.app";

export type Bank = { name: string; logo: string };

export const goomVerify = {
  slug: "goomverify",
  name: "Goom Verify",
  badge: "New",
  category: "Payments · Ethiopia",
  headline: ["Verified at the table.", "Reconciled every night."],
  short: "Payments verified at the table.",
  summary:
    "Goom Verify checks each telebirr and bank payment with the bank itself in seconds, then balances your whole day — by bank, by staff member and by branch — before you lock up.",
  highlights: [
    "Staff scan the receipt's QR code, snap the success screen or type the transaction ID",
    "Catches edited screenshots, receipts shown twice and money paid to someone else",
    "A nightly reconciliation by bank, staff member and branch",
  ],
  trial: "15-day free trial · No card needed",

  links: {
    site: GOOM_VERIFY_SITE,
    signup: `${GOOM_VERIFY_SITE}/auth/signup`,
    support: "https://t.me/goomverify_support",
  },

  banks: [
    { name: "telebirr", logo: "/products/goomverify/banks/telebirr.png" },
    { name: "Commercial Bank of Ethiopia", logo: "/products/goomverify/banks/cbe.png" },
    { name: "CBE Birr", logo: "/products/goomverify/banks/cbe_birr.png" },
    { name: "Dashen Bank", logo: "/products/goomverify/banks/dashen.png" },
    { name: "Bank of Abyssinia", logo: "/products/goomverify/banks/abyssinia.png" },
    { name: "M-Pesa", logo: "/products/goomverify/banks/mpesa.png" },
  ] satisfies Bank[],
} as const;

export const products = [goomVerify] as const;
