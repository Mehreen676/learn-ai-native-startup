# Product instructions
Versions pinned: agents 0.35.x, @earendil-works/pi-durable 1.8.x, @earendil-works/pi-ai 1.8.x, @openai/agents 0.23.x.
Read node_modules/@earendil-works/pi-durable/README.md before using any Pi API. Never guess an API.
Tools with side effects save their idempotency key with api.memo() first.
Keys never go in files. Secrets live in .dev.vars, which is git-ignored.
TypeScript strict, Node 24.
