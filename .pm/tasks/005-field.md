# 005 Field (Ele builds it, with pattern examples)

**Goal:** a form field: label, input or textarea, and an error or success message. Ported from `../uxeledev/src/components/Field.jsx`.
**Who does what:** Ele writes the code.
- **New pattern → small code example first.** Claude Code shows each new pattern in a short example that is NOT the Field itself. Then Ele writes the real one.
- **One requirement per message.** Never several at once.
- New patterns in this task:
  - `useId` (auto-generated ids)
  - `aria-describedby` and `aria-invalid`
  - choosing the element at runtime (`input` or `textarea`)
  - testing typing with `userEvent.type`
**Read first:** `../uxeledev/src/components/Field.jsx`, then `src/components/Icon/`.

## Warm-up: Icon in Windows High Contrast (5 minutes)
- In forced-colors mode, the icon (a background color) can disappear.
- Add `forced-colors:bg-[CanvasText]` to Icon.
- Check it with Chrome DevTools → Rendering → "Emulate CSS media feature forced-colors".

## Requirements

### Look (same as uxeledev)
- Label above the input.
- States:
  - Default: 1px `border-border`
  - Focus: accent border + 1px inset ring (2px total, text never shifts)
  - Error: `border-error` + ring, message in `text-error`
  - Valid: `border-success` + ring, checkmark icon, "Looks good!" in `text-success`
- Messages fade in (`starting:opacity-0`). No fade with reduced motion.
- `multiline` makes it a `<textarea>` (no resize handle).

### Accessibility
- Label is linked to the input (`htmlFor` + `id`).
- `id` is optional. Without one, the Field makes its own with `useId`.
- Error: `aria-invalid="true"`, and the message is linked with `aria-describedby`.
- Valid: the success message is linked with `aria-describedby`.
- The checkmark is decorative (hidden from screen readers).

### API (TypeScript)
- `label: string` (required)
- `id?: string`
- `error?: string`
- `valid?: boolean`
- `multiline?: boolean`
- Every other native input prop (`name`, `type`, `value`, `onChange`, `placeholder`…) passes through to the input.
- Short JSDoc on each prop.

### Checkmark
- Use the library's `Icon` in `text-success` (Ele's call). Not the two-color `<img>` from uxeledev.
- Copy `field-valid.svg` into the library (it's a real asset now, not stories-only), so the Field works on its own.
- Decorative: no `label`.

### Stories
- Default, With error, Valid, Multiline, Disabled
- A small "Form" story: 2 fields + the library Button

### Tests
- Label is linked: `getByLabelText` finds the input.
- Typing works: `userEvent.type` changes the value.
- Error: `aria-invalid` is set and the message is the input's description (`toHaveAccessibleDescription`).
- Valid: the success message is the description; no `aria-invalid`.
- `multiline` renders a textarea.
- Extra props reach the input.
- No axe violations: default, error, valid.

## Acceptance
- [x] Icon has the forced-colors fix
- [ ] `Field.tsx`, `Field.stories.tsx`, `Field.test.tsx` written by Ele; exported from `src/index.ts`
- [ ] Stories work in light and dark; a11y addon shows 0 violations
- [ ] VoiceOver reads the label, and the error message after it
- [ ] All tests pass; build, typecheck and lint pass
- [ ] Claude Code's review done; Ele fixed what it found
- [ ] Committed (if Ele says yes)
