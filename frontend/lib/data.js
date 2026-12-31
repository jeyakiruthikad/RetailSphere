import raw from '@/data/results.json';

const by = (m) => [...raw[m]].sort((a, b) => a.name.localeCompare(b.name));
const desc = (rows) => [...rows].sort((a, b) => b.value - a.value);

export const stores = desc(raw.STORE);
export const units = desc(raw.PRODUCT);
export const productRevenue = desc(raw.PRODUCT_REVENUE);
export const categories = desc(raw.CATEGORY);
export const hourly = by('HOUR').map((r) => ({ ...r, name: `${r.name}:00` }));
// Same rule as dashboard.py: percentage change from the previous day.
export const daily = by('DAY').map((r, i, a) => ({
  ...r, change: i ? (r.value / a[i - 1].value - 1) * 100 : null,
}));
const total = Object.fromEntries(raw.TOTAL.map((r) => [r.name, r.value]));
export const revenue = total.Revenue;
export const transactions = total.Transactions;
export const peakHour = desc(hourly)[0];
