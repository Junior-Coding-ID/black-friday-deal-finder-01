// PriceProof views — pure render functions. No data lives here, no state:
// every function takes data in and returns an HTML string.

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

function verdictSlug(v) {
  return v.toLowerCase().replace(/ /g, "-");
}

// Short evidenceBasis sub-label shown under the verdict pill. Derived from
// the full evidence sentence (first clause before ";" or an em dash), with
// explicit wording for the three deals where derivation would cut mid-price.
var BASIS_OVERRIDES = {
  "LP-02": "Lowest Price of the Year (Dell)",
  "KT-01": "Was $449.99 at Walmart",
  "SH-02": "Save $40 in Google\u2019s sale"
};

function shortBasis(d) {
  if (BASIS_OVERRIDES[d.id]) return BASIS_OVERRIDES[d.id];
  var ev = d.evidence;
  var cut = ev.split(";")[0].split(" \u2014 ")[0].trim();
  if (cut.length <= 52) return cut;
  var words = cut.split(" ");
  var out = "";
  for (var i = 0; i < words.length; i++) {
    var next = out ? out + " " + words[i] : words[i];
    if (next.length > 52) break;
    out = next;
  }
  return out + "\u2026";
}

function dealHTML(d, rank) {
  var pct = discountPct(d);
  var usualLabel = d.id === "GM-01" ? "separate purchase" : "usual";
  var note = d.note
    ? '<p class="deal-note">' + esc(d.note) + "</p>"
    : "";
  return (
    '<article class="deal" data-id="' + esc(d.id) + '" data-cat="' + esc(d.cat) + '" data-store="' + esc(d.store) + '" data-verdict="' + esc(d.verdict) + '">' +
    '<div class="deal-main">' +
    '<p class="deal-eyebrow"><span class="deal-rank">#' + rank + '</span> ' + esc(d.cat) + " \u00b7 " + esc(d.store) + " \u00b7 Checked " + esc(PRICE_PROOF_META.checkedWindow) + "</p>" +
    '<h3 class="deal-name">' + esc(d.name) + "</h3>" +
    '<p class="deal-evidence"><span class="ev-label">Why it\u2019s a deal:</span> ' + esc(d.evidence) + "</p>" +
    '<p class="deal-sources">Sources: ' + esc(d.sources) + "</p>" +
    note +
    "</div>" +
    '<div class="deal-side">' +
    '<p class="deal-price"><span class="sale">' + money(d.sale) + '</span> <span class="usual"><s>' + money(d.usual) + "</s> " + usualLabel + "</span></p>" +
    '<p class="deal-off">\u2212' + pct + "%</p>" +
    '<p class="deal-verdict verdict-' + verdictSlug(d.verdict) + '"><span class="v-name">' + esc(d.verdict) + '</span><span class="v-basis">' + esc(shortBasis(d)) + "</span></p>" +
    '<a class="deal-link" href="' + esc(d.link) + '" target="_blank" rel="noopener">View deal at ' + esc(d.store) + " \u2192</a>" +
    "</div>" +
    "</article>"
  );
}

function compareHTML(g) {
  var rows = g.rows.map(function (r) {
    var detail = r.detail ? ' <span class="c-detail">' + esc(r.detail) + "</span>" : "";
    return (
      '<li class="c-row"><span class="c-store">' + esc(r.store) + detail + '</span><span class="c-price">' + money(r.price) + '</span><a class="c-link" href="' + esc(r.link) + '" target="_blank" rel="noopener">View \u2192</a></li>'
    );
  }).join("");
  var note = g.note ? '<p class="compare-note">' + esc(g.note) + "</p>" : "";
  return (
    '<article class="compare-card">' +
    '<h3 class="compare-product">' + esc(g.product) + "</h3>" +
    '<ul class="compare-rows">' + rows + "</ul>" +
    '<p class="compare-takeaway">' + esc(g.takeaway) + "</p>" +
    note +
    "</article>"
  );
}

function legendHTML() {
  var items = VERDICTS.map(function (v) {
    var n = v.count === 0 ? "none on this page" : v.count + (v.count === 1 ? " deal" : " deals");
    return (
      '<li class="legend-item"><span class="deal-verdict verdict-' + verdictSlug(v.key) + ' legend-pill"><span class="v-name">' + esc(v.key) + "</span></span>" +
      '<span class="legend-def">' + esc(v.def) + ' <b>' + n + ".</b></span></li>"
    );
  }).join("");
  return '<ul class="legend">' + items + "</ul>";
}
