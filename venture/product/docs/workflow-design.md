# MonthlyClose workflow

Started by the worker with ID company:<companyId>:close:<yyyy-mm>, so a second start finds the first.
Steps: reconcile each account, post matches, collect exceptions, wait for the owner's answers, wait for the accountant's sign-off, deliver the reports.
Schedule starts each shop's close on the first working day. Signed web-event endpoint for bank-feed events, each event accepted once. Outbox written in the same transaction as the change. Review waits inside the Workflow. Coordinator object per worker holds budget, lock per company and period, and a stop switch.
Case file: matters table, one row per shop month; append-only case_records with two times and origin assigned by the server. Corrections are new records. Decisions recorded before the action with rule versions.
Status: design written, build and runs pending.
