// PriceProof main — boot, filter state, search, sort. All filtering happens
// in the browser; there is no network call anywhere on this page.

(function () {
  var VERDICT_RANK = {
    "NEW LOW": 0,
    "GREAT DEAL": 1,
    "GOOD DEAL": 2,
    "ROUTINE SALE": 3,
    "INFLATED-WEAK": 4
  };

  var state = {
    query: "",
    cat: "All",
    store: "All",
    verdict: "All",
    sort: "best"
  };

  var listEl = document.getElementById("deal-list");
  var countEl = document.getElementById("result-count");
  var searchEl = document.getElementById("search");
  var storeEl = document.getElementById("store-filter");
  var verdictEl = document.getElementById("verdict-filter");
  var sortEl = document.getElementById("sort");
  var chipsEl = document.getElementById("cat-chips");

  function matches(d) {
    if (state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.verdict !== "All" && d.verdict !== state.verdict) return false;
    if (state.query) {
      var hay = (d.name + " " + d.store + " " + d.cat + " " + d.evidence).toLowerCase();
      if (hay.indexOf(state.query) === -1) return false;
    }
    return true;
  }

  function sortDeals(list) {
    var copy = list.slice();
    if (state.sort === "discount") {
      copy.sort(function (a, b) { return discountPct(b) - discountPct(a); });
    } else if (state.sort === "low") {
      copy.sort(function (a, b) { return a.sale - b.sale; });
    } else if (state.sort === "high") {
      copy.sort(function (a, b) { return b.sale - a.sale; });
    } else {
      // best: verdict first, then biggest discount
      copy.sort(function (a, b) {
        var r = VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict];
        return r !== 0 ? r : discountPct(b) - discountPct(a);
      });
    }
    return copy;
  }

  function render() {
    var filtered = sortDeals(DEALS.filter(matches));
    if (filtered.length === 0) {
      listEl.innerHTML =
        '<p class="empty">No verified deals match those filters. ' +
        "Try clearing the search or choosing \u201cAll\u201d above.</p>";
    } else {
      listEl.innerHTML = filtered
        .map(function (d, i) { return dealHTML(d, i + 1); })
        .join("");
    }
    countEl.textContent =
      "Showing " + filtered.length + " of " + DEALS.length + " verified deals";
  }

  function buildChips() {
    var cats = ["All"].concat(CATEGORIES);
    chipsEl.innerHTML = cats
      .map(function (c) {
        var pressed = c === state.cat ? "true" : "false";
        return (
          '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + pressed + '">' +
          esc(c) +
          "</button>"
        );
      })
      .join("");
  }

  function buildSelects() {
    storeEl.innerHTML =
      '<option value="All">All stores</option>' +
      STORES.map(function (s) {
        return '<option value="' + esc(s) + '">' + esc(s) + "</option>";
      }).join("");
    verdictEl.innerHTML =
      '<option value="All">All verdicts</option>' +
      VERDICTS.map(function (v) {
        return '<option value="' + esc(v.key) + '">' + esc(v.key) + "</option>";
      }).join("");
  }

  function renderStatic() {
    document.getElementById("compare-list").innerHTML =
      COMPARISONS.map(compareHTML).join("");
    document.getElementById("verdict-legend").innerHTML = legendHTML();
    document.getElementById("checked-line").textContent =
      "All prices checked " + PRICE_PROOF_META.checkedWindow +
      " \u00b7 Dataset locked " + PRICE_PROOF_META.lockedDate +
      " \u00b7 " + DEALS.length + " verified deals \u00b7 0 unverified";
  }

  chipsEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button.chip");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    buildChips();
    render();
  });

  searchEl.addEventListener("input", function () {
    state.query = searchEl.value.trim().toLowerCase();
    render();
  });

  storeEl.addEventListener("change", function () {
    state.store = storeEl.value;
    render();
  });

  verdictEl.addEventListener("change", function () {
    state.verdict = verdictEl.value;
    render();
  });

  sortEl.addEventListener("change", function () {
    state.sort = sortEl.value;
    render();
  });

  buildChips();
  buildSelects();
  renderStatic();
  render();
})();
