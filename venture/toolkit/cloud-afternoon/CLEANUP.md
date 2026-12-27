# Cleanup — Step 5 cloud afternoon

Every resource made for this step, and how it was deleted. Nothing here
may be left running after the step.

| Resource | Where | How to delete | Deleted |
| --- | --- | --- | --- |
| Worker `ledger-desk-toolkit` | Cloudflare | `npx cf workers delete ledger-desk-toolkit`, or dashboard Workers & Pages, the worker, Settings, Delete | deleted 2026-12-28 in the dashboard; URL returns 404 and it is not in `cf workers list` |
| Durable Object namespace for `CompanyCounter` | Cloudflare | Deleted with the Worker; confirm no namespace remains in the dashboard | deleted 2026-12-28; not among the account's 13 namespaces |
| Worker secret `DATABASE_URL` | Cloudflare | Deleted with the Worker | deleted 2026-12-28 with the Worker |
| Neon project for this step | Neon | Project settings, Delete project; confirm it is gone from the project list | deleted 2026-12-28 in the console; `neon projects get` says not found |
| Role `ledger_toolkit` and table `notes` | Neon | Deleted with the project; if the project is kept, `DROP TABLE notes; DROP ROLE ledger_toolkit;` in the SQL editor | deleted 2026-12-28 with the project |
| Local secrets `.dev.vars`, `.env.local` | This computer | Delete both files | deleted 2026-12-28 by Claude, with my approval |
| CLI sign-ins | This computer | `npx cf auth logout`, `neon profile remove DEFAULT` | signed out 2026-12-28 by Claude, with my approval; the Neon token was revoked |
| Billing notification | Cloudflare | Kept on purpose: it guards every later step | kept |

The founder deleted the Cloudflare and Neon resources herself, one at a
time, and Claude confirmed each was gone before the next. Claude did the
local file deletion and sign-outs after the founder approved them.
