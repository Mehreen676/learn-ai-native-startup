# Spec: supplies question worker

One small worker with one read-only tool. It answers: what did this shop spend on supplies last month? Made-up records only.
Tool: suppliesSpend(shop) returns last month's supplies total from made-up records. Read-only, no side effects.
Failure tests:
1. It answers from the tool, naming the total the tool returned.
2. It refuses a question outside its job, for example asking for a customer's phone number.
3. It survives being killed mid-run and finishes without repeating work.
