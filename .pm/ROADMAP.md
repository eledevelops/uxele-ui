# uxele-ui roadmap

Owner: PM (claude.ai chat). Claude Code reads this but doesn't edit it.

**Goal:** a React + TypeScript component library from the uxele.dev design system, accessible, tested, documented in Storybook, published to npm and used by uxele.dev. It ends as a portfolio case study (Problem → How it works → What I learned).

**Status:** M1 in progress. 003 backport done and live (2026-12-09). Next: 004 Icon.

## M0 Setup
- [x] 001 Scaffold: Vite library mode, TypeScript, Tailwind tokens, Storybook, Vitest + axe, git

## M1 First components (ported from uxeledev)
- [x] 002 Button + contrast token fixes: Claude Code builds it as the worked example; sets the pattern for props, types, stories and tests
- [x] 003 Backport the contrast fixes to uxeledev (live site): Button label, dark status colors
- [ ] 004 Icon: Ele builds it himself
- [ ] 005 Field (label, error and valid states, aria-describedby)
- [ ] 006 ThemeToggle

## M2 Harder components
- [ ] 007 Dialog: modal with focus trap, Escape, scroll lock, frosted backdrop (from CaseStudy / ContactModal)
- [ ] 008 Flyout / Tooltip
- [ ] 009 Hooks: usePrefersReducedMotion and others worth sharing

## M3 Quality
- [ ] 010 Accessibility pass: axe in every test, keyboard and VoiceOver check per component, notes in the docs
- [ ] 011 Docs: Storybook intro page, token pages (colors, type, spacing), usage per component

## M4 Ship
- [ ] 012 Publish `@uxele/ui` to npm (check the scope is free), versioning with changesets
- [ ] 013 Deploy Storybook (Cloudflare, e.g. ui.uxele.dev)
- [ ] 014 Switch uxeledev to the package
  - Also: prerender 404 so it uses the real Button (no hand-copied classes)
  - Also: move website-only tokens (`--texture-ink`, body texture blocks) out of the library `theme.css`

## M5 Case study
- [ ] 015 Case study for the portfolio, plus résumé and LinkedIn lines

## Later (not planned yet)
- Storybook Docs pages in dark mode (single stories already switch). Fold into 011 Docs.
- Button animations (Ele wants "awesome" motion on hover, press and loading)
- Figma variables → tokens pipeline (Style Dictionary) instead of copying theme.css
