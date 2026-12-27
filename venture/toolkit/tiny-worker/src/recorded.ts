import type { ModelClient, ModelResponse } from "./worker.ts";

// A recorded model answer: the two responses a real run would give for the
// flour-supply bank line. Tests replay this fixture, so they need no API key,
// no network and no money. It is labelled recorded everywhere it is used; it
// is not evidence of a real model call.
export const RECORDED_RESPONSES: ModelResponse[] = [
  {
    stopReason: "tool_use",
    toolUse: { name: "lookupCategories", input: { businessName: "Made-up Bakery" } },
    usage: { inputTokens: 412, outputTokens: 38, costCents: 0.21 },
  },
  {
    stopReason: "end_turn",
    text: "Category 5000 Raw materials. METRO FLOUR SUPPLY is a flour purchase, and flour is an ingredient, so it belongs in raw materials, not packaging or delivery.",
    usage: { inputTokens: 689, outputTokens: 54, costCents: 0.29 },
  },
];

export function recordedClient(responses: ModelResponse[] = RECORDED_RESPONSES): ModelClient {
  let index = 0;
  return {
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
