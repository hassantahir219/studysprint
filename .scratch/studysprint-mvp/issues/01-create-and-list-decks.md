# 01: Create and list decks

**What to build:** A user opens the app and sees all decks (one shared workspace, no login). They can create a new deck by name; invalid names are rejected with a visible error. This ticket also stands up the project: Next.js (App Router, TypeScript), Tailwind, Vitest, and server-only Supabase access using the secret key from `process.env`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Project scaffolded; `npm run dev`, `npm test`, `npm run lint`, `npm run build` all work
- [ ] `decks` table exists (id, name, created_at); schema checked into the repo as SQL
- [ ] Supabase is only accessed from server code; the secret key never reaches a client component
- [ ] `validateDeck` is a pure function, written test-first: name is trimmed, required, max 100 characters
- [ ] Home page lists decks (newest or oldest first, consistently) with a create-deck form
- [ ] Creating a deck validates on the server; invalid input shows an error message and creates nothing
