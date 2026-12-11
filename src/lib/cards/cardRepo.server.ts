import "server-only";
import { getSupabase } from "@/lib/supabase.server";
import type { GradeRepo } from "@/lib/study/gradeCard";
import type { Card, CardRepo } from "./types";

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

/** A deck's cards, oldest first (id breaks ties so the order is stable). */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw new Error(`Failed to load cards: ${error.message}`);
  return data;
}

export const supabaseGradeRepo: GradeRepo = {
  async getBox(cardId) {
    const { data, error } = await getSupabase()
      .from("cards")
      .select("box")
      .eq("id", cardId)
      .maybeSingle();
    if (error) throw new Error(`Failed to load card: ${error.message}`);
    return data?.box ?? null;
  },
  async setBox(cardId, box) {
    const { error } = await getSupabase()
      .from("cards")
      .update({ box })
      .eq("id", cardId);
    if (error) throw new Error(`Failed to save box: ${error.message}`);
  },
};

export const supabaseCardRepo: CardRepo = {
  async insertCard(deckId, { front, back }) {
    const { data, error } = await getSupabase()
      .from("cards")
      .insert({ deck_id: deckId, front, back })
      .select(CARD_COLUMNS)
      .single();
    if (error) throw new Error(`Failed to create card: ${error.message}`);
    return data;
  },
};
