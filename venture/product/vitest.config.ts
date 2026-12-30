import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

// Tests run inside the Workers runtime with a scripted model: no key, no network.
export const workerOptions = (modelId: string, groqKey: string) => ({
  main: "./src/index.ts",
  miniflare: {
    compatibilityDate: "2026-08-15",
    compatibilityFlags: ["nodejs_compat"],
    durableObjects: {
      PI_WORKER: { className: "PiWorker", useSQLite: true },
      SDK_WORKER: { className: "SdkWorker", useSQLite: true },
    },
    bindings: { MODEL_ID: modelId, GROQ_API_KEY: groqKey },
  },
});

export default defineConfig({
  plugins: [cloudflareTest(workerOptions("scripted", "none"))],
  test: { include: ["test/**/*.test.ts"] },
});
