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
