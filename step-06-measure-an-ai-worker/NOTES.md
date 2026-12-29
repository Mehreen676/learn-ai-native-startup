# Step 6: Measure an AI Worker

**Defence 1 recording (5 minutes):** https://drive.google.com/file/d/1FKYoyCoLGMX51EqkhFid_PeWS9uPB40e/view?usp=sharing

Done when: the tiny worker is measured on twenty golden cases with code checks first, a judge second, cost per job worked out, and two models compared honestly.

## What was prepared

- `venture/toolkit/tiny-worker/golden/cases.jsonl`: twenty made-up bank lines, fifteen common, three awkward, two costly to get wrong, five held out. Expected answers were proposed with an AI coding partner and approved by me; no qualified accountant has checked them yet.
- Budget limit: no Anthropic API credit will be bought. The eval substitute is manual model sessions in Claude Desktop (Sonnet and Haiku) with the same cases, code-checked categories, and cost worked out from published prices. This substitute is recorded plainly; it is not an automated Promptfoo API run.

## Results (29 December 2026)

I ran Sonnet 5.6 and Haiku 5.5, both at medium effort, in fresh sessions on the same 20 cases, without showing them the expected answers. Each scored 15/15 on the main cases and **4/5 held out** (19/20 in all). Both missed only case 19, a customer advance, which an accountant needs to check. Full table: [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md).

**Model I choose:** Haiku 5.5 first, because the score is equal and the estimated cost per job is about twenty times lower. Quality bar: held-out at least 4/5 on this set, and a human looks first at any line that:

1. the model marks needs-split or none of these categories; or
2. is money in and does not contain the whole word "sale" or "invoice"; or
3. is money in and contains "advance", "refund" or "return".

The money-in rule was my idea (the model's answer alone is not enough for money-in lines); the whole-word match and rule 3 were Claude's suggestions that I accepted. Not yet built in code. Money going out with a confident wrong category is still not caught.

## Second AI review (ChatGPT, 29 December 2026)

ChatGPT was given the scores and facts, not Claude's grades. My summary of the review:

- Haiku first is justified **provisionally**, on equal 19/20 scores and about twenty times lower cost. Twenty cases do not prove production reliability.
- The 4/5 held-out bar is reasonable for a prototype, not enough for unattended bookkeeping.
- Human review must also catch ambiguous advances and confident wrong single categories.
- Weakest part: no accountant has verified the expected answers.
- A customer advance is generally a liability until the goods or services are delivered, so case 19's expected answer (Sales) needs an accountant's review before it is accepted. The expected answer is not changed yet.

## Improve rounds

Grades are Claude's, out of 10, on the written record (eval report, decision log and these notes).

| Round 1, 29 December 2026 | Before | After |
| --- | --- | --- |
| Clear | **8**: short report, but it ended on "Decision pending". | **9**: one results table, one failure table and a stated decision. |
| Specific | **5**: no model scores, only the code baseline and price estimates. | **7**: scores, held-out split, effort and failing case are given; per-case answers and measured tokens are not. |
| Honest | **9**: said plainly that the model sessions had not run. | **9**: says the runs are manual, no judge ran, costs are estimates and case 19 is unchecked. |

**What I would do differently:** Golden cases mein advance jaisay mushkil cases pehle se accountant se check karwa leti

## Still pending

- A qualified accountant's check of the expected answers, case 19 first.

## Practice questions

Practice: 10/10 on 28 December 2026. Missed: none.

## Reflection

Golden set se prompt behtar hota hai, lekin asal score held-out cases se pata chalta hai kyunke woh pehle kabhi dekhe nahi hote.

What was hard: the expected answers for the awkward cases. What I will learn next on my own: writing more golden cases.
