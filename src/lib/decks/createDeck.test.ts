import { describe, expect, it } from "vitest";
import { createDeck } from "./createDeck";
import type { Deck, DeckRepo } from "./types";

function fakeRepo() {
  const saved: Deck[] = [];
  const repo: DeckRepo = {
    async insertDeck(name) {
      const deck = { id: `id-${saved.length + 1}`, name, created_at: "now" };
      saved.push(deck);
      return deck;
    },
  };
  return { repo, saved };
}

describe("createDeck", () => {
  it("returns the validation error and saves nothing for invalid input", async () => {
    const { repo, saved } = fakeRepo();

    const result = await createDeck({ name: "   " }, repo);

    expect(result).toEqual({ ok: false, error: "Deck name is required." });
    expect(saved).toEqual([]);
  });

  it("saves the trimmed name and returns the new deck", async () => {
    const { repo, saved } = fakeRepo();

    const result = await createDeck({ name: "  Capitals  " }, repo);

    expect(saved.map((d) => d.name)).toEqual(["Capitals"]);
    expect(result).toEqual({
      ok: true,
      deck: { id: "id-1", name: "Capitals", created_at: "now" },
    });
  });

  it("returns an error instead of throwing when saving fails", async () => {
    const repo: DeckRepo = {
      async insertDeck() {
        throw new Error("connection refused");
      },
    };

    const result = await createDeck({ name: "Capitals" }, repo);

    expect(result).toEqual({
      ok: false,
      error: "Could not save the deck. Please try again.",
    });
  });
});
