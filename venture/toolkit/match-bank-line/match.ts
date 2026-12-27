// Matches one bank line to the transaction already recorded for it.
// The spec is SPEC.md beside this file; the tests are match.test.ts.
// Honest answers only: matched, no-match, or ambiguous. Never a guess.

export interface BankLine {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number; // signed: money out is negative, a refund is positive
  currency: string;
  reference?: string;
}

export interface RecordedTransaction {
  id: string;
  date: string;
  amount: number;
  currency: string;
  reference?: string;
}

export type MatchResult =
  | { status: "matched"; transactionId: string }
  | { status: "no-match" }
  | { status: "ambiguous"; transactionIds: string[] };

const MAX_DATE_GAP_DAYS = 3;

function daysBetween(a: string, b: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.abs(Date.parse(a) - Date.parse(b)) / msPerDay;
}

function fits(line: BankLine, tx: RecordedTransaction): boolean {
  if (tx.amount !== line.amount) return false; // sign included: refund != payment
  if (tx.currency !== line.currency) return false;
  if (daysBetween(line.date, tx.date) > MAX_DATE_GAP_DAYS) return false;
  if (line.reference && tx.reference && line.reference !== tx.reference) return false;
  return true;
}

export function matchBankLine(
  line: BankLine,
  transactions: RecordedTransaction[],
): MatchResult {
  const candidates = transactions.filter((tx) => fits(line, tx));
  if (candidates.length === 0) return { status: "no-match" };
  if (candidates.length === 1) {
    return { status: "matched", transactionId: candidates[0]!.id };
  }
  return { status: "ambiguous", transactionIds: candidates.map((tx) => tx.id) };
}
