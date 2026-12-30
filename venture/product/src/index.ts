// Only the two Durable Objects. There is no public route: nothing here is deployed.
export { PiWorker } from "./pi-worker.ts";
export { SdkWorker } from "./sdk-worker.ts";

export default {
  fetch(): Response {
    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
