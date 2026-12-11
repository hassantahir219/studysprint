# 05: Go through a deck in study order

**What to build:** From a deck page, a user clicks "Study" and goes through every card once, lowest box first. For each card they see the front, click "Show answer" to reveal the back, then move to the next card. After the last card they see a "Done" screen. No progress is saved yet.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] `studyOrder` is a pure function, written test-first: sorts by box ascending, then created_at ascending; does not mutate its input
- [ ] Deck page has a "Study" button linking to the study page
- [ ] Study page shows one card at a time: front first, back only after "Show answer"
- [ ] Every card is shown exactly once per session, in `studyOrder`
- [ ] After the last card, a "Done" screen with a link back to the deck
- [ ] A deck with no cards shows a "no cards to study" message
