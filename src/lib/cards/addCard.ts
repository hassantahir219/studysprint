import type { Card, CardRepo } from "./types";
import { validateCard } from "./validateCard";

export type AddCardResult =
  | { ok: true; card: Card }
  | { ok: false; error: string };

/** Validates the input and saves the card only if it is valid. */
export async function addCard(
  deckId: string,
  input: { front: unknown; back: unknown },
  repo: CardRepo,
): Promise<AddCardResult> {
  const validation = validateCard(input);
  if (!validation.ok) return validation;
  try {
    const card = await repo.insertCard(deckId, validation.value);
    return { ok: true, card };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save the card. Please try again." };
  }
}
