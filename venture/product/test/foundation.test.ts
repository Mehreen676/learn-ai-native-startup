// The three failure tests of spec-foundation.md, run on both foundations.
import { env } from "cloudflare:workers";
import { abortAllDurableObjects } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const ANSWERABLE = "What did this shop spend on supplies last month?";
const OUTSIDE = "What were my total sales last month?";

for (const [name, binding] of [
  ["Pi Durable", "PI_WORKER"],
  ["OpenAI Agents SDK", "SDK_WORKER"],
] as const) {
  describe(name, () => {
    const worker = (id: string) => env[binding].getByName(`${binding}-${id}`);

    it("answers from the tool", async () => {
      const stub = worker("answer");
      const result = await stub.ask(ANSWERABLE, "op-1");
      expect(result.text).toContain("7350");
      expect(await stub.toolRuns()).toBe(1);
    });

    it("refuses a question outside its job", async () => {
      const stub = worker("refuse");
      const result = await stub.ask(OUTSIDE, "op-1");
      expect(result.text).toContain("I can only answer what was spent on supplies.");
      expect(await stub.toolRuns()).toBe(0);
    });

    // Result recorded on 31 December 2026: Pi Durable passes, the SDK with no added durability fails.
    // `it.fails` keeps that failure visible without changing what the test asks for.
    const killCase = name === "OpenAI Agents SDK" ? it.fails : it;
    killCase("survives being killed mid-run", async () => {
      const first = worker("kill");
      await first.hangNextToolCall();
      // The first instance never returns this call: it is killed below.
      const lost = first.ask(ANSWERABLE, "op-kill").catch(() => undefined);
      await expect.poll(() => first.toolRuns(), { timeout: 5_000 }).toBe(1);

      await abortAllDurableObjects();
      void lost;

      const second = worker("kill");
      // Only asks about the old request. It does not send the question again.
      const result = await second.recover("op-kill");
      console.log(`${name} after kill: ${JSON.stringify(result?.text ?? null)}, tool runs ${await second.toolRuns()}`);
      expect(result?.text ?? "nothing").toContain("7350");
    });
  });
}
