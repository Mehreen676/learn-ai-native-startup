// The wall between two companies, checked against the real database as the
// restricted role. Run: npm test   (needs .dev.vars)
import assert from "node:assert/strict";
import { test } from "node:test";
import { asCompany } from "./src/notes.ts";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL missing: run with --env-file=.dev.vars");

test("the tests connect as a role that cannot bypass row-level security", async () => {
  const { rows } = await asCompany(url, null, (c) =>
    c.query(
      "SELECT current_user AS who, rolbypassrls FROM pg_roles WHERE rolname = current_user",
    ),
  );
  assert.deepEqual(rows, [{ who: "ledger_toolkit", rolbypassrls: false }]);
});

test("a query as company A returns only A's rows", async () => {
  const { rows } = await asCompany(url, "dukaan-a", (c) =>
    c.query("SELECT company_id FROM notes"),
  );
  assert.ok(rows.length > 0, "company A should see its own rows");
  assert.deepEqual([...new Set(rows.map((r) => r.company_id))], ["dukaan-a"]);
});

test("a query as A that asks for B's rows returns nothing", async () => {
  const { rows } = await asCompany(url, "dukaan-a", (c) =>
    c.query("SELECT * FROM notes WHERE company_id = 'dukaan-b'"),
  );
  assert.deepEqual(rows, []);
});

test("a query with no company set returns nothing", async () => {
  const { rows } = await asCompany(url, null, (c) =>
    c.query("SELECT * FROM notes"),
  );
  assert.deepEqual(rows, []);
});

test("company A cannot write a row for company B", async () => {
  await assert.rejects(
    asCompany(url, "dukaan-a", async (c) => {
      await c.query(
        "INSERT INTO notes (company_id, body) VALUES ('dukaan-b', 'planted by A')",
      );
      // Reached only if the wall failed: undo the write anyway.
      throw new Error("insert was allowed");
    }),
    { code: "42501" },
  );
});
