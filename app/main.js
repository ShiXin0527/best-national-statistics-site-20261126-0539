/* NationLens app: hash router, overview, country pages, rankings, compare, sources. */
const view = document.getElementById("view");
const COLORS = ["#0e7a6d", "#c96a1e", "#2f5d8a", "#7a4a8a", "#8a6d1f", "#a03a3a", "#3a7a3a", "#5a5a5a"];
const fmtInt = (v) => v.toLocaleString("en-US");
const shortName = (n) => n === "United States" ? "USA" : n === "United Kingdom" ? "UK" : n.split(" ")[0];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function kpiCard(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}
function countryLink(c) {
  return `<a class="country-card" href="#/country/${c.code}">
    <strong>${c.name}</strong><span>${c.region}</span>
    <span class="cc-num">${fmtInt(c.pop)}M people · $${fmtInt(c.gdp)}B GDP</span></a>`;
}

function renderHome() {
  const totalPop = COUNTRIES.reduce((a, c) => a + c.pop, 0);
  const totalGdp = COUNTRIES.reduce((a, c) => a + c.gdp, 0);
  const biggest = COUNTRIES.slice().sort((a, b) => b.pop - a.pop)[0];
  const richest = COUNTRIES.slice().sort((a, b) => b.gdpCap - a.gdpCap)[0];
  const longest = COUNTRIES.slice().sort((a, b) => b.life - a.life)[0];
  view.innerHTML = `
  <section class="hero"><h1>Eight countries, in numbers.</h1>
    <p>Population, economy, jobs, prices and health — 2024 figures with sources, side by side.
    Pick a country to explore it, or compare them all.</p>
    <div class="hero-actions"><a class="btn" href="#/rankings">See the rankings</a>
    <a class="btn ghost" href="#/compare">Compare countries</a></div></section>
  <section class="kpis">
    ${kpiCard("Countries covered", "8", "4 regions, 2024 data")}
    ${kpiCard("People in these 8", fmtInt(totalPop) + "M", "about 46% of the world")}
    ${kpiCard("Combined GDP", "$" + fmtInt(totalGdp) + "B", "2024, current USD")}
    ${kpiCard("Most populous", biggest.name, fmtInt(biggest.pop) + "M people")}
    ${kpiCard("Highest GDP per capita", richest.name, "$" + fmtInt(richest.gdpCap))}
    ${kpiCard("Longest life expectancy", longest.name, longest.life.toFixed(1) + " years")}
  </section>
  <section class="panel"><h2>GDP by country, 2024 (USD billions)</h2>
    <canvas id="gdpChart" role="img" aria-label="Bar chart of GDP by country"></canvas>
    <p class="caption">United States $29,178B leads; China $18,532B is second. Source: World Bank WDI 2024.</p></section>
  <section class="panel"><h2>Browse countries</h2>
    <div class="search-row"><input id="homeSearch" type="search" placeholder="Filter countries by name or region…" aria-label="Filter countries">
    <span id="homeCount">${COUNTRIES.length} countries</span></div>
    <div class="grid" id="countryGrid">${COUNTRIES.map(countryLink).join("")}</div></section>`;
  drawBarChart(document.getElementById("gdpChart"),
    COUNTRIES.map((c) => shortName(c.name)),
    COUNTRIES.map((c) => c.gdp), { colors: COLORS, height: 250 });
  const input = document.getElementById("homeSearch");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const list = COUNTRIES.filter((c) => (c.name + " " + c.region).toLowerCase().includes(q));
    document.getElementById("countryGrid").innerHTML = list.length
      ? list.map(countryLink).join("")
      : `<p class="empty">No country matches “${esc(input.value)}”. Try “Europe” or “Japan”.</p>`;
    document.getElementById("homeCount").textContent = list.length + " countries";
  });
}

