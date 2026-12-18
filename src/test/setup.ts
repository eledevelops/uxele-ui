import { afterEach, expect, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from "vitest-axe/matchers";
import type { AxeMatchers } from "vitest-axe/matchers";
import "@testing-library/jest-dom/vitest";

expect.extend(matchers);

// jsdom has no matchMedia: fake it as "no media query matches" (so motion is allowed).
window.matchMedia = vi.fn((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

// jsdom has no Web Animations API: element.animate() does nothing in tests.
Element.prototype.animate = vi.fn();

afterEach(() => {
  cleanup();
});

declare module "vitest" {
  interface Matchers<R, T> extends AxeMatchers {}
}
