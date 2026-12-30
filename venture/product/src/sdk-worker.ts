// The same slice on the OpenAI Agents SDK in a Durable Object.
// No durability is added by hand: that is the comparison the step asks for.
import {
  Agent,
  OpenAIChatCompletionsModel,
  run,
  setTracingDisabled,
  tool,
  Usage,
  type Model,
  type ModelRequest,
  type ModelResponse,
} from "@openai/agents";
import OpenAI from "openai";
import { z } from "zod";
import { SliceWorker, type Answer } from "./base.ts";
import { INSTRUCTIONS, TOOL_DESCRIPTION, TOOL_NAME } from "./job.ts";
import { scriptedStep } from "./scripted.ts";

setTracingDisabled(true); // no traces leave the worker

class ScriptedModel implements Model {
  async getResponse(request: ModelRequest): Promise<ModelResponse> {
    const items = typeof request.input === "string" ? [] : request.input;
    let question = typeof request.input === "string" ? request.input : "";
    let toolResult: string | undefined;
    for (const item of items) {
      if ("role" in item && item.role === "user") {
        question = typeof item.content === "string" ? item.content : JSON.stringify(item.content);
      }
      if (item.type === "function_call_result") {
        const output = item.output;
        toolResult =
          typeof output === "string" ? output : !Array.isArray(output) && output.type === "text" ? output.text : "";
      }
    }
    const step = scriptedStep(question, toolResult);
    const usage = new Usage({ requests: 1, inputTokens: 0, outputTokens: 0, totalTokens: 0 });
    return "tool" in step
      ? {
          usage,
          output: [
            { type: "function_call", callId: "call-1", name: step.tool, arguments: JSON.stringify(step.args), status: "completed" },
          ],
        }
      : {
          usage,
          output: [
            { type: "message", role: "assistant", status: "completed", content: [{ type: "output_text", text: step.text }] },
          ],
        };
  }

  getStreamedResponse(): never {
    throw new Error("Streaming is not used.");
  }
}

export class SdkWorker extends SliceWorker {
  // Runs live only in memory.
  private runs = new Map<string, Promise<Answer>>();

  async ask(question: string, operationId: string): Promise<Answer> {
    const answer = this.answer(question);
    this.runs.set(operationId, answer);
    return answer;
  }

  /** Look up an earlier request without sending the question again. */
  async recover(operationId: string): Promise<Answer | null> {
    return (await this.runs.get(operationId)) ?? null;
  }

  private async answer(question: string): Promise<Answer> {
    const agent = new Agent({
      name: "slice",
      instructions: INSTRUCTIONS,
      model:
        this.env.MODEL_ID === "scripted"
          ? new ScriptedModel()
          : new OpenAIChatCompletionsModel(
              new OpenAI({ apiKey: this.env.GROQ_API_KEY, baseURL: "https://api.groq.com/openai/v1" }),
              this.env.MODEL_ID,
            ),
      tools: [
        tool({
          name: TOOL_NAME,
          description: TOOL_DESCRIPTION,
          parameters: z.object({ month: z.string() }),
          execute: ({ month }) => this.runTool(month),
        }),
      ],
    });
    const result = await run(agent, question);
    const { inputTokens, outputTokens } = result.state.usage;
    return { status: "done", text: String(result.finalOutput), inputTokens, outputTokens };
  }
}