function renderCountry(code) {
  const c = COUNTRIES.find((x) => x.code === code);
  if (!c) { view.innerHTML = `<section class="panel"><h2>Country not found</h2><p>That code is not in this explorer. <a href="#/">Back to overview</a>.</p></section>`; return; }
  const others = COUNTRIES.filter((x) => x.code !== code).slice(0, 3);
  view.innerHTML = `
  <section class="hero small"><p class="crumb"><a href="#/">Overview</a> / ${c.name}</p>
    <h1>${c.name}</h1><p>${c.note}</p></section>
  <section class="kpis">
    ${kpiCard("Population", fmtInt(c.pop) + "M", "2024, UN WPP")}
    ${kpiCard("GDP", "$" + fmtInt(c.gdp) + "B", "2024, World Bank")}
    ${kpiCard("GDP per capita", "$" + fmtInt(c.gdpCap), "2024, current USD")}
    ${kpiCard("Unemployment", c.unemp.toFixed(1) + "%", "2024, modelled ILO")}
    ${kpiCard("Inflation", c.infl.toFixed(1) + "%", "2024, consumer prices")}
    ${kpiCard("Life expectancy", c.life.toFixed(1) + " years", "2024, UN WPP")}
    ${kpiCard("Median age", c.medianAge.toFixed(1) + " years", "2024, UN WPP")}
    ${kpiCard("Urban population", c.urban.toFixed(1) + "%", "2024, World Bank")}
  </section>
  <section class="panel"><h2>Population, 2019–2024 (millions)</h2>
    <canvas id="popChart" role="img" aria-label="Line chart of population 2019 to 2024"></canvas>
    <p class="caption">${c.name} grew from ${fmtInt(c.popSeries[0])}M in 2019 to ${fmtInt(c.popSeries[5])}M in 2024. Source: UN World Population Prospects 2024.</p></section>
  <section class="panel"><h2>How ${c.name} compares</h2>
    <table class="tbl"><thead><tr><th>Indicator</th><th>${c.name}</th><th>Highest of the 8</th><th>Lowest of the 8</th></tr></thead><tbody>
    ${INDICATORS.map((ind) => {
      const vals = COUNTRIES.map((x) => x[ind.key]);
      const hi = COUNTRIES[vals.indexOf(Math.max.apply(null, vals))];
      const lo = COUNTRIES[vals.indexOf(Math.min.apply(null, vals))];
      return `<tr><td>${ind.label}</td><td><strong>${ind.fmt(c[ind.key])}</strong></td><td>${hi.name} — ${ind.fmt(hi[ind.key])}</td><td>${lo.name} — ${ind.fmt(lo[ind.key])}</td></tr>`;
    }).join("")}</tbody></table></section>
  <section class="panel"><h2>Keep exploring</h2><div class="grid">${others.map(countryLink).join("")}</div>
    <p><a class="btn" href="#/compare">Compare ${c.name} with others</a></p></section>`;
  drawLineChart(document.getElementById("popChart"), YEARS, c.popSeries, { color: "#0e7a6d", height: 240 });
}

function renderRankings() {
  view.innerHTML = `
  <section class="hero small"><h1>Rankings</h1>
    <p>All eight countries, every indicator. Click a column heading to sort; use the filter to narrow the list.</p></section>
  <section class="panel"><div class="search-row">
    <input id="rankSearch" type="search" placeholder="Filter by country…" aria-label="Filter rankings">
    <label>Sort by <select id="rankKey">${INDICATORS.map((i) => `<option value="${i.key}">${i.label}</option>`).join("")}</select></label>
    <button class="btn small" id="rankDir" type="button">Highest first</button></div>
    <div id="rankTable"></div>
    <p class="caption">Figures are 2024 approximations. Sources: World Bank WDI 2024; UN World Population Prospects 2024.</p></section>`;
  let key = "gdp", desc = true, q = "";
  const draw = () => {
    const list = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q))
      .sort((a, b) => desc ? b[key] - a[key] : a[key] - b[key]);
    const ind = INDICATORS.find((i) => i.key === key);
    document.getElementById("rankTable").innerHTML = list.length ? `
    <table class="tbl"><thead><tr><th>#</th><th>Country</th><th>${ind.label}</th><th>Region</th></tr></thead><tbody>
    ${list.map((c, i) => `<tr><td>${i + 1}</td><td><a href="#/country/${c.code}">${c.name}</a></td><td><strong>${ind.fmt(c[key])}</strong></td><td>${c.region}</td></tr>`).join("")}
    </tbody></table>` : `<p class="empty">No country matches that filter.</p>`;
  };
  document.getElementById("rankKey").addEventListener("change", (e) => { key = e.target.value; draw(); });
  document.getElementById("rankDir").addEventListener("click", (e) => { desc = !desc; e.target.textContent = desc ? "Highest first" : "Lowest first"; draw(); });
  document.getElementById("rankSearch").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw();
}

