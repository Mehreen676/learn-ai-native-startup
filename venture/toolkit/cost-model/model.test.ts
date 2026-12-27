import { describe, expect, it } from "vitest";
import { contributionPkr, jobCostPkr, modelCostPkr } from "./model";

describe("cost model", () => {
  it("job cost is model plus runtime plus review", () => {
    expect(jobCostPkr(30, 1000, 20)).toBeCloseTo(modelCostPkr() + 20 + 500, 6);
  });
  it("price below cost shows negative contribution", () => {
    expect(contributionPkr(100)).toBeLessThan(0);
  });
  it("more review minutes raise only review cost", () => {
    expect(jobCostPkr(60) - jobCostPkr(30)).toBeCloseTo(500, 6);
  });
});
