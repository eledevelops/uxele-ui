import { describe, expect, test } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  test("test classes are merge properly", () => {
    expect(cn("px-4", "px-2")).toBe("px-2");
  });

  test("font size and color are correct", () => {
    expect(cn("text-meta-bold", "text-on-button")).toBe("text-meta-bold text-on-button");
  });

  test("text colors - keep last", () => {
    expect(cn("text-foreground", "text-error")).toBe("text-error");
  });

  test("two fonts sizes - keep last", () => {
    expect(cn("text-body", "text-heading")).toBe("text-heading");
  });

  test("falsy values are skipped", () => {
    expect(cn("px-4", false, undefined, null, "py-2")).toBe("px-4 py-2");
  });

  test("custom max-width sizes - keep last", () => {
    expect(cn("max-w-modal", "max-w-none")).toBe("max-w-none");
    expect(cn("max-w-modal", "max-w-case-frame")).toBe("max-w-case-frame");
  });
});
