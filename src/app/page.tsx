import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks/deckRepo.server";
import { CreateDeckForm } from "./CreateDeckForm";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-12">
      <h1 className="text-3xl font-semibold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        <Suspense fallback={<p className="text-neutral-500">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

async function DeckList() {
  await connection(); // always read fresh decks at request time
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-neutral-500">No decks yet. Create one above.</p>;
  }

  return (
    <ul className="divide-y divide-neutral-200 rounded-md border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
