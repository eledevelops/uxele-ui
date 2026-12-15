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
    },
    classGroups: {
      duration: [{ duration: ["fast", "base", "slow"] }],
    },
  },
});

export function cn(...classes: ClassNameValue[]) {
  return twMerge([...classes]);
}
