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
