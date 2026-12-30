# Spec: monthly close service

**Status: draft.** No accountant has checked the rules, no pilot is signed and no shop has used this service. Written on 30 December 2026, after `model.ts` already existed, so this spec was not written first.

One job: keep one small shop's books for one month and close it.

## What the shopkeeper gives

- Slips, receipt and register photos, and messages about sales, purchases and expenses.
- The udhaar page or list, advances taken, supplier payments.
- Cash counted, and online or card payments received.
- Short answers to questions about unclear entries.
- Written permission before any real shop data is used.

The shopkeeper does not have to learn a bookkeeping tool.

## What he gets back

- A closed month: sales, expenses, profit or loss with the expenses shown subtracted.
- An udhaar list: who owes, how much, since when.
- A list of exceptions: entries still unclear, missing or unmatched.
- The books marked **incomplete** if a question was never answered.

Target: by the fifth working day after month end. This is a target, not yet tested.

## What is never promised

- Tax filing, tax advice or an audit.
- That the rules are approved by an accountant, until one has approved them.
- That udhaar will be recovered, or cash loss stopped.
- Exact profit when entries are missing.
- A guess in place of a missing slip, amount or category.
- A price or a saving that no shopkeeper has agreed or measured.

## Human-review rules

A person looks before a line is posted if:

1. the model marks it needs-split or none of the categories; or
2. it is money in and the line lacks the whole word "sale" or "invoice"; or
3. it is money in and the line says "advance", "refund" or "return" (on paper only, not yet in code).

The month's close is checked and signed by a reviewer. Until a qualified accountant approves the rules, no shopkeeper relies on the books. Known gap: a line such as "SALE REFUNDED" still passes rule 2 in the code.

## Parts of one job (the cost model)

| Part | Items a month | Who does it |
| --- | --- | --- |
| Categorize lines | 300 (guessed) | small model, then review rules |
| Chase exceptions | 20 (guessed) | larger model, a person decides |
| Month report | 1 | larger model |
| Review and sign the close | 30 minutes (guessed) | a person |

## Tests for the cost model

1. A job's cost is model cost plus runtime plus review cost.
2. A price below cost shows a negative contribution.
3. More review minutes raise only the review cost.
