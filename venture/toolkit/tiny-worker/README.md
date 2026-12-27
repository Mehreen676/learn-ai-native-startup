# Tiny Worker (Step 2)

One tool (`lookupCategories`, a made-up bakery's chart of accounts), one agent
loop, two caps the founder wrote in code (five turns, five cents), and a trace
of every call.

- `src/worker.ts` — the loop. The stop reason decides when it ends, not the text.
- `src/categories.ts` — the one tool. All data is made up.
- `src/recorded.ts` — a recorded model answer, replayed by the tests.
- `src/run-recorded.ts` — runs the loop from the fixture and writes `trace.json`.
- `src/worker.test.ts` — tests with no key and no network, including the turn-cap test.
- `trace.json` — the recorded run's trace. It is labelled recorded: no real
  model call has been made yet, and no money has been spent.

Run from `venture/toolkit/` after `npm install`:

```text
npm run test:tiny-worker
npm run run:tiny-worker:recorded
```
