# Foundation memo

Updated 31 December 2026. Every number is marked **measured** (from a run on my laptop), **quoted** (a published price), **estimated** or **guessed**.

## Choice

**Open stack: Pi Durable in Cloudflare Durable Objects, with Neon.** I decided this on 28 December 2026. The kill test on 31 December supports it over the OpenAI Agents SDK. Cost does not yet decide between it and Claude Managed Agents.

## What was built and run

One small worker with one read-only tool (`venture/product/spec-foundation.md`), built on both open foundations. Tests ran in the Workers runtime on my laptop with a **scripted model**, not a real one. Nothing was deployed.

| Test | Pi Durable | OpenAI Agents SDK |
| --- | --- | --- |
| Answers from the tool | pass (measured) | pass (measured) |
| Refuses a question outside its job (scripted model) | pass (measured) | pass (measured) |
| Killed while the tool was running | **pass**: the new instance finished the same request; the tool ran twice (measured) | **fail**: the run was lost, the new instance had nothing; the tool ran once (measured) |

Same results in three repeated runs. The SDK was given no durability of my own, as the step asks; adding saved run state by hand might pass, and I have not tried it. One kill point was tested. The tool is read-only, so nothing is shown about repeated side effects.

## Cost of one month's job for one shop

Job mix from `venture/toolkit/cost-model/`: 300 lines categorized, 20 exceptions, 1 report (guessed). Tokens for this monthly job are estimated. Claude prices are quoted from the official pricing page, read 31 December 2026: Haiku 5.5 $0.10 / $0.50 and Sonnet 5.6 $2 / $10 per million input / output tokens; Managed Agents session runtime $0.08 per hour while running. Rs 280 to the dollar is guessed. Caching and thinking tokens are left out.

| | Pi Durable | OpenAI Agents SDK | Claude Managed Agents (not built) |
| --- | --- | --- | --- |
| Model (estimated) | Rs 31 | Rs 31 | Rs 31 |
| Runtime | Rs 20 (guessed) | Rs 20 (guessed) | Rs 4 (estimated: $0.08 x a guessed 10 minutes running) |
| Review, 30 minutes (guessed) | Rs 500 | Rs 500 | Rs 500 |
| **Total (estimated)** | **Rs 551** | **Rs 551** | **Rs 535** |

The same Claude models are assumed on all three, to compare foundations and not models. On these numbers **Managed Agents is not dearer**; it is about Rs 16 cheaper, because my open-stack runtime figure is a guess that may be too high. So "the open stack is cheaper per job", my reason on 28 December, is **not shown**. Review minutes are about nine tenths of the cost on every foundation.

What still favours the open stack: any model, including a cheaper one later, and my own records and durable runs on my own account.

## Economy model

Run on 31 December 2026 on Groq's free tier: five golden questions (`venture/product/eval/golden.ts`), checked by code, on both workers, changing the model setting only. Results and every answer: `venture/product/eval/results-groq.json`. One run.

| | gpt-oss-120b (main) | gpt-oss-20b (economy) |
| --- | --- | --- |
| Pi Durable: passed (measured) | 4/5 | **5/5** |
| Agents SDK: passed (measured) | 4/5 | 4/5 |
| Pi Durable: tokens in / out per question (measured) | 520 / 166 | 672 / 219 |
| Agents SDK: tokens in / out per question (measured) | 503 / 182 | 604 / 149 |
| Pi Durable: cost per question at list price (estimated from measured tokens) | $0.00029 (about Rs 0.08) | $0.00019 (about Rs 0.05) |
| Agents SDK: cost per question at list price (estimated from measured tokens) | $0.00030 (about Rs 0.08) | $0.00016 (about Rs 0.04) |

List prices per million input / output tokens, quoted 31 December 2026: $0.33 / $0.71 and $0.17 / $0.36. The run used the free tier; I have not checked a billing page.

The three failures:

- **Wrong amount:** Agents SDK, economy model, asked about October, answered 7350, which is November's total (October is 3500). The worst kind: a confident wrong number.
- Pi Durable, main model, refused the October question, which it should have answered.
- Agents SDK, main model, refused the September question instead of saying there are no records.

The economy model did no worse here and costs about a third to a half less per question. Five questions and one run cannot show that it is better, or that either foundation's answers differ. These are open models, not Claude, so this says nothing about Haiku or Sonnet. One question is not the monthly job, so the Rs 31 estimate above stays an estimate.

## What would change the choice

- Measured cost per job on the open stack is not lower than renting. **On today's estimates this is not yet met either way, so it must be measured before a pilot.**
- Running the open stack takes more of my time than the margin it saves.
- In any month with real shop work, if the open stack stops a job more than twice (a job does not finish by itself and needs my or Claude's help), I will rent Claude Managed Agents. I will log each stop with its date and cause. Months with no real shop work prove nothing either way.

## Still not done

Measured cost of the whole monthly job; a Claude model run; deployment; a Neon project for the product (none was created); Promptfoo (not installed, the golden check is plain code); Claude Managed Agents is priced only, never run. The laptop ran Node 26, not Node 24.
