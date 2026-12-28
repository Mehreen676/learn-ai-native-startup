# Spec: monthly close slice

Job: keep one small shop's books for one month and close it.
Telling it: the owner sends an expense in a message with a receipt photo; the worker records it. Asking it: the owner asks a financial question; the worker answers from the books.
Inputs: messages, slip photos, register photos, cash and online totals, advances, udhaar.
Tools: record transaction, categorize, match bank line, list exceptions, month report. All through the governed door; company always from the signed-in user.
Approvals: unclear transactions asked to the owner; close signed by reviewer.
Failure cases:
1. Duplicate bank line: matched once, second flagged, never double-counted.
2. Refund: recorded against the original category, sign kept.
3. Missing receipt: recorded as unrecorded-expense question, never guessed.
4. Another currency: kept in its currency, asked, never converted by guess.
5. Owner never answers: exception stays open, close marked incomplete, nothing invented.
6. Reviewer rejects the close: failing check named, fixed, rechecked.
7. Crash after posting: idempotency key prevents a second posting.
8. Two messages at once: both recorded once, order preserved per shop.
