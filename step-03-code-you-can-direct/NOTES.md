# Step 03 — Code You Can Direct: NOTES

Done when: `venture/toolkit/match-bank-line/` holds a one-page spec with at least six cases including awkward ones, tests for every case that all pass, code that does only what the spec says, and a review that names one real mistake caught.

## What I did

- Wrote the spec for `matchBankLine`: match a bank line to the transaction already recorded for it, or honestly say no-match or ambiguous. Rules: exact amount including sign, same currency, dates within three days, references equal when both sides carry one (ignoring letter case and outer spaces), split payments never guessed.
- Eight cases, including the awkward ones: two possible matches, a split payment, a refund, a foreign currency, different references, and an empty list.
- Tests first: one test per case in `match.test.ts`. The code in `match.ts` was written to the spec and tests with my AI coding partner, and no test was changed to make it pass. All eight tests pass, verified on my own laptop on 2026-12-27. I approved the eight cases one by one on 2026-12-27.
- Reviewed the code against the spec with the step checklist in `REVIEW.md`.

## The mistake my review caught

The first spec draft said "same amount" without the sign, which would have matched a refund to the original payment and hidden it. The spec now says the sign counts, and case 5 tests both directions. Two fitting transactions are ambiguous, never the first one silently.

## Honest limits

- The spec and tests were prepared with my AI coding partner and approved by me case by case on 2026-12-27; they were not committed before the code, because steps 00 to 02 were only committed, tagged and pushed that same evening. The order is recorded here instead of claimed from history.
- History cannot show the order: commit `b406bca` holds the spec, tests and code together, and no output of the first eight tests failing was saved. Cases 9 and 14, added later, were each seen failing before their code change.
- Nothing tests that a matched transaction is not offered again (spec rule 9), because no calling program exists yet.
- No accountant has checked these matching rules yet. They are a draft until a qualified accountant confirms them, as my decision log already says.

## What I would do differently

"Awkward cases pehle din se aur zyada sochti, khaas kar kharab date aur reference ki spelling"

## Improve rounds

Round 1, 2026-12-29. Grades given by my AI coding partner, before the fix below (Clear / Specific / Honest, out of 10):

- NOTES: 8 / 6 / 8. Clear: short plain sections. Specific: no grades yet and no record of seeing the tests fail. Honest: admits the order and the missing accountant, but does not say how I know the tests came first.
- Spec: 9 / 6 / 7. Clear: one job, three outputs, numbered rules. Specific: silent on invalid dates, reference spelling and already-matched transactions. Honest: the spec does not say its rules are an unchecked draft.
- Code: 9 / 6 / 5. Clear: one line per rule. Specific: no date format check. Honest: it said "Never a guess" but matched the date "abc".

Changed: unreadable and impossible dates now raise an error (spec rule 8 and case 9, test seen failing first, then 9 of 9 pass and the typecheck is clean).

Then added cases 10 to 13 (exactly three days, a later-dated transaction, a reference on one side only, the reverse split). 13 of 13 pass and the typecheck is clean. On copies of the code, a two-day limit, ignoring date direction and requiring both references now each fail a test.

Round 2, 2026-12-29, on my decisions:

- References are compared after trimming outer spaces and ignoring letter case (spec rule 4, case 14). A reference of only spaces counts as none. Case 14 failed first (13 passed, 1 failed), then passed.
- Reuse of a matched transaction is prevented by the caller (spec rule 9).
- An unreadable date still raises an error; my reason and what would change it are now in the decision log.
- The spec now says it is a draft no accountant has checked.

Result: 14 of 14 tests pass and the typecheck is clean.

Grades for the finished step, given by my AI coding partner (out of 10):

- Clear: 9. One job, three outputs, numbered rules, and each of the 14 cases has a test with the same number.
- Specific: 8. Bad dates and reference spelling are settled by tests, but reuse (rule 9) has no test and amounts are plain numbers with no rule about decimals.
- Honest: 8. The missing accountant check and the single commit are stated, but "tests first" for the first eight cases has no saved proof.

Still open: the accountant check (pending).

## Practice questions

Practice: 10/10 on 2026-12-27, answered one at a time in my own words. Missed: none. All ten questions are Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).

## Reflection

What I learned: writing the spec and the tests first. Hardest part: thinking of the awkward cases; the way past it was reading each case one by one. Next on my own: learning to use the review checklist.

My own line: "Maine seekha ke pehle spec ke cases aur tests tay karne chahiye, phir code likhna chahiye, aur jahan shak ho wahan guess nahi karna chahiye."
