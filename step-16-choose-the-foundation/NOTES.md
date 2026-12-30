# Step 16: Choose the Foundation

Done when: one small worker is built on two foundations, killed mid-run on both, priced with the Step 13 job mix, and the memo names a choice.

## What was prepared

28 December: version pins in the product instructions and a foundation memo with estimates. Correction, 31 December: these notes said a spec with one read-only tool and three failure tests existed. It did not; `spec.md` is the month-close spec.

31 December, done by Claude on my instruction:

- `venture/product/spec-foundation.md` and `test/foundation.test.ts`, written before the worker code.
- The worker on Pi Durable (`src/pi-worker.ts`) and on the OpenAI Agents SDK (`src/sdk-worker.ts`): agents 0.35.1, Pi 1.8.0, @openai/agents 0.23.2.
- Golden questions and an eval runner for the economy model, run on Groq's free tier.

## Kill tests, 31 December 2026

Run in the Workers runtime on my laptop with a scripted model, no key and no cost. The Durable Object was reset while the tool was running.

- **Pi Durable: pass.** A new instance finished the same request without being asked the question again. The tool ran twice, which is safe only because it is read-only.
- **OpenAI Agents SDK, no durability added: fail.** The new instance had nothing for that request. The test is marked `it.fails` after the first run, so the failure stays visible; what it asks for was not changed.
- The other two tests passed on both. Same result in three repeated runs.

Limits: one kill point, a local reset and not a real Cloudflare eviction, and a scripted model.

## Economy model score, 31 December 2026

Five golden questions, one run, Groq free tier. Pi Durable: gpt-oss-20b (economy) 5/5, gpt-oss-120b 4/5. Agents SDK: 4/5 on both. One failure was a wrong amount (November's total given for October). Too few questions to say one model is better.

## Substitutes, stated plainly

A scripted model instead of a paid one; Groq's free tier and open models for the golden questions; Claude Managed Agents priced, not run; a plain code check instead of Promptfoo; no Neon project and no deployment; Node 26 instead of Node 24.

## Review checklist (33.8)

Not done yet. I have to check the code against it myself.

## Improve rounds, foundation memo

Grades are Claude's own, out of 10.

| | Before | After | Evidence after |
| --- | --- | --- | --- |
| Clear | 7 | 8 | Choice, test table and cost table are separate sections |
| Specific | 3 | 8 | Test results, economy scores, measured tokens, prices and dates given; the monthly job cost is still estimated |
| Honest | 6 | 9 | The "cheaper per job" claim is withdrawn as not shown, and every number is labelled |

- Round 1: replaced "cost is estimated from Step 13" with a table per foundation.
- Round 2: the table showed renting is not dearer, so the 28 December reason was marked not shown.
- Round 3: said that the refusal test uses a scripted model and proves nothing about a real model.
- Round 4: added the Groq scores and named all three failures.

## Practice questions

Practice: 11/11 on 28 December 2026. Missed: none.

## Reflection

Foundation numbers se chunne se samajh aaya ke mashhoor naam kaafi nahi, asal kaam ka waqt, intezar ka kharcha aur test mein model kitna sahi nikla, faisla inhi numbers par hona chahiye.

What I would do differently: "Pehle din se check kar leti ke spec aur tests sach mein hain ya nahi"  
What was hard: "Do foundation ek saath samajhna mushkil tha"  
What I will learn next on my own: "Foundation ka farq khud samajhna seekhungi"
