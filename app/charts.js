// DompetKita — small canvas charts, drawn by hand, no library.
// Every chart reads its numbers from data.js and draws with the canvas
// 2D API. Colours come from the categories so the donut, the bars and
// the tables always agree.

export function setupCanvas(canvas, cssHeight) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const height = cssHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function niceMax(value) {
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 4 ? 4 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function axisLabel(ctx, text, x, y) {
  ctx.fillStyle = '#5b6a62';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y);
}

// Vertical bars, one series. labels sit under each bar, values above.
export function barChart(canvas, items, formatValue) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const pad = { top: 26, right: 8, bottom: 26, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...items.map((item) => item.value)));
  const slot = plotW / items.length;
  const barW = Math.min(54, slot * 0.62);

  ctx.strokeStyle = '#ddd5c2';
  ctx.fillStyle = '#5b6a62';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let grid = 0; grid <= 4; grid++) {
    const y = pad.top + (plotH * grid) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatValue((max * (4 - grid)) / 4), pad.left - 8, y + 4);
  }

  items.forEach((item, i) => {
    const barH = (item.value / max) * plotH;
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + plotH - barH;
    ctx.fillStyle = item.color || '#177a5b';
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [5, 5, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#22302a';
    ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(formatValue(item.value), x + barW / 2, y - 7);
    axisLabel(ctx, item.label, x + barW / 2, height - 8);
  });
}

// Grouped bars: two series side by side per label (income vs spending).
export function groupedBarChart(canvas, labels, seriesA, seriesB, formatValue) {
  const { ctx, width, height } = setupCanvas(canvas, 280);
  const pad = { top: 26, right: 8, bottom: 26, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...seriesA.values, ...seriesB.values));
  const slot = plotW / labels.length;
  const barW = Math.min(30, slot * 0.26);

  ctx.strokeStyle = '#ddd5c2';
  ctx.fillStyle = '#5b6a62';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let grid = 0; grid <= 4; grid++) {
    const y = pad.top + (plotH * grid) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatValue((max * (4 - grid)) / 4), pad.left - 8, y + 4);
  }

  labels.forEach((label, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const pairs = [
      { value: seriesA.values[i], color: seriesA.color },
      { value: seriesB.values[i], color: seriesB.color },
    ];
    pairs.forEach((bar, j) => {
      const barH = (bar.value / max) * plotH;
      const x = cx + (j === 0 ? -barW - 3 : 3);
      ctx.fillStyle = bar.color;
      ctx.beginPath();
      ctx.roundRect(x, pad.top + plotH - barH, barW, barH, [4, 4, 0, 0]);
      ctx.fill();
    });
    axisLabel(ctx, label, cx, height - 8);
  });

  // Legend, drawn above the plot.
  ctx.textAlign = 'left';
  ctx.font = '13px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = seriesA.color;
  ctx.fillRect(pad.left, 4, 12, 12);
  ctx.fillStyle = '#22302a';
  ctx.fillText(seriesA.label, pad.left + 18, 15);
  const secondX = pad.left + 18 + ctx.measureText(seriesA.label).width + 26;
  ctx.fillStyle = seriesB.color;
  ctx.fillRect(secondX, 4, 12, 12);
  ctx.fillStyle = '#22302a';
  ctx.fillText(seriesB.label, secondX + 18, 15);
}

// A line over the same months, for the savings trend.
export function lineChart(canvas, labels, values, formatValue, color) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const pad = { top: 26, right: 14, bottom: 26, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...values));
  const min = Math.min(0, ...values);
  const span = max - min;

  ctx.strokeStyle = '#ddd5c2';
  ctx.fillStyle = '#5b6a62';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let grid = 0; grid <= 4; grid++) {
    const y = pad.top + (plotH * grid) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatValue(min + (span * (4 - grid)) / 4), pad.left - 8, y + 4);
  }

  const point = (i) => ({
    x: pad.left + (plotW * i) / (labels.length - 1),
    y: pad.top + plotH - ((values[i] - min) / span) * plotH,
  });

  ctx.strokeStyle = color || '#177a5b';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  values.forEach((_, i) => {
    const p = point(i);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  values.forEach((value, i) => {
    const p = point(i);
    ctx.fillStyle = color || '#177a5b';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffdf6';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22302a';
    ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(formatValue(value), p.x, p.y - 11);
    axisLabel(ctx, labels[i], p.x, height - 8);
  });
}

// A donut with a hole in the middle; the legend is HTML beside it.
export function donutChart(canvas, items) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 12;
  const inner = outer * 0.58;
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let angle = -Math.PI / 2;

  items.forEach((item) => {
    const sweep = (item.value / total) * Math.PI * 2;
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });

  ctx.fillStyle = '#fffdf6';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#22302a';
  ctx.textAlign = 'center';
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText(items.length + ' categories', cx, cy - 2);
  ctx.fillStyle = '#5b6a62';
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('of November spending', cx, cy + 18);
}
