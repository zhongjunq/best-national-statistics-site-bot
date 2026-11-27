// Overview page (#/): the front door of NationStat.
//
// A strip of headline numbers for the whole set, then a searchable,
// filterable, sortable grid of country cards. Each card shows the four
// headline indicators for 2023 and the change since 2019, and links to
// the country's detail page.

import {
  COUNTRIES, INDICATORS, LATEST_YEAR, SOURCE_NOTE,
  latest, changePct,
} from './data.js';
import { formatValue, formatChange } from './format.js';

const REGIONS = [...new Set(COUNTRIES.map((c) => c.region))].sort();

function headlineStrip() {
  const totalPop = COUNTRIES.reduce((sum, c) => sum + latest(c, 'pop'), 0);
  const totalGdp = COUNTRIES.reduce((sum, c) => sum + latest(c, 'gdp'), 0);
  const longestLife = COUNTRIES.reduce((best, c) =>
    latest(c, 'life') > latest(best, 'life') ? c : best, COUNTRIES[0]);
  const fastestGrowth = COUNTRIES.reduce((best, c) =>
    latest(c, 'growth') > latest(best, 'growth') ? c : best, COUNTRIES[0]);
  return `
    <div class="stat-strip" role="group" aria-label="Headline figures for 2023">
      <div class="stat">
        <div class="stat-label">Countries covered</div>
        <div class="stat-value">${COUNTRIES.length}</div>
        <div class="stat-sub">across ${REGIONS.length} regions</div>
      </div>
      <div class="stat">
        <div class="stat-label">People, ${LATEST_YEAR}</div>
        <div class="stat-value">${formatValue('pop', totalPop)}</div>
        <div class="stat-sub">combined population</div>
      </div>
      <div class="stat">
        <div class="stat-label">Combined GDP, ${LATEST_YEAR}</div>
        <div class="stat-value">${formatValue('gdp', totalGdp)}</div>
        <div class="stat-sub">current US dollars</div>
      </div>
      <div class="stat">
        <div class="stat-label">Longest life expectancy</div>
        <div class="stat-value">${formatValue('life', latest(longestLife, 'life'))}</div>
        <div class="stat-sub">${longestLife.name} · fastest growth ${LATEST_YEAR}: ${fastestGrowth.name} ${formatValue('growth', latest(fastestGrowth, 'growth'))}</div>
      </div>
    </div>`;
}

function cardHtml(country) {
  const popChange = changePct(country, 'pop');
  const gdpChange = changePct(country, 'gdp');
  return `
    <article class="country-card">
      <span class="region-tag">${country.region}</span>
      <h3><a href="#/country/${country.code}">${country.name}</a></h3>
      <div class="mini-stats">
        <div>
          <div class="mini-stat-label">Population ${LATEST_YEAR}</div>
          <div class="mini-stat-value">${formatValue('pop', latest(country, 'pop'))}</div>
          <div class="mini-stat-change ${popChange >= 0 ? 'up' : 'down'}">${formatChange(popChange)} since 2019</div>
        </div>
        <div>
          <div class="mini-stat-label">GDP ${LATEST_YEAR}</div>
          <div class="mini-stat-value">${formatValue('gdp', latest(country, 'gdp'))}</div>
          <div class="mini-stat-change ${gdpChange >= 0 ? 'up' : 'down'}">${formatChange(gdpChange)} since 2019</div>
        </div>
        <div>
          <div class="mini-stat-label">GDP per person ${LATEST_YEAR}</div>
          <div class="mini-stat-value">${formatValue('gdppc', latest(country, 'gdppc'))}</div>
        </div>
        <div>
          <div class="mini-stat-label">Life expectancy ${LATEST_YEAR}</div>
          <div class="mini-stat-value">${formatValue('life', latest(country, 'life'))}</div>
        </div>
      </div>
    </article>`;
}

function applyFilters(list, query, region, sortKey) {
  let out = [...list];
  if (region !== 'all') out = out.filter((c) => c.region === region);
  const q = query.trim().toLowerCase();
  if (q) out = out.filter((c) => c.name.toLowerCase().includes(q));
  const byValue = (key) => (a, b) => latest(b, key) - latest(a, key);
  if (sortKey === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortKey === 'pop') out.sort(byValue('pop'));
  else if (sortKey === 'gdp') out.sort(byValue('gdp'));
  else if (sortKey === 'gdppc') out.sort(byValue('gdppc'));
  else if (sortKey === 'life') out.sort(byValue('life'));
  return out;
}

export function renderOverview(root) {
  root.innerHTML = `
    <h1>Twelve countries, five indicators, five years</h1>
    <p class="page-lede">Population, GDP, GDP per person, life expectancy and
    annual growth for the world's largest economies and most populous nations,
    2019–2023 — every figure traceable to the World Bank's World Development
    Indicators. Pick a country to see its full story, or compare them all.</p>
    ${headlineStrip()}
    <section class="section" aria-label="Countries">
      <h2>Countries</h2>
      <div class="controls">
        <label for="q">Search</label>
        <input id="q" type="search" placeholder="Type a country name…" autocomplete="off">
        <label for="region">Region</label>
        <select id="region">
          <option value="all">All regions</option>
          ${REGIONS.map((r) => `<option value="${r}">${r}</option>`).join('')}
        </select>
        <label for="sort">Sort by</label>
        <select id="sort">
          <option value="gdp">Largest GDP</option>
          <option value="pop">Largest population</option>
          <option value="gdppc">Highest GDP per person</option>
          <option value="life">Longest life expectancy</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>
      <div id="cards" class="card-grid"></div>
      <p id="count" class="section-note" aria-live="polite"></p>
    </section>
    <p class="source-line">${SOURCE_NOTE} Indicator definitions:
    ${Object.values(INDICATORS).map((i) => `${i.label} (${i.code})`).join('; ')}.</p>`;

  const cardsEl = root.querySelector('#cards');
  const countEl = root.querySelector('#count');
  const queryEl = root.querySelector('#q');
  const regionEl = root.querySelector('#region');
  const sortEl = root.querySelector('#sort');

  function refresh() {
    const list = applyFilters(COUNTRIES, queryEl.value, regionEl.value, sortEl.value);
    cardsEl.innerHTML = list.length
      ? list.map(cardHtml).join('')
      : '<p class="empty">No country matches that search. Clear the search or pick another region.</p>';
    countEl.textContent = `Showing ${list.length} of ${COUNTRIES.length} countries · figures for ${LATEST_YEAR} unless noted.`;
  }

  queryEl.addEventListener('input', refresh);
  regionEl.addEventListener('change', refresh);
  sortEl.addEventListener('change', refresh);
  refresh();
}
