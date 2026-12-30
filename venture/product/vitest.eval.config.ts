import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";
import { workerOptions } from "./vitest.config.ts";

// The key comes from the environment of the person who runs this. It is never written to a file.
export default defineConfig({
  plugins: [cloudflareTest(workerOptions(process.env.EVAL_MODEL ?? "scripted", process.env.GROQ_API_KEY ?? "none"))],
  test: { include: ["eval/**/*.eval.ts"] },
});
