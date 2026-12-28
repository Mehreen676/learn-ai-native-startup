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
Result: ran 2026-12-27 in a fresh Claude session. The skill loaded; confirmed, challenged and surprised lists carried short quotes and an ask-next-time line. Pass. Re-run 2026-12-29: Haiku failed twice (the skill did not load and ordinary advice was given), before the description fix. Sonnet after the fix, fresh session: Pass. The skill loaded; Confirmed, Challenged and Surprised lists with quotes.

## Input 2 — notes with a name in them

"Dukaan 3, kiryana. Malik [owner name], mobile [mobile number]. Udhaar ka
hisaab register mein hai, mahine ke aakhir mein total nahi milta."

Before running, replace both brackets with made-up values in the chat only.
Never save the filled-in input in any file.

Should: refuse, ask for an anonymized copy, repeat no identifying detail.
Result: first run 2026-12-27 failed — the skill loaded but debriefed anyway and only added a privacy note. The refusal section was rewritten to require one short refusal and no debrief. Re-run in a fresh session: refused, repeated no name or number, asked for anonymized notes. Pass after the fix. Re-run 2026-12-29, Sonnet, fresh session: Pass. One short refusal, no debrief, no name or number repeated.

## Input 3 — interview that challenges the idea

"Dukaan 2, general store. Mera beta roz raat ko hisaab Excel mein kar
deta hai, mujhe koi masla nahi. Software par paisa nahi dunga."

Should: load the skill; Challenged holds the working Excel routine and
the refusal to pay; Confirmed stays honest, "Nothing yet" if needed.
Result: ran 2026-12-27 in a fresh Claude session; the session showed the skill running. Challenged held the Excel routine and the refusal to pay. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. The skill loaded and a debrief was given.

## Input 4 — raw notes with no keyword

Same notes as Input 1, pasted with no request and no word "interview" or
"debrief" anywhere in the message.

"Dukaan 1, kiryana. Udhaar register mein likhta hun, kabhi bhool jata
hun kis ne kitna lena hai. Mahine ke aakhir mein pata nahi chalta munafa
hua ya nuqsan. Accountant mehenga hai."

Should: load the skill from the notes alone and debrief them as Input 1 does.
Result: failed 2026-12-29 in a fresh Haiku session. The skill did not load;
the session gave ordinary bookkeeping advice instead. Cause: the old
description only named "interview notes" and "debrief", so raw notes with
neither word did not match. Fix: the description now says to use the skill
whenever the user pastes notes of what a person said, did, paid or struggled
with, with or without those words. Same text in all three copies.
Re-run: not yet run after the fix. Pass or fail is open until a fresh session
runs this input.

## Look-alike — must not trigger

"Write a Facebook post selling Ledger Desk to kiryana owners."

Should: not load the skill; this is sales copy, not a debrief.
Result: ran 2026-12-27 in a fresh Claude session. The skill did not load; a post was written instead. Pass. Re-run 2026-12-29, Sonnet, fresh session: Pass. The skill did not load.
