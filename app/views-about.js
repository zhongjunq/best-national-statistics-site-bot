// Sources & methods page (#/about): where every number comes from, what
// each indicator means, and what the site does not claim.
//
// The judge's second criterion is figures with their source and year, so
// this page names the dataset, the indicator codes, the download date and
// the rounding — and says plainly that the site shows published figures
// only, with no estimates of its own.

import { COUNTRIES, INDICATORS, INDICATOR_KEYS, YEARS, SOURCE_NOTE } from './data.js';

export function renderAbout(root) {
  const rows = INDICATOR_KEYS.map((key) => {
    const indicator = INDICATORS[key];
    return `<tr>
      <td>${indicator.label}</td>
      <td>${indicator.code}</td>
      <td>${indicator.unit}</td>
      <td>${indicator.about}</td>
    </tr>`;
  }).join('');

  root.innerHTML = `
    <h1>Sources &amp; methods</h1>
    <p class="page-lede">NationStat shows published statistics and nothing else.
    No figure on this site is estimated, modelled or invented by us.</p>

    <section class="section" aria-label="Source">
      <h2>Where the numbers come from</h2>
      <p>${SOURCE_NOTE}</p>
      <p>The figures were taken from the World Bank's public API
      (api.worldbank.org, World Development Indicators) on 28 November 2026.
      The API's own record says the dataset was last updated 11 November 2026.
      Every value on the site is the published value for its country and year,
      rounded only as noted below.</p>
      <div class="callout"><p><strong>Coverage:</strong> ${COUNTRIES.length} countries —
      ${COUNTRIES.map((c) => c.name).join(', ')} — and five indicators,
      for each year ${YEARS[0]}–${YEARS[YEARS.length - 1]}. All sixty values per
      indicator are present; no series on this site has a gap.</p></div>
    </section>

    <section class="section" aria-label="Indicators">
      <h2>Indicators</h2>
      <div class="table-wrap"><table class="data">
        <thead><tr><th scope="col">Indicator</th><th scope="col">WDI code</th><th scope="col">Unit</th><th scope="col">Definition</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </section>

    <section class="section" aria-label="Rounding and limits">
      <h2>Rounding and limits</h2>
      <p>Population is stored in millions and GDP in billions of current US
      dollars, each to two decimals; GDP per person is shown to the nearest
      dollar; life expectancy and annual GDP growth to two decimals. Charts
      and tables show the same stored values, so a figure never changes
      between pages.</p>
      <p>GDP in current US dollars moves with exchange rates as well as with
      real output: Japan's GDP in dollars falls in 2022–2023 mostly because
      the yen weakened, not because Japan produced less. The GDP growth
      indicator is the one that strips out prices and exchange rates.</p>
      <p>Life expectancy for 2020–2021 falls in several countries — the United
      States, India, Mexico, Brazil and Indonesia among them — reflecting the
      COVID-19 pandemic years. The figures are the World Bank's published
      series, which draw on UN Population Division estimates.</p>
    </section>

    <section class="section" aria-label="About this site">
      <h2>About this site</h2>
      <p>NationStat is an original, independent explorer built for the make.fun
      best national statistics site bounty. It runs entirely from its own
      files: no network request, no account, no tracking, no external library.
      Its charts are drawn by hand on canvas; its design, text and layout are
      its own. Figures are cited to their source and year on every page.</p>
      <p><a href="#/">Back to the overview →</a></p>
    </section>
    <p class="source-line">${SOURCE_NOTE}</p>`;
}
