// Deal data for the Black Friday deal finder.
// Every price below was read by the builder on 27 Nov 2026 (checked 15:35 WIB /
// 08:35 UTC) from a deals source that names the store. The `source` field is the
// page where the price was read; `url` is the store's own search page for the
// product, so the link always opens the product at that store. `signal` is the
// honest verdict: new-low, strong, routine or inflated, with the evidence in
// `evidence`. Nothing here is invented: a deal with no stated sale price and no
// stated usual price in its source is not in this file.

export const CHECKED_AT = "27 Nov 2026, 15:35 WIB (08:35 UTC)";

export const SOURCES = {
  tradingview:
    "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/",
  trendthread: "https://trendthread.space/black-friday-deals-diary-2026.html",
  cnnMain:
    "https://www.cnn.com/cnn-underscored/deals/best-black-friday-deals-2026-11-27?cid=external-feeds_iluminar_meta",
  cnnAmazon:
    "https://www.cnn.com/cnn-underscored/deals/amazon-black-friday-2026-11-25?cid=external-feeds_iluminar_meta",
  dansdeals:
    "https://www.dansdeals.com/shopping-deals/walmart/black-friday-is-here-shop-new-walmart-deals-on-apple-watch-beats-tvs-ninja-lego-and-more/",
  thatshoppingchick: "https://thatshoppingchick.com/best-black-friday-deals-2026/",
};

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.0,
    usual: 249.0,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    source: SOURCES.cnnAmazon,
    sourceName: "CNN Underscored, Amazon Black Friday",
    signal: "new-low",
    evidence:
      "CNN: new all-time low, the only time below $169. TrendThread: best price ever, down from $169 overnight.",
  },
  {
    id: "airpods-pro-3-target",
    product: "Apple AirPods Pro 3",
    store: "Target",
    category: "Audio",
    sale: 149.99,
    usual: 249.99,
    url: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence: "Target lists $149.99, $100 off list, matching Amazon's all-time low.",
  },
  {
    id: "airpods-pro-3-bestbuy",
    product: "Apple AirPods Pro 3",
    store: "Best Buy",
    category: "Audio",
    sale: 180.0,
    usual: 249.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3",
    source: SOURCES.trendthread,
    sourceName: "TrendThread Black Friday diary, 27 Nov 2026",
    signal: "strong",
    evidence:
      "Best Buy asks $180 while Amazon and Target ask $149. Same earbuds, $30 more: buy at Amazon instead.",
  },
  {
    id: "beats-studio-pro-walmart",
    product: "Beats Studio Pro wireless headphones",
    store: "Walmart",
    category: "Audio",
    sale: 99.0,
    usual: 299.0,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence: "$200 off list, 67% down. The deepest percentage cut in this finder.",
  },
  {
    id: "beats-solo-4-target",
    product: "Beats Solo 4 wireless headphones",
    store: "Target",
    category: "Audio",
    sale: 79.99,
    usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "60% off list at Target, the cheapest Solo 4 in this finder.",
  },
  {
    id: "beats-solo-4-walmart",
    product: "Beats Solo 4 wireless headphones",
    store: "Walmart",
    category: "Audio",
    sale: 99.95,
    usual: 199.99,
    url: "https://www.walmart.com/search?q=Beats+Solo+4",
    source: SOURCES.dansdeals,
    sourceName: "DansDeals, Walmart Black Friday, 27 Nov 2026",
    signal: "strong",
    evidence:
      "Same headphones as Target's $79.99, so $20 more here. Still half price.",
  },
  {
    id: "bose-qc-target",
    product: "Bose QuietComfort headphones",
    store: "Target",
    category: "Audio",
    sale: 169.99,
    usual: 359.99,
    url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "53% off list, $190 saved on Bose's main noise-cancelling line.",
  },
  {
    id: "sony-xm5-bestbuy",
    product: "Sony WH-1000XM5 noise-cancelling headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.0,
    usual: 398.0,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence:
      "$229 off list. A repeat of the usual XM5 sale floor, not a new low, but a real one.",
  },
  {
    id: "macbook-air-13-bestbuy",
    product: "Apple MacBook Air 13-inch",
    store: "Best Buy",
    category: "Laptops",
    sale: 1049.0,
    usual: 1299.0,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "$250 off list on the 13-inch Air.",
  },
  {
    id: "macbook-neo-amazon",
    product: "Apple MacBook Neo",
    store: "Amazon",
    category: "Laptops",
    sale: 599.99,
    usual: 698.99,
    url: "https://www.amazon.com/s?k=Apple+MacBook+Neo",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "routine",
    evidence:
      "Only $99 off, 14%. A modest cut on Apple's budget laptop: fine if you need one now, not a bargain to chase.",
  },
  {
    id: "hp-omnibook-5-bestbuy",
    product: "HP OmniBook 5 14-inch OLED touchscreen laptop",
    store: "Best Buy",
    category: "Laptops",
    sale: 449.99,
    usual: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence:
      "$350 off. An OLED touchscreen laptop under $450 is the cheapest way into a good screen this Black Friday.",
  },
  {
    id: "legion-pro-7i-bh",
    product: "Lenovo Legion Pro 7i gaming laptop",
    store: "B&H Photo",
    category: "Laptops",
    sale: 3999.99,
    usual: 5299.99,
    url: "https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "$1,300 off list, the biggest dollar saving in this finder.",
  },
  {
    id: "samsung-9100-pro-amazon",
    product: "Samsung 9100 Pro 2TB SSD",
    store: "Amazon",
    category: "Laptops",
    sale: 349.99,
    usual: 679.97,
    url: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence: "Nearly half price, 49% off a 2TB flagship drive.",
  },
  {
    id: "gigabyte-z890-newegg",
    product: "Gigabyte Z890 Aorus Master motherboard",
    store: "Newegg",
    category: "Laptops",
    sale: 289.99,
    usual: 499.99,
    url: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "42% off list on a high-end board.",
  },
  {
    id: "hisense-65-walmart",
    product: "Hisense 65-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    sale: 228.0,
    usual: 398.0,
    url: "https://www.walmart.com/search?q=Hisense+65+inch+4K+Roku+TV",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "43% off a 65-inch 4K TV for $228.",
  },
  {
    id: "tcl-65-bestbuy",
    product: "TCL 65-inch S4CF 4K Fire TV",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99,
    usual: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+4K+Fire+TV",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence:
      "$240 off, 51% down. The cheapest big-screen TV per inch in this finder.",
  },
  {
    id: "switch2-bundle-amazon",
    product: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Amazon",
    category: "Gaming",
    sale: 499.0,
    usual: 549.99,
    url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: SOURCES.cnnMain,
    sourceName: "CNN Underscored, best Black Friday deals, 27 Nov 2026",
    signal: "routine",
    evidence:
      "Only $51 off, 9%. CNN: the best bundle value, but the discount itself is small. The game in the box is the value.",
  },
  {
    id: "switch2-bundle-target",
    product: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Target",
    category: "Gaming",
    sale: 499.99,
    usual: 549.99,
    url: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "routine",
    evidence: "Same bundle, $1 more than Amazon. A routine cut either way.",
  },
  {
    id: "nba-2k27-target",
    product: "NBA 2K27 (PlayStation 5)",
    store: "Target",
    category: "Gaming",
    sale: 29.99,
    usual: 67.99,
    url: "https://www.target.com/s?searchTerm=NBA+2K27+PS5",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "56% off a current sports title.",
  },
  {
    id: "watch-series-12-amazon",
    product: "Apple Watch Series 12",
    store: "Amazon",
    category: "Wearables",
    sale: 299.0,
    usual: 399.0,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    source: SOURCES.cnnAmazon,
    sourceName: "CNN Underscored, Amazon Black Friday",
    signal: "new-low",
    evidence:
      "CNN: best price to date, $30 under the previous cut, with $100 off list.",
  },
  {
    id: "watch-series-12-walmart",
    product: "Apple Watch Series 12 GPS 42mm",
    store: "Walmart",
    category: "Wearables",
    sale: 299.0,
    usual: 399.0,
    url: "https://www.walmart.com/search?q=Apple+Watch+Series+12",
    source: SOURCES.dansdeals,
    sourceName: "DansDeals, Walmart Black Friday, 27 Nov 2026",
    signal: "new-low",
    evidence: "Same $299 as Amazon. Two stores, one price: no need to hunt.",
  },
  {
    id: "airtag-2-amazon",
    product: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Wearables",
    sale: 18.0,
    usual: 29.0,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    source: SOURCES.cnnMain,
    sourceName: "CNN Underscored, best Black Friday deals, 27 Nov 2026",
    signal: "new-low",
    evidence: "CNN: a new all-time low, $11 off the tracker.",
  },
  {
    id: "ipad-mini-amazon",
    product: "Apple iPad mini (A17 Pro)",
    store: "Amazon",
    category: "Tablets",
    sale: 599.0,
    usual: 699.0,
    url: "https://www.amazon.com/s?k=Apple+iPad+mini+A17+Pro",
    source: SOURCES.trendthread,
    sourceName: "TrendThread Black Friday diary, 27 Nov 2026",
    signal: "routine",
    evidence:
      "Only $100 off, 14%. A real cut, but iPad mini discounts this size show up often.",
  },
  {
    id: "kindle-paperwhite-target",
    product: "Amazon Kindle Paperwhite",
    store: "Target",
    category: "E-readers",
    sale: 129.99,
    usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
    source: SOURCES.tradingview,
    sourceName: "TradingView / Benzinga, 27 Nov 2026",
    signal: "strong",
    evidence: "$70 off, 35% down on the Paperwhite.",
  },
  {
    id: "dyson-v9-amazon",
    product: "Dyson V9 Motorbar cordless stick vacuum",
    store: "Amazon",
    category: "Home",
    sale: 270.0,
    usual: 599.99,
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    source: SOURCES.cnnAmazon,
    sourceName: "CNN Underscored, Amazon Black Friday",
    signal: "new-low",
    evidence:
      "CNN: 55% off, matching the lowest price ever, only the second time this year.",
  },
  {
    id: "dyson-v12-walmart",
    product: "Dyson V12 Detect Slim cordless vacuum",
    store: "Walmart",
    category: "Home",
    sale: 429.99,
    usual: 729.99,
    url: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim",
    source: SOURCES.dansdeals,
    sourceName: "DansDeals, Walmart Black Friday, 27 Nov 2026",
    signal: "strong",
    evidence: "$300 off list, 41% down.",
  },
  {
    id: "dyson-v10-walmart",
    product: "Dyson V10 Animal+ cordless vacuum (Restored)",
    store: "Walmart",
    category: "Home",
    sale: 199.99,
    usual: 349.99,
    url: "https://www.walmart.com/search?q=Dyson+V10+Animal",
    source: SOURCES.dansdeals,
    sourceName: "DansDeals, Walmart Black Friday, 27 Nov 2026",
    signal: "strong",
    evidence:
      "43% off, but note the condition: this is a restored unit, not new. Priced for it.",
  },
  {
    id: "shark-turboblade-amazon",
    product: "Shark TurboBlade Cool + Heat fan",
    store: "Amazon",
    category: "Home",
    sale: 200.0,
    usual: 400.0,
    url: "https://www.amazon.com/s?k=Shark+TurboBlade",
    source: SOURCES.cnnMain,
    sourceName: "CNN Underscored, best Black Friday deals, 27 Nov 2026",
    signal: "new-low",
    evidence:
      "CNN: 50% off, the year's best price, $80 under the previous markdown. Same $200 at Shark, $210 at Best Buy.",
  },
];

// Discount percentage, rounded to a whole number, from the two prices.
export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

// Dollars saved.
export function saved(deal) {
  return deal.usual - deal.sale;
}

// Deal score out of 100: the discount percentage does most of the work, and
// the honesty signal adds a bonus for a true low. A 40%-off new low scores
// 70 (Buy now); a routine 9%-off sale scores about 21 (Wait).
export function dealScore(deal) {
  const pct = discountPct(deal);
  const bonus = { "new-low": 30, strong: 15, routine: 12, inflated: -15 }[deal.signal] ?? 0;
  return Math.min(100, Math.round(pct + bonus));
}

export function verdictFor(deal) {
  const score = dealScore(deal);
  if (score >= 65) return "Buy now";
  if (score >= 45) return "Good deal";
  if (score >= 30) return "Fair";
  return "Wait";
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
  inflated: "Inflated",
};

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))];
export const STORES = [...new Set(DEALS.map((d) => d.store))];
