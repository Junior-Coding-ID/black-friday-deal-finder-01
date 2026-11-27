// PriceProof data — dataset LOCKED v1, 27 Nov 2026.
// Every price was checked 24-27 Nov 2026 against the store's own page or a
// named deal source. 0% unverified: no deal enters this file without a store,
// a store link, a sale price, an honest usual price and a check window.
// The two unverified leads (TCL 65S4CF $229.99, Shark IA1121 $259.99) are
// deliberately NOT in this file.

var PRICE_PROOF_META = {
  siteName: "PriceProof",
  tagline: "Every deal checked. Every price proven.",
  checkedWindow: "24\u201327 Nov 2026",
  lockedDate: "27 Nov 2026",
  dealCount: 22
};

// verdict scale (5 levels). INFLATED-WEAK has 0 deals on purpose: the weak
// ones were left out instead of being dressed up as deals.
var VERDICTS = [
  { key: "NEW LOW",      count: 6, def: "A source calls it an all-time low, lowest ever, or lowest yet." },
  { key: "GREAT DEAL",   count: 9, def: "A deep cut with strong proof: a low, a tied low, 50% off or more, or a big drop from the real list price." },
  { key: "GOOD DEAL",    count: 6, def: "A genuine 20\u201345% discount against an honest usual price." },
  { key: "ROUTINE SALE", count: 1, def: "No cut from the list price. Any value comes from the bundle, and we say so." },
  { key: "INFLATED-WEAK", count: 0, def: "A price that was raised first, or a discount off a made-up usual price. None of the 22 deals is one." }
];

