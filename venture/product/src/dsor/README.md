# Governed door

Every operation passes one pipeline: caller and company from the verified token, role re-checked, rules, approval when a rule demands one, idempotency key, evidence row.
LedgerPort: list accounts, list transactions, post entries with an idempotency key, attach a document, close a period.
Adapters: native-neon for our records, fake in memory for tests. Tools call only the port. Adapter comes from company settings, never tool input. Every call carries tenant context from the verified token.
