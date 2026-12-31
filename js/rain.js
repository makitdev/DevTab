// Optional background effects. Off by default, paused when the tab is hidden,
// and animated modes never run if the OS asks for reduced motion.

const GLYPHS = "01{}<>/\\|;:$#&*+=-_".split("");
const SIZE = 14;

let canvas = null;
let ctx = null;
let mode = "off";
let raf = 0;
let last = 0;
let drops = [];
let streaks = [];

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

function frame(ts) {
  raf = requestAnimationFrame(frame);
  if (document.hidden) return;
  if (mode === "matrix") drawMatrix(ts);
  else if (mode === "rain") drawRain(ts);
}

function stopCanvas() {
  cancelAnimationFrame(raf);
  raf = 0;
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
  const animated = (wanted === "rain" || wanted === "matrix") && !reduced;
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
  canvas.hidden = false;
  resize();
  window.addEventListener("resize", resize);
  raf = requestAnimationFrame(frame);
}

export function setRain(enabled) {
  setEffect(enabled ? "matrix" : "off");
}
