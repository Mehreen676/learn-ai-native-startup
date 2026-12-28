# Hard tests, from recorded model answers

1. Crash right after post_entries: restart, entry posted once only.
2. Two messages at once in one conversation: handled one after the other, both recorded once.
3. Rejected approval: nothing changes.
4. Expired approval link: refused.
5. Duplicate receipt, same file hash: flagged, not recorded twice.
6. Unreadable receipt field: question to owner, never guessed.
Status: written, not run yet. No API credit in budget; recorded answers will be used and labelled.
