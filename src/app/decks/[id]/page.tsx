import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { listCards } from "@/lib/cards/cardRepo.server";
import { getDeck } from "@/lib/decks/deckRepo.server";
import { AddCardForm } from "./AddCardForm";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-neutral-500">Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}

async function DeckDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="rounded-md bg-neutral-900 px-4 py-2 text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          Study
        </Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-neutral-500">No cards yet. Add one above.</p>
        ) : (
          <ul className="divide-y divide-neutral-200 rounded-md border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {cards.map((card) => (
              <li key={card.id} className="flex items-start gap-4 px-4 py-3">
                <div className="flex flex-1 flex-col gap-1">
                  <span className="font-medium">{card.front}</span>
                  <span className="text-neutral-500">{card.back}</span>
                </div>
                <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-1 text-xs font-medium dark:bg-neutral-800">
                  Box {card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
