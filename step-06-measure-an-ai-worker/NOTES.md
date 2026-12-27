# Step 6: Measure an AI Worker

Done when: the tiny worker is measured on twenty golden cases with code checks first, a judge second, cost per job worked out, and two models compared honestly.

## What was prepared

- `venture/toolkit/tiny-worker/golden/cases.jsonl`: twenty made-up bank lines, fifteen common, three awkward, two costly to get wrong, five held out. Expected answers were proposed with an AI coding partner and approved by me; no qualified accountant has checked them yet.
- Budget limit: no Anthropic API credit will be bought. The eval substitute is manual model sessions in Claude Desktop (Sonnet and Haiku) with the same cases, code-checked categories, and cost worked out from published prices. This substitute is recorded plainly; it is not an automated Promptfoo API run.

## Pending

- Eval runs on both models, held-out score separate, `eval-report.md`.
- Defence recording and link.
- Practice questions.
- Reflection.
- Improve rounds.

## Practice questions

Practice: 10/10 on 28 December 2026. Missed: none.

## Reflection

Golden set se prompt behtar hota hai, lekin asal score held-out cases se pata chalta hai kyunke woh pehle kabhi dekhe nahi hote.

What was hard: the expected answers for the awkward cases. What I will learn next on my own: writing more golden cases.
