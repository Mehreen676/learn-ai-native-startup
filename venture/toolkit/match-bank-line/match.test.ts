import { describe, expect, it } from "vitest";
import { matchBankLine, type BankLine, type RecordedTransaction } from "./match.ts";

const line: BankLine = {
  id: "L1",
  date: "2026-12-20",
  amount: -4250,
  currency: "PKR",
  reference: "METRO-104",
};

function tx(overrides: Partial<RecordedTransaction>): RecordedTransaction {
  return {
    id: "T1",
    date: "2026-12-19",
    amount: -4250,
    currency: "PKR",
    reference: "METRO-104",
    ...overrides,
  };
}

describe("matchBankLine", () => {
  it("case 1: same amount, currency, reference, date one day apart: matched", () => {
    expect(matchBankLine(line, [tx({})])).toEqual({
      status: "matched",
      transactionId: "T1",
    });
  });

  it("case 2: date four days apart: no-match", () => {
    expect(matchBankLine(line, [tx({ date: "2026-12-16" })])).toEqual({
      status: "no-match",
    });
  });

  it("case 3: two transactions both fit: ambiguous with both ids", () => {
    const result = matchBankLine(line, [tx({ id: "T1" }), tx({ id: "T2" })]);
    expect(result).toEqual({ status: "ambiguous", transactionIds: ["T1", "T2"] });
  });

  it("case 4: split payment is not guessed: no-match", () => {
    const splitLine: BankLine = { ...line, amount: -8500, reference: undefined };
    const recorded = [
      tx({ id: "T1", amount: -4250, reference: undefined }),
      tx({ id: "T2", amount: -4250, reference: undefined }),
    ];
    expect(matchBankLine(splitLine, recorded)).toEqual({ status: "no-match" });
  });

  it("case 5: a refund never matches the original payment", () => {
    const refundLine: BankLine = { ...line, amount: 4250 };
    expect(matchBankLine(refundLine, [tx({ amount: -4250 })])).toEqual({
      status: "no-match",
    });
    expect(matchBankLine(refundLine, [tx({ id: "T9", amount: 4250 })])).toEqual({
      status: "matched",
      transactionId: "T9",
    });
  });

  it("case 6: foreign currency never matches", () => {
    const usdLine: BankLine = { ...line, currency: "USD" };
    expect(matchBankLine(usdLine, [tx({ currency: "PKR" })])).toEqual({
      status: "no-match",
    });
  });

  it("case 7: different references mean a different payment", () => {
    expect(matchBankLine(line, [tx({ reference: "METRO-999" })])).toEqual({
      status: "no-match",
    });
  });

  it("case 8: no transactions recorded yet: no-match, not an error", () => {
    expect(matchBankLine(line, [])).toEqual({ status: "no-match" });
  });

  it("case 9: an unreadable date raises an error, on either side", () => {
    for (const date of ["abc", "", "20/12/2026", "2026-11-31", "2026-13-01"]) {
      expect(() => matchBankLine({ ...line, date }, [tx({})])).toThrow(/line L1.*date/);
      expect(() => matchBankLine(line, [tx({ date })])).toThrow(/transaction T1.*date/);
    }
    expect(() => matchBankLine({ ...line, date: "abc" }, [])).toThrow(/line L1.*date/);
  });

  it("case 10: exactly three days apart, either direction: matched", () => {
    for (const date of ["2026-12-17", "2026-12-23"]) {
      expect(matchBankLine(line, [tx({ date })])).toEqual({
        status: "matched",
        transactionId: "T1",
      });
    }
  });

  it("case 11: transaction four days after the bank line: no-match", () => {
    expect(matchBankLine(line, [tx({ date: "2026-12-24" })])).toEqual({
      status: "no-match",
    });
  });

  it("case 12: a reference on one side only does not block a match", () => {
    const matched = { status: "matched", transactionId: "T1" };
    expect(matchBankLine(line, [tx({ reference: undefined })])).toEqual(matched);
    expect(matchBankLine({ ...line, reference: undefined }, [tx({})])).toEqual(matched);
  });

  it("case 13: one bank line is not matched to a larger combined entry", () => {
    expect(matchBankLine(line, [tx({ amount: -8500 })])).toEqual({
      status: "no-match",
    });
  });

  it("case 14: reference case and outer spaces are ignored", () => {
    const matched = { status: "matched", transactionId: "T1" };
    expect(matchBankLine(line, [tx({ reference: "metro-104 " })])).toEqual(matched);
    expect(matchBankLine({ ...line, reference: "  Metro-104" }, [tx({})])).toEqual(matched);
    // A reference that is only spaces counts as no reference.
    expect(matchBankLine(line, [tx({ reference: "   " })])).toEqual(matched);
  });
});
