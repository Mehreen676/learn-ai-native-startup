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

// Spec rule 8. Date.parse alone is not enough: it gives NaN for junk (which
// passes a "> 3 days" check) and rolls 2026-11-31 over into December.
function assertRealDate(date: string, owner: string): void {
  const ms = Date.parse(date);
  const real =
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(ms) &&
    new Date(ms).toISOString().startsWith(date);
  if (!real) throw new Error(`${owner} has an unreadable date: "${date}"`);
}

function daysBetween(a: string, b: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.abs(Date.parse(a) - Date.parse(b)) / msPerDay;
}

// Spec rule 4: outer spaces and letter case do not make a different reference.
function sameOrMissingReference(a?: string, b?: string): boolean {
  const x = a?.trim().toLowerCase();
  const y = b?.trim().toLowerCase();
  return !x || !y || x === y;
}

function fits(line: BankLine, tx: RecordedTransaction): boolean {
  if (tx.amount !== line.amount) return false; // sign included: refund != payment
  if (tx.currency !== line.currency) return false;
  if (daysBetween(line.date, tx.date) > MAX_DATE_GAP_DAYS) return false;
  return sameOrMissingReference(line.reference, tx.reference);
}

export function matchBankLine(
  line: BankLine,
  transactions: RecordedTransaction[],
): MatchResult {
  assertRealDate(line.date, `line ${line.id}`);
  for (const tx of transactions) assertRealDate(tx.date, `transaction ${tx.id}`);
  const candidates = transactions.filter((tx) => fits(line, tx));
  if (candidates.length === 0) return { status: "no-match" };
  if (candidates.length === 1) {
    return { status: "matched", transactionId: candidates[0]!.id };
  }
  return { status: "ambiguous", transactionIds: candidates.map((tx) => tx.id) };
}
