// Country page (#/country/USA): one country's whole story.
//
// Rank badges for each indicator, a fact list for 2023, a small line
// chart per indicator over 2019–2023, and a full year-by-year table so
// every number on the page can be checked at a glance. An unknown code
// shows a friendly list of the countries that do exist.

import {
  COUNTRIES, INDICATORS, INDICATOR_KEYS, YEARS, LATEST_YEAR, SOURCE_NOTE,
  countryByCode, latest, rankOf,
} from './data.js';
import { formatValue, formatAxis, changeLabel } from './format.js';
import { drawLineChart } from './charts.js';

const PALETTE = {
  pop: '#1d3557',
  gdp: '#0f766e',
  gdppc: '#0369a1',
  life: '#7c3aed',
  growth: '#b45309',
};

function factRows(country) {
  return INDICATOR_KEYS.map((key) => {
    const indicator = INDICATORS[key];
    return `<div>
      <dt>${indicator.label} (${LATEST_YEAR})</dt>
      <dd>${formatValue(key, latest(country, key))}
        <span class="rank-badge">#${rankOf(country, key)} of ${COUNTRIES.length}</span>
      </dd>
      <dd class="section-note">${changeLabel(country, key)} · ${indicator.unit}</dd>
    </div>`;
  }).join('');
}

function yearTable(country) {
  const header = `<tr><th scope="col">Indicator</th>${YEARS.map((y) => `<th scope="col">${y}</th>`).join('')}</tr>`;
  const rows = INDICATOR_KEYS.map((key) => {
    const cells = country[key].map((v) => `<td>${formatValue(key, v)}</td>`).join('');
    return `<tr><td>${INDICATORS[key].label}</td>${cells}</tr>`;
  }).join('');
  return `<div class="table-wrap"><table class="data">
    <thead>${header}</thead><tbody>${rows}</tbody>
  </table></div>`;
}

export function renderCountry(root, code) {
  const country = countryByCode(code);
  if (!country) {
    root.innerHTML = `
      <h1>No such country here</h1>
      <p class="page-lede">NationStat covers twelve countries. Pick one:</p>
      <div class="chip-row">
        ${COUNTRIES.map((c) => `<a class="chip" href="#/country/${c.code}">${c.name}</a>`).join('')}
      </div>
      <p><a href="#/">Back to the overview</a></p>`;
    return;
  }

  const gdpRank = rankOf(country, 'gdp');
  const popRank = rankOf(country, 'pop');
  const neighbours = COUNTRIES
    .filter((c) => c.code !== country.code)
    .sort((a, b) => Math.abs(latest(a, 'gdp') - latest(country, 'gdp')) - Math.abs(latest(b, 'gdp') - latest(country, 'gdp')))
    .slice(0, 3);

  root.innerHTML = `
    <h1>${country.name}</h1>
    <p class="page-lede">${country.region} · ${LATEST_YEAR} figures from the World Bank's
    World Development Indicators. Ranked #${gdpRank} of ${COUNTRIES.length} in this set by GDP
    and #${popRank} by population.</p>

    <section class="section" aria-label="Key facts">
      <h2>Key facts — ${LATEST_YEAR}</h2>
      <dl class="fact-list">${factRows(country)}</dl>
    </section>

    <section class="section" aria-label="Five-year charts">
      <h2>Five years, indicator by indicator</h2>
      ${INDICATOR_KEYS.map((key) => `
        <div class="chart-card">
          <div class="chart-head">
            <h3>${INDICATORS[key].label}</h3>
            <span class="chart-unit">${INDICATORS[key].unit}</span>
          </div>
          <canvas class="short" data-indicator="${key}" aria-label="${INDICATORS[key].label} chart"></canvas>
          <p class="section-note">${INDICATORS[key].about}</p>
        </div>`).join('')}
    </section>

    <section class="section" aria-label="Year by year">
      <h2>Year by year, 2019–2023</h2>
      ${yearTable(country)}
    </section>

    <section class="section" aria-label="Similar economies">
      <h2>Closest economies by GDP</h2>
      <p>Countries in this set nearest ${country.name} by ${LATEST_YEAR} GDP:</p>
      <div class="chip-row">
        ${neighbours.map((c) => `<a class="chip" href="#/country/${c.code}">${c.name} — ${formatValue('gdp', latest(c, 'gdp'))}</a>`).join('')}
      </div>
      <p><a href="#/compare">Compare ${country.name} with others →</a></p>
    </section>
    <p class="source-line">${SOURCE_NOTE}</p>`;

  requestAnimationFrame(() => {
    root.querySelectorAll('canvas[data-indicator]').forEach((canvas) => {
      const key = canvas.dataset.indicator;
      drawLineChart(canvas, YEARS, country[key], (v) => formatAxis(key, v), {
        color: PALETTE[key],
        fill: 'rgba(29, 53, 87, 0.06)',
      });
    });
  });
}
