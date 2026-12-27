# Eval report, Step 6

Golden set: 20 made-up bank lines, 15 main and 5 held out, expected answers approved by me on 28 December 2026. No qualified accountant has checked them yet.

## Substitute, stated plainly

No Anthropic API credit will be bought, so there is no automated Promptfoo API run. What ran instead: a deterministic code-check baseline classifier scored against every expected answer, plus cost worked out from published prices. Model-session evals in Claude Desktop (Sonnet and Haiku on the same cases) remain pending and will replace the baseline numbers when done.

## Code-check baseline score

- Main cases: 15/15 categories exactly right.
- Held-out cases: 5/5 categories exactly right, reported separately.
- Failures: none in the baseline. The awkward cases it handled: owner cash for home is no category, mixed flour-and-boxes and home-and-shop electricity need a split and must not be guessed.

## Cost per job, from published prices read 28 December 2026

One categorization call is about 400 input tokens (chart of accounts plus bank line) and 60 output tokens (category plus short reason).

- Sonnet 5.6 at $2 input / $10 output per million: about $0.0014 per case, about 0.14 cents.
- Haiku 5.5 at $0.10 input / $0.50 output per million: about $0.00007 per case, about 0.007 cents.
- Haiku is about twenty times cheaper for this job. Quality comparison waits for the model-session runs; the baseline shows the categories are simple enough that the cheaper model is worth testing first.

## Decision pending

Which model to charge for, and what quality bar, decided after the model-session evals.
