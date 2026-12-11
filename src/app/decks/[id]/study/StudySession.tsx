"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { gradeCardAction } from "./actions";

export type StudyCard = { id: string; front: string; back: string; box: number };

const button = "rounded-md px-4 py-2 text-white disabled:opacity-50";
const dark = `${button} bg-neutral-900 dark:bg-neutral-100 dark:text-neutral-900`;

/**
 * Shows each card once, in the order given (fixed for the whole session):
 * front, then the back on request, then Correct / Wrong saves the new box.
 */
export function StudySession({ cards, deckHref }: { cards: StudyCard[]; deckHref: string }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Done!</h2>
        <p className="text-neutral-500">You went through all {cards.length} cards.</p>
        <Link href={deckHref} className={`${dark} self-start`}>
          Back to deck
        </Link>
      </section>
    );
  }

  const card = cards[index];
  const answer = (correct: boolean) =>
    startSaving(async () => {
      const result = await gradeCardAction(card.id, correct);
      if (!result.ok) {
        setError(result.error); // stay on this card so the user can retry
        return;
      }
      setError(null);
      setRevealed(false);
      setIndex(index + 1);
    });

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
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${button} bg-green-700`}
          >
            Correct
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${button} bg-red-700`}
          >
            Wrong
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className={`${dark} self-start`}>
          Show answer
        </button>
      )}
      <p aria-live="polite" className="min-h-5 text-sm text-red-600">
        {error}
      </p>
    </section>
  );
}
