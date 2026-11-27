/* NationLens charts: small canvas bar and line charts, no libraries. */
function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = w * dpr; canvas.height = height * dpr;
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, w, h: height };
}

function drawBarChart(canvas, labels, values, opts) {
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 240);
  const padL = 46, padB = 30, padT = 14, padR = 10;
  const max = Math.max.apply(null, values) * 1.08;
  const bw = (w - padL - padR) / values.length;
  ctx.clearRect(0, 0, w, h);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#5b6b7a"; ctx.strokeStyle = "#d7dee6"; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const y = padT + (h - padB - padT) * (1 - g / 4);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillText((max * g / 4).toLocaleString("en-US", { maximumFractionDigits: 0 }), 2, y + 4);
  }
  values.forEach((v, i) => {
    const bh = (h - padB - padT) * (v / max);
    const x = padL + i * bw + bw * 0.18, y = h - padB - bh;
    ctx.fillStyle = opts.colors ? opts.colors[i % opts.colors.length] : "#0e7a6d";
    ctx.fillRect(x, y, bw * 0.64, bh);
    ctx.fillStyle = "#17324a";
    ctx.fillText(opts.format ? opts.format(v) : v.toLocaleString("en-US"), x, y - 5);
    ctx.fillStyle = "#5b6b7a";
    ctx.fillText(labels[i], x, h - 10);
  });
}

function drawLineChart(canvas, labels, values, opts) {
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 240);
  const padL = 46, padB = 30, padT = 16, padR = 14;
  const min = Math.min.apply(null, values), max = Math.max.apply(null, values);
  const span = (max - min) || 1, lo = min - span * 0.15, hi = max + span * 0.15;
  const X = (i) => padL + (w - padL - padR) * (i / (values.length - 1));
  const Y = (v) => padT + (h - padB - padT) * (1 - (v - lo) / (hi - lo));
  ctx.clearRect(0, 0, w, h);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#5b6b7a"; ctx.strokeStyle = "#d7dee6";
  for (let g = 0; g <= 4; g++) {
    const y = padT + (h - padB - padT) * (1 - g / 4);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillText((lo + (hi - lo) * g / 4).toFixed(span < 10 ? 1 : 0), 2, y + 4);
  }
  ctx.strokeStyle = opts.color || "#0e7a6d"; ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => { i === 0 ? ctx.moveTo(X(i), Y(v)) : ctx.lineTo(X(i), Y(v)); });
  ctx.stroke();
  ctx.fillStyle = opts.color || "#0e7a6d";
  values.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(X(i), Y(v), 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#17324a";
    ctx.fillText(v.toLocaleString("en-US"), X(i) - 10, Y(v) - 9);
    ctx.fillStyle = opts.color || "#0e7a6d";
  });
  ctx.fillStyle = "#5b6b7a";
  labels.forEach((lb, i) => ctx.fillText(String(lb), X(i) - 10, h - 10));
}
