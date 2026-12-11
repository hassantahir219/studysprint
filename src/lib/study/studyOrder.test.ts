import { describe, expect, it } from "vitest";
import { studyOrder } from "./studyOrder";

type Item = { id: string; box: number; created_at: string };

const card = (id: string, box: number, created_at = "2026-01-01T00:00:00Z"): Item => ({
  id,
  box,
  created_at,
});

describe("studyOrder", () => {
  it("given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [card("c3", 3), card("c1", 1), card("c2", 2)];

    expect(studyOrder(cards)[0].id).toBe("c1");
  });

  it("sorts by box ascending", () => {
    const cards = [card("a", 5), card("b", 2), card("c", 4), card("d", 1), card("e", 3)];

    expect(studyOrder(cards).map((c) => c.box)).toEqual([1, 2, 3, 4, 5]);
  });

  it("puts older cards first within the same box", () => {
    const cards = [
      card("new", 1, "2026-03-01T00:00:00Z"),
      card("old", 1, "2026-01-01T00:00:00Z"),
      card("mid", 1, "2026-02-01T00:00:00Z"),
    ];

    expect(studyOrder(cards).map((c) => c.id)).toEqual(["old", "mid", "new"]);
  });

  it("does not change the list it is given", () => {
    const cards = [card("c3", 3), card("c1", 1)];
    const copy = structuredClone(cards);

    studyOrder(cards);

    expect(cards).toEqual(copy);
  });

  it("returns an empty list for no cards", () => {
    expect(studyOrder([])).toEqual([]);
  });
});
