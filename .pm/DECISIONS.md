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
