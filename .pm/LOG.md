# Session log

Written by Claude Code at the end of each session (`/wrap-up`). The PM reads it on "sync". Newest at the bottom.

## 2026-12-04: Task 001
**Done:** Steps 1–7 of the scaffold. Ele wrote: `git init`, `package.json` (fields + `exports`), `tsconfig.json`, `vite.config.ts`, `src/index.ts`, `src/styles/index.css`, `.storybook/preview.tsx` + `main.ts` edits, `src/tokens/Colors.stories.tsx`, `src/test/setup.ts`, `src/test/axe.test.tsx`, scripts. Claude Code ran the main dev install. All four tooling checks pass (build, dev, test, typecheck/lint); boxes ticked. Versions: Vite 8.4, React 19.3, Tailwind 4.3, Storybook 11.0.2, Vitest 5.1, TypeScript 6.0.3 (7 is blocked by `vite-plugin-dts` → `@volar/typescript` peer `<7`). Lint has one expected warning (`export {}` in `src/index.ts`, goes away with the first real export).
**Learned:** peerDependencies vs dependencies and how Node resolves `react` up the `node_modules` tree; `.ts` vs `.tsx`; Tailwind scans files as text (no dynamic class names); Storybook stories/meta/decorators; Testing Library + axe in jsdom (no contrast checks there). Hard: the step 8 check. Ele had peerDependencies mostly right, but mixed up `exports` (JS + `.d.ts`, CSS is a separate entry) and `external` (bundler level, not npm). He asked for shorter explanations and wants to build confidence.
**Decisions:**
- `source("../")` in `index.css` so Tailwind only scans `src/`.
- Vitest config lives in `vite.config.ts`; explicit `vitest` imports (no globals), so `cleanup()` is called manually in the setup file.
- `vitest-axe` types are augmented manually (`declare module "vitest" { interface Matchers<R, T> extends AxeMatchers {} }`), because the package's own types target old Vitest.
- Learning mode for components: Claude builds one as a worked example, then Ele builds the next one himself.
**Blockers:** none.
**Questions for PM:**
- Dark-mode status text colors (`text-success` / `text-error` / `text-info`) are ~4.0–4.3:1 on `#0a0a0a`. They pass only as large text and would fail WCAG 1.4.3 at body size. They need dark values before Field (004) shows error text.
- Font: `theme.css` expects "Inter Tight Variable", but the library doesn't load it (Storybook uses the system font). Should the library ship the font or leave it to the app?
- Task 002/003 briefs: write them as requirements, not code. Suggested pairing: Button (Claude's worked example) → Icon (Ele builds).
**Next:** Ele retries step 8 questions 1 and 2 in one sentence each, then tick the walkthrough box, then step 9 (GitHub repo `eledevelops/uxele-ui` + first commit, only if Ele says yes).

## 2026-12-06: Task 001 (finished)
**Done:** Step 8: walkthrough completed. Step 9: Ele installed the GitHub CLI, made the first commit (`0ca2338`) and created the public repo `eledevelops/uxele-ui` with `gh repo create --push`, all typed himself. All 6 acceptance boxes ticked. Task 001 is complete.
**Learned:** Ele can now explain `peerDependencies` (npm would otherwise install a second React → "Invalid hook call") and `exports` (`index.js` runs in the browser, `index.d.ts` gives autocomplete and type errors, and the CSS is a separate entry). New: types are removed at build time, so `.d.ts` is the only part of the library developers see. Practiced git and the GitHub CLI: `add`, `status`, `commit` with a Conventional Commits prefix, `gh auth login`, `gh repo create`.
**Decisions:**
- The repo is public on GitHub (`eledevelops/uxele-ui`).
**Blockers:** none.
**Questions for PM:**
- Ready for the task 002 brief. Please write it as requirements, not code. Plan: Claude builds Button as the worked example, then Ele builds Icon (003) himself.
- The two open questions from 2026-12-04 still stand: dark-mode status text contrast, and whether the library ships the Inter Tight font.
**Next:** Task 002 Button: read `../uxeledev/src/components/Button.jsx`, then build it together as the worked example.

## 2026-12-07: Task 002
**Done:** Button is built, tested, documented and committed (`85fc54a`). All 8 acceptance boxes ticked. Ele typed almost all of it from Claude Code's step-by-step explanations: `src/components/Button/Button.tsx` (solid + gradient, md/lg, disabled, loading with spinner and `aria-busy`), `Button.stories.tsx` (Default, Gradient, Large, Disabled, Loading, LongLabel + autodocs), `Button.test.tsx` (7 tests: default `type="button"`, click, disabled, loading, className/extra props, ref, axe) and the exports in `src/index.ts`. Claude Code built: the dark status fixes and button tokens in `theme.css`, the automatic token page (`Colors.stories.tsx`, reads `theme.css?raw`), the font in Storybook, `jest-dom` in `src/test/setup.ts`, and the dark-mode inversion (step 7). New devDependencies: `@testing-library/user-event`, `@testing-library/jest-dom` (v8, its types already fit Vitest 5). Ele did the VoiceOver check: name + "button" read, Disabled says "dimmed" and leaves the Tab order, Loading says "dimmed" and stays focusable.
Token names for task 003 (backport to uxeledev):
- `--text-meta-bold` (1.25rem, line-height 1.5rem, weight 700)
- `--background-color-button-hover` (#e55a28) and `--background-color-button-pressed` (#cc4a1c), same in both modes
- NEW: `--background-color-button` (light #111111 / dark #f5f5f5) and `--text-color-on-button` (light #fafafa / dark #111111)
- Dark status: bg success/error/warning/info #22c55e / #ef4444 / #f59e0b / #3b82f6; muted #052e16 / #450a0a / #451a03 / #172554; text and border #4ade80 / #f87171 / #fbbf24 / #60a5fa
- `--animate-spin: spin 1s linear infinite` + `@keyframes spin`
**Learned:** TypeScript for the first time: prop types (`ComponentProps<"button"> & {...}`), union types (`"solid" | "gradient"`), `string[]`, `Record<string, string>`, generics like `MouseEvent<HTMLButtonElement>`, `export type`. React: destructuring with defaults, `...props`, conditional rendering with `&&`, nested ternaries for classes, wrapping `onClick`. Testing: `describe`/`test`, `getByRole` with a name, `vi.fn()`, `userEvent`, `async`/`await`, matchers come from jest-dom. Storybook: meta, `args`, each export = one story. Hard: long code blocks (Ele broke them into chunks to understand them), and placement mistakes (a duplicated paste, a closing `});` too early, `.components` path). Ele said nobody remembers all of this; the goal is knowing the pieces well enough to read the docs. He agreed.
**Decisions:**
- Focus = the global coral `:focus-visible` outline (`accent-hover`, ~4.1:1), not Figma's inner 2px `border-accent` (2.7:1 against the page, fails).
- `lg` size = `px-8 py-4` (Figma only has `md`).
- Solid button is inverted in dark mode (white button, dark label) with new `bg-button` / `text-on-button` tokens. `bg-foreground` is unchanged, because uxeledev panels use it.
- Loading keeps the button focusable (`aria-disabled` + `aria-busy`, clicks blocked in the handler); Disabled uses native `disabled`.
**Blockers:** none.
**Questions for PM:**
- Figma's dark Solid button is `#1a1a1a` on `#0a0a0a` (~1.1:1, the shape disappears). Code now inverts it. Please update Figma: add `color/bg-button` and `color/text-on-button` (values above), and set Solid to them.
- The palette has no named variables for the 400/500/950 steps used by the dark status colors; the values are raw hex in `theme.css`. Add them to Figma's palette so the next export stays in sync?
- Figma Loading has no spinner; code has one (per the brief). Add it to Figma?
- Storybook Docs pages don't turn dark (Docs paints its own white background). Single stories do. Theme the Docs page later, or accept it?
- Task 003 should include the two new `button` / `on-button` tokens, plus everything in the list above.
**Next:** Task 004 Icon, built by Ele himself: read `../uxeledev/src/components/Icon.jsx` first, then follow the Button pattern (Icon.tsx, Icon.stories.tsx, Icon.test.tsx, export in index.ts). Claude Code gives requirements and hints, not code. (Or 003 first, if the PM wants the backport before Icon.)

## 2026-12-09: Task 003
**Done:** Task 003 is complete, with all 6 boxes ticked. Both repos are pushed (uxeledev `5e321e5`, which deployed the live site; uxele-ui `2940223`).
- uxele-ui `src/styles/theme.css`: duplicate `meta-bold` removed (Ele). Red, green, amber and blue 400/500/950 palette steps added (Ele, with Claude Code fixing a paste). The 16 dark status tokens now use `var(--color-…)` (Ele started, Claude Code finished).
- uxeledev `src/theme.css`: replaced with the library's file (Ele, `cp`). The two files are identical.
- uxeledev `src/components/Button.jsx`: restyled to the library's Gradient look (Ele): coral/500→700, hover layer 600→800, new pressed layer 700→900, white `text-meta-bold` label, library sizes, library disabled look (`disabled:bg-none disabled:bg-muted…`), and the global focus outline.
- uxeledev `404.html`: the "Back home" link uses the same classes (Ele).
- uxeledev `Contact.jsx`: removed the unused `mail` import (Ele). Lint now has 0 warnings.
- Checks:
  - axe DevTools: 0 issues in light, dark and the form with errors. One exception, the nav glass (see Questions).
  - Lighthouse accessibility (mobile): 100.
  - Build and lint pass in both repos.
  - Dark contrast: error text `red-400` 7.2:1 (was about 4.0), success `green-400` 11.4:1. Button label 3.3:1 at its lightest point (large text).
**Learned:**
- 8-digit hex: the last 2 characters are the alpha (`99` = 60%, `d9` = 85%, `f2` = 95%).
- Blur doesn't change contrast. Only opacity does.
- How axe DevTools and Lighthouse work: installing axe, reloading tabs after install, Lighthouse Snapshot mode.
- Each repo reads only its own `theme.css`. Once uxeledev installs `@uxele/ui` (012/014), updates are `npm update` instead of copying.
- A link that looks like a button stays an `<a>` (WCAG 4.1.2).
- Hard:
  - Paste placement: it duplicated 4 palette lines and deleted the hero water colors.
  - Editing the library's `theme.css` and expecting the website to change. Ele found that one himself.
  - An "old → new" swap list was confusing. Ele wants finished code blocks to paste.
**Decisions:**
- uxeledev Button keeps `enabled:hover:shadow-button` (the hover lift), which the library Button doesn't have.
- Nav glass contrast is accepted for now (Ele's call). It fails only when dark or light content scrolls behind the 60% glass. 95% opacity fixes it but removes the glass effect.
**Blockers:** none.
**Questions for PM:**
- **Nav glass contrast (WCAG 1.4.3).**
  - The nav links (`text-muted-foreground` on `bg-glass`, 60%) drop to about 1.9:1 in light mode over dark content, and about 1.8:1 in dark mode over light content.
  - axe flags it only at some scroll positions.
  - Ideas that keep the glass: `text-foreground` links, a soft text shadow behind the links, or a nav-only glass token.
  - Plan it as a task, or accept it as known?
- **404 page:** it copies the Button classes by hand. Prerender 404 like the homepage so it can use the real Button, maybe during 014?
- **Body texture tokens** (`--texture-ink`, `:root`/`.dark` blocks) are website-only, but they live in the library's `theme.css`. Keep them so the files stay identical until 014, or remove them from the library?
- **Hover shadow:** add `shadow-button` on hover to the library's Button so the two match?
**Next:** Task 004 Icon, built by Ele. First read `../uxeledev/src/components/Icon.jsx` and `src/components/Button/`, then create `src/components/Icon/Icon.tsx`. Claude Code gives requirements and hints only.

## 2026-12-11: Task 004
**Done:** Icon is built, and Ele wrote all of it. All 6 boxes are ticked. Ele committed it himself (`8397d55`).
- Warm-up: the library Button gets `hover:shadow-button` through a new `shadow` variable (`interactive ? … : ""`), and `transition-colors` became `transition` so the shadow fades. Ele wrote it; Claude Code showed the final lines after two tries.
- `src/components/Icon/Icon.tsx`: a `<span>` with a CSS mask and `bg-current`. Props are `src`, `label?` and `className?`, each with JSDoc. Without `label`: `aria-hidden="true"`. With `label`: `role="img"` + `aria-label`.
- `Icon.stories.tsx`: 4 stories (Default, Colored, WithLabel, Sizes with `render`). The SVGs live in `src/components/Icon/stories-assets/` and are not in the build.
- `Icon.test.tsx`: 5 tests (decorative, labeled, className, axe ×2). There are 13 tests in total now.
- `src/index.ts`: exports `Icon` and `type IconProps`.
- Checks: build, typecheck and lint are clean. The a11y addon shows 0 violations. The stories follow dark mode. VoiceOver says "LinkedIn, image" on WithLabel.
- Claude Code wrote one piece: the usage example in Icon's JSDoc, at Ele's request.
**Learned:**
- **TypeScript:**
  - a type describes a shape, while `const` creates a value
  - `ComponentProps<"x">` = all of an element's attributes
  - `?` makes a prop optional
  - `export type` is needed under `isolatedModules`
- **React:**
  - props come from the attributes where a component is used
  - a prop (`label`) is not the same as an HTML attribute (`aria-label`)
  - a ternary can make an attribute conditional, and `undefined` leaves it out
  - default vs named imports
  - `() => ( … )` returns implicitly; `{ … }` needs a `return`
- **Storybook:** `args` are the props; `render` is for custom layouts.
- **Testing:**
  - Arrange / Act / Assert
  - each test is independent and proves one rule
  - `render()` returns `container`
  - `screen` vs `container.firstChild`
  - `getByRole` (throws) vs `queryByRole` (returns null)
  - `toBeInTheDocument`, `toHaveClass`
  - a test checks the component's output, not your input. Proved by breaking the component.
- **Hard:**
  - Prose instructions that describe code. Ele learns from reading a code example and then writing a similar one.
  - Icon didn't "repeat" Button: no role and no text, so the tests needed new patterns (`container`).
  - Five requirements at once. One test per message worked much better.
  - Ele said the tutoring style matters. "When i read it in code it makes so much sense."
**Decisions:**
- Icon takes only `src`, `label` and `className`. No `ComponentProps<"span">` spread.
- Button's hover shadow uses `interactive`, so no shadow on Disabled or Loading. `transition` replaces `transition-colors`.
- The story-only SVGs live in `src/components/Icon/stories-assets/`.
**Blockers:** none.
**Questions for PM:**
- **Teaching approach for the next practice component (Field, 005).**
  - Ele learns best when a new pattern is first shown in code, then repeated by him.
  - Icon brought new patterns that Button didn't show.
  - For Field: Claude Code shows each new pattern in a small code example first (`useId`, `aria-describedby`, testing an input with `userEvent.type`), then Ele writes the next one. OK?
- **Windows High Contrast (forced colors):** the icon is a background color, so it can disappear in that mode. The fix is `forced-colors:bg-[CanvasText]` on Icon. Add it to 010 (accessibility pass) or do it now?
**Next:** optional: a VoiceOver check on the Default story (the icon should be skipped). Then `sync` with the PM for the 005 Field brief.

## 2026-12-15: Task 005
**Done:** Field is built and tested, split into two components: `TextInput` and `TextArea`. 5 of 7 boxes are ticked. VoiceOver and "review fixed" are still open.
- Ele wrote the first `Field.tsx`: `useId`, the linked label, `aria-invalid`, `aria-describedby`, the error/valid border ternary, "Looks good!" and the `FADE_IN` constant.
- The split was Ele's call (instead of a type cast). Claude Code wrote it at Ele's request: "I will learn custom hooks later on".
  - `useField.ts`: ids, ARIA attributes, state classes and the shared prop types.
  - `FieldShell.tsx`: label, control, checkmark and messages. Not exported.
  - `TextInput.tsx` and `TextArea.tsx`: thin components, each with its own native props type.
- Claude Code also wrote:
  - `field-valid.svg`: redrawn so the check is cut out of the circle and still shows as a CSS mask.
  - Disabled styles.
  - The `Examples/Form` story in `src/stories/Form.stories.tsx`.
  - The `border-input` token in Figma and `theme.css`.
- Ele wrote:
  - The stories (moved into `TextInput.stories.tsx` and `TextArea.stories.tsx`).
  - All tests: `TextInput.test.tsx` (8) and `TextArea.test.tsx` (3). There are 24 tests in total now.
- Icon warm-up: `forced-colors:bg-[CanvasText]` (Ele).
- `src/index.ts` exports `TextInput`, `TextArea` and their prop types.
- Checks: typecheck, lint, tests and build are clean. The a11y addon shows 0 violations. `Examples/Form` shows "incomplete" for color contrast because of the gradient Button; it was checked by hand in 002.
- Committed: `d323c4e` (feat) and `94fdc96` (docs).
**Learned:**
- **React:**
  - `useId`
  - `aria-invalid` and `aria-describedby` (WCAG 3.3.1)
  - a template literal `className` with `${}`
  - nested ternaries
  - module-level constants vs values that use props (inside the component)
  - `@starting-style` fade
- **TypeScript:** why `ComponentProps<"input">` can't be spread onto a `<textarea>` (wrong `ref` and `onChange` types).
- **Testing:**
  - `render()` runs the real component in jsdom; a test passes only the props it checks. Ele's "aha".
  - `getByLabelText` proves the label link
  - `userEvent.setup()` / `await user.type` (async)
  - `toHaveValue`
  - `toHaveAttribute` with a string value
  - `toHaveAccessibleDescription`
  - `.not`
  - `tagName`
  - `container` only for axe
  - `npm test -- TextInput`
  - reading lint warnings
- **Hard:**
  - `test("name"), () => {}` — the paren closed too early, 3 times, once on `describe`. The formatter then wraps it in `( )`. Vitest counts it as "todo" and the `expect`s never run. Ele found the last one himself from a hint.
  - Template literal slips: leftover `"` and `{}` without `$`.
  - Moved the wrong line out of the component (`validId` instead of `FADE_IN`).
  - An example that used a label confused the label test.
- **Feedback:** when Ele asks a question, he wants a hint that answers only that question, not the finished code.
**Decisions:**
- Field is split into `TextInput` + `TextArea`, sharing `useField` and `FieldShell`. No `multiline` prop.
- An error wins over valid. A consumer's `className` is merged, not replaced.
- Disabled: `bg-muted`, `text-disabled`, a disabled placeholder, `cursor-not-allowed`, and the soft `border-border`.
- New `color/border-input` token (Light neutral/500, Dark neutral/600) in Figma and code. It's used by the Default and Filled variants. No neutral/450.
- Multi-component demos live in `src/stories/` under `Examples/`.
**Blockers:** none.
**Questions for PM:**
- **The brief's API changed.**
  - Field is now `TextInput` + `TextArea`, and `multiline` is gone.
  - The roadmap and future briefs should use the new names.
  - The box "written by Ele" is ticked, but the final component files were written by Claude Code at Ele's request.
- **Custom hooks practice.** Ele skipped writing `useField` himself and wants to learn custom hooks later. 009 (Hooks) fits.
- **uxeledev backport.**
  - The live site's contact form has the same dark-border problem (1.14:1).
  - The library `theme.css` now has `--border-color-input`, so it no longer matches uxeledev's. This goes against the 2026-12-10 "keep identical" decision.
  - Plan a small backport task?
- **Review items** (not fixed, Ele hasn't decided yet):
  - A consumer's `aria-describedby` replaces the error link. Merge the ids.
  - An error that appears while typing isn't announced. A live region would fix it (010).
  - No test for the `id` prop.
  - "Looks good!" is hard-coded. Add a `validMessage` prop?
  - `className` conflicts → `tailwind-merge`? This is a library-wide decision.
- **Figma Disabled variant.** Ele said Figma's disabled and placeholder colors differ. Code copies Button's disabled look, and Figma wasn't read for it. Compare them.
**Next:** Ele does the VoiceOver check on TextInput → With Error. It should read the label, then "invalid data", then the error. Then decide the review items (fix now, or let the PM plan them). Then `sync` with the PM for 006.

## 2026-12-15: Task 005 (finish list)
**Done:** Finish items 1–6 are done. 7 of 8 boxes are ticked. Still open: "live contact form border checked" (Ele hasn't confirmed the live site yet).
- Item 1, VoiceOver (Ele):
  - Chrome reads "Email … Please enter a valid email" but never "invalid data". DevTools shows `aria-invalid="true"`, so the code is right. This is a VoiceOver + Chrome gap.
- Claude Code wrote items 2–5, at Ele's request ("you build it" each time):
  - **Item 2, `aria-describedby` merge:** `joinIds()` in `useField.ts`. A consumer's ids come first, then the error or valid id. TextInput and TextArea pull `"aria-describedby": describedBy` out of the props. Test: the description is "At least 8 characters Error: Too short". A break test fails only this test.
  - **Item 3:** test that a passed `id` lands on the input and the label still finds it.
  - **Item 4:** `validMessage` prop, default "Looks good!". Test with a custom message.
  - **Item 5:** the label gets `text-disabled` when the field is disabled (`FieldShell` gets `disabled`). Test with `toHaveClass`.
  - **Extra, Ele's call after the VoiceOver result:** a hidden `<span className="sr-only">Error:</span>` before every error message, so every screen reader hears the error state. The space sits outside the span; inside it, the accessible name dropped it ("Error:Please…"). 3 tests updated.
- **Item 6, uxeledev backport:**
  - Claude Code copied `theme.css` (only diff: the 2 `--border-color-input` lines) and changed `Field.jsx` to use `border-input` (default state only; the `<hr>` dividers keep `border-border`). uxeledev builds.
  - Ele committed and pushed it (`62faefb`).
- Checks: 28 tests pass; typecheck, lint and build are clean. Committed in uxele-ui: `aca1a2a` (feat) and `22124e1` (docs).
**Learned:**
- A real screen reader check can find what axe and tests can't. Support for `aria-invalid` depends on the browser and screen reader pair.
- The `sr-only` pattern: text for screen readers only. Ele: "adding the ERROR with the tailwind class does make it more natural."
- DevTools → Inspect to check an attribute in the real DOM.
- `cp` overwrites without asking, so compare the files first.
- A good break test fails only its own test. Deleting a line that other code needs crashes every test and proves nothing.
- Hard: not much code by Ele this session. He chose to have Claude Code build items 2–5.
**Decisions:**
- A hidden "Error:" prefix on every error message (`sr-only`), next to `aria-invalid`.
- `aria-describedby` = the consumer's ids + the field's message id, in that order.
- `validMessage` prop, default "Looks good!".
- Disabled fields dim their label (`text-disabled`), as in Figma.
**Blockers:** none.
**Questions for PM:**
- **Live check pending.** Ele pushed uxeledev; the "live contact form border checked" box waits for his confirmation.
- **Focus border on uxeledev.** The site's Field still uses `focus:border-accent` (2.7:1, fails WCAG 1.4.11). The library uses `coral-500` (DECISIONS 2026-12-11). It's a one-class backport. Add it to 015, or do it now?
- **Practice balance.** Ele wrote very little in 005's finish list. 006 (`cn()`) is planned as Ele-written; keep it that way?
**Next:** Ele confirms the live contact form border, then ticks the last 005 box. Then start 006: `cn()` with tailwind-merge.

## 2026-12-15: Task 006
**Done:** `cn()` with tailwind-merge is built, used everywhere and tested. All 6 boxes are ticked. Committed and pushed: uxele-ui `2ce2a3b`, `9b3790c`; uxeledev `724b608` (deploys).
- Warm-up (Ele): uxeledev `Field.jsx` focus → `focus:border-coral-500 focus:ring-coral-500`. Claude Code committed and pushed it at Ele's request.
- Ele:
  - installed `tailwind-merge` and made it external in `vite.config.ts`
  - `src/lib/cn.ts`: `extendTailwindMerge` with 14 font sizes in `theme.text`, `half` in `theme.spacing` and a `duration` class group (fast/base/slow); `cn(...classes: ClassNameValue[])`
  - `src/lib/cn.test.ts`: 5 tests
  - Button, Icon, TextInput and TextArea switched to `cn()`
  - Button override test
  - TextInput override test: Claude Code fixed one value (`pl-6` → `pl-4`) at Ele's request
- Claude Code:
  - tested plain tailwind-merge against our names first, so the config covers only what it got wrong (sizes were read as colors: `text-meta-bold text-on-button` lost the size)
  - found the VS Code auto-import cause
  - ran the break tests
- **Side effect, a fix:** the Disabled Button now shows its `border-ring` stroke. `border-transparent` used to win by CSS order. Figma's Disabled Button (Solid and Gradient) has the 1px `color/border-ring` stroke, so it now matches.
- Checks: 35 tests pass; build, typecheck and lint are clean; Storybook is unchanged in light and dark except the Disabled Button border. `dist/index.js` imports tailwind-merge (6.8 kB).
**Learned:**
- Wrapping a library function in one helper (`cn`) so the config lives in one place.
- Rest parameters (`...classes`) vs spreading into a call (`twMerge(...classes)`).
- `import { x, type Y }`.
- `extendTailwindMerge`: `theme` for scales, `classGroups` for custom utilities.
- Testing a plain function: no render, `expect(fn()).toBe(…)`, Received vs Expected.
- `.not.toHaveClass` proves an override wins. `toHaveClass` alone also passes without `cn`.
- JSX: the outer `{ }` stays for any JS; `${}` only belongs inside backticks.
- "Cannot find name" = a missing import.
- **Hard:** syntax (Ele: "syntax is not my strong suit"):
  - `cn.ts` took 4 rounds of hints
  - VS Code auto-imports kept inserting `./../../node_modules/tailwind-merge/src/...` paths
  - Both override tests first missed or mis-targeted the `.not` check
  - At the end Ele asked for the finished test code (short on time)
**Decisions:**
- No `clsx`: tailwind-merge already joins strings and skips falsy values.
- `tailwind-merge` is a runtime dependency, kept external in the Vite build.
- The `cn` config lists only what default tailwind-merge gets wrong: font sizes, `half` spacing, `duration-*`. Colors, shadows and radii already work.
- The Disabled Button's visible `border-ring` stroke stays (matches Figma).
**Blockers:** none.
**Questions for PM:**
- **Brighter oranges / softer palette.** Ele feels WCAG made the oranges he likes darker and limits light-on-light designs.
  - Options discussed:
    - a softer default palette plus a high-contrast theme (OS `prefers-contrast: more` + a visible toggle; WCAG's "conforming alternate version")
    - or keep AA everywhere for text, form borders and focus, and use soft colors only for decoration
  - Worth a design task?
- **Keeping the `cn` config in sync.** Its font-size list is copied from `theme.css` by hand, so a new text style must be added in both places. Generate it later, together with the Style Dictionary idea?
- **VS Code auto-import.** It suggests tailwind-merge's `src/` paths. A workspace setting (`typescript.preferences.autoImportFileExcludePatterns`) would fix it. Offered; Ele hasn't decided.
- **Leftovers.** `useField` (`controlClass`) and `FieldShell` (label, checkmark) still join classes with template literals. There's no conflict today; switch them to `cn` for consistency?
**Next:** `sync` with the PM for 007 ThemeToggle.

## 2026-12-17: Task 007
**Done:** `ThemeToggle` (component, story, 6 tests) written by Ele: controlled API (`isDark`, `onToggle`, `className` via `cn`), stacked moon/sun crossfade with `dark:` opacity, coral glow with `useRef` + `element.animate()` skipped under reduced motion, `aria-pressed` with fixed label "Dark mode". Exported from `src/index.ts`. Claude Code copied `moon.svg`/`sun.svg`, added the jsdom fakes (`matchMedia`, `animate`) to `src/test/setup.ts`, and did the VS Code setting warm-up. Ele did the `cn` warm-up. 3 commits; 41 tests, typecheck, lint, build pass. VoiceOver passed ("selected" only in dark).
**Learned:** controlled components (value down, function up); JSX syntax (`{}` vs quotes, passing vs calling a function, `onClick` on a component is just a prop); why `onToggle` beats passing a setter; how `dark:` works (`@custom-variant` + class on `<html>`); `useRef` for DOM access; Web Animations API; Rules of Hooks; `vi.fn()` + `toHaveBeenCalledOnce()`; `toHaveAccessibleName`; `export` vs `export type`. Hard: JSX syntax and naming, writing parts of a file before seeing the whole shape, string typos TS can't catch (`prefers-reduced-motion`, `ease-out`), a matcher without `()` passing silently.
**Decisions:** jsdom fakes in `setup.ts`; story wrapper toggles `<html>` class in the click handler.
**Blockers:** none.
**Questions for PM:**
- Teaching format change: Ele does better when shown the whole file as a skeleton first, then filling one part at a time. Short answers to questions. Worth reflecting in future briefs.
- The a11y addon panel wasn't checked in Storybook (axe test passes). Box left unticked.
- Optional follow-ups: a reduced-motion test (fake `matches: true`, expect no `animate`); the story starts at `false` even if the toolbar theme is dark.
**Next:** Ele checks the Storybook a11y panel for ThemeToggle and ticks the last box, then `sync` with the PM for the next task.

**Update 2026-12-18:** Ele checked the Storybook a11y panel: 0 violations. All 007 boxes ticked. Next: `sync` with the PM.

## 2026-12-18: Task 008
**Done:** (speed mode, Claude Code wrote the code, Ele reviewed and asked questions)
- Warm-up: ThemeToggle glow tests ("plays on click", "skipped with reduced motion"); story starts from the Storybook toolbar theme (`globals.theme` + `key`).
- `Dialog` (`src/components/Dialog/`): native `<dialog>` + `showModal()`/`close()` from an effect on `open`; Escape and backdrop click close it (`closeOnBackdrop`, default true); title names it via `useId` + `aria-labelledby`; X button with `closeLabel` (default "Close"); `size` `md`/`lg`; uxeledev's frosted backdrop, fade + rise. Copied `close.svg`. Stories: Default, WithForm, Large. 10 tests. Exported.
- `setup.ts`: fakes for `showModal`/`close`.
- Bug found by the tests and fixed: `cn` didn't know the custom `max-w-*` sizes, so overrides failed. Added to `cn.ts` + a `cn` test.
- 54 tests, typecheck, lint, build pass. Ele checked: stories, keyboard (focus in, trapped, returns), Escape, VoiceOver (title read, close label), a11y panel 0 in light and dark. 3 commits.
**Learned:** `vi.spyOn` + `mockReturnValue` + `restoreAllMocks`; `Element.prototype`; `as` casts; `setup.ts`'s role; Storybook `globals` and React `key` to reset state; `useEffect` with a dependency; `ReactNode` and `children`; refs (the "sticky note"); `event.target` vs `event.currentTarget` (the dialog covers the whole screen, so a backdrop click lands on it); `open:`/`starting:` variants; `{...props}` spread and Fragments; `fireEvent`; a checklist for what to test. Hard: refs and `target`/`currentTarget` needed a few different explanations; story-only code (`globals`, `args`) vs component code.
**Decisions:** `cn` container sizes (+ rule); `closeLabel` prop; one exit path through native `close`; dialog fakes in `setup.ts`.
**Blockers:** none.
**Questions for PM:**
- Rule learned for AGENTS.md: a new `--container-*` token goes in `theme.css` AND `cn.ts` (same as text styles).
- WithForm story uses `closeOnBackdrop: false`, but uxeledev's contact form does close on backdrop (typed text survives, since the dialog stays mounted). Ele chose to keep the story as is; fine?
- Deferred to 015 (uxeledev switch): `title` as ReactNode (ContactModal's gradient title + subtitle), the white ring behind the X on phones for the case study.
**Next:** `sync` with the PM for 009 Flyout / Tooltip.