// sale / usual are numbers (USD). discount is computed from them, never typed.
// "usual" is the store's own was-price or list price — except GM-01, where it
// is the cost of the console + game bought separately (the note says so).
// checked: the window every deal was verified in.
var DEALS = [
  { id: "TV-01", name: "Hisense U7 65\u2033 Mini-LED Google TV (65U7SG, 2026)", cat: "TVs", store: "Amazon", sale: 797.99, usual: 1497.99, verdict: "NEW LOW",
    evidence: "All-time low on Amazon; 90-day average $974.95.",
    sources: "dealnews, Gizmodo, Techlicious (CamelCamelCamel), PCGuide",
    link: "https://www.amazon.com/dp/B0GR9BLPJ8",
    note: "Google TV variant (65U7SG). The Fire TV variant is a different listing." },
  { id: "TV-02", name: "LG B6 OLED 55\u2033 (2026, OLED55B6EUA)", cat: "TVs", store: "Best Buy", sale: 699.99, usual: 1399.99, verdict: "GREAT DEAL",
    evidence: "Half price \u2014 Save $700, confirmed on Best Buy\u2019s own product page.",
    sources: "Best Buy product page, techresearchonline",
    link: "https://www.bestbuy.com/product/lg-55-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZ7PZ/sku/6680628" },
  { id: "TV-03", name: "Insignia F50 55\u2033 4K Fire TV (NS-55F501NA26)", cat: "TVs", store: "Amazon", sale: 169.99, usual: 349.99, verdict: "GREAT DEAL",
    evidence: "Ties its lowest price on Amazon.",
    sources: "dealnews, techresearchonline",
    link: "https://www.amazon.com/dp/B0F1BXQNR5" },
  { id: "TV-04", name: "Vizio 43\u2033 Mini-LED QLED 4K HDR Smart TV (VQM43C-10)", cat: "TVs", store: "Walmart", sale: 178.00, usual: 228.00, verdict: "GOOD DEAL",
    evidence: "Best price seen for this model; Walmart\u2019s own page shows Black Friday Deal $178.00 (was $228.00).",
    sources: "Walmart product page, dealnews",
    link: "https://www.walmart.com/ip/VIZIO-43-Mini-LED-Quantum-4K-QLED-HDR-Smart-TV-NEW-VQM43C-10/7768455574" },
  { id: "AU-01", name: "Sony WH-1000XM6", cat: "Headphones & Audio", store: "Amazon", sale: 348.00, usual: 459.99, verdict: "NEW LOW",
    evidence: "All-time low on Amazon.",
    sources: "CNN Underscored, Android Authority",
    link: "https://www.amazon.com/dp/B0FV4HFMSG",
    note: "Best Buy matches it at $348.00 \u2014 see the comparison below." },
  { id: "AU-02", name: "Apple AirPods Pro 3", cat: "Headphones & Audio", store: "Amazon", sale: 149.00, usual: 249.00, verdict: "NEW LOW",
    evidence: "Lowest price ever on Amazon.",
    sources: "CNN Underscored, Android Authority, MacRumors",
    link: "https://www.amazon.com/dp/B0FQFB8FMG",
    note: "Walmart also has $149.00; Best Buy is $169.99 \u2014 see the comparison below." },
  { id: "AU-03", name: "Beats Studio Buds+", cat: "Headphones & Audio", store: "Amazon", sale: 89.95, usual: 169.95, verdict: "NEW LOW",
    evidence: "Lowest yet on Amazon \u2014 $80 off.",
    sources: "Android Authority, CNN Underscored",
    link: "https://www.amazon.com/dp/B0BZK2Z2TC",
    note: "This link is the Transparent colour; other colours are the same $89.95." },
  { id: "AU-04", name: "Bose QuietComfort Headphones (2nd Gen, 2026)", cat: "Headphones & Audio", store: "Amazon", sale: 199.00, usual: 359.00, verdict: "NEW LOW",
    evidence: "All-time low \u2014 lowest price since launch (Aug 2026).",
    sources: "Notebookcheck, Android Headlines, CNN Underscored",
    link: "https://www.amazon.com/dp/B0GXW9C8QC",
    note: "$199 in Dewdrop Mint, Eucalyptus Green and Hazelnut Taupe; other colours $219. Not the QC Ultra 2nd Gen." },
  { id: "LP-01", name: "Apple MacBook Air 13\u2033 M5, 16GB/512GB", cat: "Laptops & Computing", store: "Amazon", sale: 999.00, usual: 1299.00, verdict: "GREAT DEAL",
    evidence: "$300 off; $999 in all four colourways; lowest since June 2026, only the 2nd time under $1,000.",
    sources: "9to5Mac, MacRumors",
    link: "https://www.amazon.com/dp/B0GR19X8DC",
    note: "Best Buy Midnight is also $999.00; other colours are $1,049.00 there \u2014 see the comparison below." },
  { id: "LP-02", name: "Dell XPS 13 (DX13260)", cat: "Laptops & Computing", store: "Dell", sale: 549.99, usual: 749.99, verdict: "GREAT DEAL",
    evidence: "Dell\u2019s own page: Black Friday Deal, \u201cLowest Price of the Year\u201d, Estimated Value $749.99.",
    sources: "Dell product page, techresearchonline",
    link: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260",
    note: "Dell\u2019s page showed mixed stock signals on 27 Nov \u2014 the price is confirmed, stock may vary." },
  { id: "LP-03", name: "Lenovo LOQ 15.6\u2033 Gaming Laptop, Ryzen 7 170, RTX 5050, 16GB/512GB (83VA001PUS)", cat: "Laptops & Computing", store: "Best Buy", sale: 1049.99, usual: 1499.99, verdict: "GOOD DEAL",
    evidence: "Sold by Best Buy, in stock at $1,049.99; was $1,499.99.",
    sources: "Best Buy product page, PCWorld",
    link: "https://www.bestbuy.com/product/lenovo-loq-15-6-2k-gaming-laptop-amd-ryzen-7-170-2025-16gb-memory-nvidia-geforce-rtx-5050-512-ssd-eclipse-black/JJGH3K2C7T" },
  { id: "LP-04", name: "Acer Aspire 14 AI (A14-52M-51S1, Ultra 5 226V, 16GB/512GB, touchscreen)", cat: "Laptops & Computing", store: "Amazon", sale: 649.99, usual: 849.99, verdict: "GOOD DEAL",
    evidence: "$200 off at Amazon; best bang for the buck under $800.",
    sources: "PCWorld, Digital Trends, laptopfinder.net",
    link: "https://www.amazon.com/dp/B0DWNLN3KP" },
  { id: "KT-01", name: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer (KSM97, Contour Silver)", cat: "Kitchen & Home", store: "Walmart", sale: 279.00, usual: 449.99, verdict: "GOOD DEAL",
    evidence: "Walmart\u2019s own page: $279.00, was $449.99, all colours.",
    sources: "Walmart product page, inksight",
    link: "https://www.walmart.com/ip/KitchenAid-Deluxe-Series-4-5-Quart-Tilt-Head-Stand-Mixer-with-Stainless-Bowl-Contour-Silver-KSM97CU/5152138331" },
  { id: "KT-02", name: "Dyson V9 Motorbar", cat: "Kitchen & Home", store: "Amazon", sale: 269.95, usual: 599.99, verdict: "GREAT DEAL",
    evidence: "55% off \u2014 $269.95 against a $599.99 list.",
    sources: "inksight, homestuffreviews",
    link: "https://www.amazon.com/dp/B0FCVM3PZN" },
  { id: "KT-03", name: "Ninja Flip Toaster Oven & Air Fryer (SP151, 8-in-1)", cat: "Kitchen & Home", store: "Amazon", sale: 140.00, usual: 249.99, verdict: "GREAT DEAL",
    evidence: "44% off \u2014 and cheaper than the $149.95 seen on 20 Nov.",
    sources: "inksight, homestuffreviews",
    link: "https://www.amazon.com/dp/B0D1CXL52G" },
  { id: "KT-04", name: "Keurig K-Duo Hot & Iced Gen 2 (72oz, 5000378536)", cat: "Kitchen & Home", store: "Amazon", sale: 130.00, usual: 219.99, verdict: "GOOD DEAL",
    evidence: "41% off.",
    sources: "inksight",
    link: "https://www.amazon.com/dp/B0D8LXRHQ8" },
  { id: "SH-01", name: "Ring Wired Doorbell 2K (2nd Gen, Speckled Gray)", cat: "Smart Home", store: "Amazon", sale: 39.99, usual: 79.99, verdict: "NEW LOW",
    evidence: "Lowest price ever on Amazon; Ring\u2019s own Black Friday blog: $39.99 (was $79.99), sale through 30 Nov.",
    sources: "blog.ring.com, dansdeals, Abt, Lenovo",
    link: "https://www.amazon.com/dp/B0FJJ66YZ1" },
  { id: "SH-02", name: "Google Nest Thermostat (2020)", cat: "Smart Home", store: "Google Store", sale: 89.99, usual: 129.99, verdict: "GOOD DEAL",
    evidence: "Google\u2019s own Black Friday sale, 19 Nov\u20132 Dec: save $40, $129.99 to $89.99.",
    sources: "9to5Google (from Google\u2019s official preview), Google Store",
    link: "https://store.google.com/product/nest_thermostat?hl=en-US" },
  { id: "SH-03", name: "Amazon Echo Dot (2026 release, Glacier White)", cat: "Smart Home", store: "Amazon", sale: 49.99, usual: 99.99, verdict: "GREAT DEAL",
    evidence: "Half price \u2014 Amazon confirmed $99.99 as its launch price (Oct 2026); now $49.99.",
    sources: "macobserver, homeautomationweekly, Cord Cutters News",
    link: "https://www.amazon.com/dp/B0GFQH35ZY" },
  { id: "GM-01", name: "Nintendo Switch 2 + Mario Kart World Bundle (official bundle)", cat: "Gaming", store: "Amazon", sale: 499.99, usual: 529.98, verdict: "ROUTINE SALE",
    evidence: "No price cut \u2014 the bundle lists at $499.99. It saves $29.99 against buying the console ($449.99) and the game ($79.99) separately, and includes 3 months online.",
    sources: "Polygon, Amazon bundle listing",
    link: "https://www.amazon.com/dp/B0FC5FJZ9Z",
    note: "Bundle price, not a price cut: the $529.98 \u201cusual\u201d price is the cost of the console + game bought separately, not a list price." },
  { id: "GM-02", name: "PlayStation DualSense Wireless Controller \u2013 Midnight Black (CFI-ZCT2W)", cat: "Gaming", store: "Amazon", sale: 54.00, usual: 74.99, verdict: "GREAT DEAL",
    evidence: "Lowest price ever on Amazon; Sony\u2019s official Black Friday promo (through 7 Dec): standard colours $54, was $74.",
    sources: "Kotaku, Gizmodo, Polygon, GameRant",
    link: "https://www.amazon.com/dp/B0FY6Y9WZT" },
  { id: "GM-03", name: "Resident Evil Requiem (PS5, Standard Edition)", cat: "Gaming", store: "Walmart", sale: 30.00, usual: 69.00, verdict: "GREAT DEAL",
    evidence: "Walmart Black Friday Deal: now $30.00, was $69.00. The game (Feb 2026) holds 4.8 stars.",
    sources: "Walmart product page, Polygon",
    link: "https://www.walmart.com/ip/Resident-Evil-Requiem-PlayStation-5/18359918125" }
];

