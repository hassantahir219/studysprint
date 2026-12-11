import { describe, expect, it } from "vitest";
import { addCard } from "./addCard";
import type { Card, CardRepo } from "./types";

function fakeRepo() {
  const saved: Card[] = [];
  const repo: CardRepo = {
    async insertCard(deckId, { front, back }) {
      const card = {
        id: `id-${saved.length + 1}`,
        deck_id: deckId,
        front,
        back,
        box: 1,
        created_at: "now",
      };
      saved.push(card);
      return card;
    },
  };
  return { repo, saved };
}

describe("addCard", () => {
  it("returns the validation error and saves nothing for invalid input", async () => {
    const { repo, saved } = fakeRepo();

    const result = await addCard("deck-1", { front: "", back: "Paris" }, repo);

    expect(result).toEqual({ ok: false, error: "Front is required" });
    expect(saved).toEqual([]);
  });

  it("saves the trimmed card to the given deck in box 1", async () => {
    const { repo, saved } = fakeRepo();

    const result = await addCard(
      "deck-1",
      { front: " Capital of France? ", back: " Paris " },
      repo,
    );

    expect(saved).toEqual([
      {
        id: "id-1",
        deck_id: "deck-1",
        front: "Capital of France?",
        back: "Paris",
        box: 1,
        created_at: "now",
      },
    ]);
    expect(result).toEqual({ ok: true, card: saved[0] });
  });

  it("returns an error instead of throwing when saving fails", async () => {
    const repo: CardRepo = {
      async insertCard() {
        throw new Error("connection refused");
      },
    };

    const result = await addCard("deck-1", { front: "Q", back: "A" }, repo);

    expect(result).toEqual({
      ok: false,
      error: "Could not save the card. Please try again.",
    });
  });
});
