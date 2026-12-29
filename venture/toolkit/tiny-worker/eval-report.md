# Eval report, Step 6

Golden set: 20 made-up bank lines, 15 main and 5 held out, expected answers approved by me on 28 December 2026. No qualified accountant has checked them yet.

## Substitute, stated plainly

No Anthropic API credit will be bought, so there is no automated Promptfoo API run. What ran instead: a deterministic code-check baseline classifier scored against every expected answer, manual model sessions in Claude Desktop on the same cases, and cost worked out from published prices. No judge model graded the models' reasons; only the category was compared.

## Model-session evals, 29 December 2026

Run by me in fresh sessions, one for Sonnet 5.6 and one for Haiku 5.5, both at medium effort, on the same 20 golden cases. The expected answers were not shown to the models. These are my recorded results; the session transcripts and each case's answers are not saved in this repo.

| Model | Main cases (1 to 15) | Held-out cases (16 to 20) | Total |
| --- | --- | --- | --- |
| Sonnet 5.6 | 15/15 | **4/5** | 19/20 |
| Haiku 5.5 | 15/15 | **4/5** | 19/20 |

### Failures: one, the same for both models

| Case | Bank line | Expected | Sonnet answered | Haiku answered |
| --- | --- | --- | --- | --- |
| 19 (held out, costly) | CUSTOMER ADVANCE FOR WEDDING ORDER 50,000.00 CR | 4000 Sales | none of these categories | none of these categories |

**For the accountant to check:** an advance for an order not yet delivered may be a liability (money owed to the customer as goods or a refund) rather than a sale. If so, the expected answer is wrong and the models were right not to call it Sales. The expected answer stays 4000 Sales until a qualified accountant has checked it, and the scores above count case 19 as a miss.

## Code-check baseline score

- Main cases: 15/15 categories exactly right.
- Held-out cases: 5/5 categories exactly right, reported separately.
- Failures: none in the baseline. The awkward cases it handled: owner cash for home is no category, mixed flour-and-boxes and home-and-shop electricity need a split and must not be guessed.

## Cost per job, from published prices read 28 December 2026

One categorization call is about 400 input tokens (chart of accounts plus bank line) and 60 output tokens (category plus short reason).

- Sonnet 5.6 at $2 input / $10 output per million: about $0.0014 per case, about 0.14 cents.
- Haiku 5.5 at $0.10 input / $0.50 output per million: about $0.00007 per case, about 0.007 cents.
- Haiku is about twenty times cheaper for this job. Both models scored the same in the model sessions.
- Cost per job here is one categorization call. Prices checked again on the official pricing page on 29 December 2026: unchanged (Haiku's price is for prompts up to 100,000 tokens).
- The token counts are estimates, not measured from the sessions. They leave out any thinking tokens, which are billed as output, so real cost at medium effort may be higher for both and the ratio may differ.

## Decision, 29 December 2026

**Haiku 5.5 first for this categorization job**, decided by me: the score is equal and the estimated cost per job is about twenty times lower.

**Quality bar:**

- The held-out score must stay at least 4/5 on this set.
- A human looks at a line before it goes into the books, never guessed, if any of these is true:
  1. The model marks it needs-split or none of these categories.
  2. Money came in (CR) and the bank line does not contain the whole word "sale" or "invoice".
  3. Money came in and the bank line contains the whole word "advance", "refund" or "return", even if it also says "sale" or "invoice".
- Rules 2 and 3 are checked from the bank line itself, not from the model's answer. On paper only: no code applies them yet.
- Known gaps: a confident wrong category on money going out is not caught; word forms such as "refunded" or "returned" do not match rule 3; a line that says "sale" or "invoice" can still be something else, such as a loan.
- Cost: more lines for a human. On the golden set, of four money-in lines, cases 16 and 19 go to a human and 12 and 13 do not. The share for a real shop is not known.

Limits of this evidence: five held-out cases is a very small set, one run per model, and no accountant has checked the expected answers.

## Second AI review (ChatGPT, 29 December 2026)

ChatGPT was given the scores and facts, not Claude's grades. My summary of the review:

- Haiku first is justified **provisionally**, on equal 19/20 scores and about twenty times lower cost. Twenty cases do not prove production reliability.
- The 4/5 held-out bar is reasonable for a prototype, not enough for unattended bookkeeping.
- Human review must also catch ambiguous advances and confident wrong single categories.
- Weakest part: no accountant has verified the expected answers.
- A customer advance is generally a liability until the goods or services are delivered, so case 19's expected answer (Sales) needs an accountant's review before it is accepted. The expected answer is not changed yet.
