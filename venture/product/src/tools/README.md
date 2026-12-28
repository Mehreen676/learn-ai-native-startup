# Tools registry

Each tool defined once: name, description, input schema, read-only or destructive, role needed, code. Step 21 exposes these same definitions over MCP.
Tools: list_transactions (read-only), suggest_category (read-only), ask_owner, record_expense, post_entries (destructive, idempotency key saved first), request_approval.
