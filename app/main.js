// main.js — boot, state, event wiring, hash-filter presets.

import { DEALS, META, COMPARISON_DEFS } from "./data.js";
import {
  DEFAULT_FILTERS,
  activeCategories,
  activeRetailers,
  filterDeals,
  filtersToHash,
  parseHashFilters,
  sortDeals,
} from "./filters.js";
import { buildComparisons } from "./compare.js";
import { categoryChips, comparisonCard, dealRow, storeOptions } from "./views.js";

const $ = (id) => document.getElementById(id);
const activeDeals = DEALS;
const comparisons = buildComparisons(COMPARISON_DEFS, activeDeals);
const categories = activeCategories(activeDeals);
const retailers = activeRetailers(activeDeals);

let filters = parseHashFilters(location.hash);

function renderHeader() {
  $("counter").textContent =
    `${activeDeals.length} verified deals · ${retailers.length} stores · ${categories.length} categories`;
  $("meta-line").textContent =
    `All prices checked live 28 Nov 2026 (WIB); discounts computed from the two prices shown.`;
}

function renderComparisons() {
  $("comparisons").innerHTML = comparisons.map(comparisonCard).join("");
}

function renderFilters() {
  $("chips").innerHTML = categoryChips(categories, filters.category);
  $("store").innerHTML = storeOptions(retailers, filters.store);
  $("q").value = filters.q;
  $("minDiscount").value = String(filters.minDiscount);
  $("verdict").value = filters.verdict;
  $("maxBudget").value = filters.maxBudget;
  $("sort").value = filters.sort;
}

function renderDeals() {
  const filtered = sortDeals(filterDeals(activeDeals, filters), filters.sort);
  $("result-count").textContent =
    `Showing ${filtered.length} of ${activeDeals.length} verified deals`;
  $("deals").innerHTML = filtered.length
    ? filtered.map(dealRow).join("")
    : `<p class="empty">No deals match these filters. Try Reset filters.</p>`;
}

function renderAll() {
  renderHeader();
  renderComparisons();
  renderFilters();
  renderDeals();
}

function syncHash() {
  const next = filtersToHash(filters);
  if (location.hash !== next) history.replaceState(null, "", next);
}

function applyFilters(patch, { pushHash = true } = {}) {
  filters = { ...filters, ...patch };
  if (pushHash) syncHash();
  renderFilters();
  renderDeals();
}

function resetFilters() {
  filters = { ...DEFAULT_FILTERS };
  syncHash();
  renderAll();
}

function bind() {
  $("q").addEventListener("input", (e) => applyFilters({ q: e.target.value }));
  $("chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (btn) applyFilters({ category: btn.dataset.category });
  });
  $("store").addEventListener("change", (e) => applyFilters({ store: e.target.value }));
  $("minDiscount").addEventListener("change", (e) => applyFilters({ minDiscount: Number(e.target.value) }));
  $("verdict").addEventListener("change", (e) => applyFilters({ verdict: e.target.value }));
  $("maxBudget").addEventListener("input", (e) => applyFilters({ maxBudget: e.target.value }));
  $("sort").addEventListener("change", (e) => applyFilters({ sort: e.target.value }));
  $("reset").addEventListener("click", resetFilters);
  window.addEventListener("hashchange", () => {
    filters = parseHashFilters(location.hash);
    renderAll();
  });
}

renderAll();
bind();
window.__shotReady = true;
