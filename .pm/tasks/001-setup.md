# 001 Scaffold the library

**Goal:** an empty but working library: it builds, Storybook shows the design tokens in light and dark, and one test with an axe check passes.
**Who does what:** Claude Code runs the installs and writes the config (Ele has agreed to this for setup). Ele then gets the walkthrough in step 8, so he understands what was made.
**Already in the repo (from the PM):** `AGENTS.md`, `CLAUDE.md`, `.claude/commands/`, `.pm/`, `.gitignore`, `src/styles/theme.css`.

## Steps
1. `git init`, branch `main`.
2. `package.json`: name `@uxele/ui`, `"type": "module"`, version `0.0.0`. `react` and `react-dom` as **peerDependencies** (^19) and devDependencies. `exports` for the JS entry, the types and `./styles.css`; `files: ["dist"]`; `sideEffects: ["**/*.css"]`.
3. Install TypeScript, Vite, `@vitejs/plugin-react`, Tailwind v4 (`tailwindcss`, `@tailwindcss/vite`), and a type-declaration plugin (e.g. `vite-plugin-dts`). Match the major versions used in `../uxeledev/package.json` where they overlap.
4. `vite.config.ts` in library mode: entry `src/index.ts`, ES module output, React, ReactDOM and `react/jsx-runtime` external, emit `.d.ts` files. `tsconfig.json` strict.
5. `src/index.ts` (empty exports for now) and `src/styles/index.css`, which imports Tailwind and `theme.css`. Check the Tailwind v4 setup still finds classes used inside the library's components.
6. Storybook (React + Vite) via its official `create` command. Load `src/styles/index.css` in the preview. Add a toolbar light/dark switch that toggles the `dark` class on `<html>` (`@storybook/addon-themes`). Add `@storybook/addon-a11y`. One "Tokens/Colors" story showing the semantic colors, to prove the tokens work in both modes.
7. Vitest + Testing Library + jsdom + an axe matcher (e.g. `vitest-axe`). One sample test that renders a plain element and checks it has no axe violations. Scripts: `dev` (Storybook), `build`, `test`, `lint` (oxlint, like uxeledev), `typecheck`.
8. **Walkthrough for Ele (10 min):** what each key line in `package.json` (`peerDependencies`, `exports`, `files`, `sideEffects`), `vite.config.ts` (lib mode, externals, dts) and `tsconfig.json` (strict) does, and why a library differs from an app like uxeledev. Then 3 quick check questions.
9. Ask Ele whether to create the GitHub repo (`eledevelops/uxele-ui`) and make the first commit.

## Acceptance
- [x] `npm run build` creates `dist/` with JS, `.d.ts` files and the CSS
- [x] `npm run dev` opens Storybook; Tokens/Colors looks right in light and dark
- [x] `npm test` passes, including the axe check
- [x] `npm run typecheck` and `npm run lint` pass
- [x] Ele did the walkthrough and can explain `peerDependencies` and `exports` in his own words
- [ ] First commit made (if Ele said yes)
