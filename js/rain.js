// Optional background effects. Off by default, paused when the tab is hidden,
// and animated modes never run if the OS asks for reduced motion.

const GLYPHS = "01{}<>/\\|;:$#&*+=-_".split("");
const SIZE = 14;
const ANIMATED = new Set(["rain", "matrix", "timeline"]);
const STRANDS = [
  { color: "#00FF9D", amp: 28, freq: 0.0032, speed: 0.00055, phase: 0.0, offset: -42 },
  { color: "#FFD700", amp: 22, freq: 0.0038, speed: 0.00048, phase: 1.1, offset: -28 },
  { color: "#00FF9D", amp: 34, freq: 0.0026, speed: 0.00062, phase: 2.3, offset: -14 },
  { color: "#FFD700", amp: 26, freq: 0.0041, speed: 0.00052, phase: 3.4, offset: 0 },
  { color: "#00FF9D", amp: 30, freq: 0.0029, speed: 0.00044, phase: 4.5, offset: 16 },
  { color: "#FFD700", amp: 24, freq: 0.0035, speed: 0.00058, phase: 5.2, offset: 30 },
  { color: "#00FF9D", amp: 20, freq: 0.0044, speed: 0.00067, phase: 0.8, offset: 46 },
  { color: "#FFD700", amp: 32, freq: 0.0024, speed: 0.00041, phase: 2.9, offset: -58 },
];

let canvas = null;
let ctx = null;
let mode = "off";
let raf = 0;
let last = 0;
let startedAt = 0;
let drops = [];
let streaks = [];
let sparks = [];

function resize() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drops = Array.from({ length: Math.ceil(canvas.width / SIZE) }, () => Math.floor(Math.random() * -40));
  const count = Math.max(40, Math.min(140, Math.floor(canvas.width / 14)));
  streaks = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: 10 + Math.random() * 18,
    speed: 4 + Math.random() * 6,
    alpha: 0.25 + Math.random() * 0.45,
  }));
  sparks = Array.from({ length: 28 }, (_, i) => ({
    strand: i % STRANDS.length,
    t: Math.random(),
    speed: 0.0008 + Math.random() * 0.0014,
    r: 1.2 + Math.random() * 1.6,
  }));
}

function strandY(s, x, w, h, ts) {
  const nx = x / Math.max(1, w);
  const branch = Math.sin(nx * Math.PI * 2 + ts * 0.00035 + s.phase) * 26 * nx;
  return h * 0.5 + s.offset + branch + Math.sin(x * s.freq + ts * s.speed + s.phase) * s.amp;
}

function drawMatrix(ts) {
  if (ts - last < 55) return;
  last = ts;
  const cs = getComputedStyle(document.documentElement);
  ctx.globalCompositeOperation = "source-over";
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = cs.getPropertyValue("--bg").trim() || "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 1;
  ctx.fillStyle = cs.getPropertyValue("--accent").trim() || "#0f0";
  ctx.font = `${SIZE}px monospace`;
  for (let i = 0; i < drops.length; i++) {
    ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * SIZE, drops[i] * SIZE);
    if (drops[i] * SIZE > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}

function drawRain(ts) {
  if (ts - last < 33) return;
  last = ts;
  const cs = getComputedStyle(document.documentElement);
  ctx.globalCompositeOperation = "source-over";
  ctx.shadowBlur = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = cs.getPropertyValue("--accent2").trim() || "#58a6ff";
  ctx.lineWidth = 1;
  for (const s of streaks) {
    ctx.globalAlpha = s.alpha;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - 1.5, s.y + s.len);
    ctx.stroke();
    s.y += s.speed;
    s.x -= 0.4;
    if (s.y > canvas.height + s.len) {
      s.y = -s.len;
      s.x = Math.random() * (canvas.width + 80);
    }
  }
  ctx.globalAlpha = 1;
}

function drawTimeline(ts) {
  if (ts - last < 33) return;
  last = ts;
  if (!startedAt) startedAt = ts;
  const elapsed = ts - startedAt;
  // 1.2s entrance surge smoothly settling into a subtle idle glow.
  const energy = elapsed < 1200 ? 0.3 + 0.7 * Math.sin((elapsed / 1200) * Math.PI) : 0.42;
  const w = canvas.width;
  const h = canvas.height;
  const step = Math.max(12, Math.floor(w / 80));

  ctx.globalCompositeOperation = "source-over";
  ctx.shadowBlur = 0;
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";

  for (const s of STRANDS) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) {
      const y = strandY(s, x, w, h, ts);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 10 * energy;
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = 0.55 * energy;
    ctx.stroke();
  }

  for (const sp of sparks) {
    sp.t = (sp.t + sp.speed) % 1;
    const s = STRANDS[sp.strand];
    const x = sp.t * w;
    const y = strandY(s, x, w, h, ts);
    ctx.beginPath();
    ctx.arc(x, y, sp.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 8;
    ctx.globalAlpha = Math.min(1, 0.85 * energy);
    ctx.fill();
  }

  ctx.globalCompositeOperation = "source-over";
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}

function frame(ts) {
  raf = requestAnimationFrame(frame);
  if (document.hidden) return;
  if (mode === "matrix") drawMatrix(ts);
  else if (mode === "rain") drawRain(ts);
  else if (mode === "timeline") drawTimeline(ts);
}

function stopCanvas() {
  cancelAnimationFrame(raf);
  raf = 0;
  startedAt = 0;
  window.removeEventListener("resize", resize);
  if (ctx && canvas) {
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  if (canvas) canvas.hidden = true;
}

export function setEffect(next) {
  const wanted = typeof next === "string" ? next : "off";
  document.body?.classList.toggle("scanlines", wanted === "scanlines");
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const animated = ANIMATED.has(wanted) && !reduced;
  const target = animated ? wanted : "off";
  if (target === mode && (target !== "off" || !raf)) return;
  stopCanvas();
  mode = target;
  if (!animated) return;
  canvas ||= document.getElementById("rain");
  if (!canvas) { mode = "off"; return; }
  ctx = canvas.getContext("2d");
  if (!ctx) { mode = "off"; return; }
  last = 0;
  startedAt = 0;
  canvas.hidden = false;
  resize();
  window.addEventListener("resize", resize);
  raf = requestAnimationFrame(frame);
}

export function setRain(enabled) {
  setEffect(enabled ? "matrix" : "off");
}
