# Step 02 — How AI Workers Work: NOTES

Done when: `venture/toolkit/tiny-worker/` runs one tool in a loop with a five-turn cap and a five-cent cap, its tests pass from a recorded answer with no key, and I can explain model, token, tool, agent loop, MCP server and AI Worker in my own words.

## What I did

- Built the tiny worker with my AI coding partner: one tool, `lookupCategories`, returning a made-up bakery's chart of accounts; a loop that sends the task, runs the tool when the model asks, sends the result back, and stops on the model's answer, after five turns, or when the cost cap is reached, whichever comes first.
- Before each call the loop adds that call's worst-case cost to what is already spent, and refuses the call if the total would pass five cents. The worst case is an estimate: the reply is limited to 1024 tokens, and the request's size in bytes stands in for its input tokens.
- The stop reason decides when the loop ends, not the text: a response can contain words and still be asking for a tool.
- Tests replay a recorded model answer with no key and no network: the tool is called once and the loop stops on the answer; a fixture that keeps asking for the tool stops at the turn cap; a pricey fixture is refused before the call that would pass the dollar cap. All nine tests pass, including four for the real client with the network replaced.
- `trace.json` is the real run for the bank line `METRO FLOUR SUPPLY 4,250.00 DR`, answered as category 5000 Raw materials. `trace-recorded.json` is an earlier real run's answer replayed from the fixture.

## Real run, on a free substitute

My budget is Claude Pro and ChatGPT Go only, so I did not buy Anthropic Console API credit. The real run used `openai/gpt-oss-20b` on Groq's free tier instead.

| Call | Model asked for | Input tokens | Output tokens | Estimated cost (cents) | Time |
| --- | --- | --- | --- | --- | --- |
| 1 | `lookupCategories` | 188 | 246 | 0.0088 | 803 ms |
| 2 | nothing, it answered | 556 | 41 | 0.0054 | 386 ms |

The run stopped on the model's answer at an estimated 0.014 cents in total. The amount charged was $0; the estimate uses published prices.

- There is no Console workspace, so no spending limit was set there.
- The key is only in a git-ignored `.env`; `.env.example` holds a placeholder.
- This run used the client with the strict dollar cap and the reply limit.
- The trace did not save the tool's input, so the fixture's `businessName` is written by hand.

## The six words, in my own words

- Model: "Model wo AI hai jo sawal parh kar jawab sochta hai"
- Token: "Token text ka chhota hissa hai, paisa tokens par lagta hai"
- Tool: "Tool wo function hai jo model bahar se maloomat lane ke liye chalata hai"
- Agent loop: "Agent loop wo chakkar hai jisme model tool chalata hai, jawab dekhta hai, phir agli call karta hai jab tak kaam ho na jaye"
- MCP server: "MCP server ek standard tareeqa hai jisse alag alag AI ek hi tools ko ek hi tareeqe se use kar sakte hain"
- AI Worker: "AI Worker woh program hai jo model, tools aur loop mila kar customer ka kaam karta hai, tay shuda limits ke andar aur har result ki cost gin kar"

## Improve rounds

**Round 1 (2026-12-29), reviewed by Claude.**

| Test | Grade | Evidence |
| --- | --- | --- |
| Clear | 8/10 | "Done when" and "What I did" said plainly what the loop does and when it stops. |
| Specific | 7/10 | The bank line and caps were named, but no real-run tokens, cost or time. |
| Honest | 5/10 | The notes said the loop could not spend past the cap, while its own test spent 6 cents against 5. |

Changed after this round: the cap now refuses a call that could pass five cents; the client rejects cut-off replies and unexpected tool calls; the fixture uses a real run's answer and usage; the real trace is now `trace.json`; these notes report the real run. The grades above are for the work before these changes.

Real run with the new client, after these changes: category 5000 Raw materials, stopReason `end_turn`, estimated cost 0.014 cents, $0 charged.

**Round 2 (2026-12-29), reviewed by Claude.**

| Test | Grade | Evidence |
| --- | --- | --- |
| Clear | 9/10 | The notes say what was built, how the cap works and what each real call did. |
| Specific | 9/10 | Each call has its tokens, estimated cost and time, and the run records its stop reason. |
| Honest | 8/10 | The free substitute, the cost estimate and the hand-written tool input are disclosed; the reviewer had not checked the line about `.env.example`, and Claude wrote much of the work it graded. |

## Practice questions

Practice: 11/11 on 2026-12-27, answered one at a time in my own words. Missed: none. Questions cover Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work) and Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).

## Reflection

What I learned: the agent loop and its caps. Hardest part: understanding caps; the way past it was reading the clue in each case. Next on my own: learning to read a trace.

What I would do differently: "Pehle din se free API dhoondh kar real run kar leti, recorded fixture ko itna arsa pending na rakhti"

My own line: "mein ny seekha hy hy loop kko turn cap or dollar cap dono chahiye , aur tracen prh kr pata chalta hy ky kharcha kahan barh rha hai"
