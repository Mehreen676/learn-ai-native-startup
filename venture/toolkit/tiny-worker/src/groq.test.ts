import { afterEach, describe, expect, it, vi } from "vitest";
import { groqClient } from "./groq.ts";

// The real client, with the network replaced: no key, no call, no money.
function fakeGroq(finishReason: string, extra: object = {}) {
  const fetchMock = vi.fn(async (_url: string, _init: { body: string }) => ({
    ok: true,
    json: async () => ({
      choices: [{ message: { role: "assistant", content: "5000", ...extra }, finish_reason: finishReason }],
      usage: { prompt_tokens: 188, completion_tokens: 167 },
    }),
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe("groq client, so the dollar cap can be strict", () => {
  it("limits the reply length and prices the worst case above the real cost", async () => {
    const fetchMock = fakeGroq("stop");
    const client = groqClient("not-a-real-key");

    const worstCase = client.maxNextCostCents(["a task"]);
    const response = await client.next(["a task"]);
    const sent = JSON.parse(fetchMock.mock.calls[0]![1].body) as { max_completion_tokens: number };

    expect(sent.max_completion_tokens).toBeGreaterThan(0);
    expect(worstCase).toBeGreaterThan(response.usage.costCents);
  });

  it("does not pass off a cut-off reply as a finished answer", async () => {
    fakeGroq("length");

    await expect(groqClient("not-a-real-key").next(["a task"])).rejects.toThrow("length");
  });

  const call = (name: string) => ({
    id: "c1",
    type: "function",
    function: { name, arguments: '{"businessName":"Made-up Bakery"}' },
  });

  it.each([
    ["two tool calls at once", [call("lookupCategories"), call("lookupCategories")]],
    ["a tool it does not have", [call("deleteBooks")]],
  ])("stops on %s", async (_case, toolCalls) => {
    fakeGroq("tool_calls", { tool_calls: toolCalls });

    await expect(groqClient("not-a-real-key").next(["a task"])).rejects.toThrow("tool call");
  });
});
