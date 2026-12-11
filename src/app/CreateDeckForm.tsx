"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          key={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          placeholder="e.g. Spanish verbs"
          className="flex-1 rounded-md border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p
        id="deck-name-error"
        aria-live="polite"
        className="min-h-5 text-sm text-red-600"
      >
        {state.error}
      </p>
    </form>
  );
}
