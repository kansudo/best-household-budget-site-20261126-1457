// charts.js — the site's own canvas charts, no library.
// A donut for the spending breakdown and grouped bars for income vs
// spending. All colours come from the site's palette in style.css.

const INK = '#22301f';
const MUTED = '#5d6b58';
const GRID = '#ddd6c4';
export const PALETTE = ['#2e5d3a', '#c98a1b', '#4a7a8c', '#8a5a7a', '#6b7f2a', '#b0522f', '#3f5a78', '#7a6a3f', '#5d7a6b', '#a03d3d', '#8c8c8c'];

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/** Donut: rows [{ label, value }]. Centre shows the total. */
export function donutChart(canvas, rows, format) {
  const { ctx, w, h } = setup(canvas);
  const total = rows.reduce((s, r) => s + r.value, 0);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  let a = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.arc(cx, cy, inner, a + sweep, a, true);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(format(total), cx, cy - 8);
  ctx.fillStyle = MUTED;
  ctx.font = '12px -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('spent this month', cx, cy + 12);
}

/** Grouped bars: rows [{ label, a, b }], a = income, b = spending. */
export function groupedBarChart(canvas, rows, format) {
  const { ctx, w, h } = setup(canvas);
  const padL = 52;
  const padR = 8;
  const padT = 14;
  const padB = 26;
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b])) * 1.08;
  const x0 = padL;
  const x1 = w - padR;
  const y0 = padT;
  const y1 = h - padB;
  const y = (v) => y1 - (v / max) * (y1 - y0);
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.fillStyle = MUTED;
  ctx.font = '11px -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.08 / 4) * g;
    ctx.beginPath();
    ctx.moveTo(x0, y(v));
    ctx.lineTo(x1, y(v));
    ctx.stroke();
    ctx.fillText(format(v), x0 - 8, y(v));
  }
  const slot = (x1 - x0) / rows.length;
  const bw = Math.min(22, slot / 3.4);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  rows.forEach((row, i) => {
    const cx = x0 + slot * i + slot / 2;
    ctx.fillStyle = '#2e5d3a';
    ctx.fillRect(cx - bw - 2, y(row.a), bw, y1 - y(row.a));
    ctx.fillStyle = '#c98a1b';
    ctx.fillRect(cx + 2, y(row.b), bw, y1 - y(row.b));
    ctx.fillStyle = INK;
    ctx.fillText(row.label, cx, y1 + 8);
  });
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'left';
  ctx.fillText('■ income', x0, 2);
  ctx.fillStyle = '#c98a1b';
  ctx.fillText('■ spending', x0 + 78, 2);
}
