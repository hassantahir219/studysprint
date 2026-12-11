"use server";

import { refresh } from "next/cache";
import { addCard } from "@/lib/cards/addCard";
import { supabaseCardRepo } from "@/lib/cards/cardRepo.server";

/** `front`/`back` echo the submitted text back so the form keeps it after an error. */
export type AddCardState = { error: string | null; front?: string; back?: string };

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export async function addCardAction(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const front = formData.get("front");
  const back = formData.get("back");
  const result = await addCard(deckId, { front, back }, supabaseCardRepo);
  if (!result.ok) {
    return { error: result.error, front: text(front), back: text(back) };
  }
  refresh();
  return { error: null };
}
