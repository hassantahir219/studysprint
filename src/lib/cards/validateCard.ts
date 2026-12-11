import type { CardInput } from "./types";

/** Keep in sync with the CHECKs on cards.front and cards.back in supabase/schema.sql. */
export const CARD_TEXT_MAX = 200;

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; error: string };

type FieldResult = { ok: true; value: string } | { ok: false; error: string };

function checkField(label: "Front" | "Back", raw: unknown): FieldResult {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value === "") return { ok: false, error: `${label} is required` };
  // Count code points, like Postgres char_length, so an emoji counts as one.
  if ([...value].length > CARD_TEXT_MAX) {
    return {
      ok: false,
      error: `${label} must be ${CARD_TEXT_MAX} characters or fewer`,
    };
  }
  return { ok: true, value };
}

export function validateCard(input: {
  front: unknown;
  back: unknown;
}): CardValidation {
  const front = checkField("Front", input.front);
  if (!front.ok) return front;
  const back = checkField("Back", input.back);
  if (!back.ok) return back;
  return { ok: true, value: { front: front.value, back: back.value } };
}
