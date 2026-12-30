// Runs the golden questions once per model and writes eval/results-*.json.
// `--dry` uses the scripted model: it checks the plumbing and scores nothing.
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const dry = process.argv.includes("--dry");
// US dollars per million tokens, read from console.groq.com/docs/models on 31 December 2026.
const PRICES = {
  "openai/gpt-oss-120b": { input: 0.33, output: 0.71 },
  "openai/gpt-oss-20b": { input: 0.17, output: 0.36 },
  scripted: { input: 0, output: 0 },
};
const models = dry ? ["scripted"] : ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

if (!dry && !process.env.GROQ_API_KEY) {
  console.error("GROQ_API_KEY is not set. Nothing was run.");
  process.exit(1);
}

const rows = [];
for (const model of models) {
  const run = spawnSync(
    process.execPath,
    ["node_modules/vitest/vitest.mjs", "run", "-c", "vitest.eval.config.ts", "--reporter=verbose", "--silent=false"],
    { env: { ...process.env, EVAL_MODEL: model }, encoding: "utf8" },
  );
  const found = run.stdout.split("\n").filter((l) => l.startsWith("RESULT ")).map((l) => JSON.parse(l.slice(7)));
  if (found.length === 0) console.error(`${model}: no results.\n${run.stdout.slice(-2000)}`);
  rows.push(...found);
}

const summary = [];
for (const model of models) {
  for (const worker of ["PI_WORKER", "SDK_WORKER"]) {
    const mine = rows.filter((r) => r.model === model && r.worker === worker);
    if (mine.length === 0) continue;
    const inputTokens = mine.reduce((s, r) => s + (r.inputTokens ?? 0), 0);
    const outputTokens = mine.reduce((s, r) => s + (r.outputTokens ?? 0), 0);
    const price = PRICES[model];
    const usdPerJob = (inputTokens * price.input + outputTokens * price.output) / 1e6 / mine.length;
    summary.push({
      worker,
      model,
      passed: `${mine.filter((r) => r.pass).length}/${mine.length}`,
      errors: mine.filter((r) => r.status === "error").length,
      avgInputTokens: Math.round(inputTokens / mine.length),
      avgOutputTokens: Math.round(outputTokens / mine.length),
      usdPerJobAtListPrice: Number(usdPerJob.toPrecision(3)),
    });
  }
}

console.table(summary);
const file = dry ? "eval/results-dry.json" : "eval/results-groq.json";
writeFileSync(file, JSON.stringify({ ranAt: new Date().toISOString(), dry, summary, rows }, null, 2) + "\n");
console.log(`Wrote ${file}`);
