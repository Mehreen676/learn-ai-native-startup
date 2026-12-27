# Step 03 — Code You Can Direct: NOTES

Done when: `venture/toolkit/match-bank-line/` holds a one-page spec with at least six cases including awkward ones, tests for every case that all pass, code that does only what the spec says, and a review that names one real mistake caught.

## What I did

- Wrote the spec for `matchBankLine`: match a bank line to the transaction already recorded for it, or honestly say no-match or ambiguous. Rules: exact amount including sign, same currency, dates within three days, references equal when both sides carry one, split payments never guessed.
- Eight cases, including the awkward ones: two possible matches, a split payment, a refund, a foreign currency, different references, and an empty list.
- Tests first: one test per case in `match.test.ts`. The code in `match.ts` was written to the spec and tests with my AI coding partner, and no test was changed to make it pass. All eight tests pass, verified on my own laptop on 2026-12-27. I approved the eight cases one by one on 2026-12-27.
- Reviewed the code against the spec with the step checklist in `REVIEW.md`.

## The mistake my review caught

The first spec draft said "same amount" without the sign, which would have matched a refund to the original payment and hidden it. The spec now says the sign counts, and case 5 tests both directions. Two fitting transactions are ambiguous, never the first one silently.

## Honest limits

- The spec and tests were prepared with my AI coding partner and approved by me case by case on 2026-12-27; they were not committed before the code, because steps 00 to 02 were only committed, tagged and pushed that same evening. The order is recorded here instead of claimed from history.
- No accountant has checked these matching rules yet. They are a draft until a qualified accountant confirms them, as my decision log already says.

## Improve rounds

Pending. Grades and evidence will be recorded here after the review rounds, with what changed each round.

## Practice questions

Practice: 10/10 on 2026-12-27, answered one at a time in my own words. Missed: none. All ten questions are Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).

## Reflection

What I learned: writing the spec and the tests first. Hardest part: thinking of the awkward cases; the way past it was reading each case one by one. Next on my own: learning to use the review checklist.

My own line: "Maine seekha ke pehle spec ke cases aur tests tay karne chahiye, phir code likhna chahiye, aur jahan shak ho wahan guess nahi karna chahiye."
