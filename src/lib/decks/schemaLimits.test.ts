import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CARD_TEXT_MAX } from "../cards/validateCard";
import { DECK_NAME_MAX } from "./validateDeck";

// The app's limit and the database CHECK must agree, or the database
// rejects names the app accepted (this happened with 100 vs 80).
describe("supabase/schema.sql", () => {
  it("limits deck names to DECK_NAME_MAX characters", () => {
    const sql = readFileSync("supabase/schema.sql", "utf8");
    const match = sql.match(/char_length\(name\) between 1 and (\d+)/);
    expect(match?.[1]).toBe(String(DECK_NAME_MAX));
  });

  it.each(["front", "back"])("limits card %s to CARD_TEXT_MAX characters", (col) => {
    const sql = readFileSync("supabase/schema.sql", "utf8");
    const match = sql.match(new RegExp(`char_length\\(${col}\\) between 1 and (\\d+)`));
    expect(match?.[1]).toBe(String(CARD_TEXT_MAX));
  });
});
