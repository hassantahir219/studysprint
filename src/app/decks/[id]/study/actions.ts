"use server";

import { supabaseGradeRepo } from "@/lib/cards/cardRepo.server";
import { gradeCard, type GradeResult } from "@/lib/study/gradeCard";

/** Saves a Correct/Wrong answer. The server works out the new box. */
export async function gradeCardAction(cardId: string, correct: boolean): Promise<GradeResult> {
  if (typeof cardId !== "string" || typeof correct !== "boolean") {
    return { ok: false, error: "Invalid answer." };
  }
  return gradeCard(cardId, correct, supabaseGradeRepo);
}
