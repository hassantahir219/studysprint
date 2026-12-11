"use server";

import { refresh } from "next/cache";
import { createDeck } from "@/lib/decks/createDeck";
import { supabaseDeckRepo } from "@/lib/decks/deckRepo.server";

/** `name` echoes the submitted text back so the form keeps it after an error. */
export type CreateDeckState = { error: string | null; name?: string };

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const name = formData.get("name");
  const result = await createDeck({ name }, supabaseDeckRepo);
  if (!result.ok) {
    return { error: result.error, name: typeof name === "string" ? name : "" };
  }
  refresh();
  return { error: null };
}
