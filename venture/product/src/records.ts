// Made-up records for one made-up shop. No real shop data.
export interface Entry {
  date: string;
  category: "supplies" | "rent" | "stock" | "sales";
  rupees: number;
}

export const ENTRIES: Entry[] = [
  { date: "2026-10-04", category: "supplies", rupees: 1200 },
  { date: "2026-10-19", category: "supplies", rupees: 2300 },
  { date: "2026-11-02", category: "supplies", rupees: 2450 },
  { date: "2026-11-11", category: "rent", rupees: 25000 },
  { date: "2026-11-14", category: "supplies", rupees: 3100 },
  { date: "2026-11-20", category: "stock", rupees: 41000 },
  { date: "2026-11-27", category: "supplies", rupees: 1800 },
  { date: "2026-11-30", category: "sales", rupees: 92000 },
];

export function suppliesSpend(month: string): string {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return `"${month}" is not a month in YYYY-MM form.`;
  const rows = ENTRIES.filter((e) => e.category === "supplies" && e.date.startsWith(`${month}-`));
  if (rows.length === 0) return `No supplies records for ${month}.`;
  const total = rows.reduce((sum, e) => sum + e.rupees, 0);
  return `Supplies spend for ${month}: Rs ${total} from ${rows.length} entries.`;
}
