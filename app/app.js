// DealHound's finder logic: one data file, three ways to look at it.
// State lives in the URL (?view, ?q, ?cat, ?store, ?min, ?sort) so any filtered
// view is a link you can share or screenshot. Nothing is fetched: the deals
// are the DEALS array in data.js, and every control below only filters,
// sorts or re-lays-out that same list.

import {
  DEALS,
  CHECKED_AT,
  CATEGORIES,
  STORES,
  discountPct,
  saved,
  dealScore,
  verdictFor,
  money,
  SIGNAL_LABEL,
} from "./data.js";

const VIEWS = ["table", "cards", "ranked"];
const SORTS = {
  score: "Best score first",
  discount: "Biggest discount first",
  savings: "Most dollars saved",
  priceAsc: "Lowest sale price first",
  priceDesc: "Highest sale price first",
};

function readState() {
  const p = new URLSearchParams(location.search);
  const view = VIEWS.includes(p.get("view")) ? p.get("view") : "cards";
  return {
    view,
    q: (p.get("q") || "").trim().toLowerCase(),
    cat: p.get("cat") || "all",
    store: p.get("store") || "all",
    min: Number(p.get("min") || 0),
    sort: SORTS[p.get("sort")] ? p.get("sort") : "score",
  };
}

function applyFilters(state) {
  let list = DEALS.filter((d) => {
    if (state.cat !== "all" && d.category !== state.cat) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountPct(d) < state.min) return false;
    if (state.q) {
      const hay = (d.product + " " + d.store + " " + d.category).toLowerCase();
      if (!state.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a),
    discount: (a, b) => discountPct(b) - discountPct(a),
    savings: (a, b) => saved(b) - saved(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
  }[state.sort];
  return [...list].sort(by);
}

// Products sold at more than one store, for the cross-store strip.
function crossStoreGroups() {
  const byProduct = new Map();
  for (const d of DEALS) {
    if (!byProduct.has(d.product)) byProduct.set(d.product, []);
    byProduct.get(d.product).push(d);
  }
  return [...byProduct.values()].filter((g) => g.length > 1);
}

function signalChip(d) {
  return `<span class="sig sig-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>`;
}

function dealLink(d) {
  return `<a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>`;
}

function renderTable(list, host) {
  const rows = list
    .map(
      (d, i) => `<tr>
        <td class="rank">${i + 1}</td>
        <td class="prod"><strong>${d.product}</strong><span class="sub">${d.category}</span></td>
        <td>${d.store}</td>
        <td class="price">${money(d.sale)}</td>
        <td class="was">${money(d.usual)}</td>
        <td class="pct">-${discountPct(d)}%</td>
        <td>${signalChip(d)}<span class="ev">${d.evidence}</span></td>
        <td>${dealLink(d)}<span class="checked">Checked ${CHECKED_AT}</span></td>
      </tr>`,
    )
    .join("");
  host.innerHTML = `<table class="deal-table">
    <thead><tr><th>#</th><th>Product</th><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>Is it really a deal?</th><th>Link</th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}

function renderCards(list, host) {
  host.innerHTML = `<div class="card-grid">${list
    .map(
      (d) => `<article class="card">
        <div class="badge">-${discountPct(d)}%</div>
        <p class="cat">${d.category} &middot; ${d.store}</p>
        <h3>${d.product}</h3>
        <p class="prices"><span class="sale">${money(d.sale)}</span> <s>${money(d.usual)}</s>
          <span class="save">save ${money(saved(d))}</span></p>
        <p>${signalChip(d)} <span class="score">Score ${dealScore(d)}/100 &middot; ${verdictFor(d)}</span></p>
        <p class="ev">${d.evidence}</p>
        ${dealLink(d)}
        <p class="checked">Checked ${CHECKED_AT} &middot; <a href="${d.source}" target="_blank" rel="noopener">price source</a></p>
      </article>`,
    )
    .join("")}</div>`;
}

function renderRanked(list, host) {
  host.innerHTML = `<ol class="ranked">${list
    .map(
      (d, i) => `<li class="rank-row">
        <div class="rank-num">${i + 1}</div>
        <div class="rank-main">
          <h3>${d.product} <span class="store-tag">${d.store}</span></h3>
          <p class="prices"><span class="sale">${money(d.sale)}</span> <s>${money(d.usual)}</s>
            <span class="pct">-${discountPct(d)}%</span> <span class="save">save ${money(saved(d))}</span></p>
          <p class="verdict"><strong>${verdictFor(d)}</strong> &middot; score ${dealScore(d)}/100
            <span class="bar"><span style="width:${dealScore(d)}%"></span></span></p>
          <p>${signalChip(d)} <span class="ev">${d.evidence}</span></p>
          ${dealLink(d)}
          <p class="checked">Checked ${CHECKED_AT} &middot; <a href="${d.source}" target="_blank" rel="noopener">price source</a></p>
        </div>
      </li>`,
    )
    .join("")}</ol>`;
}

function renderCompare(host) {
  const groups = crossStoreGroups();
  host.innerHTML = `<section class="compare"><h2>Same product, different store</h2>
    <p>Four products in this finder are sold at more than one store. The cheapest row wins.</p>
    ${groups
      .map((g) => {
        const best = Math.min(...g.map((d) => d.sale));
        return `<div class="cmp-group"><h3>${g[0].product}</h3><ul>${g
          .map(
            (d) =>
              `<li class="${d.sale === best ? "best" : ""}"><strong>${d.store}</strong> ${money(d.sale)}
               ${d.sale === best ? "<span class='best-tag'>cheapest</span>" : ""} <span class="was">${money(d.usual)} list</span></li>`,
          )
          .join("")}</ul></div>`;
      })
      .join("")}</section>`;
}

function fillSelect(id, options, current) {
  const el = document.getElementById(id);
  el.innerHTML = options
    .map(([v, label]) => `<option value="${v}"${v === current ? " selected" : ""}>${label}</option>`)
    .join("");
}

function setViewButtons(state) {
  document.querySelectorAll("[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === state.view);
    b.href = "?" + new URLSearchParams({ ...Object.fromEntries(new URLSearchParams(location.search)), view: b.dataset.view }).toString();
  });
}

function render() {
  const state = readState();
  const list = applyFilters(state);
  const host = document.getElementById("results");
  document.getElementById("count").textContent =
    `${list.length} of ${DEALS.length} deals`;
  document.getElementById("checked").textContent = "Prices checked " + CHECKED_AT;
  document.getElementById("total-saved").textContent =
    "Total savings across all deals: " + money(DEALS.reduce((s, d) => s + saved(d), 0));
  ({ table: renderTable, cards: renderCards, ranked: renderRanked })[state.view](list, host);
  renderCompare(document.getElementById("compare"));
  fillSelect("cat", [["all", "All categories"], ...CATEGORIES.map((c) => [c, c])], state.cat);
  fillSelect("store", [["all", "All stores"], ...STORES.map((s) => [s, s])], state.store);
  fillSelect("min", [[0, "Any discount"], [20, "20% off or more"], [30, "30% off or more"], [40, "40% off or more"], [50, "50% off or more"]], state.min);
  fillSelect("sort", Object.entries(SORTS), state.sort);
  document.getElementById("q").value = state.q;
  setViewButtons(state);
}

// Controls rewrite the URL, which re-renders through the same path.
function bindControls() {
  const go = () => {
    const p = new URLSearchParams(location.search);
    p.set("q", document.getElementById("q").value);
    p.set("cat", document.getElementById("cat").value);
    p.set("store", document.getElementById("store").value);
    p.set("min", document.getElementById("min").value);
    p.set("sort", document.getElementById("sort").value);
    history.replaceState(null, "", "?" + p.toString());
    render();
  };
  ["q", "cat", "store", "min", "sort"].forEach((id) =>
    document.getElementById(id).addEventListener("input", go),
  );
  document.getElementById("clear").addEventListener("click", () => {
    history.replaceState(null, "", "?view=" + readState().view);
    render();
  });
}

render();
bindControls();
