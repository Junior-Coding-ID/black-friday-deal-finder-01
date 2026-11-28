// filters.js — pure pricing math, filtering, sorting and hash presets.
// No DOM access here; every function is testable in isolation.

import { VERDICT_DEFS } from "./data.js";

export function toCents(value) {
  return Math.round(value * 100);
}

export function savingsCents(deal) {
  return toCents(deal.referencePrice) - toCents(deal.salePrice);
}

export function savings(deal) {
  return savingsCents(deal) / 100;
}

export function discountPct(deal) {
  const ref = toCents(deal.referencePrice);
  if (ref <= 0) return null;
  return Math.round((savingsCents(deal) / ref) * 100);
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct === null) return "—";
  for (const def of VERDICT_DEFS) {
    if (pct >= def.minPct) return def.key;
  }
  return "—";
}

export function verdictRank(verdict) {
  const def = VERDICT_DEFS.find((d) => d.key === verdict);
  return def ? def.rank : 0;
}

export function money(value) {
  return `$${value.toFixed(2)}`;
}

export function moneyNoCents(value) {
  return Number.isInteger(value) ? `$${value}` : money(value);
}

// "2026-11-28T16:27:00+07:00" -> "28 Nov 2026, 16:27 WIB"
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatCheckedAt(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || "");
  if (!m) return iso || "";
  const day = Number(m[3]);
  const month = MONTHS[Number(m[2]) - 1] || "";
  return `${day} ${month} ${m[1]}, ${m[4]}:${m[5]} WIB`;
}

export function activeCategories(deals) {
  const seen = new Map();
  for (const d of deals) {
    if (!seen.has(d.category)) seen.set(d.category, 0);
    seen.set(d.category, seen.get(d.category) + 1);
  }
  return [...seen.entries()].map(([name, count]) => ({ name, count }));
}

export function activeRetailers(deals) {
  return [...new Set(deals.map((d) => d.retailer))].sort();
}

export const DEFAULT_FILTERS = Object.freeze({
  q: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  verdict: "Any",
  maxBudget: "",
  sort: "discount",
});

export function filterDeals(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  const budget = f.maxBudget === "" || f.maxBudget === null ? null : Number(f.maxBudget);
  return deals.filter((d) => {
    if (q && !(d.name + " " + d.retailer + " " + d.id).toLowerCase().includes(q)) return false;
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.retailer !== f.store) return false;
    if (f.minDiscount > 0 && discountPct(d) < f.minDiscount) return false;
    if (f.verdict !== "Any" && verdictFor(d) !== f.verdict) return false;
    if (budget !== null && !Number.isNaN(budget) && d.salePrice > budget) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a) || savingsCents(b) - savingsCents(a));
  else if (sort === "savings") list.sort((a, b) => savingsCents(b) - savingsCents(a) || discountPct(b) - discountPct(a));
  else if (sort === "price-asc") list.sort((a, b) => a.salePrice - b.salePrice);
  else if (sort === "price-desc") list.sort((a, b) => b.salePrice - a.salePrice);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

// Parse "#/?store=Walmart&minDiscount=40" (and plain "?..." too) into filters.
export function parseHashFilters(hash) {
  const out = { ...DEFAULT_FILTERS };
  const raw = (hash || "").replace(/^#\/?/, "");
  if (!raw.startsWith("?")) return out;
  const params = new URLSearchParams(raw.slice(1));
  if (params.get("q")) out.q = params.get("q");
  if (params.get("category")) out.category = params.get("category");
  if (params.get("store")) out.store = params.get("store");
  const md = Number(params.get("minDiscount"));
  if (Number.isFinite(md) && md >= 0) out.minDiscount = md;
  if (params.get("verdict")) out.verdict = params.get("verdict");
  if (params.get("maxBudget")) out.maxBudget = params.get("maxBudget");
  if (params.get("sort")) out.sort = params.get("sort");
  return out;
}

export function filtersToHash(f) {
  const params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.category !== "All") params.set("category", f.category);
  if (f.store !== "All") params.set("store", f.store);
  if (f.minDiscount > 0) params.set("minDiscount", String(f.minDiscount));
  if (f.verdict !== "Any") params.set("verdict", f.verdict);
  if (f.maxBudget !== "" && f.maxBudget !== null) params.set("maxBudget", String(f.maxBudget));
  if (f.sort !== "discount") params.set("sort", f.sort);
  const s = params.toString();
  return s ? `#/?${s}` : "#/";
}
