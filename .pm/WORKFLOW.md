# Workflow cheat sheet

## The cycle
1. **PM chat (claude.ai):** `sync`
   - Plan the task together; PM writes the brief into the repo
   - Fresh project: same word, PM plans the first task
2. **VS Code → Claude Code:** `/start-task`
3. Work with Claude Code, step by step
4. **VS Code → Claude Code:** `/wrap-up`
5. **Back to step 1:** `sync` in the PM chat

## Claude Code (VS Code)
- `/start-task`: start or resume the next unfinished task
- `/start-task 004`: start a specific task by number
- `/wrap-up`: end the session, write the log, offer to commit

## PM chat (claude.ai)
- `sync`: read the log, answer its questions, write the next brief

## Terminal (in `uxele-ui`)
- `npm run dev`: open Storybook
- `npm test`: run the tests
- `npm run build`: build the library
- `npm run typecheck`: check TypeScript types
- `npm run lint`: check code style

## Files
- `.pm/ROADMAP.md`: the plan (PM)
- `.pm/tasks/`: one brief per task (PM)
- `.pm/LOG.md`: session log (Claude Code)
- `.pm/DECISIONS.md`: decisions and why (both)
