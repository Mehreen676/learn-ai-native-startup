// Test hooks shared by both workers: count tool runs, and hang one run so it can be killed.
import { DurableObject } from "cloudflare:workers";
import { suppliesSpend } from "./records.ts";

export interface Answer {
  status: string;
  text?: string;
  inputTokens?: number;
  outputTokens?: number;
}

export class SliceWorker extends DurableObject<Env> {
  async hangNextToolCall(): Promise<void> {
    await this.ctx.storage.put("hangNext", true);
  }

  async toolRuns(): Promise<number> {
    return (await this.ctx.storage.get<number>("toolRuns")) ?? 0;
  }

  protected async runTool(month: string): Promise<string> {
    await this.ctx.storage.put("toolRuns", (await this.toolRuns()) + 1);
    if (await this.ctx.storage.get<boolean>("hangNext")) {
      await this.ctx.storage.delete("hangNext");
      await this.ctx.storage.sync();
      await new Promise<never>(() => {});
    }
    return suppliesSpend(month);
  }
}
