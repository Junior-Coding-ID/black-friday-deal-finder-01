// compare.js — dynamic cross-store comparison engine.
// Deltas and winner strings are always computed from the live salePrice of
// the active deals. Nothing about a price difference is hardcoded here.

import { money } from "./filters.js";

export function comparePair(a, b) {
  const aCents = Math.round(a.salePrice * 100);
  const bCents = Math.round(b.salePrice * 100);
  const diffCents = Math.abs(aCents - bCents);
  const diffStr = money(diffCents / 100);
  if (diffCents === 0) return { tied: true, diffCents, diffStr, cheaper: null, pricier: null };
  const cheaper = aCents < bCents ? a : b;
  const pricier = aCents < bCents ? b : a;
  return { tied: false, diffCents, diffStr, cheaper, pricier };
}

// Build the comparison cards for the current active deals. A definition is
// skipped when any of its deals is not active (e.g. C01 needs TG06, which
// the gate excluded, so C01 never renders). C02 adapts: with TG06 it shows
// three rows, without it two rows — the takeaway text follows the rows.
export function buildComparisons(defs, activeDeals) {
  const byId = new Map(activeDeals.map((d) => [d.id, d]));
  const cards = [];
  for (const def of defs) {
    const present = def.dealIds.map((id) => byId.get(id)).filter(Boolean);
    if (present.length < 2) continue;
    if (def.id === "C02") {
      cards.push(buildVariantCard(def, present));
    } else {
      cards.push(buildExactCard(def, present));
    }
  }
  return cards;
}

function buildExactCard(def, deals) {
  const [a, b] = deals;
  const cmp = comparePair(a, b);
  let takeaway;
  if (cmp.tied) {
    takeaway =
      `Price match at ${money(a.salePrice)} (${money(0)} difference) across ` +
      `${a.retailer} and ${b.retailer} — confirms a genuine manufacturer-backed ` +
      `${money(a.referencePrice - a.salePrice)} cut.`;
  } else {
    takeaway =
      `Exact match: ${cmp.cheaper.retailer} (${money(cmp.cheaper.salePrice)}) is ` +
      `${cmp.diffStr} cheaper than ${cmp.pricier.retailer} (${money(cmp.pricier.salePrice)}).`;
  }
  return { id: def.id, kind: def.kind, title: def.title, rows: deals, takeaway, footnote: def.footnote || "" };
}

function buildVariantCard(def, deals) {
  // Cheapest deal first; rows follow the same order as the takeaway text.
  const rows = [...deals].sort((x, y) => x.salePrice - y.salePrice);
  const cheapest = rows[0];
  const parts = rows.slice(1).map((d) => {
    const cmp = comparePair(cheapest, d);
    const color = colorOf(d);
    return `${cmp.diffStr} less than ${d.retailer} ${color} (${money(d.salePrice)})`;
  });
  const takeaway =
    `Different color options: ${cheapest.retailer} ${colorOf(cheapest)} (${money(cheapest.salePrice)}) is ` +
    parts.join(" and ") + ".";
  return { id: def.id, kind: def.kind, title: def.title, rows, takeaway, footnote: def.footnote || "" };
}

function colorOf(deal) {
  if (/silver/i.test(deal.name)) return "Silver";
  if (/blue/i.test(deal.name)) return "Blue";
  if (/black/i.test(deal.name)) return "Black";
  return "";
}
