"use client";

import Link from "next/link";
import { useState } from "react";

export type StudyCard = { id: string; front: string; back: string; box: number };

const button =
  "rounded-md bg-neutral-900 px-4 py-2 text-white dark:bg-neutral-100 dark:text-neutral-900";

/** Shows each card once, in the order given: front, then the back on request. */
export function StudySession({ cards, deckHref }: { cards: StudyCard[]; deckHref: string }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Done!</h2>
        <p className="text-neutral-500">You went through all {cards.length} cards.</p>
        <Link href={deckHref} className={`${button} self-start`}>
          Back to deck
        </Link>
      </section>
    );
  }

  const card = cards[index];
  const next = () => {
    setRevealed(false);
    setIndex(index + 1);
  };

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-neutral-500">
        Card {index + 1} of {cards.length} · Box {card.box}
      </p>
      <div className="flex min-h-40 flex-col justify-center gap-3 rounded-md border border-neutral-200 p-6 dark:border-neutral-800">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="text-lg text-neutral-600 dark:text-neutral-300">{card.back}</p>}
      </div>
      {revealed ? (
        <button type="button" onClick={next} className={`${button} self-start`}>
          Next card
        </button>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className={`${button} self-start`}>
          Show answer
        </button>
      )}
    </section>
  );
}
