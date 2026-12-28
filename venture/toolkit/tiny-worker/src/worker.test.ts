import { describe, expect, it, vi } from "vitest";
import { lookupCategories } from "./categories.ts";
import { recordedClient, RECORDED_RESPONSES } from "./recorded.ts";
import { runWorker, type ModelResponse } from "./worker.ts";

// Watch the real tool, so a test can see what it was called with.
vi.mock("./categories.ts", { spy: true });

const TASK =
  "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

describe("tiny worker loop, from a recorded answer", () => {
  it("calls the tool once and stops on the model's answer", async () => {
    vi.mocked(lookupCategories).mockClear();
    const result = await runWorker(recordedClient(), TASK);

    expect(lookupCategories).toHaveBeenCalledExactlyOnceWith("Made-up Bakery");

    expect(result.stopReason).toBe("end_turn");
    expect(result.answer).toContain("5000 – Raw materials");
    expect(result.trace).toHaveLength(2);
    expect(result.trace[0]?.toolRequested).toBe("lookupCategories");
    expect(result.trace[1]?.toolRequested).toBeNull();
    expect(result.totalCostCents).toBeCloseTo(0.0110775, 7);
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

  const costing = (costCents: number): ModelResponse => ({
    stopReason: "tool_use",
    toolUse: { name: "lookupCategories", input: { businessName: "Made-up Bakery" } },
    usage: { inputTokens: 1000, outputTokens: 100, costCents },
  });
  const limits = { maxTurns: 5, maxCostCents: 5 };

  it("refuses a call that could take the run past the dollar cap", async () => {
    const result = await runWorker(recordedClient([costing(3), costing(3)]), TASK, limits);

    // A second 3-cent call would make 6 cents, so it is never made.
    expect(result.stopReason).toBe("dollar_cap");
    expect(result.trace).toHaveLength(1);
    expect(result.totalCostCents).toBe(3);
  });

  it("makes no call at all when the first one could pass the cap", async () => {
    const result = await runWorker(recordedClient([costing(6)]), TASK, limits);

    expect(result.stopReason).toBe("dollar_cap");
    expect(result.trace).toHaveLength(0);
    expect(result.totalCostCents).toBe(0);
  });

  it("allows a run that reaches the cap exactly", async () => {
    const result = await runWorker(
      recordedClient([costing(2.5), costing(2.5), costing(2.5)]),
      TASK,
      limits,
    );

    expect(result.stopReason).toBe("dollar_cap");
    expect(result.trace).toHaveLength(2);
    expect(result.totalCostCents).toBe(5);
  });
});
