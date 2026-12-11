"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "./actions";

const initialState: AddCardState = { error: null };

const inputClass =
  "rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );
  const describedBy = state.error ? "card-error" : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">Add a card</h2>
      <label htmlFor="card-front" className="text-sm font-medium">
        Front (question)
      </label>
      <input
        id="card-front"
        name="front"
        type="text"
        defaultValue={state.front}
        key={`front-${state.front}`}
        aria-describedby={describedBy}
        placeholder="e.g. Capital of France?"
        className={inputClass}
      />
      <label htmlFor="card-back" className="text-sm font-medium">
        Back (answer)
      </label>
      <input
        id="card-back"
        name="back"
        type="text"
        defaultValue={state.back}
        key={`back-${state.back}`}
        aria-describedby={describedBy}
        placeholder="e.g. Paris"
        className={inputClass}
      />
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {pending ? "Saving…" : "Save card"}
      </button>
      <p id="card-error" aria-live="polite" className="min-h-5 text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
