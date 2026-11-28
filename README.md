[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Junior-Coding-ID/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Junior-Coding-ID/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# PriceProof — Evidence First (v2.3.1)

A zero-dependency, static Black Friday deal finder for the
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01)
bounty. Real prices. Clear evidence. Better deals.

## What it is

18 live-verified Black Friday deals across 7 retailers (Walmart, Best Buy,
Dell, Newegg, Google Store, B&H, Target excluded — see below), in 6
categories. Every deal carries its exact retailer product link, a typed
reference price (Was / Comp. Value / Reg. / Mfr. ref. / Estimated Value /
Retailer ref.), a discount computed in code from the two prices, a verdict
(STRONG MARKDOWN ≥40%, PRICE CUT 15–39%, MODEST CUT 1–14%), a short
evidence note, and the exact time it was checked live in the browser
(28 Nov 2026, 16:22–16:31 WIB).

Cross-store comparisons are computed dynamically from the active sale
prices — never hardcoded:

- **C03 (exact match):** Google Home Speaker with Gemini — Google Store
  $79.99 vs Best Buy $79.99, an exact $0.00 tie.
- **C02 (variant, different color options):** Apple 11" iPad (A16) 128GB —
  Walmart Silver $379.00 is $20.00 less than Best Buy Blue $399.00.

## How the dataset was verified

Every price was confirmed live on the retailer's own product page during a
browser gate run on 28 Nov 2026, 16:22–16:31 WIB (Add to Cart visible,
sold by the named retailer). Two Walmart deals were dropped in that gate
for being out of stock (Ninja SLUSHi, VIZIO soundbar) and the Target iPad
was excluded because Target's bot check blocked the live price/stock
verification — an unverified deal is never shipped.

## Run it

```sh
node serve.ts            # http://127.0.0.1:8901/
```

## Build the submission

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node stdlib only) copies `app/` and `screenshots/` into the
output directory and writes a deterministic `dossier.json` via the
unchanged kit file `vendor/makefun-frontend.ts`. Two runs produce
byte-identical output.

## Layout

```
black-friday-deal-finder-01/
├── LICENSE
├── README.md
├── main.ts            # Node stdlib only: copy app/ + screenshots/, build dossier.json
├── serve.ts           # local static server for testing & capture
├── shots.json         # viewport + hash-state manifest for the 3 screenshots
├── vendor/
│   └── makefun-frontend.ts   # kit copy, unchanged
├── screenshots/       # 3 real Chrome renders (DPR 1, each <= 256 KiB)
└── app/
    ├── index.html
    ├── style.css      # system fonts only
    ├── data.js        # frozen verified dataset (18 deals)
    ├── filters.js     # pricing math, filtering, sorting, hash presets
    ├── compare.js     # dynamic cross-store comparison engine
    ├── views.js       # HTML renderers
    └── main.js        # boot + state + hash presets
```

No external requests, no CDN, no web fonts, no frameworks, no build step.
