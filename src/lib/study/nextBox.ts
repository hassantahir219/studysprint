export const TOP_BOX = 5;

/** Leitner move: correct goes up one box (max 5); wrong goes back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, TOP_BOX) : 1;
}
