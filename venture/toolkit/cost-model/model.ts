// Prices read 28 December 2026. Labels: measured, quoted, guessed.
export const prices = {
  readOn: "2026-12-28",
  haikuInPerMillionUsd: 0.1, // quoted, published price
  haikuOutPerMillionUsd: 0.5, // quoted
  sonnetInPerMillionUsd: 2, // quoted
  sonnetOutPerMillionUsd: 10, // quoted
  usdToPkr: 280, // guessed, check before pricing
};

export interface WorkKind {
  name: string;
  itemsPerJob: number; // guessed until interviews
  tokensInPerItem: number; // estimated in step 6, not measured
  tokensOutPerItem: number;
  model: "haiku" | "sonnet";
}

export const job: WorkKind[] = [
  { name: "categorize", itemsPerJob: 300, tokensInPerItem: 400, tokensOutPerItem: 60, model: "haiku" },
  { name: "exceptions", itemsPerJob: 20, tokensInPerItem: 800, tokensOutPerItem: 200, model: "sonnet" },
  { name: "month report", itemsPerJob: 1, tokensInPerItem: 4000, tokensOutPerItem: 1000, model: "sonnet" },
];

export function modelCostPkr(work: WorkKind[] = job): number {
  let usd = 0;
  for (const w of work) {
    const inPrice = w.model === "haiku" ? prices.haikuInPerMillionUsd : prices.sonnetInPerMillionUsd;
    const outPrice = w.model === "haiku" ? prices.haikuOutPerMillionUsd : prices.sonnetOutPerMillionUsd;
    usd += (w.itemsPerJob * w.tokensInPerItem * inPrice) / 1_000_000;
    usd += (w.itemsPerJob * w.tokensOutPerItem * outPrice) / 1_000_000;
  }
  return usd * prices.usdToPkr;
}

export function jobCostPkr(reviewMinutes = 30, reviewerHourlyPkr = 1000, runtimePkr = 20): number {
  // review minutes and hourly cost: guessed until a reviewer is hired
  return modelCostPkr() + runtimePkr + (reviewMinutes / 60) * reviewerHourlyPkr;
}

export function contributionPkr(pricePkr: number): number {
  return pricePkr - jobCostPkr();
}
