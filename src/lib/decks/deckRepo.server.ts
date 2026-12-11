import "server-only";
import { getSupabase } from "@/lib/supabase.server";
import type { Deck, DeckRepo } from "./types";

const DECK_COLUMNS = "id, name, created_at";

/** All decks, newest first (id breaks ties so the order is stable). */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select(DECK_COLUMNS)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data;
}

export const supabaseDeckRepo: DeckRepo = {
  async insertDeck(name) {
    const { data, error } = await getSupabase()
      .from("decks")
      .insert({ name })
      .select(DECK_COLUMNS)
      .single();
    if (error) throw new Error(`Failed to create deck: ${error.message}`);
    return data;
  },
};