function renderCompare() {
  view.innerHTML = `
  <section class="hero small"><h1>Compare countries</h1>
    <p>Tick two or three countries, pick an indicator, and see them side by side.</p></section>
  <section class="panel"><fieldset class="pick"><legend>Choose countries (2–3)</legend>
    ${COUNTRIES.map((c, i) => `<label><input type="checkbox" class="cmp-check" value="${c.code}" ${i < 2 ? "checked" : ""}> ${c.name}</label>`).join("")}
    </fieldset>
    <label>Indicator <select id="cmpKey">${INDICATORS.map((i) => `<option value="${i.key}">${i.label}</option>`).join("")}</select></label>
    <p id="cmpMsg" class="caption"></p>
    <canvas id="cmpChart" role="img" aria-label="Comparison bar chart"></canvas>
    <div id="cmpTable"></div></section>`;
  const draw = () => {
    const sel = Array.from(document.querySelectorAll(".cmp-check:checked")).map((x) => x.value);
    const key = document.getElementById("cmpKey").value;
    const ind = INDICATORS.find((i) => i.key === key);
    const msg = document.getElementById("cmpMsg");
    const chosen = sel.map((code) => COUNTRIES.find((c) => c.code === code));
    if (sel.length < 2) { msg.textContent = "Pick at least two countries to compare."; }
    else if (sel.length > 3) { msg.textContent = "Three at most — untick one to compare."; }
    else { msg.textContent = `Comparing ${chosen.map((c) => c.name).join(", ")} — ${ind.label}, 2024.`; }
    const show = chosen.slice(0, 3);
    drawBarChart(document.getElementById("cmpChart"), show.map((c) => shortName(c.name)),
      show.map((c) => c[key]), { colors: COLORS, height: 230, format: (v) => ind.fmt(v) });
    document.getElementById("cmpTable").innerHTML = show.length ? `
    <table class="tbl"><thead><tr><th>Indicator</th>${show.map((c) => `<th><a href="#/country/${c.code}">${c.name}</a></th>`).join("")}</tr></thead><tbody>
    ${INDICATORS.map((i) => `<tr><td>${i.label}</td>${show.map((c) => `<td>${i.fmt(c[i.key])}</td>`).join("")}</tr>`).join("")}
    </tbody></table>` : "";
  };
  document.querySelectorAll(".cmp-check").forEach((x) => x.addEventListener("change", draw));
  document.getElementById("cmpKey").addEventListener("change", draw);
  draw();
}

function renderAbout() {
  view.innerHTML = `
  <section class="hero small"><h1>Sources &amp; methods</h1>
    <p>What NationLens shows, where it comes from, and what it does not claim.</p></section>
  <section class="panel"><h2>Sources</h2><ul class="sources">
    ${SOURCES.map((s) => `<li>${s}</li>`).join("")}</ul>
    <h2>Methods</h2><ul class="sources">
    <li>All figures are 2024 unless labelled otherwise; population series run 2019–2024.</li>
    <li>Values are rounded for browsing. For policy or research, check the official release.</li>
    <li>The site is eight countries chosen for contrast across regions and income levels.</li></ul>
    <h2>What this site is</h2>
    <p>An original explorer built from public statistics. It copies no other statistics site's
    brand, text or images, and it runs entirely from these files — no network request, no account, no tracking.</p>
    <p><a class="btn" href="#/">Back to overview</a></p></section>`;
}

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page, arg] = hash.split("/");
  document.querySelectorAll("[data-nav]").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === (page || "home")));
  if (page === "country") renderCountry(arg);
  else if (page === "rankings") renderRankings();
  else if (page === "compare") renderCompare();
  else if (page === "about") renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}
document.getElementById("topSearch").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const q = e.target.value.trim().toLowerCase();
  const hit = COUNTRIES.find((c) => c.name.toLowerCase().includes(q));
  if (hit) { location.hash = "#/country/" + hit.code; e.target.value = ""; }
});
window.addEventListener("hashchange", route);
route();
