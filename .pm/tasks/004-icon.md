# 004 Icon (Ele builds it)

**Goal:** the second component, built by Ele himself using Button as the model.
**Who does what:** Ele writes all the code. Claude Code gives requirements, hints and reviews. **No code from Claude Code** unless Ele is stuck and asks for it.
**Read first:** `../uxeledev/src/components/Icon.jsx` and this repo's `src/components/Button/`.

## Requirements

### Behavior (same as uxeledev)
- Renders an SVG as a CSS mask over a `currentColor` box, so the icon takes the text color of its parent.
- Default: decorative, hidden from screen readers (`aria-hidden`).

### New: meaningful icons
- Optional `label` prop.
- With a `label`: the icon is announced (`role="img"` + `aria-label`), not hidden.
- Why: an icon-only link or button needs a name.

### API (TypeScript)
- `src: string` (required)
- `label?: string`
- `className?: string`, added after the built-in classes
- Short JSDoc on each prop

### Stories
- Copy 2–3 SVGs from `../uxeledev/src/assets/icons/` into a stories-only folder. They are not part of the published library.
- Stories:
  - Default
  - Colored (e.g. `text-accent`)
  - Sizes (`size-4`, `size-6`, `size-10`)
  - With label
- Check that the icon follows dark mode.

### Tests
- Decorative: has `aria-hidden`, no `img` role.
- With label: found by `getByRole("img", { name: … })`.
- `className` reaches the element.
- No axe violations, both cases.

### Hints (not code)
- TypeScript may not know what an `.svg` import is. Look up Vite's client types.
- uxeledev rule: `Icon` always sets `inline-block`. To hide one, use a variant like `dark:hidden`.

## Acceptance
- [ ] `Icon.tsx`, `Icon.stories.tsx`, `Icon.test.tsx` written by Ele; exported from `src/index.ts`
- [ ] Stories work in light and dark; a11y addon shows 0 violations
- [ ] All tests pass; build, typecheck and lint pass
- [ ] Claude Code's review done; Ele fixed what it found
- [ ] Committed (if Ele says yes)
