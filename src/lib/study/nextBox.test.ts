import { describe, expect, it } from "vitest";
import { nextBox } from "./nextBox";

describe("nextBox", () => {
  it("moves a box-2 card answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a box-5 card answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a box-4 card answered wrong to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ])("correct: box %i goes to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5])("wrong: box %i goes to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});
