# Final batch: rules for every builder
Read HANDOFF.md, then ARCHITECTURE.md, then your own task file.
- You work in your own git worktree. First run `git log -1 --format=%s`: it must say "Waves, checkpoints, pickups, boat escape, win screen". If not: `git reset --hard source`.
- Do not run npm install: node finds the packages in the main checkout above you. If `npx` tools are not found, `ln -s /home/user/last-light/node_modules node_modules` (do not commit it).
- For `npm run build:link` first `ln -s /home/user/last-light/assets-src/downloads assets-src/downloads` (git-ignored).
- Touch only files your task owns. Visual files belong to the lead: `src/enemies/body.ts`, `src/weapons/view/**`, `src/render/**`, `src/level/**`, `*.css`. No sound work of any kind.
- Use your own port when serving (given in the task). Stop only processes you started.
- Never push, never open a pull request, do not spawn agents. Commit on your worktree branch in small steps.
- Keep test commands short: run only the test files you need while working, and everything once at the end (`npx vitest run`, about 20 s).
- Report in under 250 words: branch name, what changed, what you ran and its real result, what is still wrong.
