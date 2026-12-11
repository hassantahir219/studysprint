# 02: Add cards to a deck and see their boxes

**What to build:** From the home page a user opens a deck and sees its cards, each showing front, back, and its current Leitner box (1–5). They can add a card with a front (question) and back (answer); invalid cards are rejected with a visible error.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] `cards` table exists (id, deck_id, front, back, box, created_at); box defaults to 1 and is constrained to 1–5; cards are deleted when their deck is deleted
- [ ] `validateCard` is a pure function, written test-first: front and back are trimmed, required, max 200 characters each
- [ ] Each deck on the home page links to its deck page
- [ ] Deck page shows the deck name and lists its cards with their box numbers
- [ ] Add-card form validates on the server; invalid input shows an error message and creates nothing
- [ ] A new card appears in box 1
- [ ] Unknown deck id shows a not-found page
