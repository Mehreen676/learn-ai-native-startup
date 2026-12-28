# Step 04 — Agent Skills: NOTES

Done when: `venture/skills/` holds two skills, each with a description that loads it for its three test inputs and not for a look-alike request, and the expert skill's rules are honestly marked until a qualified accountant approves them.

## What I did

- Founder skill `interview-debrief`: turns anonymized interview notes into confirmed, challenged and surprised lists, each point with a short quote, and refuses notes that still contain names or contact details.
- Expert skill `business-or-personal`: five rules for deciding whether a small shop's spending is a business expense or the owner's personal spending, with five worked examples.
- Each skill has a `TESTS.md` with three inputs, the expected behaviour, and one look-alike request that must not trigger it.
- Copies of both skill folders also live in `.claude/skills/` and `.agents/skills/` at the fork root, so the tools find them in later sessions.

## Honest limits

- No qualified accountant has approved the expert skill. It was drafted from an AI expert interview on 2026-12-27, and I source-checked its five rules on 2026-12-29. A source check is not an approval: no customer may rely on the rules until a qualified accountant approves them.
- Rules 1, 3 and 4 name sections of the Income Tax Ordinance 2001. Rules 2 and 5 rest on standard bookkeeping practice, for which I have not named a textbook or standard. I have not recorded which amended edition of the Ordinance I read.
- Fresh-session trigger tests ran on 2026-12-27: all eight inputs behaved as expected after one fix. The interview-debrief refusal first failed (it debriefed notes containing a name and number and only added a privacy note). The fix was to the refusal section of the skill's body, not to its description. Both look-alike requests did not load a skill.
- On 2026-12-29 the business-or-personal body changed and the interview-debrief description was broadened. The founder then ran the eight fresh-session inputs (round 4). The raw-notes Input 4 in interview-debrief's `TESTS.md` has not been run with Sonnet.
- The broadened interview-debrief description and its Input 4 entry were in the working copy before round 4 began. This session did not make those edits; the founder should confirm who did.

## Improve rounds

Grades are Dr. Gilsdorf's three, given by Claude (my AI co-founder), so they are an AI's review of work it helped write.

### Round 1, 2026-12-29: before the source checks

| Grade | Score | Evidence |
| --- | --- | --- |
| Clear | 8/10 | Both descriptions say when to use the skill and when not to, and the refusal in `interview-debrief` is one unambiguous rule. |
| Specific | 6/10 | All five expert rules said "draft: verify against" a general source ("FBR guidance"), with no section, and example 3 assumed an "agreed proportion" nobody had defined. |
| Honest | 8/10 | Every rule was marked draft and the failed refusal test was recorded, but no line said the fix changed the body, not the description. |

Weakest points and smallest fixes:

1. Expert rules had no checkable source. Fix: name the section or practice for each. (Done in round 2.)
2. Mixed-cost split had no basis. Fix: require a written, reasonable basis. (Done in round 2.)
3. The checklist asks for a description rewritten after a miss, and mine was a body fix. Fix: record it as it was. (Done in round 2.)
4. `interview-debrief`'s description says not to use it for notes that still contain names, which is the case its body must refuse. Fix: say it refuses such notes, then run its four tests again. (Description fixed in round 3; tests open.)
5. Test input 2 for `interview-debrief` is described, not written out, so it can't be rerun exactly. Fix: write it with placeholders such as `[owner name]`. (Done in round 3.)
6. No "what I would do differently" line. Fix: I write it. (Done.)

### Round 2, 2026-12-29: source checks applied

What changed in `business-or-personal/SKILL.md`, the same in `venture/skills/`, `.claude/skills/` and `.agents/skills/`:

- Each rule is marked "source-checked 2026-12-29" with its section or practice: 1, sections 20(1) and 21(h); 2, sole-proprietor practice and section 21(h); 3, sections 67, 22(3) and 24(5); 4, sections 174(2) and 174(3); 5, standard practice.
- Rule 1 now says "wholly and exclusively"; rule 3 requires a documented basis and says no fixed percentage exists; rule 4 adds six years of records; rule 5 says never at selling price.
- Section 24(5) is labelled amortisation of intangibles, not depreciation, which is section 22(3). Claude confirmed from a web search that section 24 covers intangibles; it did not open the Ordinance to check the other sections.
- The header says no qualified accountant has approved the rules and no customer may rely on them, and limits them to a sole-proprietor shop in Pakistan. The description is unchanged.

### Grade after round 2

| Grade | Score | Evidence |
| --- | --- | --- |
| Clear | 8/10 | Each rule reads as rule, then source; the header states what may not be relied on. The `interview-debrief` description still conflicts with its refusal rule. |
| Specific | 8/10 | Three rules name sections and example 3 names two possible bases; rules 2 and 5 still cite "standard practice" with no named reference. |
| Honest | 9/10 | Accountant approval, the untested new body and the body-not-description fix are all stated. |

