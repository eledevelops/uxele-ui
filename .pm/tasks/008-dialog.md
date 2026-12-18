# 008 Dialog

**Goal:** a modal dialog, ported from `../uxeledev/src/components/ContactModal.jsx` and `CaseStudy.jsx`. Both already use the native `<dialog>` element.
**Who does what:** speed mode (see AGENTS.md). Claude Code builds it and teaches as it goes. Ele writes a part only if he asks to.
- Concepts to teach briefly while building:
  - `useEffect` reacting to a prop (`open` → `showModal()` / `close()`)
  - native `<dialog>` events (`close`, `cancel`)
  - `useId` for `aria-labelledby`
  - `children` as a prop
**Read first:** `../uxeledev/src/components/ContactModal.jsx` (lines ~30–90 and 156–190).

## Warm-up: finish ThemeToggle (10 minutes)
1. Check the Storybook a11y panel for ThemeToggle in light and dark. Tick 007's last box.
2. Add a reduced-motion test: fake `matchMedia` to return `matches: true`, click, expect `animate` not called.
3. Story: start `isDark` from the current `<html>` class, so it matches the toolbar theme.

## Requirements

### Behavior
- Controlled: `open: boolean` + `onClose: () => void`.
- When `open` becomes true → `showModal()`. False → `close()`.
- Escape closes it. The native dialog fires `close`; call `onClose` from there.
- Clicking the backdrop closes it (`closeOnBackdrop?: boolean`, default `true`).
- Focus: moves into the dialog on open and back to the trigger on close (native behavior; check it).
- Background page doesn't scroll while open. uxeledev does this in `theme.css`; reuse that rule.

### Look (same as uxeledev)
- Frosted backdrop: `backdrop:bg-glass-strong backdrop:backdrop-blur-glass`
- `rounded-2xl`, `border border-border`, `shadow-glow`, `bg-background`
- Open/close: fade + 16px rise, backdrop fades slower (copy uxeledev's transition classes)
- Sizes: `size?: "md" | "lg"` (`md` = contact form width, `lg` = case study width). On phones, `lg` is full screen.
- Close button (X) top-right, using the library `Icon` + an accessible label.

### API (TypeScript)
- `open`, `onClose`, `title: string`, `children`, `size?`, `closeOnBackdrop?`, `className?` (through `cn`)
- The title renders as the dialog's heading and names it (`aria-labelledby` + `useId`).

### Reduced motion
- No rise or fade; it shows instantly.

### Stories
- Default: a Button opens a Dialog with some text
- With form: TextInput + TextArea + Button inside (like the contact form)
- Large: long scrolling content (like a case study)

### Tests
- jsdom has no `showModal`/`close`. Add fakes to `src/test/setup.ts` (Claude Code can write these, like the `animate` fake).
- Closed: no dialog in the accessible tree.
- Open: `getByRole("dialog", { name: "…" })` finds it.
- The close button calls `onClose`.
- The `close` event (Escape) calls `onClose`.
- Backdrop click closes; `closeOnBackdrop={false}` doesn't.
- No axe violations when open.

## Acceptance
- [ ] Warm-up done; 007's last box ticked
- [ ] `Dialog.tsx`, `.stories.tsx`, `.test.tsx`; exported from `src/index.ts`; Ele got the short concept notes
- [ ] Keyboard: Tab stays inside, Escape closes, focus returns to the trigger
- [ ] VoiceOver: reads the dialog's title when it opens
- [ ] Stories work in light and dark; a11y addon 0 violations
- [ ] All tests pass; build, typecheck and lint pass
- [ ] Committed (if Ele says yes)
