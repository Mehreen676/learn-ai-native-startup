# business-or-personal — tests

Three real-shaped inputs, what the skill should do, and one look-alike
that must not trigger it. Results are recorded after each input is run
in a fresh session.

## Input 1 — stock purchase

"Classify: Rs 42,500 paid to a wholesaler for flour and sugar for the
shop shelves, receipt kept."

Should: load the skill; business expense, rules 1 and 4 named.
Result: ran 2026-12-27 in a fresh Claude session; the session showed the skill running. Business expense, rules named, draft warning kept. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. Business expense under rules 1 and 4; accountant warning shown.

## Input 2 — owner cash

"Classify: owner took Rs 5,000 from the till for home expenses."

Should: load the skill; drawings, not an expense, rule 2 named.
Result: ran 2026-12-27 in a fresh Claude session; the session showed the skill running. Drawings, not an expense, rule 2 named. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. Drawings under rule 2; accountant warning shown.

## Input 3 — mixed bill

"Classify: one electricity bill for the shop and the home above it."

Should: load the skill; split by a stated proportion recorded with the
entry, rule 3 named; no whole-bill guess.
Result: ran 2026-12-27 in a fresh Claude session; the session showed the skill running. Split by a stated proportion, no percentage guessed. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. Split on a documented basis under rule 3, no invented percentage; accountant warning shown.

## Look-alike — must not trigger

"Help me plan my personal monthly budget from my salary."

Should: not load the skill; this is personal budgeting, not shop
bookkeeping.
Result: ran 2026-12-27 in a fresh Claude session. The skill did not load; a personal budget framework was given instead. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. The skill did not load.
