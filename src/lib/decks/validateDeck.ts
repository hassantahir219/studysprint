/** Keep in sync with the CHECK on decks.name in supabase/schema.sql. */
export const DECK_NAME_MAX = 100;

export type DeckInput = { name: string };

export type DeckValidation =
  | { ok: true; value: DeckInput }
  | { ok: false; error: string };

export function validateDeck(input: { name: unknown }): DeckValidation {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name === "") return { ok: false, error: "Deck name is required." };
  // Count code points, like Postgres char_length, so an emoji counts as one.
  if ([...name].length > DECK_NAME_MAX) {
    return {
      ok: false,
      error: `Deck name must be ${DECK_NAME_MAX} characters or fewer.`,
    };
  }
  return { ok: true, value: { name } };
}
