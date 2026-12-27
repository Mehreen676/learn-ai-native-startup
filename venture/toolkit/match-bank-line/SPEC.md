# Spec: matchBankLine

One job: given one bank line and the transactions already recorded for the
business, say which recorded transaction this bank line is, or say there is no
match. Ledger Desk must never guess: a wrong match posts money to the wrong
place, so "no match" and "ambiguous" are honest answers.

## Input

- `line`: `{ id, date, amount, currency, reference? }`
  - `date` is `YYYY-MM-DD`. `amount` is signed: money out is negative,
    a refund coming back is positive.
- `transactions`: a list of `{ id, date, amount, currency, reference? }`,
  the entries already recorded in the books.

## Output

One of:

- `{ status: "matched", transactionId }`
- `{ status: "no-match" }`
- `{ status: "ambiguous", transactionIds }` — more than one transaction fits,
  a human must choose.

## Rules

1. Amount must be exactly equal, including the sign. A refund (+4,250) never
   matches the original payment (-4,250).
2. Currency must be the same. A line in another currency never matches.
3. Dates must be within three days of each other, either way.
4. If both sides carry a reference, the references must be equal. A different
   reference means a different payment, even at the same amount.
5. A split payment (one bank line covering two recorded transactions, or the
   reverse) is not matched by this function. It returns no-match and a human
   splits it. Guessing a split would hide mistakes.
6. If two or more transactions fit all rules, the answer is ambiguous with
   their ids, never the first one silently.
7. Empty transaction list is no-match, not an error.

## Cases

1. Same amount, same currency, date one day apart, same reference: matched.
2. Same amount and currency, date four days apart: no-match.
3. Two transactions both fit: ambiguous, both ids listed.
4. Split payment: bank line -8,500, recorded -4,250 and -4,250: no-match.
5. Refund: bank line +4,250, recorded payment -4,250: no-match; recorded
   refund +4,250 within three days: matched.
6. Foreign currency: bank line in USD, recorded in PKR, same number: no-match.
7. Same amount and date, different references: no-match.
8. No transactions recorded yet: no-match.
