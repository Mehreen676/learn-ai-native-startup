// The slice on Pi Durable, hosted in a Durable Object by Cloudflare's PiHarness.
import { createModels } from "@earendil-works/pi-ai/models";
import { fauxAssistantMessage, fauxProvider, fauxToolCall } from "@earendil-works/pi-ai/providers/faux";
import { groqProvider } from "@earendil-works/pi-ai/providers/groq";
import { createRegistry, Harness, type ToolRegistration } from "@earendil-works/pi-durable";
import { obj, str } from "@earendil-works/pi-schema";
import { PiHarness } from "agents/harness/pi";
import { Lifecycle } from "agents/lifecycle";
import { SliceWorker, type Answer } from "./base.ts";
import { INSTRUCTIONS, TOOL_DESCRIPTION, TOOL_NAME } from "./job.ts";
import { scriptedStep } from "./scripted.ts";

const Parameters = obj({ month: str() });

interface ScriptedMessage {
  role: string;
  content: string | { type: string; text?: string }[];
}

function textOf(message: ScriptedMessage): string {
  if (typeof message.content === "string") return message.content;
  return message.content.map((part) => part.text ?? "").join("");
}

function scriptedProvider() {
  const faux = fauxProvider({ provider: "scripted", models: [{ id: "scripted" }] });
  faux.setResponses(
    Array.from({ length: 20 }, () => (context: { messages: unknown }) => {
      const messages = context.messages as ScriptedMessage[];
      const question = textOf(messages.findLast((m) => m.role === "user")!);
      const last = messages.at(-1)!;
      const step = scriptedStep(question, last.role === "toolResult" ? textOf(last) : undefined);
      return "tool" in step
        ? fauxAssistantMessage(fauxToolCall(step.tool, step.args), { stopReason: "toolUse" })
        : fauxAssistantMessage(step.text);
    }),
  );
  return faux;
}

export class PiWorker extends SliceWorker {
  private harness: PiHarness;
  private lifecycle;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    const models = createModels();
    // The model is the only thing that changes between tests, the main model and the economy model.
    let model;
    if (env.MODEL_ID === "scripted") {
      const faux = scriptedProvider();
      models.setProvider(faux.provider);
      model = faux.getModel();
    } else {
      models.setProvider(groqProvider());
      model = models.getModel("groq", env.MODEL_ID);
      if (!model) throw new Error(`Unknown Groq model: ${env.MODEL_ID}`);
    }

    const supplies: ToolRegistration<typeof Parameters> = {
      name: TOOL_NAME,
      description: TOOL_DESCRIPTION,
      parameters: Parameters,
      replay: "safe", // read-only, so Pi may run it again after an interruption
      execute: async ({ month }) => ({ output: [{ type: "text", text: await this.runTool(month) }] }),
    };
    const registry = createRegistry();
    registry.install({
      name: "slice",
      sections: [{ key: "preamble", render: () => INSTRUCTIONS, tag: false }],
      tools: [supplies],
    });

    this.harness = new PiHarness({
      harness: ({ storage, context, instrument }) =>
        Harness.open(storage, instrument({ models, registry }), context),
      defaults: { model },
    });
    this.lifecycle = Lifecycle.install(this).use(this.harness);
  }

  async ask(question: string, operationId: string): Promise<Answer> {
    await this.harness.submit(question, { operationId });
    return this.result(operationId);
  }

  /** Look up an earlier request without sending the question again. */
  async recover(operationId: string): Promise<Answer | null> {
    return this.result(operationId);
  }

  private async result(operationId: string): Promise<Answer> {
    const { status, text, reason } = await this.harness.wait(operationId);
    const entries = await this.harness.messages();
    let inputTokens = 0;
    let outputTokens = 0;
    for (const entry of entries) {
      const message = entry.model?.[0];
      if (message?.role === "assistant") {
        inputTokens += message.usage.input + message.usage.cacheRead + message.usage.cacheWrite;
        outputTokens += message.usage.output;
      }
    }
    return { status, text: text ?? reason, inputTokens, outputTokens };
  }
}
