# Decisions

Append-only. Format: date, decision, why. Either agent can add entries.

- 2026-12-03: Next portfolio project is a React component library from the uxele.dev design system. Why: shows React depth, TypeScript, testing and accessibility, which the current projects don't, and backs up the "bridge between design & code" pitch.
- 2026-12-03: Separate repo (`uxele-ui`), not a folder inside uxeledev. Why: stronger as a standalone portfolio piece.
- 2026-12-04: npm as package manager. Scaffolding is done by the agent; Ele gets a walkthrough of the config that matters. Why: no one sets up projects by hand at work; understanding the config is what counts.
- 2026-12-04: PM/coding-agent workflow through `.pm/` files (see AGENTS.md). Why: no copying messages between agents.
- 2026-12-04: Port existing components from `../uxeledev` rather than designing new ones; tokens start as a copy of its `theme.css`.
- 2026-12-04: Tailwind scans only `src/` (`source("../")`). Why: keep notes and docs out of the published CSS.
- 2026-12-04: Vitest config in `vite.config.ts`, explicit imports, manual `cleanup()`, manual vitest-axe type augmentation. Why: one config; the vitest-axe types target old Vitest.
- 2026-12-04: Components are taught "I do one, Ele does the next". Why: Ele wants real practice and confidence, not copying.
- 2026-12-06: Repo is public on GitHub (eledevelops/uxele-ui). Why: portfolio visibility from day one.
- 2026-12-06: (replaced, see next entry) Dark label on coral via `text-on-accent`. Ele rejected it: it didn't look good.
- 2026-12-06: (reverted, see next entry) Rust coral (coral/700, coral/800) with a light label. Ele: too ugly. `bg-button-*` variables deleted.
- 2026-12-06: Button labels are white on coral, at 20px Bold (new text style `meta-bold`, 20/24) on every state, so WCAG large text applies (3:1). New Semantic variables, same in Light and Dark: `color/bg-button-hover` → coral/500 (#e55a28), `color/bg-button-pressed` → coral/600 (#cc4a1c). Hover/Pressed labels use `color/text-background`. Contrast (light/dark): Hover 3.5 / 3.3, Pressed 4.4 / 4.2, all pass 3:1. Why: bright coral/400 can't carry a white label (2.7:1); coral/500 is the brightest that does. 20px fits the 4pt grid.
- 2026-12-06: Dark-mode status colors: Figma already had them right (text/border → 400s, bg → 500s, muted → 950s, all passing). The gap was `theme.css`, whose export missed the Dark values. Fix = re-sync `theme.css` to Figma, in uxele-ui (002) and uxeledev (003). 
- 2026-12-06: The library doesn't ship the font. Apps load Inter Tight themselves; the README says so. Storybook loads `@fontsource-variable/inter-tight` as a devDependency so previews match. Why: the usual practice, keeps styles.css light, and apps control loading and preloading.
- 2026-12-06: Figma Button now has a `Style` variant: Solid (black, coral on hover) and Gradient (the uxele.dev CTA, made accessible). Gradient: Default/Focus/Loading coral/500 → coral/700, Hover coral/600 → coral/800, Pressed coral/700 → coral/900, left to right, white label (`text-background`, `meta-bold`). Disabled matches Solid. Why: the coded gradient (coral/300 → coral/600) fails with white (2.3:1); the darker gradient passes 3:1 at its lightest point.
- 2026-12-06: Button Loading = simple spinner for now. Focus outline on Gradient stays coral as in Figma. Why: Ele's call; richer button animations come later.
- 2026-12-07: Button focus uses the global coral `:focus-visible` outline (`accent-hover`, ~4.1:1), not Figma's inner `border-accent` (2.7:1, fails WCAG 1.4.11).
- 2026-12-07: Button `lg` size = `px-8 py-4`. Why: Figma only defines `md`; one step up on the spacing scale.
- 2026-12-07: Solid button inverts in dark mode via new tokens `bg-button` (light #111111 / dark #f5f5f5) and `text-on-button` (light #fafafa / dark #111111). Why: Figma's dark Solid was ~1.1:1 against the page; `bg-foreground` stays as is because uxeledev panels use it. Ele's call (option A of three).
- 2026-12-07: Loading stays focusable (`aria-disabled` + `aria-busy`, clicks blocked in the handler); Disabled uses native `disabled` (leaves the Tab order). Why: a user can still reach a busy button and hear that it's waiting.
- 2026-12-07: DOM matchers come from `@testing-library/jest-dom/vitest`, imported in `src/test/setup.ts`. Why: v8's types fit Vitest 5, no manual augmentation needed.
- 2026-12-09: Dark status tokens point at palette primitives (`var(--color-green-400)` etc.), and the 400/500/950 steps were added to the palette in both repos. Why: matches Figma's Primitives, so the next export stays in sync.
- 2026-12-09: uxeledev's Button keeps the hover shadow (`enabled:hover:shadow-button`), which the library Button doesn't have. Why: Figma's Button Hover defines it, and Ele didn't want it removed.
- 2026-12-09: Nav glass contrast is accepted for now. Why: it fails only at some scroll positions, and 95% opacity (the opacity that passes) removes the glass effect. Ele's call. It's logged for the PM.
- 2026-12-10: Library Button gets the hover shadow (`enabled:hover:shadow-button`). Why: Figma's Button Hover defines it; keeps library and site identical.
- 2026-12-10: Website-only tokens stay in the library `theme.css` until 014, so the two files stay identical and copying stays simple. 014 moves them out and prerenders the 404 page.
- 2026-12-11: Icon's API is only `src`, `label?` and `className?` (no `ComponentProps<"span">` spread). With `label`: `role="img"` + `aria-label`; without: `aria-hidden`. Why: a small API is hard to misuse; this follows the WCAG 1.1.1 pattern for decorative vs meaningful images.
- 2026-12-11: Button's hover shadow is gated by `interactive` (no shadow when disabled or loading), and `transition` replaces `transition-colors` so the shadow fades. Why: a busy or disabled button shouldn't look clickable.
- 2026-12-11: The story-only SVGs live in `src/components/Icon/stories-assets/`. Why: only `src/index.ts` exports reach the package, so these stay out of the build.
- 2026-12-11: Teaching style for practice components: every new pattern is shown first in a small code example, then Ele writes the real one; one requirement per message. Why: Ele learns from reading code, not prose (LOG 2026-12-11).
- 2026-12-11: Icon gets `forced-colors:bg-[CanvasText]` now (warm-up in 005), not in 010. Why: one line, and it prevents icons vanishing in Windows High Contrast.
- 2026-12-11: Field's valid checkmark uses the library `Icon` in `text-success`. Why: one icon system; follows the theme. Ele's call.
- 2026-12-11: Nav glass contrast stays as is (no task). Ele's call.
- 2026-12-11: Figma synced to code: new Semantic `color/bg-button` (neutral/900 → neutral/100 in Dark) and `color/text-on-button` (neutral/50 → neutral/900), bound to Solid Default/Focus/Loading; both Loading variants have a 16px spinner (270° ring) before the label.
- 2026-12-11: Field focus uses coral/500 (`focus:border-coral-500` + `focus:ring-coral-500`) in both modes, instead of Figma's `border-accent`. Why: `border-accent` is 2.7:1 on the light page and fails WCAG 1.4.11 (needs 3:1). coral/500 is 3.5:1 light and about 5:1 dark, and keeps the look. Ele's call (option A of three). Figma should follow.
