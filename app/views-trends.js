// Trends page (#/trends): one indicator over time, and all countries
// side by side in one year.
//
// The visitor picks a country and an indicator (chips) and sees a line
// chart for 2019–2023; underneath, a bar chart ranks all twelve countries
// on the same indicator in the chosen year, so the trend and the ranking
// answer each other.

import {
  COUNTRIES, INDICATORS, INDICATOR_KEYS, YEARS, LATEST_YEAR, SOURCE_NOTE,
  countryByCode,
} from './data.js';
import { formatValue, formatAxis, changeLabel } from './format.js';
import { drawLineChart, drawBarChart } from './charts.js';

const PALETTE = ['#0f766e', '#1d3557', '#b45309', '#7c3aed', '#be185d', '#0369a1'];

function chipRow(id, items, activeValue, labelFn) {
  return `<div class="chip-row" id="${id}" role="group" aria-label="${id}">
    ${items.map((item) => {
      const value = typeof item === 'string' ? item : item.code;
      const label = labelFn(item);
      return `<button class="chip${value === activeValue ? ' active' : ''}" data-value="${value}">${label}</button>`;
    }).join('')}
  </div>`;
}

function drawCharts(country, indicatorKey, year) {
  const indicator = INDICATORS[indicatorKey];
  const lineCanvas = document.getElementById('trend-line');
  if (lineCanvas) {
    drawLineChart(
      lineCanvas,
      YEARS,
      country[indicatorKey],
      (v) => formatAxis(indicatorKey, v),
      { color: PALETTE[COUNTRIES.indexOf(country) % PALETTE.length] },
    );
  }
  const barCanvas = document.getElementById('trend-bars');
  if (barCanvas) {
    const yearIndex = YEARS.indexOf(year);
    const entries = [...COUNTRIES]
      .map((c) => ({ label: c.name, value: c[indicatorKey][yearIndex] }))
      .sort((a, b) => b.value - a.value);
    drawBarChart(
      barCanvas,
      entries,
      (v) => formatAxis(indicatorKey, v),
      {
        barColor: (entry) => (entry.label === country.name ? '#0f766e' : '#9db4c8'),
      },
    );
  }
}

export function renderTrends(root) {
  let country = countryByCode('USA');
  let indicatorKey = 'gdp';
  let year = LATEST_YEAR;

  root.innerHTML = `
    <h1>Trends, 2019–2023</h1>
    <p class="page-lede">How one indicator moved over five years — including the
    pandemic year 2020 — and where every country stands on it in a single year.
    Choose a country and an indicator; the charts follow.</p>

    <section class="section" aria-label="Pick a country">
      <h2>Country</h2>
      ${chipRow('country-chips', COUNTRIES, country.code, (c) => c.name)}
    </section>

    <section class="section" aria-label="Pick an indicator">
      <h2>Indicator</h2>
      ${chipRow('indicator-chips', INDICATOR_KEYS, indicatorKey, (k) => INDICATORS[k].label)}
      <p id="indicator-about" class="section-note"></p>
    </section>

    <div class="chart-card">
      <div class="chart-head">
        <h3 id="line-title"></h3>
        <span id="line-unit" class="chart-unit"></span>
      </div>
      <canvas id="trend-line" aria-label="Line chart"></canvas>
      <p id="line-readout" class="section-note"></p>
    </div>

    <div class="chart-card">
      <div class="chart-head">
        <h3 id="bar-title"></h3>
        <span class="chart-unit">All twelve countries</span>
      </div>
      <div class="controls">
        <label for="year">Year</label>
        <select id="year">
          ${YEARS.map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('')}
        </select>
      </div>
      <canvas id="trend-bars" class="tall" aria-label="Bar chart"></canvas>
    </div>
    <p class="source-line">${SOURCE_NOTE}</p>`;

  const aboutEl = root.querySelector('#indicator-about');
  const lineTitleEl = root.querySelector('#line-title');
  const lineUnitEl = root.querySelector('#line-unit');
  const lineReadoutEl = root.querySelector('#line-readout');
  const barTitleEl = root.querySelector('#bar-title');

  function refresh() {
    const indicator = INDICATORS[indicatorKey];
    aboutEl.textContent = indicator.about;
    lineTitleEl.textContent = `${indicator.label} — ${country.name}, 2019–2023`;
    lineUnitEl.textContent = indicator.unit;
    const series = country[indicatorKey];
    const first = series[0];
    const last = series[series.length - 1];
    lineReadoutEl.textContent =
      `${country.name}: ${formatValue(indicatorKey, first)} in 2019 → ` +
      `${formatValue(indicatorKey, last)} in ${LATEST_YEAR} ` +
      `(${changeLabel(country, indicatorKey)}).`;
    barTitleEl.textContent = `${indicator.label} by country — ${year}`;
    root.querySelectorAll('#country-chips .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.value === country.code);
    });
    root.querySelectorAll('#indicator-chips .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.value === indicatorKey);
    });
    requestAnimationFrame(() => drawCharts(country, indicatorKey, year));
  }

  root.querySelector('#country-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    country = countryByCode(chip.dataset.value);
    refresh();
  });
  root.querySelector('#indicator-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    indicatorKey = chip.dataset.value;
    refresh();
  });
  root.querySelector('#year').addEventListener('change', (event) => {
    year = Number(event.target.value);
    refresh();
  });
  window.addEventListener('resize', () => drawCharts(country, indicatorKey, year));
  refresh();
}