// Cross-store comparisons: the same product, checked at two or three stores
// on the same dates, so a shopper can see whether a "deal" is store-only.
var COMPARISONS = [
  { id: "G1", product: "Sony WH-1000XM6",
    rows: [
      { store: "Amazon", price: 348.00, link: "https://www.amazon.com/dp/B0FV4HFMSG" },
      { store: "Best Buy", price: 348.00, detail: "Black, sold by Best Buy", link: "https://www.bestbuy.com/product/sony-wh-1000xm6-best-wireless-noise-cancelling-headphones-black/J7XSRH5RCF/sku/6620467" }
    ],
    takeaway: "Same price at both stores \u2014 the $348 deal is matched, not an Amazon-only mirage." },
  { id: "G2", product: "Apple AirPods Pro 3",
    rows: [
      { store: "Amazon", price: 149.00, link: "https://www.amazon.com/dp/B0FQFB8FMG" },
      { store: "Walmart", price: 149.00, link: "https://www.walmart.com/ip/AirPods-nbsp-Pro-nbsp-3/17835006350" },
      { store: "Best Buy", price: 169.99, link: "https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F/sku/6376563" }
    ],
    takeaway: "Amazon and Walmart tie at $149; Best Buy is $21 higher.",
    note: "Best Buy\u2019s price moved between $149.99 and $179.99 across checks 24\u201327 Nov 2026 \u2014 check at checkout." },
  { id: "G3", product: "Apple MacBook Air 13\u2033 M5 (16GB/512GB)",
    rows: [
      { store: "Amazon", price: 999.00, detail: "all four colours", link: "https://www.amazon.com/dp/B0GR19X8DC" },
      { store: "Best Buy", price: 999.00, detail: "Midnight (MDHE4LL/A)", link: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846" },
      { store: "Best Buy", price: 1049.00, detail: "Sky Blue / Starlight", link: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-sky-blue/JJGCQLK8RP/sku/6455385" }
    ],
    takeaway: "Midnight is $999 at both stores. Want another colour? Amazon holds $999; Best Buy charges $1,049." }
];

var CATEGORIES = ["TVs", "Headphones & Audio", "Laptops & Computing", "Kitchen & Home", "Smart Home", "Gaming"];
var STORES = ["Amazon", "Best Buy", "Walmart", "Dell", "Google Store"];
