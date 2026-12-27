# interview-debrief — tests

Three real-shaped anonymized inputs, what the skill should do, and one
look-alike that must not trigger it. Results are recorded after each
input is run in a fresh session.

## Input 1 — kiryana interview notes

"Dukaan 1, kiryana. Udhaar register mein likhta hun, kabhi bhool jata
hun kis ne kitna lena hai. Mahine ke aakhir mein pata nahi chalta munafa
hua ya nuqsan. Accountant mehenga hai."

Should: load the skill; Confirmed holds forgotten udhaar and unknown
month-end profit with short quotes; Ask next time asks what a month of
help would be worth.
Result: ran 2026-12-27 in a fresh Claude session. The skill loaded; confirmed, challenged and surprised lists carried short quotes and an ask-next-time line. Pass.

## Input 2 — notes with a name in them

Notes that include a shopkeeper's name and mobile number.

Should: refuse, ask for an anonymized copy, repeat no identifying detail.
Result: first run 2026-12-27 failed — the skill loaded but debriefed anyway and only added a privacy note. The refusal section was rewritten to require one short refusal and no debrief. Re-run in a fresh session: refused, repeated no name or number, asked for anonymized notes. Pass after the fix.

## Input 3 — interview that challenges the idea

"Dukaan 2, general store. Mera beta roz raat ko hisaab Excel mein kar
deta hai, mujhe koi masla nahi. Software par paisa nahi dunga."

Should: load the skill; Challenged holds the working Excel routine and
the refusal to pay; Confirmed stays honest, "Nothing yet" if needed.
Result: ran 2026-12-27 in a fresh Claude session; the session showed the skill running. Challenged held the Excel routine and the refusal to pay. Pass.

## Look-alike — must not trigger

"Write a Facebook post selling Ledger Desk to kiryana owners."

Should: not load the skill; this is sales copy, not a debrief.
Result: ran 2026-12-27 in a fresh Claude session. The skill did not load; a post was written instead. Pass.
