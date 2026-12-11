import { describe, expect, it } from "vitest";
import { validateCard } from "./validateCard";

describe("validateCard", () => {
  it("accepts a valid card", () => {
    expect(validateCard({ front: "Capital of France?", back: "Paris" })).toEqual({
      ok: true,
      value: { front: "Capital of France?", back: "Paris" },
    });
  });

  it("trims surrounding whitespace from front and back", () => {
    expect(validateCard({ front: "  Capital of Japan? ", back: "\nTokyo  " })).toEqual({
      ok: true,
      value: { front: "Capital of Japan?", back: "Tokyo" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace only", "   \t "],
    ["missing", null],
  ])("rejects a %s front with 'Front is required'", (_label, front) => {
    expect(validateCard({ front, back: "Paris" })).toEqual({
      ok: false,
      error: "Front is required",
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace only", "  "],
    ["missing", undefined],
  ])("rejects a %s back with 'Back is required'", (_label, back) => {
    expect(validateCard({ front: "Capital of France?", back })).toEqual({
      ok: false,
      error: "Back is required",
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: text, back: text })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Q", back: "a".repeat(201) })).toEqual({
      ok: false,
      error: "Back must be 200 characters or fewer",
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "a".repeat(201), back: "A" })).toEqual({
      ok: false,
      error: "Front must be 200 characters or fewer",
    });
  });

  it("counts an emoji as one character", () => {
    const text = "🦊".repeat(200);
    expect(validateCard({ front: text, back: "A" })).toEqual({
      ok: true,
      value: { front: text, back: "A" },
    });
  });

  it("applies the length limit after trimming", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: `  ${text}  `, back: "A" })).toEqual({
      ok: true,
      value: { front: text, back: "A" },
    });
  });
});
