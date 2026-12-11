import { nextBox } from "./nextBox";

/** Storage needed to grade a card. The Supabase version lives in cardRepo.server.ts. */
export type GradeRepo = {
  getBox(cardId: string): Promise<number | null>;
  setBox(cardId: string, box: number): Promise<void>;
};

export type GradeResult = { ok: true; box: number } | { ok: false; error: string };

/**
 * Applies a Correct/Wrong answer. The new box is worked out here from the
 * stored box, so the browser can never set a box number itself.
 */
export async function gradeCard(
  cardId: string,
  correct: boolean,
  repo: GradeRepo,
): Promise<GradeResult> {
  try {
    const box = await repo.getBox(cardId);
    if (box === null) return { ok: false, error: "Card not found." };
    const newBox = nextBox(box, correct);
    await repo.setBox(cardId, newBox);
    return { ok: true, box: newBox };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
}
