# Check of step 5 before commit: AI review only

Checked on 2026-12-28 with the work-checker skill, AI half only. **The code half was not run**: `check.py` fails 4 of its 51 self-tests on this Windows machine (the path bug already recorded in `step-00-readiness-check/NOTES.md`, lines 31 to 36). The founder chose to skip the code half and not to change the academy script. So there is **no pass or fail here**: everything below is a lead to check yourself. Secrets and personal details were checked by hand, by location only.

## 1. What the code found

Not run.

## 2. Your AI's review: leads to check yourself

One line per Submission checklist item, in the README's order (`step-05-the-cloud-in-an-afternoon/README.md`, lines 236 to 247):

- [ ] **Fork synced with the academy repo.** Can't tell from the files.
- [ ] **Work committed in `venture/`, notes in `NOTES.md`.** Can't tell from the files. `git status` shows the step's files are still untracked (`cloud-afternoon/`, `NOTES.md`, `cloud.png`), so nothing is committed yet.
- [ ] **No secrets, personal details or customer data committed.** Evidence found, by hand: `.dev.vars` and `.env.local` are git-ignored (`git check-ignore`); the only connection-string shape is the placeholder in `venture/toolkit/cloud-afternoon/.dev.vars.example`, line 2. No email address appears in the step's files. Lead: `step-05-the-cloud-in-an-afternoon/NOTES.md`, line 17, has the Worker URL `ledger-desk-toolkit.mehreen6766.workers.dev`, which carries the account's workers.dev subdomain. Check whether you want that name in a committed file.
- [ ] **Billing notification set before the first deploy, and `NOTES.md` says so.** Evidence found: `NOTES.md`, line 10: "billing alert, set before any deploy: a Cloudflare spend alert `ledger-desk-workers`". Deploy is dated later, line 17. Lead: line 10 says it "emails me", and line 24 says it "reports `no_current_period`, so I have not seen that it can fire on the Free plan". The item is met on the record, but the limit is stated in your own words.
- [ ] **Connection string only in a git-ignored `.dev.vars` and in Worker secrets.** Evidence found: `.dev.vars` is git-ignored (`git check-ignore`); line 17 says the secret was uploaded with `cf deploy --secrets-file .dev.vars`. Lead: the deleted secret must be gone from Cloudflare too. `CLEANUP.md` line 10 records it as deleted with the Worker.
- [ ] **Tenant isolation: one company can't see another's rows, and an empty company sees nothing; tests prove both.** Evidence found: `venture/toolkit/cloud-afternoon/wall.test.ts`, tests at lines 19 (own rows only), 27 (asks for B's rows, gets none), 34 (no company, gets none) and 41 (cannot write for B). `NOTES.md` line 14 records "5 of 5 pass as `ledger_toolkit`". **Lead:** `NOTES.md` line 22 says the step's check (each test failing with `FORCE ROW LEVEL SECURITY` removed) was not done, and the owner-role run was used instead. The checklist asks for the tests to pass; the failing-first check is in the step's "Build it" instruction 5, and that part is missing.
- [ ] **`cloud.png` shows the deployed `/rows` route; `CLEANUP.md` records each resource deleted.** Evidence found: `step-05-the-cloud-in-an-afternoon/cloud.png` exists; `NOTES.md` line 18 says it was taken by Claude's browser after it called the live route with each header. `CLEANUP.md` lines 8 to 14 record each deletion with a date. Lead: line 18 says the picture is Claude's browser screenshot, not your own. The item doesn't say whose screenshot it must be; check the step's wording.
- [ ] **`NOTES.md` starts with the "Done when" sentence and records what you did, your Gilsdorf grades with their evidence, and what you would do differently.** Evidence found: "Done when" at `NOTES.md` line 3. **Evidence missing:** no Gilsdorf grades anywhere in `NOTES.md`; "Improve rounds" at line 30 still says "Pending"; no "what I would do differently" line. These are required by the checklist.
- [ ] **Practice questions: score out of ten and misses in `NOTES.md`.** Evidence found: `NOTES.md` line 34, "Score: **10 of 10**". **Lead to check:** the same line says "I answered all ten myself, without AI or notes", but the questions were asked and marked in a chat with Claude. The step allows the practice-questions skill, so the wording may be the thing to fix: the founder decides how to describe how the answers were given.
- [ ] **Decision log: any decision this step asked of you is logged with the options and who decided.** Evidence found: `venture/docs/decision-log.md` line 17, dated 2026-12-28, "Step 5 database", with the options, "Me", why, evidence and what would change it. Note: the row's evidence column cites the step's tests, which are in this step's own record.
- [ ] **Reflection: three lines in your own words.** Evidence found: `NOTES.md`, the "Reflection" section at line 36 onward, three bullets, written by you in the chat and pasted unchanged.
- [ ] **Tagged `step-05-done` and pushed.** Not yet: no tag exists (`git tag -l 'step-05*'` shows none).

Other leads:

- [ ] **The Worker's test header is a toolkit-only shortcut.** `venture/toolkit/cloud-afternoon/src/index.ts` reads `x-test-company` for `/rows`, with a comment saying it is toolkit-only and that step 20 changes it. Quote: "Toolkit only: the company comes from a test header. From step 20 on, the company always comes from the signed-in user." Check: nothing in the step's own checklist needs this to be removed; it is recorded in `NOTES.md` line 8 and the README's "What you will build".
- [ ] **Decision log row has one long cell.** Line 17 of `decision-log.md` is very long; it is complete, but check it reads clearly in GitHub's table view.

## 3. Not checked

- Anything behind sign-in: none in this step, since the toolkit has no sign-in.
- The Worker and database after deletion: the code half was not run, and the deletion was confirmed in the session (`CLEANUP.md` records the results).
- Real people's consent and raw notes: none in this step.
- The step's own tests were not re-run in this review (no `--run`), so the test results above are from the session's runs, recorded in `NOTES.md` lines 14 and 15.

## 4. Your decisions

- [ ] **How to describe the practice questions** (`NOTES.md` line 34): whether "without AI or notes" is accurate, given the answers were given inside a chat. Record the choice in your own words.
- [ ] **Whether to keep the workers.dev subdomain** in `NOTES.md` line 17, since it is committed with the step.
- [ ] **Whether `cloud.png` is enough** as the step's evidence, or whether you need your own screenshot, per the step's wording.
- [ ] **Gilsdorf grades and "what I would do differently"**: these are yours to write, with the evidence for each grade. They are missing now.
- [ ] **The step's failing-first check** (step instruction 5): whether to do it now, or to record in `NOTES.md` that it was not done and why, as line 22 already does.
