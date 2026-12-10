# 003 Backport the contrast fixes to uxele.dev (live site)

**Goal:** the live site passes WCAG AA contrast and uses the same tokens as the library. This is a stopgap. Task 014 later switches uxeledev to the `@uxele/ui` package.
**Where:** the code changes happen in `../uxeledev`. Follow its own `CLAUDE.md` ("How we work"). The session log still goes in this repo's `.pm/LOG.md`.
**Who does what:** mostly copying known values. Ask Ele each step whether he codes it or you build it.
**Careful:** pushing `main` in uxeledev deploys the live site. Commit and push only when Ele says so.

## Requirements

### Tokens (`../uxeledev/src/theme.css`)
Copy from this repo's `src/styles/theme.css`, same names and values:
- `--text-meta-bold` (20 / 24, Bold)
- `--background-color-button`, `--text-color-on-button` (inverted in dark)
- `--background-color-button-hover` (coral/500), `--background-color-button-pressed` (coral/600)
- Dark-mode status colors: text, border, bg, muted (the full list is in LOG 2026-12-07)
- `--animate-spin` + `@keyframes spin`

### Palette primitives (both repos)
- Figma already has green/red/amber/blue **400, 500, 950** in Primitives.
- `theme.css` doesn't, so the dark status values are raw hex.
- Add them to the palette section in both repos (e.g. `--color-green-400`), and point the dark status values at them, so the next Figma export stays in sync.

### Cleanup (this repo)
- `src/styles/theme.css` has the `--text-meta-bold` block twice (around lines 74–80). Remove the duplicate.

### Button (`../uxeledev/src/components/Button.jsx`)
- Restyle to the library's **Gradient** Button:
  - Default: coral/500 → coral/700
  - Hover: coral/600 → coral/800 (keep the fade-in layer trick)
  - Pressed: coral/700 → coral/900
  - Label: white (`text-background`), `meta-bold`
  - Focus: the global coral `:focus-visible` outline
  - Disabled: as in the library
- Stays JavaScript (`.jsx`). Copy class choices from `src/components/Button/Button.tsx`, not the TypeScript.
- It's used in 2 places. Check both:
  - `src/sections/Contact.jsx` (size `lg`)
  - `src/components/ContactModal.jsx` (submit, disabled while sending)
- The label grows from 16px to 20px. Check that nothing wraps or overflows on mobile and desktop.

### 404 page (`../uxeledev/404.html`)
- Its "Back home" link copies the old Button classes. Update it to match.

### Status text
- The contact form's error and success text should pass in dark mode once the tokens are in. Check it.

## Checks
- Contrast passes in light and dark, desktop and mobile (axe DevTools or the browser's contrast checker)
- Lighthouse accessibility still 100 on mobile
- `npm run build` (prerender included) and `npm run lint` pass

## Acceptance
- [x] Tokens and palette primitives copied; the dark status values use the primitives
- [x] Duplicate `meta-bold` removed in this repo
- [x] Contact CTA, contact form submit and 404 link use the new Gradient look
- [x] Contrast passes in light and dark; contact form errors readable in dark
- [x] Lighthouse accessibility 100 (mobile); build and lint pass
- [x] Committed and pushed (only if Ele says yes; pushing deploys)
