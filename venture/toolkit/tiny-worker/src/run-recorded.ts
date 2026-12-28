import { writeFile } from "node:fs/promises";
import { recordedClient } from "./recorded.ts";
import { runWorker } from "./worker.ts";

// Runs the loop once from the recorded fixture and writes trace-recorded.json.
// This is a recorded run, not a real model call: no key, no network, no cost.
const task =
  "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

const result = await runWorker(recordedClient(), task);
const traceFile = {
  runKind: "recorded",
  note: "Replayed from a recorded model answer. No API key, no network, no real model call and no money spent. The real run's trace is in trace.json.",
  task,
  answer: result.answer,
  stopReason: result.stopReason,
  totalCostCents: result.totalCostCents,
  calls: result.trace,
};

await writeFile(new URL("../trace-recorded.json", import.meta.url), JSON.stringify(traceFile, null, 2) + "\n");
console.log(result.answer);
console.log(`stopReason=${result.stopReason} totalCostCents=${result.totalCostCents}`);
console.log("Wrote venture/toolkit/tiny-worker/trace-recorded.json (recorded run)");
