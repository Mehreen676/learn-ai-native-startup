-- Step 5: one table, many companies, row-level security forced on.
-- Run as the database owner in the Neon SQL editor, once.

CREATE TABLE IF NOT EXISTS notes (
  company_id text NOT NULL,
  body text NOT NULL
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS notes_company_wall ON notes;
CREATE POLICY notes_company_wall ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

-- The Worker connects as this role. It must not have BYPASSRLS, or the
-- policy would not apply to it. Set its password in the Neon console and
-- keep the connection string in .dev.vars, never in Git.
-- CREATE ROLE ledger_toolkit LOGIN PASSWORD 'set-in-neon-console';
-- GRANT SELECT, INSERT ON notes TO ledger_toolkit;

-- Two made-up companies. Insert as owner with the company set each time,
-- because FORCE applies the policy to the owner too.
BEGIN;
SELECT set_config('app.company_id', 'dukaan-a', true);
INSERT INTO notes (company_id, body) VALUES
  ('dukaan-a', 'A: flour stock low'),
  ('dukaan-a', 'A: udhaar reminder due');
COMMIT;

BEGIN;
SELECT set_config('app.company_id', 'dukaan-b', true);
INSERT INTO notes (company_id, body) VALUES
  ('dukaan-b', 'B: sugar delivery Friday'),
  ('dukaan-b', 'B: month close pending');
COMMIT;
