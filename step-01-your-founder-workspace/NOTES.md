# Step 01 — Your Founder Workspace: NOTES

Done when: my fork is cloned, the `venture/` skeleton exists with `CLAUDE.md`, a decision log with its first decisions and a founder bio improved in graded rounds, my AI tool cannot commit or push, and I have reviewed the diff and committed, tagged and pushed myself.

## What I did

- Forked the academy repo to Mehreen676/learn-ai-native-startup and cloned it to `D:\Bootcamps\learn-ai-native-startup` (branch `main`, clean tree verified).
- Created the `venture/` skeleton: `venture/CLAUDE.md` (working name Ledger Desk, two-sentence description, session rules, how my AI works with me), `venture/AGENTS.md` (one line pointing Codex at `venture/CLAUDE.md`), `venture/docs/decision-log.md` with the first four dated decisions, `venture/evidence/.gitkeep`, and `venture/founder-bio.md`.
- Wrote the founder bio from a four-part brief (outcome: one page a grader or customer can trust; context: solo builder, Ledger Desk, 10 hours a week; format: four short paragraphs; constraints: no invented achievement, honest about what I have not done).

## Founder bio: Dr. Gilsdorf rounds

| Round | Clear | Specific | Honest | Evidence and what changed |
| --- | --- | --- | --- | --- |
| 1 | 7 | 6 | 8 | First draft said "AI engineer" without proof. Added the FDE Hackathon Stockroom build (21 steps, MCP server and MCP Apps, submitted December 2026) and the delivered worker-tracking system. |
| 2 | 8 | 8 | 8 | Proof was there but the gap was soft. Added plainly: no accountant yet, AI expert for now, looking for a qualified accountant, nothing customer-facing ships without one checking it. |
| 3 | 9 | 9 | 9.5 | Added the honest "not done yet" paragraph: no bookkeeping business run, no real shop's books closed, no paying Ledger Desk customers. Every claim in the bio is one I can defend. |

## Permissions (least access)

Checked on 2026-12-27 in a local Claude Code session on this folder. The session runs in auto mode, so many edits and commands can run without asking; the written rule in `venture/CLAUDE.md` alone did not technically block anything. So permission rules were added in `.claude/settings.local.json`, which is git-ignored and stays on this PC:

- `git commit` and `git push` are refused for Claude Code in this repo. Tested with dry runs in Bash and PowerShell; all four were refused, and nothing was committed or pushed. I commit, tag and push myself in GitHub Desktop. `git tag` is not blocked by a rule; tagging is mine under the written rule.
- Deploy and rollback commands ask first. Tested on 2026-12-27 and 2026-12-28 with `--help` forms or an empty scratchpad folder: `npx cf deploy`, `npx wrangler deploy`, `npm run deploy`, `npx wrangler rollback` and `npx cf rollback` stopped for my approval in Bash and PowerShell forms, and I declined each one, so nothing was deployed or rolled back.
- Setting secrets is blocked. Tested: the secret update and put commands were refused in Bash and PowerShell, including the bulk-secret form and a secret command typed without `npx`. No secret was set.
- Delete and remote database commands ask first. Added and tested on 2026-12-28 with `--help` forms: `npx wrangler delete` and `npx cf d1 migrations apply` stopped for my approval in Bash and PowerShell, and I declined each one, so nothing was deleted and no remote database was changed. The settings file stayed git-ignored and uncommitted.

Known gap: these rules cover the Cloudflare `cf` and `wrangler` forms above. They do not cover Neon access through `psql`, `neonctl` or a migration script, so I must read those commands myself before running them. The rules match the usual ways of typing these commands; they are not a lock, so I still read each command before approving it.

## Co-founder interview

Done on 2026-12-26: ten questions, one at a time. We agree: Ledger Desk serves kiryana / general stores whose accounts live on registers and WhatsApp, udhaar is forgotten, month-end profit or loss is unknown, and an accountant is too expensive. My strength is both building the system and talking to shopkeepers myself. First evidence is 5 shopkeeper interviews; three-month success is 5 interviews and 1 pilot. Price is not set yet and will be asked, not guessed. The three biggest unknowns are trust with accounts, willingness to pay, and the accounting rules I must learn and have a qualified accountant confirm. If trust or willingness to pay fails, I pivot. I confirmed this summary, and it is recorded in `venture/docs/decision-log.md`.

## Practice questions

Practice: 11/11 on 2026-12-26, answered one at a time in my own words before seeing each answer. Missed: none. All eleven questions are Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).

## Reflection

1. What I learned: the decision log and the `venture/` folder — where the company's rules, decisions and evidence live.
2. What was hard and how I got past it: thinking about the unknowns in the co-founder interview was hard; asking one question at a time brought them out.
3. What I will learn next on my own: kiryana shop bookkeeping.

In my own words: "Mujhe ye samajh aya ke ye manna parta hai ke kya nahi pata, phir hi sahi sawal bante hain dukaan dar se poochne ke liye."
