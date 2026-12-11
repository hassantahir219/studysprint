export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

export type CardInput = { front: string; back: string };

/** Storage for cards. The Supabase version lives in cardRepo.server.ts. */
export type CardRepo = {
  insertCard(deckId: string, card: CardInput): Promise<Card>;
};
