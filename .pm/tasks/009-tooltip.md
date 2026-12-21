# 009 Tooltip (from uxeledev's Flyout)

**Goal:** a small label that appears on hover and focus, ported from `../uxeledev/src/components/Flyout.jsx` (used on the Skills icons) and fixed for accessibility.
**Who does what:** speed mode (AGENTS.md). Roadmap first, one step per message, wait for "next".
- Concepts to teach briefly:
  - `useState` for open/closed
  - hover + focus events (`onMouseEnter`/`Leave`, `onFocus`/`onBlur`)
  - a keyboard listener for Escape
  - `aria-describedby` vs `aria-labelledby` (a tooltip that adds info vs one that IS the name)
  - WCAG 1.4.13 (content on hover or focus)

## What's wrong with uxeledev's Flyout (fix these in the library)
- `aria-hidden="true"`: screen readers never hear the label.
- `pointer-events-none`: you can't move the mouse onto the tooltip (WCAG 1.4.13 "hoverable").
- No Escape to close it (WCAG 1.4.13 "dismissible").
- It opens through CSS only, so there's no state to track Escape.

## Requirements

### Behavior
- Opens on hover AND on keyboard focus of the trigger. Closes on mouse leave and blur.
- **Hoverable:** the mouse can move from the trigger onto the tooltip without it closing.
- **Dismissible:** Escape closes it without moving focus.
- **Persistent:** it stays open until hover/focus ends or Escape.
- Short delay is optional; not required.

### Accessibility
- Tooltip has `role="tooltip"` and an id (`useId`).
- Default (`kind="description"`): the trigger gets `aria-describedby` → the tooltip. For triggers that already have a name.
- `kind="label"`: the trigger gets `aria-labelledby` → the tooltip. For icon-only triggers (like the Skills icons).
- The trigger must be focusable. If the child isn't (a plain icon), wrap it in a focusable element; decide how with Ele (stop and ask, it changes the API).

### Look (same as uxeledev)
- `rounded-lg`, `border border-coral-100`, `bg-background`, `px-4 py-3`, `text-caption`, `text-foreground`, `max-w-flyout`
- The little arrow (SVG) under it, same colors
- Fade in/out with `duration-slow`. Reduced motion: no fade.
- `placement?: "top" | "bottom"`, default `top`.
- Check contrast: the `coral-100` border is decorative (the text and background carry the meaning), so it doesn't need 3:1. Note it in the docs.

### API (TypeScript)
- `label: ReactNode`, `children` (the trigger), `kind?`, `placement?`, `className?` (through `cn`)

### Stories
- On a Button (description)
- On an icon-only trigger (label), like the Skills icons
- Bottom placement
- Long text wrapping at `max-w-flyout`

### Tests
- Hidden at first; hover shows it (`getByRole("tooltip")`)
- Focus shows it; blur hides it
- Escape hides it, and focus stays on the trigger
- `kind="description"`: trigger has the tooltip as its accessible description
- `kind="label"`: trigger's accessible name is the tooltip text
- No axe violations when open

## Acceptance
- [x] Roadmap shown first; built one step at a time
- [x] `Tooltip.tsx`, `.stories.tsx`, `.test.tsx`; exported from `src/index.ts`
- [x] Keyboard: Tab shows it, Escape hides it; mouse can move onto it
- [x] VoiceOver reads the tooltip text with the trigger
- [x] Stories work in light and dark; a11y addon 0 violations
- [x] All tests pass; build, typecheck and lint pass
- [ ] Committed (if Ele says yes)
