interface Env {
  PI_WORKER: DurableObjectNamespace<import("./pi-worker.ts").PiWorker>;
  SDK_WORKER: DurableObjectNamespace<import("./sdk-worker.ts").SdkWorker>;
  /** "scripted" for tests, or a Groq model id for the golden questions. */
  MODEL_ID: string;
  GROQ_API_KEY: string;
}

declare namespace Cloudflare {
  interface Env extends globalThis.Env {}
}
