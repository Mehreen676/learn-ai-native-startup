# Review: match.ts against SPEC.md

Checklist from the step README, answered against the code as delivered.

- **Does the code do only what the spec says?** Yes. It filters recorded
  transactions by amount (sign included), currency, three-day date gap and
  reference, then answers matched, no-match or ambiguous. It does not split
  payments, convert currency or guess between two fits, because the spec
  forbids all three.
- **Were any tests changed to make them pass?** No. The eight tests are the
  eight spec cases, unchanged.
- **Is any case in the spec untested?** No. Cases 1–8 each have one test.
- **Empty input, wrong type, huge list?** Empty list returns no-match (case 8).
  Wrong types are caught by TypeScript strict mode before the code runs. A
  huge list is filtered once, so it stays fast enough for a shop's month.
- **Anything I cannot explain?** No. Every rule in `fits()` is one spec rule.

## The mistake the review caught

The first draft of the spec said "same amount" without saying the sign counts.
That would have matched a refund (+4,250 coming back) to the original payment
(-4,250 going out) and hidden the refund in the books. The review caught it
before any code was trusted: the spec now says amount includes the sign, and
case 5 tests both directions. A second gap the review named: two fitting
transactions must be ambiguous, never the first one silently (case 3).
