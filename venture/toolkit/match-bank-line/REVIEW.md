# Review: match.ts against SPEC.md

Checklist from the step README, answered against the code as delivered.

- **Does the code do only what the spec says?** Yes. It filters recorded
  transactions by amount (sign included), currency, three-day date gap and
  reference, then answers matched, no-match or ambiguous. It does not split
  payments, convert currency or guess between two fits, because the spec
  forbids all three.
- **Were any tests changed to make them pass?** No. The first eight tests are
  unchanged; cases 9–14 were added in the improve rounds on 2026-12-29.
- **Is any case in the spec untested?** Cases 1–14 each have one test. Rule 9
  (the caller does not offer a matched transaction again) has no test, because
  no calling program exists yet.
- **Empty input, wrong type, huge list?** Empty list returns no-match (case 8).
  TypeScript strict mode catches wrong types in our own code, not bad values
  read at run time; unreadable dates now raise an error (case 9). A
  huge list is filtered once, so it stays fast enough for a shop's month.
- **Anything I cannot explain?** No. Every rule in `fits()` is one spec rule.

## The mistake the review caught

The first draft of the spec said "same amount" without saying the sign counts.
That would have matched a refund (+4,250 coming back) to the original payment
(-4,250 going out) and hidden the refund in the books. The review caught it
before any code was trusted: the spec now says amount includes the sign, and
case 5 tests both directions. A second gap the review named: two fitting
transactions must be ambiguous, never the first one silently (case 3).

## A mistake in the code, found in the improve round (2026-12-29)

An unreadable date such as `abc`, an empty string or `20/12/2026` was matched:
the date gap came out as "not a number", which passed the three-day check. All
eight tests passed and the first review above missed it. My AI coding partner
found it by trying bad inputs. I chose that such a date raises an error.
