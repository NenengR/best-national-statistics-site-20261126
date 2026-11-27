// Valdoria Statistics — small SVG chart builders. No library: each function
// takes plain data and returns an SVG string the views drop into the page.
const TEAL = "#0f4c4c";
const AMBER = "#d9930d";
const LIGHT = "#7fb3b0";
const GRID = "#e3ddcc";

function niceMax(values) {
  const max = Math.max(...values);
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / step) * step;
}

function axisLabels(max, ticks) {
  const out = [];
  for (let i = 0; i <= ticks; i++) out.push((max * i) / ticks);
  return out;
}

// Line chart: points {year, value}, valueLabel shown on the last point.
export function lineChart(points, opts = {}) {
  const w = opts.width ?? 520, h = opts.height ?? 260;
  const padL = 44, padR = 14, padT = 14, padB = 28;
  const values = points.map((p) => p.value);
  const max = niceMax(values);
  const min = Math.min(...values) * 0.92;
  const x = (i) => padL + ((w - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  const grid = axisLabels(max, 4)
    .map((v) => `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="${GRID}"/><text class="chart-label" x="${padL - 6}" y="${y(v) + 4}" text-anchor="end">${Math.round(v)}</text>`)
    .join("");
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const dots = points
    .filter((_, i) => i % 2 === 0 || i === points.length - 1)
    .map((p, _, arr) => {
      const i = points.indexOf(p);
      return `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="${TEAL}"/>`;
    })
    .join("");
  const years = points
    .filter((_, i) => i % 2 === 0 || i === points.length - 1)
    .map((p) => {
      const i = points.indexOf(p);
      return `<text class="chart-label" x="${x(i)}" y="${h - 8}" text-anchor="middle">${p.year}</text>`;
    })
    .join("");
  const last = points[points.length - 1];
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart">
    ${grid}<path d="${line}" fill="none" stroke="${TEAL}" stroke-width="2.5"/>${dots}${years}
    <text class="chart-value" x="${x(points.length - 1) - 4}" y="${y(last.value) - 10}" text-anchor="end">${last.value} (${last.year})</text>
  </svg>`;
}

// Horizontal bar chart: rows {label, value} with a unit suffix.
export function barChart(rows, opts = {}) {
  const w = opts.width ?? 520, rowH = 30, padL = 92, padR = 58, padT = 6;
  const h = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y = padT + i * rowH;
      const bw = ((w - padL - padR) * r.value) / max;
      return `<text class="chart-label" x="${padL - 8}" y="${y + 15}" text-anchor="end">${r.label}</text>
      <rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : TEAL}"/>
      <text class="chart-value" x="${padL + bw + 6}" y="${y + 15}">${r.value}${opts.suffix ?? ""}</text>`;
    })
    .join("");
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart">${bars}</svg>`;
}

// Donut chart: slices {label, value}; legend printed beside the ring.
export function donutChart(slices, opts = {}) {
  const size = opts.size ?? 220, r = 78, cx = 110, cy = 110;
  const total = slices.reduce((s, x) => s + x.value, 0);
  const colors = [TEAL, AMBER, LIGHT, "#c9a86a", "#5a6b6b"];
  let angle = -90;
  const arcs = slices
    .map((s, i) => {
      const frac = s.value / total;
      const a0 = (angle * Math.PI) / 180, a1 = ((angle + frac * 360) * Math.PI) / 180;
      angle += frac * 360;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="30"/>`;
    })
    .join("");
  const legend = slices
    .map((s, i) => `<div style="display:flex;gap:8px;align-items:center;margin:5px 0;font-size:14px">
      <span style="width:12px;height:12px;border-radius:3px;background:${colors[i % colors.length]};display:inline-block"></span>
      <span>${s.label} — <strong>${s.value}%</strong></span></div>`)
    .join("");
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    <svg width="${size}" height="${size}" viewBox="0 0 220 220" role="img" aria-label="Donut chart">${arcs}
    <text x="110" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#0a3333" font-family="Segoe UI, sans-serif">100%</text>
    <text x="110" y="126" text-anchor="middle" font-size="11" fill="#5a6b6b" font-family="Segoe UI, sans-serif">of GDP</text></svg>
    <div>${legend}</div></div>`;
}
