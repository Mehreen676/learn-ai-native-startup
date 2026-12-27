import { Client } from "@neondatabase/serverless";

/**
 * Runs one piece of work in one transaction, as one company. The wall itself
 * is the row-level security policy; this only says who is asking.
 * Pass null to set no company at all (the tests use this).
 */
export async function asCompany<T>(
  databaseUrl: string,
  company: string | null,
  work: (client: Client) => Promise<T>,
): Promise<T> {
  const client = new Client(databaseUrl);
  await client.connect();
  try {
    await client.query("BEGIN");
    if (company !== null) {
      await client.query("SELECT set_config('app.company_id', $1, true)", [
        company,
      ]);
    }
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    await client.end();
  }
}
