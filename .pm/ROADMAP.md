# uxele-ui roadmap

Owner: PM (claude.ai chat). Claude Code reads this but doesn't edit it.

**Goal:** a React + TypeScript component library from the uxele.dev design system, accessible, tested, documented in Storybook, published to npm and used by uxele.dev. It ends as a portfolio case study (Problem → How it works → What I learned).

**Status:** M0 starting

## M0 Setup
- [ ] 001 Scaffold: Vite library mode, TypeScript, Tailwind tokens, Storybook, Vitest + axe, git

## M1 First components (ported from uxeledev)
- [ ] 002 Button: first port, sets the pattern for props, types, stories and tests
- [ ] 003 Icon
- [ ] 004 Field (label, error and valid states, aria-describedby)
- [ ] 005 ThemeToggle

## M2 Harder components
- [ ] 006 Dialog: modal with focus trap, Escape, scroll lock, frosted backdrop (from CaseStudy / ContactModal)
- [ ] 007 Flyout / Tooltip
- [ ] 008 Hooks: usePrefersReducedMotion and others worth sharing

## M3 Quality
- [ ] 009 Accessibility pass: axe in every test, keyboard and VoiceOver check per component, notes in the docs
- [ ] 010 Docs: Storybook intro page, token pages (colors, type, spacing), usage per component

## M4 Ship
- [ ] 011 Publish `@uxele/ui` to npm (check the scope is free), versioning with changesets
- [ ] 012 Deploy Storybook (Cloudflare, e.g. ui.uxele.dev)
- [ ] 013 Switch uxeledev to the package

## M5 Case study
- [ ] 014 Case study for the portfolio, plus résumé and LinkedIn lines

## Later (not planned yet)
- Figma variables → tokens pipeline (Style Dictionary) instead of copying theme.css
