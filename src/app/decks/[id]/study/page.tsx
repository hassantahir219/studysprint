import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { listCards } from "@/lib/cards/cardRepo.server";
import { getDeck } from "@/lib/decks/deckRepo.server";
import { studyOrder } from "@/lib/study/studyOrder";
import { StudySession } from "./StudySession";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-12">
      <Suspense fallback={<p className="text-neutral-500">Loading cards…</p>}>
        <Study params={params} />
      </Suspense>
    </main>
  );
}

async function Study({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  // The order is fixed here, once per session.
  const cards = studyOrder(await listCards(deck.id)).map(
    ({ id, front, back, box }) => ({ id, front, back, box }),
  );

  return (
    <>
      <Link href={`/decks/${deck.id}`} className="text-sm text-neutral-500 hover:underline">
        ← {deck.name}
      </Link>
      <h1 className="text-3xl font-semibold">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p className="text-neutral-500">No cards to study. Add some to this deck first.</p>
      ) : (
        <StudySession cards={cards} deckHref={`/decks/${deck.id}`} />
      )}
    </>
  );
}
