# 06: Mark answers and move cards between boxes

**What to build:** In study mode, after revealing the answer, the user marks themselves "Correct" or "Wrong". Correct moves the card up one box (max 5); wrong sends it back to box 1. The new box is saved, so the deck page and the next study session reflect it.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] `nextBox(box, correct)` is a pure function, written test-first: correct → box + 1 capped at 5; wrong → 1; covers boxes 1 through 5
- [ ] "Correct" / "Wrong" replace the plain next-card button on the study page
- [ ] Each answer saves the card's new box on the server (server computes it with `nextBox`; client cannot set an arbitrary box)
- [ ] After grading, the session moves to the next card; the order of the current session does not change mid-session
- [ ] Deck page shows updated box numbers after a session
