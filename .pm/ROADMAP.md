# uxele-ui roadmap

Owner: PM (claude.ai chat). Claude Code reads this but doesn't edit it.

**Goal:** a React + TypeScript component library from the uxele.dev design system, accessible, tested, documented in Storybook, published to npm and used by uxele.dev. It ends as a portfolio case study (Problem → How it works → What I learned).

**Status:** M2 in progress (speed mode). 008 Dialog done (2026-12-18). Next: 009 Tooltip.

## M0 Setup
- [x] 001 Scaffold: Vite library mode, TypeScript, Tailwind tokens, Storybook, Vitest + axe, git

## M1 First components (ported from uxeledev)
- [x] 002 Button + contrast token fixes: Claude Code builds it as the worked example; sets the pattern for props, types, stories and tests
- [x] 003 Backport the contrast fixes to uxeledev (live site): Button label, dark status colors
- [x] 004 Icon: Ele builds it himself
- [x] 005 Field → `TextInput` + `TextArea` (label, error and valid states, aria-describedby)
- [x] 006 `cn()` helper with tailwind-merge, configured for the custom token names; used by every component
- [x] 007 ThemeToggle

## M2 Harder components
- [x] 008 Dialog: modal with focus trap, Escape, scroll lock, frosted backdrop (from CaseStudy / ContactModal)
- [ ] 009 Tooltip (from uxeledev Flyout, with WCAG 1.4.13 fixes)
- [ ] 010 Hooks: `useTheme` (localStorage + `dark` class + `useSyncExternalStore`, from uxeledev Navbar), usePrefersReducedMotion and others worth sharing. Ele writes a custom hook himself here (he skipped `useField` in 005)

## M3 Quality
- [ ] 011 Accessibility pass: live regions for errors that appear while typing (Field); axe in every test, keyboard and VoiceOver check per component, notes in the docs
- [ ] 012 Docs: Storybook intro page, token pages (colors, type, spacing), usage per component

## M4 Ship
- [ ] 013 Publish `@uxele/ui` to npm (check the scope is free), versioning with changesets
- [ ] 014 Deploy Storybook (Cloudflare, e.g. ui.uxele.dev)
- [ ] 015 Switch uxeledev to the package
  - Also: Dialog `title` as ReactNode (ContactModal gradient title + subtitle), and the ring behind the case study X on phones
  - Also: prerender 404 so it uses the real Button (no hand-copied classes)
  - Also: move website-only tokens (`--texture-ink`, body texture blocks) out of the library `theme.css`

## M5 Case study
- [ ] 016 Case study for the portfolio, plus résumé and LinkedIn lines

## Later (not planned yet)
- Storybook Docs pages in dark mode (single stories already switch). Fold into 012 Docs.
- Button animations (Ele wants "awesome" motion on hover, press and loading)
- Figma variables → tokens pipeline (Style Dictionary) instead of copying theme.css. Also generate the `cn` font-size list from it (today it's copied by hand from theme.css)
