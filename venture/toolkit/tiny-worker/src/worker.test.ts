import { describe, expect, it } from "vitest";
import { recordedClient, RECORDED_RESPONSES } from "./recorded.ts";
import { runWorker, type ModelResponse } from "./worker.ts";

const TASK =
  "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

describe("tiny worker loop, from a recorded answer", () => {
  it("calls the tool once and stops on the model's answer", async () => {
    const result = await runWorker(recordedClient(), TASK);

    expect(result.stopReason).toBe("end_turn");
    expect(result.answer).toContain("5000 Raw materials");
    expect(result.trace).toHaveLength(2);
    expect(result.trace[0]?.toolRequested).toBe("lookupCategories");
    expect(result.trace[1]?.toolRequested).toBeNull();
    expect(result.totalCostCents).toBeCloseTo(0.5);
  });

  it("stops at the turn cap when the model keeps asking for the tool", async () => {
    const alwaysTool: ModelResponse = RECORDED_RESPONSES[0]!;
    const result = await runWorker(
      recordedClient([alwaysTool, alwaysTool, alwaysTool, alwaysTool, alwaysTool, alwaysTool]),
      TASK,
    );

    expect(result.stopReason).toBe("turn_cap");
    expect(result.answer).toBeNull();
    expect(result.trace).toHaveLength(5);
  });

  it("stops at the dollar cap before making another call", async () => {
    const pricey: ModelResponse = {
      stopReason: "tool_use",
      toolUse: { name: "lookupCategories", input: { businessName: "Made-up Bakery" } },
      usage: { inputTokens: 1000, outputTokens: 100, costCents: 3 },
    };
    const result = await runWorker(recordedClient([pricey, pricey, pricey]), TASK, {
      maxTurns: 5,
      maxCostCents: 5,
    });

    // Two calls cost 6 cents in total; the cap check before call three stops it.
    expect(result.stopReason).toBe("dollar_cap");
    expect(result.trace).toHaveLength(2);
  });
});
