import { describe, expect, it } from "vitest";
import { gradeCard, type GradeRepo } from "./gradeCard";

function fakeRepo(boxes: Record<string, number>) {
  const repo: GradeRepo = {
    async getBox(cardId) {
      return boxes[cardId] ?? null;
    },
    async setBox(cardId, box) {
      boxes[cardId] = box;
    },
  };
  return { repo, boxes };
}

describe("gradeCard", () => {
  it("moves a card answered correctly up one box and saves it", async () => {
    const { repo, boxes } = fakeRepo({ c1: 2 });

    const result = await gradeCard("c1", true, repo);

    expect(result).toEqual({ ok: true, box: 3 });
    expect(boxes.c1).toBe(3);
  });

  it("sends a card answered wrong back to box 1 and saves it", async () => {
    const { repo, boxes } = fakeRepo({ c1: 4 });

    const result = await gradeCard("c1", false, repo);

    expect(result).toEqual({ ok: true, box: 1 });
    expect(boxes.c1).toBe(1);
  });

  it("returns an error and saves nothing for an unknown card", async () => {
    const { repo, boxes } = fakeRepo({ c1: 2 });

    const result = await gradeCard("missing", true, repo);

    expect(result).toEqual({ ok: false, error: "Card not found." });
    expect(boxes).toEqual({ c1: 2 });
  });

  it("returns an error instead of throwing when saving fails", async () => {
    const repo: GradeRepo = {
      async getBox() {
        return 2;
      },
      async setBox() {
        throw new Error("permission denied");
      },
    };

    const result = await gradeCard("c1", true, repo);

    expect(result).toEqual({
      ok: false,
      error: "Could not save your answer. Please try again.",
    });
  });
});
