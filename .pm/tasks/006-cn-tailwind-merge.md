# 006 `cn()` helper with tailwind-merge

**Goal:** a consumer's `className` reliably overrides a component's own classes. Today `className="px-2"` sits next to the built-in `px-4`, and CSS order decides which wins.
**Who does what:** Ele writes it, with a small pattern example first. When Ele asks a question, answer only that question.

## Warm-up: uxele.dev field focus border (5 minutes)
- `../uxeledev/src/components/Field.jsx` still uses `focus:border-accent` (2.7:1, fails WCAG 1.4.11).
- Change it to the library's focus classes (`coral-500` border + ring), same as `useField.ts`.
- Check the contact form on localhost in light and dark.
- Commit/push only if Ele says so (pushing deploys).

## Requirements
- Install `tailwind-merge` (and `clsx` if Claude Code recommends it; say why in one line).
- `src/lib/cn.ts`: one function, `cn(...classes)`, that joins classes and resolves conflicts (last one wins).
- **Configure it for this design system.** By default tailwind-merge doesn't know the custom names and can drop the wrong class. It must know:
  - font sizes: `text-display`, `text-hero`, `text-heading-2xl`, `text-heading-xl`, `text-intro`, `text-heading`, `text-body-lg`, `text-meta`, `text-meta-bold`, `text-body`, `text-body-bold`, `text-caption`, `text-overline`, `text-aside`
  - text colors: every `--text-color-*` name (`text-foreground`, `text-on-button`, `text-success`…)
  - spacing steps that exist: 0, half, 1–6, 8, 10, 12, 16, 24, 32
  - shadows (`shadow-button`, `shadow-glow`), radii, durations
  - Read the names from `src/styles/theme.css`, don't guess.
- Use `cn()` in Button, Icon, TextInput, TextArea (replace the string joins / template literals).

## Tests (`src/lib/cn.test.ts`)
- `cn("px-4", "px-2")` → `"px-2"`
- `cn("text-meta-bold", "text-on-button")` keeps **both** (size + color)
- `cn("text-foreground", "text-error")` → `"text-error"`
- `cn("text-body", "text-heading")` → `"text-heading"`
- falsy values are skipped
- One component test each for Button and TextInput: a `className` override wins

## Acceptance
- [x] uxele.dev field focus border fixed (pushed only if Ele says yes)
- [x] `cn()` written by Ele, configured from `theme.css`, with tests
- [x] Button, Icon, TextInput, TextArea use it; all existing tests still pass
- [x] Storybook unchanged visually, light and dark
- [x] Build, typecheck and lint pass
- [x] Committed (if Ele says yes)
