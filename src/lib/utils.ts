import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Our own utilities (src/styles.css) start with "text-", so tailwind-merge
// would read them as a text colour and drop them next to `text-white` and the
// like. Give each its own group so they never conflict.
type CustomGroup = "text-display" | "text-mono" | "text-shimmer" | "label-caps";

const twMerge = extendTailwindMerge<CustomGroup>({
  extend: {
    classGroups: {
      "text-display": ["text-display"],
      "text-mono": ["text-mono"],
      "text-shimmer": ["text-shimmer"],
      "label-caps": ["label-caps"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
