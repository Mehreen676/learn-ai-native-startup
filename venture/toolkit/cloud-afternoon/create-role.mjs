// Creates the restricted role the Worker connects as, and writes its
// connection string to the git-ignored .dev.vars. Prints no secret.
// Run once, yourself:  node --env-file=.env.local create-role.mjs
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { Client } from "@neondatabase/serverless";

const owner = process.env.DATABASE_URL;
if (!owner) throw new Error("DATABASE_URL missing: run with --env-file=.env.local");

// Hex only, so it needs no escaping in SQL or in the URL. The prefix
// satisfies password rules that ask for mixed character types.
const password = `Lt-${randomBytes(24).toString("hex")}`;

const client = new Client(owner);
await client.connect();
try {
  const exists = await client.query(
    "SELECT 1 FROM pg_roles WHERE rolname = 'ledger_toolkit'",
  );
  const verb = exists.rowCount ? "ALTER" : "CREATE";
  await client.query(`${verb} ROLE ledger_toolkit LOGIN PASSWORD '${password}'`);
  await client.query("GRANT SELECT, INSERT ON notes TO ledger_toolkit");
  const role = await client.query(
    "SELECT rolbypassrls, rolsuper FROM pg_roles WHERE rolname = 'ledger_toolkit'",
  );
  const url = new URL(owner);
  url.username = "ledger_toolkit";
  url.password = password;
  writeFileSync(".dev.vars", `DATABASE_URL=${url.toString()}\n`);
  console.log("ledger_toolkit ready:", role.rows[0]);
  console.log(".dev.vars written (connection string not shown)");
} catch (error) {
  console.error("Failed:", error.code ?? "", String(error.message).replaceAll(password, "<redacted>"));
  process.exitCode = 1;
} finally {
  await client.end();
}
