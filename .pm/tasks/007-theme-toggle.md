# 007 ThemeToggle (Ele builds it, with pattern examples)

**Goal:** the light/dark switch, ported from `../uxeledev/src/components/ThemeToggle.jsx`.
**Who does what:** Ele writes the code.
- New pattern → small code example first (not the ThemeToggle itself), then Ele writes the real one.
- One requirement per message.
- When Ele asks a question: a hint that answers only that question.
- New patterns in this task:
  - controlled component (`isDark` + `onToggle` come from the parent)
  - `useRef` to reach a DOM element
  - the Web Animations API (`element.animate()`) instead of GSAP
  - `aria-pressed`
**Read first:** `../uxeledev/src/components/ThemeToggle.jsx`, then `src/components/Icon/`.

## Warm-up (10 minutes)
1. **`cn` leftovers:** `useField` (`controlClass`) and `FieldShell` (label, checkmark) still use template literals. Switch them to `cn()`. Tests must still pass.
2. **VS Code auto-import:** add `.vscode/settings.json` with `typescript.preferences.autoImportFileExcludePatterns` excluding `**/node_modules/tailwind-merge/src/**`. Commit it (`.gitignore` already allows `.vscode/extensions.json`; allow `settings.json` too).

## Requirements

### Look and motion (same as uxeledev)
- Round 32px button, `text-foreground`, `hover:text-accent`.
- Moon (light mode) and sun (dark mode) stacked, crossfading with `dark:` opacity.
- After each click, a coral glow blooms out and fades (scale 0.6 → 1.6, opacity 1 → 0, about 0.9s, ease-out).
- **No GSAP in the library.** Use `element.animate()` on the glow (`useRef`).
- Reduced motion: the theme still switches; skip the glow.

### API (TypeScript)
- `isDark: boolean` (required)
- `onToggle: () => void` (required)
- `className?: string` (through `cn`)
- The component doesn't store the theme. The parent owns it (localStorage, the `dark` class). A shared `useTheme` hook comes in 010.

### Accessibility
- Native `<button type="button">`.
- Use `aria-pressed={isDark}` with a fixed label, `aria-label="Dark mode"`. Don't change the label with the state.
  - Why: with `aria-pressed`, screen readers say "Dark mode, toggle button, selected/not selected". A changing label plus a pressed state would contradict each other.
  - uxeledev changes its label instead. Both are valid; the library uses the toggle pattern.
- The icons and the glow are decorative (`aria-hidden`).
- Focus: the global `:focus-visible` outline.

### Icons
- Copy `moon.svg` and `sun.svg` from `../uxeledev/src/assets/icons/` into the component folder (real assets, like `field-valid.svg`).
- Render them with the library `Icon`.

### Stories
- Default: a story wrapper keeps `isDark` in state and toggles the `dark` class on `<html>`, so the toggle switches Storybook's theme.
- Note in the story docs: the toolbar theme switch and this toggle both change the same class.

### Tests
- Renders a button named "Dark mode".
- `aria-pressed` is `"false"` when `isDark` is false, `"true"` when true.
- A click calls `onToggle` once (`vi.fn()`).
- `className` override wins (`.not.toHaveClass`).
- No axe violations.
- jsdom has no `element.animate`. Hint: guard it or mock it in the test setup.

## Acceptance
- [x] Warm-up: `useField` and `FieldShell` use `cn`; VS Code setting committed
- [x] `ThemeToggle.tsx`, `.stories.tsx`, `.test.tsx` written by Ele; exported from `src/index.ts`
- [x] Glow works with `element.animate()`; skipped with reduced motion; no GSAP dependency
- [x] VoiceOver: "Dark mode, toggle button", and the selected state changes on click
- [ ] All tests pass; build, typecheck and lint pass; a11y addon 0 violations
- [x] Committed (if Ele says yes)
