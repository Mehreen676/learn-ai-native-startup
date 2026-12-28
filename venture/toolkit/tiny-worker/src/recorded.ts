import type { ModelClient, ModelResponse } from "./worker.ts";

// The answer and usage from an earlier real run on Groq's free tier,
// replayed by the tests with no API key, no network and no money. The trace did
// not save the tool's input, so businessName below is written by hand.
export const RECORDED_RESPONSES: ModelResponse[] = [
  {
    stopReason: "tool_use",
    toolUse: { name: "lookupCategories", input: { businessName: "Made-up Bakery" } },
    usage: { inputTokens: 188, outputTokens: 167, costCents: 0.00642 },
  },
  {
    stopReason: "end_turn",
    text: "**Category:** `5000 – Raw materials`  \n**Reason:** The line is a purchase of flour, a core raw ingredient for the bakery’s products.",
    usage: { inputTokens: 477, outputTokens: 36, costCents: 0.0046575 },
  },
];

export function recordedClient(responses: ModelResponse[] = RECORDED_RESPONSES): ModelClient {
  let index = 0;
  return {
    // A fixture knows its next price exactly, so that is its worst case.
    maxNextCostCents: () => responses[index]?.usage.costCents ?? 0,
    async next(): Promise<ModelResponse> {
      const response = responses[index];
      index += 1;
      if (!response) {
        throw new Error("Recorded fixture ran out of responses");
      }
      return response;
    },
  };
}
