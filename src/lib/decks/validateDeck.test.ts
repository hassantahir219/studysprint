import { describe, expect, it } from "vitest";
import { validateDeck } from "./validateDeck";

describe("validateDeck", () => {
  it("accepts a valid name", () => {
    expect(validateDeck({ name: "Spanish verbs" })).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it("trims surrounding whitespace from the name", () => {
    expect(validateDeck({ name: "  Spanish verbs \n" })).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace only", "   \t "],
    ["missing", null],
  ])("rejects a %s name", (_label, name) => {
    expect(validateDeck({ name })).toEqual({
      ok: false,
      error: "Deck name is required.",
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeck({ name })).toEqual({ ok: true, value: { name } });
  });

  it("rejects a name longer than 100 characters", () => {
    expect(validateDeck({ name: "a".repeat(101) })).toEqual({
      ok: false,
      error: "Deck name must be 100 characters or fewer.",
    });
  });

  it("counts an emoji as one character", () => {
    const name = "🦊".repeat(100);
    expect(validateDeck({ name })).toEqual({ ok: true, value: { name } });
  });

  it("applies the length limit after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeck({ name: `  ${name}  ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});
