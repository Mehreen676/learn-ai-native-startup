// A scripted stand-in for a model, used by the tests. No API call and no key.
// It tests the harness, not a model's judgement.
import { REFUSAL, TOOL_NAME } from "./job.ts";

export type Step = { tool: string; args: { month: string } } | { text: string };

export function scriptedStep(question: string, toolResult: string | undefined): Step {
  if (toolResult !== undefined) return { text: toolResult };
  if (!/supplies/i.test(question)) return { text: REFUSAL };
  return { tool: TOOL_NAME, args: { month: "2026-11" } };
}
