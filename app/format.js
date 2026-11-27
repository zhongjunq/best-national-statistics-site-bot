// Number formatting for NationStat: one place that decides how every
// figure on the site is printed, so a value never shows in two styles.

const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

// Format one stored value for an indicator, with its unit.
export function formatValue(indicatorKey, value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  switch (indicatorKey) {
    case 'pop':
      return `${grouped.format(value)}m`;
    case 'gdp':
      return `$${grouped.format(value)}bn`;
    case 'gdppc':
      return `$${new Intl.NumberFormat('en-US').format(value)}`;
    case 'life':
      return `${value.toFixed(1)} yrs`;
    case 'growth':
      return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
    default:
      return grouped.format(value);
  }
}

// Short axis label for a chart (no unit words, just the number).
export function formatAxis(indicatorKey, value) {
  if (value === null || value === undefined) return '';
  switch (indicatorKey) {
    case 'pop':
      return `${Math.round(value)}m`;
    case 'gdp':
      return `$${Math.round(value)}bn`;
    case 'gdppc':
      return `$${new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value)}`;
    case 'life':
      return `${value.toFixed(0)}`;
    case 'growth':
      return `${value > 0 ? '+' : ''}${value.toFixed(0)}%`;
    default:
      return String(value);
  }
}

// A signed percent change, e.g. "+2.0%" or "-4.3%".
export function formatChange(pct) {
  if (pct === null || pct === undefined || Number.isNaN(pct)) return '—';
  return `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`;
}

// Change since 2019, worded for the indicator. Growth is already a percent,
// so its change is stated in percentage points — "+1.03 pts" — never as a
// percent of a percent. Other indicators use a plain percent change.
export function changeLabel(country, indicatorKey) {
  const series = country[indicatorKey];
  const first = series[0];
  const last = series[series.length - 1];
  if (indicatorKey === 'growth') {
    const pts = last - first;
    return `${pts > 0 ? '+' : ''}${pts.toFixed(2)} pts since 2019`;
  }
  const pct = first === 0 ? 0 : ((last - first) / Math.abs(first)) * 100;
  return `${formatChange(pct)} since 2019`;
}
