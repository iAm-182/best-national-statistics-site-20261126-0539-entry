// NusaStat views: one function per page. Every page is plain HTML built from
// data.js, so a visitor can read every figure with its source and year, and
// every control on the page does something real: the year selector re-reads
// the series, the search boxes filter what is on screen, the sort buttons
// re-order the table, and the chart switch re-draws the chart.

import {
  ageStructure, facts, gdpGrowthSeries, gdpNominalSeries, gdpSectors,
  hdiSeries, headlines, inflationSeries, lifeExpectancySeries,
  populationSeries, povertySeries, provinces, provincesSource, releases,
  sources, unemploymentSeries,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

export const state = {
  economyYear: 2024,
  economyChart: 'bar', // 'bar' | 'line'
  overviewQuery: '',
  populationQuery: '',
  populationSort: 'pop', // 'pop' | 'name'
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function valueInYear(series, year) {
  const hit = series.values.find(([y]) => y === year);
  return hit ? hit[1] : null;
}

function kpiCard(h) {
  return `<a class="card kpi" href="${h.page}">
    <span class="kpi-title">${esc(h.title)}</span>
    <span class="kpi-value">${esc(h.value)}</span>
    <span class="kpi-detail">${esc(h.detail)}</span>
    <span class="kpi-source">Source: ${esc(h.source)}</span>
  </a>`;
}

function factRow(f) {
  return `<li><span class="fact-label">${esc(f.label)}</span>
    <span class="fact-value">${esc(f.value)}</span>
    <span class="fact-source">Source: ${esc(f.source)}</span></li>`;
}

function pageHead(title, intro) {
  return `<h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

// ---- Overview -------------------------------------------------------------
export function overview() {
  const q = state.overviewQuery.trim().toLowerCase();
  const cards = headlines.filter((h) =>
    !q || `${h.title} ${h.value} ${h.detail} ${h.source}`.toLowerCase().includes(q));
  const sections = [
    { href: '#/population', title: 'Population', text: '281.6 million people in 2024, across 38 provinces — who lives where, and how the age mix is shifting.' },
    { href: '#/economy', title: 'Economy', text: 'GDP growth, inflation, trade and the sectors behind a US$1.40 trillion economy.' },
    { href: '#/employment', title: 'Jobs', text: 'Unemployment at 4.91%, a labour force of 149.38 million, and youth unemployment at 13.1%.' },
    { href: '#/health', title: 'Health & wellbeing', text: 'Life expectancy 74.15 years, HDI 75.02, and the poverty line behind the 8.57% rate.' },
    { href: '#/education', title: 'Education', text: 'Literacy 96.3%, 13.21 expected years of schooling, and what PISA 2022 found.' },
  ].filter((s) => !q || `${s.title} ${s.text}`.toLowerCase().includes(q));
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official statistics, explained</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, jobs, health and education for the world’s fourth-largest country — every figure with its source and year.</p>
    <label class="search-label">Search the indicators on this page
      <input id="overview-search" type="search" placeholder="Try “poverty”, “GDP”, “jobs”…" value="${esc(state.overviewQuery)}" autocomplete="off">
    </label>
  </section>
  <section aria-label="Headline indicators">
    <div class="grid kpi-grid">${cards.map(kpiCard).join('') || '<p class="empty">No indicator matches that search. <button class="linklike" data-clear-search>Clear the search</button></p>'}</div>
  </section>
  <section aria-label="Growth chart">
    <div class="section-head"><h2>Growth, year by year</h2>
      <div class="toggle" role="group" aria-label="Chart type">
        <button data-chart-type="bar" class="${state.economyChart === 'bar' ? 'on' : ''}">Bars</button>
        <button data-chart-type="line" class="${state.economyChart === 'line' ? 'on' : ''}">Line</button>
      </div>
    </div>
    <div class="chart" data-chart="gdp-growth"></div>
    ${sourceNote(`${gdpGrowthSeries.source}, 2015–2024. The 2020 fall is the COVID-19 contraction.`)}
  </section>
  <section aria-label="Explore by topic">
    <h2>Explore by topic</h2>
    <div class="grid topic-grid">${sections.map((s) => `
      <a class="card topic" href="${s.href}"><span class="topic-title">${esc(s.title)}</span><span>${esc(s.text)}</span><span class="more">Open →</span></a>`).join('') || '<p class="empty">Nothing matches that search.</p>'}</div>
  </section>
  <section aria-label="Latest releases">
    <h2>Latest releases</h2>
    <ol class="releases">${releases.map((r) => `<li><time>${esc(r.date)}</time><span>${esc(r.text)}</span><span class="fact-source">Source: ${esc(r.source)}</span></li>`).join('')}</ol>
  </section>`;
}

// ---- Population -----------------------------------------------------------
export function population() {
  const q = state.populationQuery.trim().toLowerCase();
  let rows = provinces.filter((p) => !q || p.name.toLowerCase().includes(q));
  rows = [...rows].sort((a, b) =>
    state.populationSort === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop);
  const total = provinces.reduce((s, p) => s + p.pop, 0);
  return `
  ${pageHead('Population', '281.6 million people at mid-2024 (BPS), up from 270.2 million counted in the 2020 Census — spread over 17,000 islands and 38 provinces.')}
  <div class="grid kpi-grid">${facts.population.slice(0, 3).map((f) => `
    <div class="card kpi"><span class="kpi-title">${esc(f.label)}</span>
    <span class="kpi-value">${esc(f.value)}</span>
    <span class="kpi-source">Source: ${esc(f.source)}</span></div>`).join('')}</div>
  <section aria-label="Population over time">
    <h2>Population, 2015–2024</h2>
    <div class="chart" data-chart="population"></div>
    ${sourceNote(`${populationSeries.source}.`)}
  </section>
  <section aria-label="Age structure">
    <h2>Who is how old</h2>
    <div class="chart" data-chart="age"></div>
    ${sourceNote(`${ageStructure.source}. Ages 15–64 are the working-age share.`)}
  </section>
  <section aria-label="Provinces">
    <div class="section-head"><h2>Population by province</h2>
      <label class="search-label inline">Search provinces
        <input id="province-search" type="search" placeholder="Try “Java”, “Papua”…" value="${esc(state.populationQuery)}" autocomplete="off">
      </label></div>
    <div class="toggle" role="group" aria-label="Sort provinces">
      <button data-sort="pop" class="${state.populationSort === 'pop' ? 'on' : ''}">Largest first</button>
      <button data-sort="name" class="${state.populationSort === 'name' ? 'on' : ''}">A–Z</button>
    </div>
    <p class="table-note">${rows.length} of 38 provinces shown · Total ${total.toFixed(2)} million (Census 2020) · ${esc(provincesSource)}</p>
    <table>
      <thead><tr><th>Province</th><th class="num">Population (million)</th><th class="num">Share of Indonesia</th></tr></thead>
      <tbody>${rows.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${((p.pop / total) * 100).toFixed(1)}%</td></tr>`).join('') || '<tr><td colspan="3">No province matches that search.</td></tr>'}</tbody>
    </table>
    ${sourceNote(provincesSource + '. The four newest Papuan provinces were created in 2022; their counts are BPS’s census-based allocations of the 2020 count, and Papua and West Papua are the remainders after the split.')}
  </section>
  <ul class="facts">${facts.population.slice(3).map(factRow).join('')}</ul>`;
}

// ---- Economy --------------------------------------------------------------
export function economy() {
  const y = state.economyYear;
  const g = valueInYear(gdpGrowthSeries, y);
  const inf = valueInYear(inflationSeries, y);
  const nom = valueInYear(gdpNominalSeries, y);
  const pov = valueInYear(povertySeries, y);
  return `
  ${pageHead('Economy', 'A US$1.40 trillion economy in 2024 (World Bank) that grew 5.03% — pick a year to see that year’s growth, inflation, output and poverty together.')}
  <label class="year-label">Year
    <select id="year-select" aria-label="Year">
      ${gdpGrowthSeries.values.map(([yr]) => `<option value="${yr}"${yr === y ? ' selected' : ''}>${yr}</option>`).join('')}
    </select>
  </label>
  <div class="grid kpi-grid">
    <div class="card kpi"><span class="kpi-title">Real GDP growth, ${y}</span><span class="kpi-value">${g.toFixed(2)}%</span><span class="kpi-source">Source: ${gdpGrowthSeries.source}</span></div>
    <div class="card kpi"><span class="kpi-title">Inflation (Dec y/y), ${y}</span><span class="kpi-value">${inf.toFixed(2)}%</span><span class="kpi-source">Source: ${inflationSeries.source}</span></div>
    <div class="card kpi"><span class="kpi-title">GDP at current prices, ${y}</span><span class="kpi-value">Rp${nom.toLocaleString('en-US')} trillion</span><span class="kpi-source">Source: ${gdpNominalSeries.source}</span></div>
    <div class="card kpi"><span class="kpi-title">Poverty rate (Sep), ${y}</span><span class="kpi-value">${pov.toFixed(2)}%</span><span class="kpi-source">Source: ${povertySeries.source}</span></div>
  </div>
  <section aria-label="Growth chart">
    <div class="section-head"><h2>Real GDP growth, 2015–2024</h2>
      <div class="toggle" role="group" aria-label="Chart type">
        <button data-chart-type="bar" class="${state.economyChart === 'bar' ? 'on' : ''}">Bars</button>
        <button data-chart-type="line" class="${state.economyChart === 'line' ? 'on' : ''}">Line</button>
      </div>
    </div>
    <div class="chart" data-chart="gdp-growth"></div>
    ${sourceNote(`${gdpGrowthSeries.source}. The selected year is marked in amber. 2020 is the COVID-19 contraction.`)}
  </section>
  <section aria-label="Inflation chart">
    <h2>Inflation, 2015–2024</h2>
    <div class="chart" data-chart="inflation"></div>
    ${sourceNote(`${inflationSeries.source}. Consumer prices, December year-on-year. The 2022 spike followed the fuel-subsidy adjustment.`)}
  </section>
  <section aria-label="GDP by sector">
    <h2>What the economy makes</h2>
    <div class="chart" data-chart="sectors"></div>
    ${sourceNote(gdpSectors.source + '. Manufacturing is the largest single sector; services together are more than half of GDP.')}
  </section>
  <section aria-label="Trade">
    <h2>Trade and reserves</h2>
    <ul class="facts">${facts.trade.map(factRow).join('')}</ul>
  </section>`;
}

// ---- Employment -----------------------------------------------------------
export function employment() {
  return `
  ${pageHead('Jobs', 'Unemployment fell to 4.91% in August 2024 — the lowest since the pandemic — with 142.03 million people in work out of a labour force of 149.38 million.')}
  <div class="grid kpi-grid">
    <div class="card kpi"><span class="kpi-title">Open unemployment, Aug 2024</span><span class="kpi-value">4.91%</span><span class="kpi-source">Source: BPS, Sakernas August 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Labour force, Aug 2024</span><span class="kpi-value">149.38 million</span><span class="kpi-source">Source: BPS, August 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Participation rate, Aug 2024</span><span class="kpi-value">70.78%</span><span class="kpi-source">Source: BPS, August 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Youth unemployment (15–24)</span><span class="kpi-value">13.1%</span><span class="kpi-source">Source: World Bank / ILO, 2024</span></div>
  </div>
  <section aria-label="Unemployment over time">
    <h2>Unemployment, 2015–2024</h2>
    <div class="chart" data-chart="unemployment"></div>
    ${sourceNote(`${unemploymentSeries.source}. August each year. The 2020 jump is the pandemic; the rate has fallen every year since.`)}
  </section>
  <section aria-label="Labour market in brief">
    <h2>The labour market in brief</h2>
    <ul class="facts">${facts.employment.map(factRow).join('')}</ul>
    <p class="source-note">BPS counts as employed anyone who worked at least one hour in the reference week — the international standard, which is why informal work (street vendors, ride-hailing drivers, family farm work) counts as employment.</p>
  </section>`;
}

// ---- Health ---------------------------------------------------------------
export function health() {
  return `
  ${pageHead('Health & wellbeing', 'Life expectancy reached 74.15 years in 2024 and the Human Development Index 75.02 — “high” human development — while poverty fell to its lowest recorded level.')}
  <div class="grid kpi-grid">
    <div class="card kpi"><span class="kpi-title">Life expectancy, 2024</span><span class="kpi-value">74.15 years</span><span class="kpi-source">Source: BPS, 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Human Development Index, 2024</span><span class="kpi-value">75.02</span><span class="kpi-source">Source: BPS, 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Poverty rate, Sep 2024</span><span class="kpi-value">8.57%</span><span class="kpi-source">Source: BPS, September 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Maternal mortality, 2020</span><span class="kpi-value">173 per 100,000</span><span class="kpi-source">Source: World Bank, 2020</span></div>
  </div>
  <section aria-label="HDI over time">
    <h2>Human Development Index, 2015–2024</h2>
    <div class="chart" data-chart="hdi"></div>
    ${sourceNote(`${hdiSeries.source}. The index combines health, education and living standards; it passed 75 — “high” — in 2024.`)}
  </section>
  <section aria-label="Life expectancy">
    <h2>Life expectancy, 2021–2024</h2>
    <div class="chart" data-chart="life"></div>
    ${sourceNote(`${lifeExpectancySeries.source}.`)}
  </section>
  <section aria-label="Poverty over time">
    <h2>Poverty, 2015–2024</h2>
    <div class="chart" data-chart="poverty"></div>
    ${sourceNote(`${povertySeries.source}. September each year; 8.57% in 2024 is the lowest since the series began in 1960.`)}
  </section>
  <ul class="facts">${facts.health.map(factRow).join('')}</ul>`;
}

// ---- Education ------------------------------------------------------------
export function education() {
  return `
  ${pageHead('Education', 'Nearly everyone can read — literacy is 96.3% — a child starting school today can expect 13.21 years of it, and the average adult over 25 has had 8.85 years.')}
  <div class="grid kpi-grid">
    <div class="card kpi"><span class="kpi-title">Literacy (age 15+), 2023</span><span class="kpi-value">96.3%</span><span class="kpi-source">Source: BPS, 2023</span></div>
    <div class="card kpi"><span class="kpi-title">Expected years of schooling, 2024</span><span class="kpi-value">13.21 years</span><span class="kpi-source">Source: BPS, 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Mean years of schooling (25+), 2024</span><span class="kpi-value">8.85 years</span><span class="kpi-source">Source: BPS, 2024</span></div>
    <div class="card kpi"><span class="kpi-title">Below PISA reading Level 2, 2022</span><span class="kpi-value">74.5% of 15-year-olds</span><span class="kpi-source">Source: OECD PISA, 2022</span></div>
  </div>
  <section aria-label="Schooling and development">
    <h2>Schooling is what lifts the HDI</h2>
    <p>The knowledge dimension of the Human Development Index rose in 2024 on both its measures: expected years of schooling reached 13.21 years (up 0.06 on 2023) and mean years of schooling for people aged 25 and over reached 8.85 years (up 0.08). Together with life expectancy of 74.15 years and higher real per-capita spending, that took the HDI to 75.02.</p>
    <div class="chart" data-chart="hdi"></div>
    ${sourceNote(`${hdiSeries.source}, 2015–2024.`)}
  </section>
  <section aria-label="Reading">
    <h2>The reading gap</h2>
    <p>Enrolment is near-universal, but learning lags: in PISA 2022, 74.5% of Indonesian 15-year-olds scored below Level 2 in reading — the level the OECD treats as functional literacy — and 93.8% were below Level 3. That gap, not access to school, is the country’s main education challenge.</p>
    ${sourceNote('OECD, PISA 2022 Results (Volume I).')}
  </section>
  <ul class="facts">${facts.education.map(factRow).join('')}</ul>`;
}

// ---- Sources & methods ----------------------------------------------------
export function sourcesPage() {
  return `
  ${pageHead('Sources & methods', 'Every figure on this site comes from an official release, and every page names its source and year. This page lists them all in one place.')}
  <section aria-label="Sources">
    <h2>Where the numbers come from</h2>
    <ul class="sources-list">${sources.map((s) => `<li><strong>${esc(s.name)}</strong><span>${esc(s.what)}</span></li>`).join('')}</ul>
  </section>
  <section aria-label="Methods">
    <h2>How to read the figures</h2>
    <ul class="methods">
      <li><strong>Years.</strong> A figure’s year is the year it describes, not the year it was published. The HDI for 2024 was released in November 2024; the September 2024 poverty rate was released in January 2025.</li>
      <li><strong>Two population figures.</strong> BPS’s mid-year estimate for 2024 is 281.6 million; the World Bank’s 2024 figure is 283.5 million. They differ because the World Bank uses UN population estimates. This site charts the BPS series and notes the World Bank figure where it matters.</li>
      <li><strong>Two Gini figures.</strong> BPS publishes the Gini ratio (0.379 in September 2024); the World Bank publishes the Gini index on a 0–100 scale (34.9 in 2024). Same inequality, different scales.</li>
      <li><strong>Unemployment.</strong> BPS’s open unemployment rate counts people without work who are looking for it, as a share of the labour force, each August. Anyone who worked at least one hour in the reference week counts as employed — the international standard.</li>
      <li><strong>Life expectancy.</strong> BPS’s figure (74.15 years in 2024) and the World Bank’s (about 71 years) differ because they use different mortality models. This site uses the national figure, BPS, throughout.</li>
      <li><strong>No estimates of our own.</strong> This site republishes official figures with their sources. It makes no forecasts and fills no gaps.</li>
    </ul>
  </section>
  <section aria-label="About this site">
    <h2>About NusaStat</h2>
    <p>NusaStat is an independent statistics portal built for the make.fun “best national statistics site” bounty. It is not affiliated with BPS, the World Bank, the OECD or Bank Indonesia, and it copies no other site’s brand, text or images. All figures are public official statistics, cited with source and year on the page where they appear.</p>
  </section>`;
}

export function missing() {
  return `<h1>Page not found</h1>
  <p>There is no statistics page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

// ---- Charts ----------------------------------------------------------------
// Fill every .chart placeholder on the current page with its SVG.
export function mountCharts(root, route) {
  const fill = (name, svg) => {
    const host = root.querySelector(`[data-chart="${name}"]`);
    if (host) { host.replaceChildren(svg); }
  };
  const growth = state.economyChart === 'line'
    ? lineChart(gdpGrowthSeries.values, { unit: gdpGrowthSeries.unit, highlightYear: state.economyYear })
    : barChart(gdpGrowthSeries.values, { unit: gdpGrowthSeries.unit, highlightYear: state.economyYear });
  if (route === '/' || route === '/economy') fill('gdp-growth', growth);
  if (route === '/population') {
    fill('population', lineChart(populationSeries.values, { unit: populationSeries.unit }));
    fill('age', shareBars(ageStructure.groups.map((g) => ({ name: g.name, value: g.value }))));
  }
  if (route === '/economy') {
    fill('inflation', barChart(inflationSeries.values, { unit: inflationSeries.unit, highlightYear: state.economyYear }));
    fill('sectors', shareBars(gdpSectors.sectors.map((s) => ({ name: s.name, value: s.value }))));
  }
  if (route === '/employment') fill('unemployment', lineChart(unemploymentSeries.values, { unit: unemploymentSeries.unit }));
  if (route === '/health') {
    fill('hdi', lineChart(hdiSeries.values, { unit: hdiSeries.unit }));
    fill('life', barChart(lifeExpectancySeries.values, { unit: lifeExpectancySeries.unit }));
    fill('poverty', lineChart(povertySeries.values, { unit: povertySeries.unit }));
  }
  if (route === '/education') fill('hdi', lineChart(hdiSeries.values, { unit: hdiSeries.unit }));
}
