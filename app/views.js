// views.js — pure HTML renderers. All interpolated text is escaped.

import { discountPct, formatCheckedAt, money, savings, verdictFor } from "./filters.js";

export function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function verdictClass(verdict) {
  if (verdict === "STRONG MARKDOWN") return "verdict verdict-strong";
  if (verdict === "PRICE CUT") return "verdict verdict-cut";
  if (verdict === "MODEST CUT") return "verdict verdict-modest";
  return "verdict";
}

export function dealRow(deal) {
  const pct = discountPct(deal);
  const verdict = verdictFor(deal);
  return `<article class="deal" data-id="${esc(deal.id)}">
    <div class="deal-main">
      <h3 class="deal-name">${esc(deal.name)}</h3>
      <p class="deal-meta"><span class="deal-retailer">${esc(deal.retailer)}</span> · <span class="deal-cat">${esc(deal.category)}</span> · <span class="deal-id">${esc(deal.id)}</span></p>
      <p class="deal-sub"><span class="deal-evidence">${esc(deal.evidence)}</span> <span class="deal-checked">Checked ${esc(formatCheckedAt(deal.checkedAt))} · ${esc(deal.availability)}</span></p>
    </div>
    <div class="deal-price">
      <span class="sale">${money(deal.salePrice)}</span>
      <span class="ref"><s>${money(deal.referencePrice)}</s> ${esc(deal.referenceType)}</span>
      <span class="pct">−${pct}%</span>
      <span class="save">Save ${money(savings(deal))}</span>
      <span class="${verdictClass(verdict)}">${esc(verdict)}</span>
      <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at Store ↗</a>
    </div>
  </article>`;
}

export function comparisonCard(card) {
  const rows = card.rows
    .map(
      (d) =>
        `<li><span class="cmp-retailer">${esc(d.retailer)}</span> <span class="cmp-price">${money(d.salePrice)}</span> <span class="cmp-ref"><s>${money(d.referencePrice)}</s> ${esc(d.referenceType)}</span></li>`
    )
    .join("");
  const badge = card.kind === "exact" ? "Exact match" : "Different color options";
  return `<section class="cmp" data-cmp="${esc(card.id)}">
    <header><span class="cmp-badge">${esc(badge)}</span> <strong>${esc(card.id)}</strong> — ${esc(card.title)}</header>
    <ul>${rows}</ul>
    <p class="cmp-takeaway">${esc(card.takeaway)}</p>
    ${card.footnote ? `<p class="cmp-note">${esc(card.footnote)}</p>` : ""}
  </section>`;
}

export function categoryChips(categories, active) {
  const all = `<button type="button" class="chip${active === "All" ? " active" : ""}" data-category="All">All (${categories.reduce((n, c) => n + c.count, 0)})</button>`;
  const chips = categories
    .map(
      (c) =>
        `<button type="button" class="chip${active === c.name ? " active" : ""}" data-category="${esc(c.name)}">${esc(c.name)} (${c.count})</button>`
    )
    .join("");
  return all + chips;
}

export function storeOptions(retailers, active) {
  const opts = retailers
    .map((r) => `<option value="${esc(r)}"${r === active ? " selected" : ""}>${esc(r)}</option>`)
    .join("");
  return `<option value="All">All stores</option>${opts}`;
}
