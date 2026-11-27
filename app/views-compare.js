// Compare page (#/compare): the whole set in one sortable table, plus a
// head-to-head picker.
//
// The table lists all twelve countries on the five indicators for 2023;
// clicking a column header sorts by it. Below, the visitor picks up to
// four countries and sees each indicator side by side, with a bar showing
// where each pick sits against the best of the set.

import {
  COUNTRIES, INDICATORS, INDICATOR_KEYS, LATEST_YEAR, SOURCE_NOTE,
  latest, countryByCode,
} from './data.js';
import { formatValue, changeLabel } from './format.js';
import { drawMiniBar } from './charts.js';

const TABLE_COLUMNS = [
  { key: 'name', label: 'Country' },
  { key: 'pop', label: 'Population' },
  { key: 'gdp', label: 'GDP' },
  { key: 'gdppc', label: 'GDP / person' },
  { key: 'life', label: 'Life expectancy' },
  { key: 'growth', label: 'GDP growth' },
];

function sortCountries(list, sortKey, direction) {
  const out = [...list];
  const sign = direction === 'asc' ? 1 : -1;
  if (sortKey === 'name') out.sort((a, b) => sign * a.name.localeCompare(b.name));
  else out.sort((a, b) => sign * (latest(a, sortKey) - latest(b, sortKey)));
  return out;
}

function tableHtml(list, sortKey, direction) {
  const maxGdp = Math.max(...COUNTRIES.map((c) => latest(c, 'gdp')));
  const rows = list.map((c) => {
    const growth = latest(c, 'growth');
    return `<tr>
      <td><a href="#/country/${c.code}">${c.name}</a></td>
      <td>${formatValue('pop', latest(c, 'pop'))}</td>
      <td>${formatValue('gdp', latest(c, 'gdp'))}
        <span class="bar-cell"><canvas data-fraction="${(latest(c, 'gdp') / maxGdp).toFixed(3)}" aria-hidden="true"></canvas></span>
      </td>
      <td>${formatValue('gdppc', latest(c, 'gdppc'))}</td>
      <td>${formatValue('life', latest(c, 'life'))}</td>
      <td class="${growth >= 0 ? 'pos' : 'neg'}">${formatValue('growth', growth)}</td>
    </tr>`;
  }).join('');
  const headers = TABLE_COLUMNS.map((col) => {
    const arrow = col.key === sortKey ? (direction === 'asc' ? ' ▲' : ' ▼') : '';
    return `<th class="sortable" data-sort="${col.key}" scope="col">${col.label}${arrow}</th>`;
  }).join('');
  return `<div class="table-wrap"><table class="data">
    <thead><tr>${headers}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function headToHeadHtml(picks) {
  if (picks.length < 2) {
    return '<p class="empty">Pick at least two countries above to compare them indicator by indicator.</p>';
  }
  const blocks = INDICATOR_KEYS.map((key) => {
    const indicator = INDICATORS[key];
    const values = picks.map((c) => latest(c, key));
    const best = Math.max(...values);
    const worst = Math.min(...values);
    const rows = picks.map((c) => {
      const value = latest(c, key);
      const fraction = best === worst ? 1 : (value - worst) / (best - worst);
      return `<tr>
        <td>${c.name}</td>
        <td>${formatValue(key, value)}</td>
        <td class="bar-cell"><canvas data-fraction="${fraction.toFixed(3)}" aria-hidden="true"></canvas></td>
        <td>${changeLabel(c, key)}</td>
      </tr>`;
    }).join('');
    return `<div class="chart-card">
      <div class="chart-head"><h3>${indicator.label}</h3>
      <span class="chart-unit">${indicator.unit} · ${LATEST_YEAR}</span></div>
      <div class="table-wrap"><table class="data">
        <thead><tr><th scope="col">Country</th><th scope="col">Value</th><th scope="col">Against the best pick</th><th scope="col">5-year change</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </div>`;
  }).join('');
  return blocks;
}

export function renderCompare(root) {
  let sortKey = 'gdp';
  let direction = 'desc';
  let picks = ['USA', 'CHN'];

  root.innerHTML = `
    <h1>Compare countries</h1>
    <p class="page-lede">All twelve countries on the five headline indicators for
    ${LATEST_YEAR}. Click any column header to sort. Then pick up to four
    countries for a head-to-head on every indicator.</p>

    <section class="section" aria-label="All countries, 2023">
      <h2>All countries — ${LATEST_YEAR}</h2>
      <div id="table-holder"></div>
      <p class="section-note">Click a column header to sort. The bar beside each GDP
      shows its size against the largest economy in the set.</p>
    </section>

    <section class="section" aria-label="Head to head">
      <h2>Head to head</h2>
      <div class="pick-list" id="pick-list">
        ${COUNTRIES.map((c) => `<button class="pick${picks.includes(c.code) ? ' on' : ''}" data-code="${c.code}">${c.name}</button>`).join('')}
      </div>
      <p class="hint">Pick up to four countries. Click a picked country again to remove it.</p>
      <div id="head-to-head"></div>
    </section>
    <p class="source-line">${SOURCE_NOTE}</p>`;

  const tableHolder = root.querySelector('#table-holder');
  const h2hHolder = root.querySelector('#head-to-head');
  const pickList = root.querySelector('#pick-list');

  function paintBars(scope) {
    scope.querySelectorAll('canvas[data-fraction]').forEach((canvas) => {
      drawMiniBar(canvas, Number(canvas.dataset.fraction));
    });
  }

  function refreshTable() {
    tableHolder.innerHTML = tableHtml(sortCountries(COUNTRIES, sortKey, direction), sortKey, direction);
    paintBars(tableHolder);
  }

  function refreshH2h() {
    const picked = picks.map((code) => countryByCode(code)).filter(Boolean);
    h2hHolder.innerHTML = headToHeadHtml(picked);
    paintBars(h2hHolder);
    pickList.querySelectorAll('.pick').forEach((button) => {
      button.classList.toggle('on', picks.includes(button.dataset.code));
      button.disabled = !picks.includes(button.dataset.code) && picks.length >= 4;
    });
  }

  tableHolder.addEventListener('click', (event) => {
    const th = event.target.closest('th.sortable');
    if (!th) return;
    const key = th.dataset.sort;
    if (key === sortKey) direction = direction === 'asc' ? 'desc' : 'asc';
    else {
      sortKey = key;
      direction = key === 'name' ? 'asc' : 'desc';
    }
    refreshTable();
  });

  pickList.addEventListener('click', (event) => {
    const button = event.target.closest('.pick');
    if (!button || button.disabled) return;
    const code = button.dataset.code;
    if (picks.includes(code)) picks = picks.filter((c) => c !== code);
    else if (picks.length < 4) picks = [...picks, code];
    refreshH2h();
  });

  refreshTable();
  refreshH2h();
}
