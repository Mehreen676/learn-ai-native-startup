import type { ModelClient, ModelResponse } from "./worker.ts";

// Real model client for the tiny worker, using Groq's free tier.
// The key is read from the GROQ_API_KEY environment variable, which the
// founder keeps in a git-ignored local .env file. It never enters Git.
const MODEL = "openai/gpt-oss-20b";
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

// Published Groq prices for this model, used only to estimate what the run
// would cost. On the free tier the amount actually charged is $0.
const INPUT_USD_PER_MILLION = 0.075;
const OUTPUT_USD_PER_MILLION = 0.3;

// The longest reply one call may produce. Without a limit there is no worst
// case to check against the dollar cap.
const MAX_OUTPUT_TOKENS = 1024;

function priceCents(inputTokens: number, outputTokens: number): number {
  const usd =
    (inputTokens * INPUT_USD_PER_MILLION + outputTokens * OUTPUT_USD_PER_MILLION) / 1_000_000;
  return usd * 100;
}

interface ChatMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
}

interface ToolCall {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
}

export function groqClient(apiKey: string): ModelClient {
  const history: ChatMessage[] = [
    {
      role: "system",
      content:
        "You categorise one bank line for a made-up bakery. Always call lookupCategories first, then answer with the category code, name, and one short reason.",
    },
  ];
  let lastToolCallId: string | null = null;

  // The loop hands back "Tool result lookupCategories: [...]" after a tool call.
  function nextMessage(messages: string[]): ChatMessage {
    const latest = messages[messages.length - 1] ?? "";
    if (!lastToolCallId) return { role: "user", content: latest };
    const json = latest.replace(/^Tool result lookupCategories:\s*/, "");
    return { role: "tool", tool_call_id: lastToolCallId, content: json };
  }

  function requestBody(chat: ChatMessage[]): string {
    return JSON.stringify({
      model: MODEL,
      messages: chat,
      max_completion_tokens: MAX_OUTPUT_TOKENS,
      tools: [
        {
          type: "function",
          function: {
            name: "lookupCategories",
            description: "Return the made-up bakery's chart of accounts.",
            parameters: {
              type: "object",
              properties: {
                businessName: { type: "string", description: "The business name." },
              },
              required: ["businessName"],
            },
          },
        },
      ],
      tool_choice: "auto",
    });
  }

  return {
    // An estimate on the high side: a token is rarely shorter than one byte, so
    // the request's size in bytes stands in for its input tokens.
    maxNextCostCents(messages: string[]): number {
      const body = requestBody([...history, nextMessage(messages)]);
      return priceCents(new TextEncoder().encode(body).length, MAX_OUTPUT_TOKENS);
    },

    async next(messages: string[]): Promise<ModelResponse> {
      history.push(nextMessage(messages));
      lastToolCallId = null;

      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: requestBody(history),
      });

      if (!response.ok) {
        throw new Error(`Groq request failed: ${response.status} ${await response.text()}`);
      }

      const data = (await response.json()) as {
        choices: { message: ChatMessage; finish_reason: string }[];
        usage: { prompt_tokens: number; completion_tokens: number };
      };
      const choice = data.choices[0];
      if (!choice) throw new Error("Groq returned no choice");
      // A cut-off or filtered reply is not an answer.
      if (choice.finish_reason !== "stop" && choice.finish_reason !== "tool_calls") {
        throw new Error(`Groq reply unfinished, finish_reason: ${choice.finish_reason}`);
      }
      const message = choice.message;
      history.push(message);

      const inputTokens = data.usage.prompt_tokens;
      const outputTokens = data.usage.completion_tokens;
      const costCents = priceCents(inputTokens, outputTokens);
      const usage = { inputTokens, outputTokens, costCents };

      // The loop runs one known tool per turn, so anything else is an error.
      const toolCalls = message.tool_calls ?? [];
      const toolCall = toolCalls[0];
      if (toolCalls.length > 1 || (toolCall && toolCall.function.name !== "lookupCategories")) {
        const names = toolCalls.map((c) => c.function.name).join(", ");
        throw new Error(`Unexpected tool call from Groq: ${names}`);
      }
      if (toolCall) {
        lastToolCallId = toolCall.id;
        const args = JSON.parse(toolCall.function.arguments) as { businessName?: string };
        return {
          stopReason: "tool_use",
          toolUse: {
            name: "lookupCategories",
            input: { businessName: args.businessName ?? "Made-up Bakery" },
          },
          usage,
        };
      }

      return { stopReason: "end_turn", text: message.content ?? "", usage };
    },
  };
}

export const GROQ_MODEL = MODEL;
