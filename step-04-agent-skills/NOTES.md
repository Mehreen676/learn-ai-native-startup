# Step 04 — Agent Skills: NOTES

Done when: `venture/skills/` holds two skills, each with a description that loads it for its three test inputs and not for a look-alike request, and the expert skill's rules are honestly marked until a qualified accountant approves them.

## What I did

- Founder skill `interview-debrief`: turns anonymized interview notes into confirmed, challenged and surprised lists, each point with a short quote, and refuses notes that still contain names or contact details.
- Expert skill `business-or-personal`: five rules for deciding whether a small shop's spending is a business expense or the owner's personal spending, with five worked examples.
- Each skill has a `TESTS.md` with three inputs, the expected behaviour, and one look-alike request that must not trigger it.
- Copies of both skill folders also live in `.claude/skills/` and `.agents/skills/` at the fork root, so the tools find them in later sessions.

## Honest limits

- I have no qualified accountant yet, so the expert skill was drafted from an AI expert interview on 2026-12-27. Every rule is marked "draft: verify" with the source it must be checked against. No rule is claimed verified, and no customer may rely on them until a qualified accountant approves them.
- Fresh-session trigger tests ran on 2026-12-27: all eight inputs behaved as expected after one fix. The interview-debrief refusal first failed (it debriefed notes containing a name and number and only added a privacy note); the refusal section was rewritten to require one short refusal and no debrief, and the re-run refused cleanly. Both look-alike requests did not load a skill.

## Improve rounds

Pending. Grades and evidence will be recorded here after the review rounds, with what changed each round.

## Practice questions

Practice: 11/11 on 2026-12-27, answered one at a time in my own words. Missed: none. All eleven questions are Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).

## Reflection

What I learned: a skill's description decides when it opens. Hardest part: writing the description; the way past it was testing it and fixing what the tests showed. Next on my own: learning to write more skills.

My own line: "Skill ki description hi faisla karti hai ke wo kab khulegi aur kab nahi, aur ye test karke hi theek hoti hai." 
