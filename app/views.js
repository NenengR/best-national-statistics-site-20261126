// Valdoria Statistics — one render function per section. The router in
// main.js calls the function for the current hash route; every control on
// the page (sort, search, region filter) is wired here and really works.
import {
  SOURCE, COUNTRY, KEY_INDICATORS, POPULATION_SERIES, AGE_GROUPS, REGIONS,
  GDP_SERIES, SECTORS, ECONOMY_EXTRA, HEALTH, EDUCATION, INDICATOR_TABLE, RELEASES,
} from "./data.js";
import { lineChart, barChart, donutChart } from "./charts.js";

function kpiGrid() {
  return `<div class="kpi-grid">${KEY_INDICATORS.map((k) => `
    <div class="kpi">
      <p class="kpi-label">${k.label} · ${k.year}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-delta ${k.dir}">${k.delta}</p>
      <p class="source-note">${k.source}</p>
    </div>`).join("")}</div>`;
}

function statCards(rows) {
  return rows.map((r) => `
    <div class="card"><h3>${r.label}</h3>
      <p class="kpi-value">${r.value}</p>
      <p>${r.note}</p>
      <p class="source-note">Source: ${SOURCE}, ${r.year}</p>
    </div>`).join("");
}

export function renderOverview() {
  return `<h1>Valdoria at a glance</h1>
  <p class="lede">The Republic of Valdoria, capital ${COUNTRY.capital}: ${COUNTRY.population.toLocaleString("en-US")} people on ${COUNTRY.areaKm2.toLocaleString("en-US")} km². The figures below are the office's latest headline indicators.</p>
  ${kpiGrid()}
  <div class="two-col">
    <div class="card"><h2>Population, 2015–2025</h2>
      ${lineChart(POPULATION_SERIES)}
      <p class="source-note">Thousands of people at 1 January. Source: Population Estimates, VNSO, Nov 2026.</p>
    </div>
    <div class="card"><h2>Latest releases</h2>
      <ul class="release-list">${RELEASES.map((r) => `<li><span class="date">${r.date}</span> — ${r.title}</li>`).join("")}</ul>
    </div>
  </div>
  <div class="callout"><strong>How to use this site:</strong> every section is a link in the menu above. The Data table page lists all 22 headline indicators with their year and source, and you can sort any column or search it.</div>`;
}

export function renderPopulation() {
  return `<h1>Population</h1>
  <p class="lede">Valdoria's population grew 0.6% in 2025 to 4.28 million. The median age is 39.8 years; 15.5% of residents are 65 or older.</p>
  <div class="two-col">
    <div class="card"><h2>Age structure, 2025</h2>
      ${barChart(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), { suffix: "%" })}
      <p class="source-note">Share of total population. Source: Population Estimates, VNSO, Nov 2026.</p>
    </div>
    <div class="card"><h2>Population, 2015–2025</h2>
      ${lineChart(POPULATION_SERIES)}
      <p class="source-note">Thousands of people at 1 January. Source: Population Estimates, VNSO, Nov 2026.</p>
    </div>
  </div>
  <div class="card"><h2>Population by region, 2025</h2>
    <div class="toolbar"><label for="region-filter">Show regions with change:</label>
      <select id="region-filter">
        <option value="all">All regions</option>
        <option value="grew">Grew in 2025</option>
        <option value="fell">Fell in 2025</option>
      </select>
    </div>
    <table class="data" id="region-table">
      <thead><tr><th>Region</th><th class="num">Population</th><th class="num">Density / km²</th><th class="num">Change on 2024</th></tr></thead>
      <tbody>${REGIONS.map((r) => `<tr data-change="${r.change.startsWith("−") ? "fell" : "grew"}">
        <td>${r.region}</td><td class="num">${r.population.toLocaleString("en-US")}</td>
        <td class="num">${r.density.toLocaleString("en-US")}</td><td class="num">${r.change}</td></tr>`).join("")}</tbody>
    </table>
    <p class="source-note">Source: Population Estimates by region, VNSO, Nov 2026.</p>
  </div>`;
}

