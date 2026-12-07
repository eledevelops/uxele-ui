# 002 Button (worked example) + contrast token fixes

**Goal:** the library's first real component, ported from `../uxeledev/src/components/Button.jsx`, fixed to pass WCAG AA contrast. It sets the pattern every later component follows: file layout, props and types, stories, tests, exports.
**Who does what:** Claude Code builds it as the worked example (DECISIONS 2026-12-04, "I do one, Ele does the next"). Explain each piece in a few short lines as you go; Ele asked for shorter explanations. Ele builds the next component (Icon) himself using this one as the model.
**Read first:** DECISIONS entries from 2026-12-06 (button label color, dark status colors, font).

## Requirements

### Tokens (`src/styles/theme.css`)
Figma is already right; `theme.css` is out of date. The Semantic collection's Dark mode has status values that never made it into the export, so dark mode falls back to the light ones. Add the missing Dark values exactly as Figma has them:

| Semantic (Figma) | Dark → primitive | Hex |
|---|---|---|
| color/text-success, color/border-success | green/400 | #4ade80 |
| color/text-error, color/border-error | red/400 | #f87171 |
| color/text-warning, color/border-warning | amber/400 | #fbbf24 |
| color/text-info, color/border-info | blue/400 | #60a5fa |
| color/bg-success / error / warning / info | green/red/amber/blue 500 | #22c55e / #ef4444 / #f59e0b / #3b82f6 |
| color/bg-*-muted | green/red/amber/blue 950 | #052e16 / #450a0a / #451a03 / #172554 |

- From Figma: text style `meta-bold` (20px / 24px line height, Bold) → `--text-meta-bold` next to `meta`. Color tokens (same in both modes): `--background-color-button-hover` coral/500 #e55a28, `--background-color-button-pressed` coral/600 #cc4a1c.
- Before adding, compare the rest of the Semantic Dark values in `theme.css` against this table's pattern and flag any other gaps in the log (don't fix beyond this list without asking).
- Update the Tokens/Colors story so the new values show in both modes.

### Font
- Storybook loads Inter Tight via `@fontsource-variable/inter-tight` (devDependency). The library build must not include it.
- README: one line telling apps to load Inter Tight themselves.

### Button
- **Design source: Figma** (Components page, Button set `206:581`). The uxeledev Button is the old gradient and is superseded.
- **Props:** `variant: "solid" | "gradient"` (default `solid`) — maps to Figma's `Style` property.
- **Solid** (Figma Style=Solid):
  - Default / Focus / Loading: `bg-foreground` + `text-background` label
  - Hover: `bg-button-hover` + `text-background`
  - Pressed: `bg-button-pressed` + `text-background`
  - Disabled: `bg-muted` + `text-disabled`
- **Gradient** (Figma Style=Gradient), left to right, same in both modes:
  - Default / Focus / Loading: coral/500 → coral/700
  - Hover: coral/600 → coral/800
  - Pressed: coral/700 → coral/900
  - Disabled: same as Solid
  - Hover can't animate between two gradients in CSS: keep uxeledev's trick (a second gradient layer that fades in)
- **Every label:** `meta-bold` (20px Bold = WCAG large text, needs 3:1)
- **Loading** (`loading` prop, boolean):
  - Shows a simple spinner next to the label (keep it simple; fancy animations come later)
  - Sets `aria-busy="true"`
  - Ignores clicks while loading, but stays focusable (use `aria-disabled`, not `disabled`)
  - Reduced motion: spinner doesn't spin; show a static indicator
- **Focus on Gradient:** keep the coral outline as in Figma (Ele's call).
- **Contrast:** every label passes 3:1 (large text) in both modes. Verify with the Storybook a11y addon (real browser); jsdom axe can't check contrast.
- **API (TypeScript):** accepts every native `<button>` prop and a `ref` (React 19, no `forwardRef`). `type` defaults to `"button"`. `size` is `"md" | "lg"`, default `md`. A passed `className` is added after the built-in classes. Short JSDoc on each prop.
- **Accessibility:**
  - Native button behavior (Enter and Space activate; disabled can't be clicked or focused)
  - Visible focus indicator, at least 3:1 against the page in both modes
  - Decorative layers hidden from assistive tech
- **Reduced motion:** no transitions when `prefers-reduced-motion: reduce`.
- **No browser access during render** (consumers prerender).
- **Exported** from `src/index.ts` (clears the lint warning).

### Stories
- Default, Large, Disabled, Long label. The theme switch shows both modes. Autodocs page with the prop table.

### Tests
- Renders a button with `type="button"` by default.
- `onClick` fires on click; it doesn't fire when disabled.
- Extra props and `className` reach the `<button>`.
- `ref` points at the `<button>` element.
- `loading`: `aria-busy` is set and clicks don't fire.
- No axe violations.

### Wrap-up
- Short "what a senior dev would change" review, and the pattern to copy for Icon (folder layout, file names, what each file contains).
- Note for the PM in the log: the exact token names added, so task 003 backports the same names to uxeledev.

## Acceptance
- [x] Dark status values match Figma, `meta-bold` and the two button tokens exist, all shown in Tokens/Colors
- [x] Storybook shows Inter Tight; `dist/styles.css` contains no font files
- [x] Button matches the Figma Button set, both Styles, all States, light and dark
- [x] Storybook a11y addon: 0 violations (contrast included) for every story in light and dark
- [x] All tests pass; `npm run build`, `typecheck` and `lint` pass (no warnings)
- [x] `dist/index.d.ts` exports Button and its props type
- [x] Ele can name the 3–4 files a component needs and what each one does
- [ ] Committed (if Ele says yes)
