import { DurableObject } from "cloudflare:workers";
import { asCompany } from "./notes.ts";

export interface Env {
  COUNTER: DurableObjectNamespace<CompanyCounter>;
  DATABASE_URL: string;
}

/** One named object per company: the name decides whose counter it is. */
export class CompanyCounter extends DurableObject<Env> {
  async increment(): Promise<number> {
    const current = (await this.ctx.storage.get<number>("count")) ?? 0;
    const next = current + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/hello") {
      return Response.json({ hello: "ledger-desk-toolkit" });
    }

    const countMatch = url.pathname.match(/^\/count\/([a-z0-9-]+)$/);
    if (countMatch) {
      const company = countMatch[1];
      const stub = env.COUNTER.getByName(`company:${company}`);
      const count = await stub.increment();
      return Response.json({ company, count });
    }

    if (url.pathname === "/rows") {
      // Toolkit only: the company comes from a test header. From step 20
      // on, the company always comes from the signed-in user.
      const company = request.headers.get("x-test-company") ?? "";
      const result = await asCompany(env.DATABASE_URL, company, (client) =>
        client.query("SELECT company_id, body FROM notes ORDER BY body"),
      );
      return Response.json({ company, rows: result.rows });
    }

    return new Response("Not found", { status: 404 });
  },
};
