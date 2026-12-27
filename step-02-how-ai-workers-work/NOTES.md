# Step 02 — How AI Workers Work: NOTES

Done when: `venture/toolkit/tiny-worker/` runs one tool in a loop with a five-turn cap and a five-cent cap, its tests pass from a recorded answer with no key, and I can explain model, token, tool, agent loop, MCP server and AI Worker in my own words.

## What I did

- Built the tiny worker with my AI coding partner: one tool, `lookupCategories`, returning a made-up bakery's chart of accounts; a loop that sends the task, runs the tool when the model asks, sends the result back, and stops on the model's answer, after five turns, or when the cost cap is reached, whichever comes first.
- The dollar cap is checked before each call, not after the run, so the loop cannot spend past the promise and then report it.
- The stop reason decides when the loop ends, not the text: a response can contain words and still be asking for a tool.
- Tests replay a recorded model answer with no key and no network: the tool is called once and the loop stops on the answer; a fixture that keeps asking for the tool stops at the turn cap; a pricey fixture stops at the dollar cap before another call. All three tests pass.
- `trace.json` records each call's tokens, cost and time for the recorded run of the bank line `METRO FLOUR SUPPLY 4,250.00 DR`, answered as category 5000 Raw materials.

## Honest substitute: no real model run yet

Status: **pending**. My budget is Claude Pro and ChatGPT Go only; I will not buy Anthropic Console API credit, and Claude Desktop is not available to me yet. So there is no Console workspace, no spending limit and no API key, and the run in `trace.json` is a recorded fixture, labelled `runKind: recorded` in the file itself. It is not evidence of a real model call. The real run, with its real trace and cost, is still to do when a free model API with tool calling or company revenue makes it possible without breaking my budget. The `.env.example` holds only a placeholder.

## The six words, in my own words

- Model: "Model wo AI hai jo sawal parh kar jawab sochta hai"
- Token: "Token text ka chhota hissa hai, paisa tokens par lagta hai"
- Tool: "Tool wo function hai jo model bahar se maloomat lane ke liye chalata hai"
- Agent loop: "Agent loop wo chakkar hai jisme model tool chalata hai, jawab dekhta hai, phir agli call karta hai jab tak kaam ho na jaye"
- MCP server: "MCP server wo jagah hai jahan tools rakhe hote hain taake alag alag AI unhe use kar saken"
- AI Worker: "AI Worker wo program hai jo model, tools aur loop ko mila kar customer ka kaam khud karta hai"

## Improve rounds

Pending. Grades and evidence will be recorded here after the review rounds, with what changed each round.

## Practice questions

Practice: 11/11 on 2026-12-27, answered one at a time in my own words. Missed: none. Questions cover Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work) and Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).

## Reflection

What I learned: the agent loop and its caps. Hardest part: understanding caps; the way past it was reading the clue in each case. Next on my own: learning to read a trace.

My own line: "mein ny seekha hy hy loop kko turn cap or dollar cap dono chahiye , aur tracen prh kr pata chalta hy ky kharcha kahan barh rha hai"
