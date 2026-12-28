# Architecture

One core, two faces. Face 1: standalone worker, one Durable Object per conversation, step 18. Face 2: MCP connector and apps inside Claude and ChatGPT, step 21, same Worker, same core, no duplicated rule.
Core: tenant module, Neon records with row-level security, one Workflow per business process, role contract, replay-safe side effects.
Three records: KSoR is the expert rules in venture/ksor, drafts until approved; SSoR is one case file per shop month; DSoR is the governed door to the books, identity, authority, rules, approval and evidence on every action, adapter is our own Neon store in the slice, customer systems later.
Trust: company always from the signed-in user, never from a header or message. Secrets never in files.
Slice parts are built in the MVP; face 2, customer-system adapters and search by meaning are later, named with their steps.