export function renderEconomy() {
  return `<h1>Economy</h1>
  <p class="lede">Valdoria's economy grew 2.8% in real terms in 2025. GDP is $86.4 billion; services produce 61.4% of it. Inflation eased to 2.3% in October 2026.</p>
  <div class="two-col">
    <div class="card"><h2>GDP, 2015–2025</h2>
      ${lineChart(GDP_SERIES)}
      <p class="source-note">Billion VCR, 2020 prices. Source: National Accounts, VNSO, Oct 2026.</p>
    </div>
    <div class="card"><h2>GDP by sector, 2025</h2>
      ${donutChart(SECTORS.map((s) => ({ label: s.sector, value: s.share })))}
      <p class="source-note">Share of gross value added. Source: National Accounts, VNSO, Oct 2026.</p>
    </div>
  </div>
  <div class="kpi-grid">${ECONOMY_EXTRA.map((e) => `
    <div class="kpi"><p class="kpi-label">${e.label}</p><p class="kpi-value">${e.value}</p><p>${e.note}</p></div>`).join("")}</div>
  <p class="source-note">Sources: National Accounts, Consumer Prices, Foreign Trade and Labour Force Survey, VNSO, 2026.</p>`;
}

export function renderHealth() {
  return `<h1>Health</h1>
  <p class="lede">Life expectancy in Valdoria is 79.6 years. The health system runs 84 hospitals with 19,700 beds, and health spending is 8.9% of GDP.</p>
  <div class="two-col">${statCards(HEALTH)}</div>
  <p class="source-note">Sources: Vital Statistics and Health Statistics, VNSO, Sep–Nov 2026.</p>`;
}

export function renderEducation() {
  return `<h1>Education</h1>
  <p class="lede">Literacy is 99.1% among adults. 42.8% of 25–34 year olds hold a degree, and public spending on education is 5.1% of GDP.</p>
  <div class="two-col">${statCards(EDUCATION)}</div>
  <p class="source-note">Source: Education Statistics, VNSO, Oct 2026.</p>`;
}

export function renderData() {
  return `<h1>Data table</h1>
  <p class="lede">All 22 headline indicators in one table. Click a column heading to sort; type in the search box to filter. Every row carries its reference year and its VNSO release.</p>
  <div class="toolbar"><label for="data-search">Search indicators:</label>
    <input id="data-search" type="search" placeholder="Try “population”, “GDP”, “literacy”…">
  </div>
  <div class="card"><table class="data" id="indicator-table">
    <thead><tr>
      <th data-key="indicator">Indicator</th>
      <th data-key="value" class="num">Value</th>
      <th data-key="unit">Unit</th>
      <th data-key="year" class="num">Year</th>
      <th data-key="source">Source release</th>
    </tr></thead>
    <tbody id="indicator-body"></tbody>
  </table>
  <p class="source-note" id="indicator-count"></p></div>`;
}

// --- controls wired after render -------------------------------------------
export function wirePopulation() {
  const select = document.getElementById("region-filter");
  if (!select) return;
  select.addEventListener("change", () => {
    const want = select.value;
    document.querySelectorAll("#region-table tbody tr").forEach((tr) => {
      tr.style.display = want === "all" || tr.dataset.change === want ? "" : "none";
    });
  });
}

export function wireData() {
  const body = document.getElementById("indicator-body");
  const count = document.getElementById("indicator-count");
  const search = document.getElementById("data-search");
  if (!body) return;
  let rows = [...INDICATOR_TABLE];
  let sortKey = "indicator", sortDir = 1;
  function draw() {
    const q = (search.value || "").toLowerCase();
    const shown = rows.filter((r) => !q || `${r.indicator} ${r.source} ${r.year}`.toLowerCase().includes(q));
    body.innerHTML = shown.map((r) => `<tr>
      <td>${r.indicator}</td><td class="num">${r.value}</td><td>${r.unit}</td>
      <td class="num">${r.year}</td><td>${r.source}, VNSO</td></tr>`).join("");
    count.textContent = `Showing ${shown.length} of ${INDICATOR_TABLE.length} indicators. Source: ${SOURCE}.`;
  }
  document.querySelectorAll("#indicator-table th").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = 1; }
      rows.sort((a, b) => {
        const av = a[key], bv = b[key];
        const an = typeof av === "number" ? av : parseFloat(String(av).replace(/,/g, ""));
        const bn = typeof bv === "number" ? bv : parseFloat(String(bv).replace(/,/g, ""));
        const cmp = !Number.isNaN(an) && !Number.isNaN(bn)
          ? an - bn
          : String(av).localeCompare(String(bv));
        return cmp * sortDir;
      });
      draw();
    });
  });
  search.addEventListener("input", draw);
  draw();
}
