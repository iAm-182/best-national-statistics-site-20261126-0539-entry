// NusaStat charts: small SVG line and bar charts drawn from the data in
// data.js. No library, no network — the numbers become SVG in the browser.
// Every chart is labelled with its unit and source by the page that uses it.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#1c2420';
const MUTED = '#5d6b66';
const TEAL = '#0e4f4a';
const TEAL_LIGHT = '#2a7a72';
const AMBER = '#c47b12';
const GRID = '#dfe6e1';

function el(name, attrs, text) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + s * 0.001; v += s) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, '');
}

// A line chart with dots and value labels. `series` is [[year, value], ...].
// `highlightYear` draws a marker ring on one year (the year selector's pick).
export function lineChart(series, { width = 760, height = 300, unit = '', highlightYear = null } = {}) {
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const w = width - padL - padR, h = height - padT - padB;
  const xs = series.map(([y]) => y);
  const ys = series.map(([, v]) => v);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.25);
  if (min === max) { min -= 1; max += 1; }
  const x = (i) => padL + (xs.length === 1 ? w / 2 : (i / (xs.length - 1)) * w);
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': `Line chart, ${unit}`.trim(),
  });
  for (const t of niceTicks(min, max, 4)) {
    svg.appendChild(el('line', { x1: padL, y1: y(t), x2: width - padR, y2: y(t), stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: y(t) + 4, 'text-anchor': 'end', fill: MUTED, 'font-size': 12 }, fmt(t)));
  }
  const pts = series.map(([, v], i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  svg.appendChild(el('polyline', { points: pts, fill: 'none', stroke: TEAL, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  series.forEach(([yr, v], i) => {
    const hot = highlightYear === yr;
    svg.appendChild(el('circle', {
      cx: x(i), cy: y(v), r: hot ? 6 : 3.5,
      fill: hot ? AMBER : '#fff', stroke: hot ? AMBER : TEAL, 'stroke-width': 2,
    }));
    if (i % 2 === 0 || hot || i === series.length - 1) {
      svg.appendChild(el('text', {
        x: x(i), y: y(v) - 10, 'text-anchor': 'middle',
        fill: INK, 'font-size': 12, 'font-weight': hot ? 700 : 400,
      }, fmt(v)));
    }
    svg.appendChild(el('text', { x: x(i), y: height - 10, 'text-anchor': 'middle', fill: MUTED, 'font-size': 12 }, String(yr)));
  });
  return svg;
}

// A vertical bar chart. Negative values hang below the zero line.
export function barChart(series, { width = 760, height = 300, unit = '', highlightYear = null } = {}) {
  const padL = 52, padR = 14, padT = 22, padB = 34;
  const w = width - padL - padR, h = height - padT - padB;
  const ys = series.map(([, v]) => v);
  let min = Math.min(0, ...ys), max = Math.max(...ys);
  if (max === min) { max += 1; }
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': `Bar chart, ${unit}`.trim(),
  });
  for (const t of niceTicks(min, max, 4)) {
    svg.appendChild(el('line', { x1: padL, y1: y(t), x2: width - padR, y2: y(t), stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: y(t) + 4, 'text-anchor': 'end', fill: MUTED, 'font-size': 12 }, fmt(t)));
  }
  const slot = w / series.length;
  const bw = Math.min(46, slot * 0.62);
  series.forEach(([yr, v], i) => {
    const cx = padL + slot * i + slot / 2;
    const hot = highlightYear === yr;
    svg.appendChild(el('rect', {
      x: cx - bw / 2, y: Math.min(y(v), y(0)), width: bw, height: Math.abs(y(v) - y(0)),
      fill: v < 0 ? '#b3382e' : hot ? AMBER : TEAL, rx: 3,
    }));
    svg.appendChild(el('text', {
      x: cx, y: (v < 0 ? y(v) + 16 : y(v) - 7), 'text-anchor': 'middle',
      fill: v < 0 ? '#b3382e' : INK, 'font-size': 12, 'font-weight': hot ? 700 : 400,
    }, fmt(v)));
    svg.appendChild(el('text', { x: cx, y: height - 10, 'text-anchor': 'middle', fill: MUTED, 'font-size': 12 }, String(yr)));
  });
  if (min < 0) svg.appendChild(el('line', { x1: padL, y1: y(0), x2: width - padR, y2: y(0), stroke: INK, 'stroke-width': 1 }));
  return svg;
}

// A horizontal bar list, used for shares (sectors, age groups). Pure SVG so
// it scales and prints like the rest of the page.
export function shareBars(items, { width = 760, unit = '%' } = {}) {
  const rowH = 34, padT = 6, padB = 8;
  const height = padT + items.length * rowH + padB;
  const max = Math.max(...items.map((d) => d.value));
  const labelW = 210, valueW = 56;
  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': `Shares, ${unit}`,
  });
  items.forEach((d, i) => {
    const cy = padT + i * rowH + rowH / 2;
    const barW = (width - labelW - valueW - 16) * (d.value / max);
    svg.appendChild(el('text', { x: 0, y: cy + 4, fill: INK, 'font-size': 13 }, d.name));
    svg.appendChild(el('rect', {
      x: labelW, y: cy - 9, width: Math.max(2, barW), height: 18,
      fill: i === 0 ? AMBER : TEAL, rx: 3,
    }));
    svg.appendChild(el('text', {
      x: labelW + barW + 8, y: cy + 4, fill: INK, 'font-size': 13, 'font-weight': 600,
    }, `${fmt(d.value)}${unit}`));
  });
  return svg;
}
