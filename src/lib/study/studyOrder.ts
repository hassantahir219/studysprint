type Orderable = { id: string; box: number; created_at: string };

/**
 * Leitner study order: lowest box first, then oldest card first.
 * The id breaks any remaining tie so the order is always the same.
 * Returns a new array; the input is not changed.
 */
export function studyOrder<T extends Orderable>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      Date.parse(a.created_at) - Date.parse(b.created_at) ||
      a.id.localeCompare(b.id),
  );
}
