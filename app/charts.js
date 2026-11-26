// NusaData chart builders — small SVG charts drawn from data, no library.
// Each function returns an SVG string: a line chart, a bar chart, a
// horizontal bar chart and a donut chart. All text is drawn inside the
// SVG so the charts stay readable in a screenshot. The SVG strings are
// inserted into the page with innerHTML, so no xmlns attribute is needed.

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const s = String(Math.round(v * 100) / 100);
  return s;
}

// Line chart with dots, value labels and a zero line when values cross it.
export function lineChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const color = opts.color || '#0f4c5c';
  const values = points.map((p) => p.value);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  let min = Math.min(rawMin, 0);
  let max = Math.max(rawMax);
  min = Math.min(min, 0);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const x = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  // Ticks stay inside the data's own range so no tick label lands
  // outside the plot or on top of a point's value label.
  const ticks = niceTicks(rawMin, rawMax, 4).filter((t) => t >= rawMin - 1e-9 && t <= rawMax + 1e-9);
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Line chart')}">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3e0d8" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="#6b7280">${fmtTick(t)}</text>`;
  }
  const zeroY = y(0);
  if (zeroY > padT && zeroY < h - padB) {
    out += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#9aa5a0" stroke-width="1.2"/>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2.5"/>`;
    out += `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#1f2937">${p.value}</text>`;
    out += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="#6b7280">${esc(p.label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Vertical bar chart with value labels on top of each bar.
export function barChart(bars, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const color = opts.color || '#2e7d6b';
  const values = bars.map((b) => b.value);
  const max = Math.max(...values) * 1.12 || 1;
  const min = Math.min(0, ...values);
  const slot = (w - padL - padR) / bars.length;
  const barW = Math.min(64, slot * 0.62);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const ticks = niceTicks(min, max, 4).filter((t) => t <= max + 1e-9);
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Bar chart')}">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3e0d8" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="#6b7280">${fmtTick(t)}</text>`;
  }
  bars.forEach((b, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(b.value, 0));
    const bottom = y(Math.min(b.value, 0));
    const fill = b.color || color;
    out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bottom - top, 1).toFixed(1)}" rx="4" fill="${fill}"/>`;
    out += `<text x="${cx}" y="${top - 8}" text-anchor="middle" font-size="12" font-weight="600" fill="#1f2937">${b.display || b.value}</text>`;
    out += `<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="12" fill="#6b7280">${esc(b.label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Horizontal bar chart, best for ranked lists such as provinces.
export function hbarChart(bars, opts = {}) {
  const rowH = opts.rowHeight || 40;
  const w = opts.width || 720;
  const padL = opts.labelWidth || 150;
  const padR = 64;
  const padT = 8;
  const h = padT + bars.length * rowH + 8;
  const max = Math.max(...bars.map((b) => b.value)) * 1.08 || 1;
  const color = opts.color || '#0f4c5c';
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Horizontal bar chart')}">`;
  bars.forEach((b, i) => {
    const y = padT + i * rowH;
    const bw = ((b.value / max) * (w - padL - padR)).toFixed(1);
    out += `<text x="${padL - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="13" fill="#1f2937">${esc(b.label)}</text>`;
    out += `<rect x="${padL}" y="${y + 7}" width="${bw}" height="${rowH - 16}" rx="4" fill="${b.color || color}"/>`;
    out += `<text x="${padL + Number(bw) + 8}" y="${y + rowH / 2 + 4}" font-size="13" font-weight="600" fill="#1f2937">${b.display || b.value}</text>`;
  });
  out += '</svg>';
  return out;
}

// Donut chart with a centre total and a legend drawn beside it.
export function donutChart(slices, opts = {}) {
  const size = opts.size || 220;
  const thick = opts.thickness || 34;
  const r = size / 2 - thick / 2 - 4;
  const cx = size / 2;
  const cy = size / 2;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let angle = -Math.PI / 2;
  let out = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || 'Donut chart')}">`;
  for (const s of slices) {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    out += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${s.color}" stroke-width="${thick}"/>`;
    angle = a1;
  }
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#1f2937">${esc(opts.centre || '')}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7280">${esc(opts.centreLabel || '')}</text>`;
  out += '</svg>';
  return out;
}
