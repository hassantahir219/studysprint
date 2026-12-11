export type Deck = {
  id: string;
  name: string;
  created_at: string;
};

/** Storage for decks. The Supabase version lives in deckRepo.server.ts. */
export type DeckRepo = {
  insertDeck(name: string): Promise<Deck>;
};
