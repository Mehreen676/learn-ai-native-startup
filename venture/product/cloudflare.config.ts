import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "ledger-desk-product",
    compatibilityDate: "2026-08-15",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    exports: {
      PiWorker: exports.durableObject({ storage: "sqlite" }),
      SdkWorker: exports.durableObject({ storage: "sqlite" }),
    },
    env: {
      PI_WORKER: bindings.durableObject({ worker: "ledger-desk-product", exportName: "PiWorker" }),
      SDK_WORKER: bindings.durableObject({ worker: "ledger-desk-product", exportName: "SdkWorker" }),
      MODEL_ID: bindings.text("scripted"),
      GROQ_API_KEY: bindings.secret(),
    },
  },
});
