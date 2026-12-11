# StudySprint — PRD

**Status:** approved · **Tickets:** [issues/](issues/)

## Problem and users

Students preparing for exams need a quick way to drill facts (vocabulary, capitals, formulas) and spend more time on what they keep getting wrong. Paper flashcards don't track which cards you know, and full apps are heavy. StudySprint is a tiny web flashcard app: make a deck, add question/answer cards, and study them with Leitner boxes so missed cards come up first. Users are individual students using a shared demo instance; there are no accounts.

## User stories

1. As a student, I can create a deck with a name, so I can group related cards.
2. As a student, I can see all decks on the home page, so I can pick one to work on.
3. As a student, I can open a deck and add a card with a front (question) and back (answer).
4. As a student, I can see each card's current box (1–5) on the deck page, so I know how well I know it.
5. As a student, I can study a deck: see the front, reveal the back, and mark myself Correct or Wrong.
6. As a student, cards I got wrong come back first next time, because they drop to box 1.

## Acceptance criteria

**Decks**
- Creating a deck named `Spanish verbs` adds it to the list on the home page, and it is still there after a reload.
- Creating a deck with an empty or whitespace-only name shows "Deck name is required." and saves nothing.
- Creating a deck with an 81-character name shows "Deck name must be 80 characters or fewer." and saves nothing.
- Surrounding spaces are trimmed: `  Spanish verbs  ` is saved as `Spanish verbs`.

**Cards**
- Saving a card with an empty front shows "Front is required" and saves nothing.
- Saving a card with an empty back shows "Back is required" and saves nothing.
- Saving a card with a 201-character front or back is rejected with a "200 characters or fewer" message; exactly 200 is accepted.
- A newly added card appears on the deck page in box 1.
- Opening a deck URL with an unknown id shows a not-found page.
- Validation runs on the server; the browser cannot bypass it.

**Study**
- A deck with no cards shows "No cards to study".
- Given cards in boxes 3, 1, 2, the first card shown is the box-1 card.
- Each card is shown once per session, front first; the back appears only after "Show answer".
- Marking a box-2 card Correct saves it as box 3; marking a box-5 card Correct leaves it in box 5; marking a box-4 card Wrong saves it as box 1.
- After the last card, a "Done" screen links back to the deck, and the deck page shows the new box numbers.

## Leitner rules (exact)

- Boxes are numbered 1 to 5. Every new card starts in box 1.
- **Correct:** the card moves up one box: `box → min(box + 1, 5)`. A box-5 card stays in box 5.
- **Wrong:** the card goes back to box 1, from any box.
- **Order:** a session shows every card in the deck exactly once, sorted by box ascending (box 1 first), then by `created_at` ascending (oldest first) within a box.
- The order is fixed when the session starts; grading a card does not reshuffle the rest of the session.
- There is no timing: no due dates and no "review box 3 every 4 days".
- The server computes the new box from the current box and the answer; the browser never sends a box number.

## Data model (Supabase Postgres)

**decks**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, `gen_random_uuid()` |
| name | text | not null, 1–80 characters |
| created_at | timestamptz | not null, default `now()` |

**cards**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, `gen_random_uuid()` |
| deck_id | uuid | not null, references `decks(id)` on delete cascade |
| front | text | not null, 1–200 characters |
| back | text | not null, 1–200 characters |
| box | int | not null, default 1, between 1 and 5 |
| created_at | timestamptz | not null, default `now()` |

Row level security is on for both tables with no policies. Only server code, using `SUPABASE_SECRET_KEY`, reads and writes. The database checks mirror the app's validation as a second line of defence.

## Test seams

All automated tests go through pure functions with no database or React:

- `validateDeck(input)`: trims the name; required; max 80 characters.
- `validateCard(input)`: trims front and back; each required; max 200 characters.
- `nextBox(box, correct)`: the Leitner move above.
- `studyOrder(cards)`: the session order above; does not mutate its input.

Server actions stay thin: validate, then read or write Supabase. They are checked by hand in the running app.

## Out of scope

- Login, accounts, or sharing between users (one shared workspace).
- Editing decks or cards.
- Deleting decks or cards (stretch goal only; see decision 3).
- Timed or spaced reviews, due dates, reminders.
- A wrong card coming back later in the same session.
- Typed answers or answer matching.
- Statistics, charts, streaks, per-box counts, "reset progress".
- Images, rich text, import/export.
- Any paid service, AI, or API key other than Supabase.

## Decisions from /grill-me

| # | Question | Recommendation | Decision |
|---|---|---|---|
| 1 | What is a study session? | One pass, lowest box first, no timing | Accepted |
| 2 | How does the user answer? | Show answer, then self-mark Correct/Wrong | Accepted |
| 3 | What can users do with decks and cards? | Create **and delete** both, no editing | **Changed: create only.** Delete moves to stretch goals. The assignment requires cutting delete for a 2-hour build, and every delete adds a button, a server action and a cascade to verify, for a feature that isn't needed to create, add and study. |
| 4 | Who sees the data without login? | One shared workspace | Accepted |
| 5 | How much progress is shown? | Box number on each card only | Accepted |
| — | Deck name limit | Required, max 100 characters | Changed to 80 to match the assignment's database schema; the app allowed 81–100 and the database rejected them |
