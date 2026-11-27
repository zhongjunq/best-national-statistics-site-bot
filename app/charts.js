// Hand-drawn canvas charts for NationStat. No chart library: every line,
// gridline and label below is drawn by these two functions, so the site
// stays dependency-free and offline.
//
// Both functions take a <canvas> that already sits in the page at the
// size its CSS gives it. They scale for the device pixel ratio so lines
// stay crisp on retina and phone screens.

const INK = '#1d3557';
const GRID = '#dbe4ee';
const MUTED = '#5b6b7d';
const ACCENT = '#0f766e';
const ACCENT_SOFT = '#14b8a6';
const NEGATIVE = '#b45309';

function setupCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, rect.width, rect.height);
  return { ctx, width: rect.width, height: rect.height };
}

// Nice round step for an axis: 1, 2, 2.5, 5 or 10 times a power of ten.
function niceStep(range, targetSteps) {
  const raw = range / Math.max(1, targetSteps);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return step * mag;
}

// Draw a line chart of one indicator over YEARS for one country.
// `values` is an array parallel to `years`; `formatTick` prints axis ticks.
export function drawLineChart(canvas, years, values, formatTick, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const color = options.color ?? ACCENT;
  const padLeft = options.padLeft ?? 52;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;

  const xAt = (i) => padLeft + (plotW * i) / Math.max(1, years.length - 1);
  const yAt = (v) => padTop + plotH * (1 - (v - lo) / (hi - lo));

  // Horizontal gridlines with value labels.
  const step = niceStep(hi - lo, 4);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
    const y = yAt(v);
    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(formatTick(v), padLeft - 8, y);
  }

  // Year labels along the bottom.
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  years.forEach((year, i) => {
    ctx.fillStyle = MUTED;
    ctx.fillText(String(year), xAt(i), height - padBottom + 8);
  });

  // The line itself, with a soft fill underneath.
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(v));
    else ctx.lineTo(xAt(i), yAt(v));
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.lineTo(xAt(values.length - 1), padTop + plotH);
  ctx.lineTo(xAt(0), padTop + plotH);
  ctx.closePath();
  ctx.fillStyle = options.fill ?? 'rgba(15, 118, 110, 0.08)';
  ctx.fill();

  // Dots and the latest value callout.
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(v), i === values.length - 1 ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

// Draw a horizontal bar chart: one bar per entry, longest bar at the top.
// `entries` is [{ label, value }], already in the order to display.
// Bars below zero (GDP growth) grow left from the zero line in amber.
export function drawBarChart(canvas, entries, formatTick, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const color = options.color ?? ACCENT;
  const padLeft = options.padLeft ?? 96;
  const padRight = 56;
  const padTop = 8;
  const padBottom = 8;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const values = entries.map((e) => e.value);
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const zeroX = padLeft + (plotW * (0 - min)) / span;
  const xAt = (v) => padLeft + (plotW * (v - min)) / span;

  const rowH = plotH / Math.max(1, entries.length);
  const barH = Math.min(22, rowH * 0.62);

  ctx.font = '12px system-ui, sans-serif';
  entries.forEach((entry, i) => {
    const cy = padTop + rowH * i + rowH / 2;
    const y = cy - barH / 2;
    const negative = entry.value < 0;
    const barColor = negative ? NEGATIVE : options.barColor?.(entry, i) ?? color;
    const x0 = negative ? xAt(entry.value) : zeroX;
    const w = Math.abs(xAt(entry.value) - zeroX);
    ctx.fillStyle = barColor;
    ctx.beginPath();
    ctx.roundRect(x0, y, Math.max(2, w), barH, 3);
    ctx.fill();

    // Country label on the left.
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(entry.label, padLeft - 10, cy);

    // Value label at the bar's end.
    ctx.fillStyle = negative ? NEGATIVE : INK;
    ctx.textAlign = negative ? 'right' : 'left';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(formatTick(entry.value), negative ? x0 - 6 : x0 + w + 6, cy);
    ctx.font = '12px system-ui, sans-serif';
  });

  // Zero line when bars run both ways.
  if (min < 0) {
    ctx.strokeStyle = MUTED;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(zeroX, padTop);
    ctx.lineTo(zeroX, height - padBottom);
    ctx.stroke();
  }
}

// A thin inline bar for tables: 0-100% of the cell, single colour.
export function drawMiniBar(canvas, fraction, color = ACCENT_SOFT) {
  const { ctx, width, height } = setupCanvas(canvas);
  const w = Math.max(0, Math.min(1, fraction)) * width;
  ctx.fillStyle = '#e6edf3';
  ctx.beginPath();
  ctx.roundRect(0, height / 2 - 4, width, 8, 4);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(0, height / 2 - 4, Math.max(3, w), 8, 4);
  ctx.fill();
}
