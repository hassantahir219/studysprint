import type { Deck, DeckRepo } from "./types";
import { validateDeck } from "./validateDeck";

export type CreateDeckResult =
  | { ok: true; deck: Deck }
  | { ok: false; error: string };

/** Validates the input and saves the deck only if it is valid. */
export async function createDeck(
  input: { name: unknown },
  repo: DeckRepo,
): Promise<CreateDeckResult> {
  const validation = validateDeck(input);
  if (!validation.ok) return validation;
  try {
    const deck = await repo.insertDeck(validation.value.name);
    return { ok: true, deck };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save the deck. Please try again." };
  }
}
