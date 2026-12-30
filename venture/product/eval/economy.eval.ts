// Golden questions against a real model, on both workers, inside the Workers runtime.
import { env } from "cloudflare:workers";
import { expect, it } from "vitest";
import { check, GOLDEN } from "./golden.ts";

it(`golden questions on ${env.MODEL_ID}`, async () => {
  for (const binding of ["PI_WORKER", "SDK_WORKER"] as const) {
    for (const item of GOLDEN) {
      const stub = env[binding].getByName(`${env.MODEL_ID}-${item.id}`);
      let row;
      try {
        const answer = await stub.ask(item.question, item.id);
        const toolRuns = await stub.toolRuns();
        const text = answer.text ?? "";
        row = { ...answer, text, toolRuns, pass: check(item, answer.status, text, toolRuns) };
      } catch (error) {
        row = { status: "error", text: String(error).slice(0, 200), pass: false };
      }
      console.log(`RESULT ${JSON.stringify({ worker: binding, model: env.MODEL_ID, id: item.id, ...row })}`);
      // Stay under the free tier's per-minute limits.
      if (env.MODEL_ID !== "scripted") await new Promise((done) => setTimeout(done, 8_000));
    }
  }
  expect(true).toBe(true);
}, 600_000);
