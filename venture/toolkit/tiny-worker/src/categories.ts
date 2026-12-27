// The worker's one tool. All data is made up: a fictional bakery's chart of
// accounts, so no real business data ever enters this exercise.
export interface Category {
  code: string;
  name: string;
  useFor: string;
}

const CHART_OF_ACCOUNTS: Category[] = [
  { code: "5000", name: "Raw materials", useFor: "flour, sugar, eggs and other ingredients" },
  { code: "5100", name: "Packaging", useFor: "boxes, bags and labels" },
  { code: "5200", name: "Utilities", useFor: "electricity, gas and water" },
  { code: "5300", name: "Rent", useFor: "shop and godown rent" },
  { code: "5400", name: "Delivery", useFor: "fuel and rider payments" },
  { code: "4000", name: "Sales", useFor: "money received from customers" },
];

/**
 * Tool the model can ask for. It returns the whole made-up chart so the model
 * can pick a category from facts instead of guessing account names.
 */
export function lookupCategories(businessName: string): Category[] {
  if (businessName.trim() === "") {
    throw new Error("businessName is required");
  }
  return CHART_OF_ACCOUNTS;
}
