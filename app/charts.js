// Nusantara Stats — chart builders.
// Every chart is drawn by hand as inline SVG from the data in data.js.
// No chart library, no network request, no canvas dependency.

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const tick = nice * mag;
  const start = Math.floor(min / tick) * tick;
  const ticks = [];
  for (let v = start; v <= max + tick * 0.5; v += tick) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v).toLocaleString('en-US'));
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 100) / 100);
}

// Line chart for a yearly series: values is {year: number}, years is [2019..2024].
export function lineChart(series, years, opts = {}) {
  const width = 640;
  const height = 260;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const vals = years.map((y) => series.values[y]);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (min > 0 && min / max > 0.6) min = min - (max - min) * 0.4;
  if (min < 0) min = Math.min(min * 1.15, min - 0.5);
  else if (min > 0) min = Math.max(0, min);
  max = max + (max - min) * 0.08;
  const x = (i) => padL + (i * (width - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((max - v) * (height - padT - padB)) / (max - min);
  const ticks = niceTicks(min, max, 4);
  let s = svgOpen(width, height, `${series.label} line chart, ${years[0]} to ${years[years.length - 1]}`);
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="#e3e8ef" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(t)}</text>`;
  }
  const points = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${points}" fill="none" stroke="${opts.color || '#0e7490'}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  vals.forEach((v, i) => {
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#ffffff" stroke="${opts.color || '#0e7490'}" stroke-width="2.5"/>`;
    s += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${fmtTick(v)}</text>`;
  });
  years.forEach((yr, i) => {
    s += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#64748b">${yr}</text>`;
  });
  s += '</svg>';
  return s;
}

// Vertical bar chart for a yearly series.
export function barChart(series, years, opts = {}) {
  const width = 640;
  const height = 260;
  const padL = 52;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const vals = years.map((y) => series.values[y]);
  const min = Math.min(0, ...vals);
  const max = Math.max(...vals) * 1.12;
  const x = (i) => padL + (i * (width - padL - padR)) / years.length;
  const bw = ((width - padL - padR) / years.length) * 0.55;
  const y = (v) => padT + ((max - v) * (height - padT - padB)) / (max - min);
  const zeroY = y(0);
  const ticks = niceTicks(min, max, 4);
  let s = svgOpen(width, height, `${series.label} bar chart, ${years[0]} to ${years[years.length - 1]}`);
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="#e3e8ef" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(t)}</text>`;
  }
  s += `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="#94a3b8" stroke-width="1.5"/>`;
  vals.forEach((v, i) => {
    const top = v >= 0 ? y(v) : zeroY;
    const h = Math.abs(y(v) - zeroY);
    const color = v < 0 ? '#dc2626' : opts.color || '#0e7490';
    s += `<rect x="${(x(i) + ((width - padL - padR) / years.length - bw) / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x(i) + (width - padL - padR) / years.length / 2).toFixed(1)}" y="${(v >= 0 ? top - 6 : top + h + 14).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${fmtTick(v)}</text>`;
    s += `<text x="${(x(i) + (width - padL - padR) / years.length / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#64748b">${years[i]}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bar chart for labelled shares (islands, age groups, provinces).
export function hbarChart(rows, opts = {}) {
  const width = 640;
  const rowH = 34;
  const padL = 170;
  const padR = 56;
  const padT = 8;
  const height = padT + rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  let s = svgOpen(width, height, opts.label || 'Horizontal bar chart');
  rows.forEach((r, i) => {
    const cy = padT + i * rowH + rowH / 2;
    const w = ((width - padL - padR) * r.value) / max;
    s += `<text x="${padL - 10}" y="${cy + 4}" text-anchor="end" font-size="12" fill="#0f172a">${r.label}</text>`;
    s += `<rect x="${padL}" y="${cy - 9}" width="${Math.max(w, 2).toFixed(1)}" height="18" rx="4" fill="${r.color || opts.color || '#0e7490'}"/>`;
    s += `<text x="${padL + w + 8}" y="${cy + 4}" font-size="12" font-weight="600" fill="#0f172a">${r.display}</text>`;
  });
  s += '</svg>';
  return s;
}
