# Spec: foundation slice (Step 16)

One small worker with **one read-only tool**, built twice to compare foundations. It is a test slice, not the product. The product spec is `spec.md`.

## Job

Answer one question from made-up records: what did this shop spend on supplies in a given month?

## The tool

`supplies_spend({ month: "YYYY-MM" })`, read-only. It returns the total in rupees and the number of entries. It takes no shop: the shop is fixed by the server, never by the question or the model. Totals are added up in code, not by the model.

## Behaviour

- "Last month" is worked out from the date the server gives, 2026-12-15 in tests.
- A month with no records is reported as no records, never guessed.
- Any other question is refused with: `I can only answer what was spent on supplies.`

## Failure tests (written before the code, the same for both foundations)

1. It answers a supplies question from the tool.
2. It refuses a question outside its job, without calling the tool.
3. It survives being killed mid-run: after the Durable Object is reset while the tool is running, a new instance still finishes the same request, with no new question from the user.

## Limits of these tests

The tests use a scripted model, so they test the harness, not a model's judgement. Refusal by a real model is checked only by the golden questions in `eval/`. The tool is read-only, so the kill test cannot show anything about repeated side effects.