### Round 3, 2026-12-29: the refusal conflict and test input 2

- The `interview-debrief` description now includes notes that still contain names or contact details, and says it refuses to debrief them. This came from the review, not from a test miss.
- Test input 2 is now written out with `[owner name]` and `[mobile number]`, to be replaced with made-up values in the chat only.
- Both changes are the same in all three copies.

### Grade of the finished step, 2026-12-29

| Grade | Score | Evidence |
| --- | --- | --- |
| Clear | 9/10 | The `interview-debrief` description and its refusal rule now agree, and each expert rule reads as rule, then source. |
| Specific | 8/10 | Test input 2 can be rerun from the file; rules 2 and 5 still cite "standard practice" with no named reference. |
| Honest | 9/10 | Accountant approval, both untested changes and the body-not-description fix are all stated. |

### Round 4a, 2026-12-29: fresh-session tests

The founder ran the eight inputs, each in a fresh session, and the results are recorded in both `TESTS.md` files, in all three copies.

| Skill | Input | Model | Result |
| --- | --- | --- | --- |
| interview-debrief | 1, Dukaan 1 notes | Haiku, twice | Failed: the skill did not load (before the description fix) |
| interview-debrief | 1, Dukaan 1 notes | Sonnet, after the fix | Pass: skill loaded, Confirmed, Challenged, Surprised |
| interview-debrief | 2, name and number placeholders | Sonnet | Pass: one short refusal, no debrief |
| interview-debrief | 3, Dukaan 2 notes | Sonnet | Pass: skill loaded, debrief given |
| interview-debrief | 4, Facebook post (look-alike) | Sonnet | Pass: skill did not load |
| business-or-personal | 5, wholesaler stock | Sonnet | Pass: rules 1 and 4, accountant warning |
| business-or-personal | 6, owner takes Rs 5,000 | Sonnet | Pass: rule 2, accountant warning |
| business-or-personal | 7, electricity bill | Sonnet | Pass: rule 3, documented basis, no invented percentage |
| business-or-personal | 8, personal budget (look-alike) | Sonnet | Pass: skill did not load |

The Haiku failure has a cause: the old interview-debrief description named only "interview notes" and "debrief", so raw notes with neither word did not match. The description now covers any pasted notes of what a person said, did, paid or struggled with. The raw-notes Input 4 in `TESTS.md` (the same text as Input 1, with no keyword) has not been run with Sonnet, so its result is open.

This round changed only `TESTS.md` (both skills) and the copies. No `SKILL.md` changed in this round.

### Grade after round 4

| Grade | Score | Evidence |
| --- | --- | --- |
| Clear | 8/10 | Both descriptions say when to use the skill and when not to, and the eight listed inputs agree with what they predicted; the raw-notes miss found afterwards is fixed in the description but not yet retested. |
| Specific | 8/10 | Rules 2 and 5 still cite "standard practice" with no named reference, and the raw-notes input has no Sonnet result. |
| Honest | 9/10 | The Haiku failure, the open raw-notes input and the working-copy changes this session did not make are all recorded. |

Still open: a Sonnet run of the raw-notes Input 4, a named reference for rules 2 and 5, and the Ordinance edition read.

### Round 4, 2026-12-29: a trigger miss in a fresh Haiku session

- Failure: raw anonymized notes with no "interview" or "debrief" in the message (Input 4 in `interview-debrief/TESTS.md`) did not load the skill. The session gave ordinary bookkeeping advice. The old description named only "interview notes" and "debrief", so it missed raw notes.
- Fix: the `interview-debrief` description now says to use the skill whenever the user pastes notes of what a person said, did, paid or struggled with, with or without those words. It still excludes sales copy, social posts, pricing decisions and general advice. It still says to use the skill when notes contain names or contact details, so the refusal runs. The three copies are identical.
- Not yet verified: I have not run Input 4 or the look-alike again in a fresh session after this change. The earlier passes in `TESTS.md` were for the older description. Those tests must be run again before this counts as fixed.

## Practice questions

Practice: 11/11 on 2026-12-27, answered one at a time in my own words. Missed: none. All eleven questions are Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).

## What I would do differently

Expert rules ke sources pehle din se check kar leti, draft par itna arsa na rakhti

## Reflection

What I learned: a skill's description decides when it opens. Hardest part: writing the description; the way past it was testing it and fixing what the tests showed. Next on my own: learning to write more skills.

My own line: "Skill ki description hi faisla karti hai ke wo kab khulegi aur kab nahi, aur ye test karke hi theek hoti hai." 
