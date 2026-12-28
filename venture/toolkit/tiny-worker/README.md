# Tiny Worker (Step 2)

One tool (`lookupCategories`, a made-up bakery's chart of accounts), one agent
loop, two caps the founder wrote in code (five turns, five cents), and a trace
of every call.

- `src/worker.ts` — the loop. The stop reason decides when it ends, not the text.
- `src/categories.ts` — the one tool. All data is made up.
- `src/recorded.ts` — a recorded model answer, replayed by the tests.
- `src/run-recorded.ts` — runs the loop from the fixture and writes `trace-recorded.json`.
- `src/worker.test.ts` — tests with no key and no network, including the turn-cap test.
- `src/groq.test.ts` — tests the real client's worst-case cost and cut-off replies, with the network replaced.
- `src/groq.ts` — the real model client, using Groq's free tier. The key is
  read from a git-ignored local `.env` file and never enters Git.
- `src/run-groq.ts` — runs the loop against the real model and writes
  `trace.json`. The amount charged on the free tier is $0; the trace's
  cost is an estimate from published prices so the five-cent cap stays real.
- `trace.json` — the real run's trace, labelled real.
- `trace-recorded.json` — the fixture's run, labelled recorded.

Run from `venture/toolkit/` after `npm install`:

```text
npm run test:tiny-worker
npm run run:tiny-worker:recorded
npm run run:tiny-worker:real
```
