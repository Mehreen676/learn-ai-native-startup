import { lookupCategories } from "./categories.ts";

// One model response, reduced to what the loop needs. A real provider client
// and the recorded fixture both return this shape, so the loop does not care
// which one it is talking to.
export interface ModelResponse {
  stopReason: "tool_use" | "end_turn";
  text?: string;
  toolUse?: {
    name: "lookupCategories";
    input: { businessName: string };
  };
  usage: {
    inputTokens: number;
    outputTokens: number;
    costCents: number;
  };
}

export interface ModelClient {
  // The most the next call could cost, known before it is made.
  maxNextCostCents(messages: string[]): number;
  next(messages: string[]): Promise<ModelResponse>;
}

export interface TraceCall {
  turn: number;
  stopReason: string;
  toolRequested: string | null;
  inputTokens: number;
  outputTokens: number;
  costCents: number;
  elapsedMs: number;
}

export interface WorkerResult {
  answer: string | null;
  stopReason: "end_turn" | "turn_cap" | "dollar_cap";
  totalCostCents: number;
  trace: TraceCall[];
}

export interface WorkerLimits {
  maxTurns: number;
  maxCostCents: number;
}

// The caps are the founder's, written in code: five turns and five cents,
// whichever comes first, so a confused loop can neither run nor spend forever.
export const DEFAULT_LIMITS: WorkerLimits = { maxTurns: 5, maxCostCents: 5 };

export async function runWorker(
  client: ModelClient,
  task: string,
  limits: WorkerLimits = DEFAULT_LIMITS,
): Promise<WorkerResult> {
  const messages: string[] = [task];
  const trace: TraceCall[] = [];
  let totalCostCents = 0;

  for (let turn = 1; turn <= limits.maxTurns; turn += 1) {
    // Refuse any call whose worst case could take the run past the cap, so the
    // money is never spent first and reported afterwards.
    if (totalCostCents + client.maxNextCostCents(messages) > limits.maxCostCents) {
      return { answer: null, stopReason: "dollar_cap", totalCostCents, trace };
    }

    const started = Date.now();
    const response = await client.next(messages);
    totalCostCents += response.usage.costCents;
    trace.push({
      turn,
      stopReason: response.stopReason,
      toolRequested: response.toolUse?.name ?? null,
      inputTokens: response.usage.inputTokens,
      outputTokens: response.usage.outputTokens,
      costCents: response.usage.costCents,
      elapsedMs: Date.now() - started,
    });

    // The stop reason decides, not the text: a response can contain words and
    // still be asking for a tool, and then the job is not done.
    if (response.stopReason === "end_turn") {
      return {
        answer: response.text ?? "",
        stopReason: "end_turn",
        totalCostCents,
        trace,
      };
    }

    if (!response.toolUse) {
      throw new Error("Model asked for a tool but named none");
    }
    const categories = lookupCategories(response.toolUse.input.businessName);
    messages.push(`Tool result lookupCategories: ${JSON.stringify(categories)}`);
  }

  return { answer: null, stopReason: "turn_cap", totalCostCents, trace };
}
