# Step 05 — The Cloud in an Afternoon: NOTES

Done when: a Worker with `/hello`, `/count/<company>` and `/rows` routes is deployed, two companies' counters and rows stay apart under forced row-level security, the wall is proven by tests, and every resource made for the step is deleted and recorded in `CLEANUP.md`.

## What I did

- Prepared `venture/toolkit/cloud-afternoon/`: the Worker, the Durable Object counter named per company, the Neon migration with row-level security enabled and forced, and `CLEANUP.md`.
- The `/rows` route sets `app.company_id` once per transaction from a test header. This header is toolkit-only; from step 20 the company always comes from the signed-in user.

- 2026-12-27, billing alert, set before any deploy: a Cloudflare spend alert `ledger-desk-workers` that emails me at $1 of Workers spend (`cf billing spend-policies create`). I used this instead of `billing_usage_alert`, which Cloudflare's docs limit to Professional plans or higher (I did not try it).
- 2026-12-27, local run only (`cf dev`): `/hello` answered, and the counters stayed apart (`dukaan-a` reached 3 while `dukaan-b` reached 2). `/rows` is not tested yet.

- 2026-12-28, Neon: linked my project, ran `migration.sql` once (row-level security enabled and forced), and the Worker's role `ledger_toolkit` was created with `create-role.mjs` (no BYPASSRLS, not superuser). Claude ran the script after I approved it.
- 2026-12-28, isolation tests (`npm test`, written by Claude): 5 of 5 pass as `ledger_toolkit`. The same 5 fail as the database owner, which bypasses row-level security.
- 2026-12-28, local `/rows`: `dukaan-a` saw only its 2 rows, `dukaan-b` only its 2, and no company saw none.

- 2026-12-28, deployed after my approval (`cf deploy --secrets-file .dev.vars`, version `07b93a70`) to `https://ledger-desk-toolkit.mehreen6766.workers.dev`. Live: `/hello` answered; `/count/dukaan-a` gave 1 then 2 and `/count/dukaan-b` gave 1; `/rows` showed each shop only its own 2 rows.
- `cloud.png`: Claude's browser screenshot. It called the live `/rows` with each company's test header and printed the two responses on the page, because an address bar cannot send a header.

## Honest limits

- On 2026-12-28 I had not shown each test failing first. That was done on 2026-12-29 on a local stand-in, not on Neon (see "Failing-first evidence").

- The spend alert reports `no_current_period`, so I have not seen that it can fire on the Free plan. It covers Workers only, not Durable Objects.
- While it was deployed the URL was public and `/rows` trusted a test header, so anyone with the URL could have read the made-up rows. I deleted the Worker and the Neon project myself on 2026-12-28; `CLEANUP.md` records each.
- Budget stays Claude Pro and ChatGPT Go only; Cloudflare and Neon free tiers only.

## Failing-first evidence (2026-12-29)

Claude ran this after I approved downloading PGlite 0.6.4 (Postgres that runs inside Node). **It was not run on Neon**: that project was deleted on 2026-12-28. Nothing was deployed and no cloud resource was touched.

How: `wall.test.ts`, `src/notes.ts` and `migration.sql` were copied to a temporary scratch folder. A small stand-in replaced Neon's client and applied one break at a time to the migration as it loaded it, with a fresh database for every connection. The real three files had the same SHA-256 before and after.

| What was broken in the scratch copy | Pass / fail | Failing tests (1 to 5, in file order) |
| --- | --- | --- |
| Nothing (correct logic), run first and again last | 5 / 0 | none |
| Company filter removed: `USING (true)` | 2 / 3 | 2, 3, 4 |
| Write check removed: `WITH CHECK (true)` | 4 / 1 | 5 |
| No company set sees every row | 4 / 1 | 4 |
| Row-level security not enabled | 1 / 4 | 2, 3, 4, 5 |
| Role given `BYPASSRLS` | 0 / 5 | 1, 2, 3, 4, 5 |
| `FORCE` removed, role does not own the table (my setup) | 5 / 0 | none |
| Role owns the table, `FORCE` on | 5 / 0 | none |
| Role owns the table, `FORCE` removed (the step's check) | 1 / 4 | 2, 3, 4, 5 |

What this shows: every one of the five tests can fail. `FORCE` matters only when the connecting role owns the table, which is why removing it changed nothing in my setup.

What it does not show: that the deleted Neon database behaved the same way. The stand-in is also not Neon's driver or connection pooling, and these tests do not call the Worker's `/rows` route or its Durable Object. The scratch folder is temporary and not committed.

## Improve rounds

Review round 1, 2026-12-28. Grades are my own judgement, out of 10 for each criterion, with the evidence for each:

- **Real evidence: 9.** `cloud.png` and the live route results in this file (line 17), and `CLEANUP.md` with each deletion dated.
- **Builds what the step asks: 9.** The Worker, the Durable Object and Neon with row-level security forced were all deployed and called.
- **Tested and measured: 8.** The wall (`wall.test.ts`, 5 tests) passed against the real database as the restricted role. The failing-first check was not shown, so this is not a 9. (Graded 2026-12-28, before the failing-first run of 2026-12-29.)
- **Honest reasoning: 9.** The limits are recorded plainly in "Honest limits", including the test I did not run and the spend alert's unknown Free-plan behaviour. The database decision is in `venture/docs/decision-log.md`, dated 2026-12-28, with me as who decided.
- **Safety, isolation, privacy and spend: 9.** The billing alert was set before the first deploy; secrets stayed in git-ignored files and in the Worker's secret store. I deleted the Cloudflare Worker and the Neon project myself. Claude deleted the two local secret files and signed out of both CLIs after I approved it (see `CLEANUP.md`).
- **NOTES.md: 8.** It has what I did, the limits, the practice record and the reflection.

**What I would do differently:** next time I will run the failing-first test before the passing run, so that I see each test fail with `FORCE ROW LEVEL SECURITY` removed.

## Practice questions

Score: **10 of 10**, with no misses. I answered all ten myself, without AI or notes, before the answers were shown. My answers were: 1 A, 2 C, 3 B, 4 C and D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A. The questions were asked one at a time in a chat with Claude, which marked each answer against the key and explained it. The first question was asked again later in the same session after a rewind; I answered it once more.

## Reflection

- What I learned: ek hi database mein shared tables ke saath forced row-level security har dukaan ko sirf usi ki rows dikhati hai. USING purani rows ko rokta hai, aur WITH CHECK nayi row ko doosri dukaan ke naam par banne se rokta hai.
- What was hard and how I got past it: pehchan kahan se aaye, is par samajh aayi. Header aur browser ki value par bharosa karna ghalat tha, aur mein ne samjha ke dukaan hamesha verified sign-in se aani chahiye.
- What I will learn next on my own: asli app mein sign-in se dukaan set karke khud test chalana, aur dekhna ke doosri dukaan ki row parhna aur likhna dono fail hote hain.
