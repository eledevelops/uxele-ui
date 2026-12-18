import { extendTailwindMerge, type ClassNameValue } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display",
        "hero",
        "heading-2xl",
        "heading-xl",
        "intro",
        "heading",
        "body-lg",
        "meta",
        "meta-bold",
        "body",
        "body-bold",
        "caption",
        "overline",
        "aside",
      ],
      spacing: ["half"],
      // --container-* in theme.css (max-w-modal, max-w-case-frame, ...)
      container: ["navbar", "intro", "case-study", "case-frame", "modal", "card-fan", "flyout"],
    },
    classGroups: {
      duration: [{ duration: ["fast", "base", "slow"] }],
    },
  },
});

export function cn(...classes: ClassNameValue[]) {
  return twMerge([...classes]);
}
