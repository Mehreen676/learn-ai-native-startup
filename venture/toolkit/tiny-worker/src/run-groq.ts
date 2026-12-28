import { writeFile } from "node:fs/promises";
import { groqClient, GROQ_MODEL } from "./groq.ts";
import { runWorker } from "./worker.ts";

// Runs the loop once against a real model on Groq's free tier and writes
// trace.json. The fixture's run is written to trace-recorded.json.
const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  throw new Error(
    "GROQ_API_KEY is not set. Put it in venture/toolkit/tiny-worker/.env (git-ignored) and run the npm script again.",
  );
}

const task =
  "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

const result = await runWorker(groqClient(apiKey), task);
const traceFile = {
  runKind: "real",
  provider: "Groq free tier",
  model: GROQ_MODEL,
  note: "Real model call. Amount charged: $0 on the free tier. costCents is an estimate from published prices, kept so the five-cent cap has something real to check.",
  task,
  answer: result.answer,
  stopReason: result.stopReason,
  totalCostCents: result.totalCostCents,
  calls: result.trace,
};

await writeFile(
  new URL("../trace.json", import.meta.url),
  JSON.stringify(traceFile, null, 2) + "\n",
);
console.log(result.answer);
console.log(`stopReason=${result.stopReason} totalCostCents=${result.totalCostCents}`);
console.log("Wrote venture/toolkit/tiny-worker/trace.json (real run)");
