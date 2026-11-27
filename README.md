[![Reward](https://make.fun/badge/black-friday-deal-finder-01/junior-coding-id/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/junior-coding-id/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)

# PriceProof — Black Friday deals, checked

PriceProof is a static deal finder for real Black Friday deals. Every deal on
the page shows the store, a link straight to the store, the sale price, the
honest usual price, the discount, the date it was checked, and the evidence
for why it counts as a deal. Nothing on the page is fetched from the network.

## What is on the page

- **22 verified deals** in 6 categories (TVs, Headphones & Audio, Laptops &
  Computing, Kitchen & Home, Smart Home, Gaming) from 5 stores (Amazon, Best
  Buy, Walmart, Dell, Google Store). 0 unverified.
- **5 verdicts** with a short evidence basis under each one: NEW LOW (6),
  GREAT DEAL (9), GOOD DEAL (6), ROUTINE SALE (1), INFLATED-WEAK (0 — the
  weak ones were left out instead of being dressed up as deals).
- **3 cross-store comparisons** of the same product at two or three stores,
  so a shopper can see whether a deal is store-only.
- **Search, category, store, verdict and sort filters**, all client-side.
- One honest non-deal: the Nintendo Switch 2 bundle is listed as ROUTINE
  SALE, with the note that its $529.98 "usual" price is the cost of the
  console and the game bought separately — the bundle itself has no price cut.

All prices were checked 24–27 Nov 2026 against the store's own page or a
named deal source; the dataset was locked on 27 Nov 2026. Prices change fast
in Black Friday week — check at checkout.

## Run it locally

Serve the `app/` directory with any static server, for example:

```sh
cd app
python3 -m http.server 8080
```

Then open http://localhost:8080. No build step, no dependencies.

## Screenshots

The three screenshots in `screenshots/` are real renders of this site in a
headless browser (see `shots.json` for the viewports):

1. `1-priceproof-desktop.jpg` — 1280×800, header, filter bar and the first
   Hybrid Editorial Deal-Rows (two-column layout).
2. `2-priceproof-stacked.jpg` — 1024×640, the same page with deal rows
   stacked vertically, full width.
3. `3-priceproof-phone.jpg` — 390×720, single-column deal cards.

## Files

- `app/index.html` — page structure
- `app/style.css` — editorial styles (system fonts only)
- `app/data.js` — the 22 verified deals, the 3 comparisons, the verdict scale
- `app/views.js` — render functions (deal rows, comparison cards, legend)
- `app/main.js` — boot, search, filters and sorting
- `main.ts` — copies `app/` and `screenshots/` to the output directory and
  writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier builder, unchanged

## License

MIT — see `LICENSE`.
