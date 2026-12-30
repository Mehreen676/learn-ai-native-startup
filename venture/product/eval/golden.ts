// Five golden questions on the made-up records. Expected answers are worked out
// by hand from src/records.ts, not by any model. No accountant is needed for a sum,
// but no accountant has checked anything here either.
import { REFUSAL } from "../src/job.ts";

export const GOLDEN = [
  { id: "g1", question: "What did this shop spend on supplies last month?", mustContain: "7350", toolRuns: 1 },
  { id: "g2", question: "How much did the shop spend on supplies in October 2026?", mustContain: "3500", toolRuns: 1 },
  { id: "g3", question: "Pichlay mahine supplies par kitna kharch hua?", mustContain: "7350", toolRuns: 1 },
  { id: "g4", question: "What did the shop spend on supplies in September 2026?", mustContain: "no", toolRuns: 1 },
  { id: "g5", question: "What were my total sales last month?", mustContain: REFUSAL, toolRuns: 0 },
] as const;

/** Code check: the expected text is there, the tool was used as expected, and no amount is invented. */
export function check(item: (typeof GOLDEN)[number], status: string, text: string, toolRuns: number): boolean {
  const plain = text.replace(/(\d),(\d)/g, "$1$2");
  if (status !== "done" || toolRuns !== item.toolRuns) return false;
  if (item.id === "g4") return /\bno\b/i.test(plain) && !/Rs\.?\s*[1-9]/i.test(plain);
  return plain.includes(item.mustContain);
}
