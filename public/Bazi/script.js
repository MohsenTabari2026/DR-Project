// ---------- ID Generator ----------
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const suggestedIdInput = document.getElementById("suggestedId");
const generateBtn = document.getElementById("generateBtn");

function cleanPart(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function randomChunk(len = 3) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function makeSuggestedId(first, last) {
  const f = cleanPart(first);
  const l = cleanPart(last);

  if (!f || !l) return "";

  const patterns = [
    `${f}_${l}.${randomChunk(2)}`,
    `${f}.${l}_${randomChunk(3)}`,
    `${f}_${l}${randomChunk(2)}`,
    `${f[0] || "x"}.${l}_${randomChunk(4)}`,
    `${f}_${l[0] || "x"}.${randomChunk(3)}`,
    `${f}${l}_${randomChunk(2)}.${randomChunk(2)}`,
  ];

  return patterns[Math.floor(Math.random() * patterns.length)];
}

generateBtn.addEventListener("click", () => {
  const first = firstNameInput.value;
  const last = lastNameInput.value;

  const id = makeSuggestedId(first, last);
  suggestedIdInput.value = id || "Please enter both names in English";
});

// ---------- Moving letters/numbers background ----------
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz";

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createParticles();
}

function createParticles() {
  const count = Math.floor((canvas.width * canvas.height) / 14000);
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    char: CHARSET[Math.floor(Math.random() * CHARSET.length)],
    size: 12 + Math.random() * 16,
    speedY: 0.3 + Math.random() * 1.1,
    speedX: -0.25 + Math.random() * 0.5,
    alpha: 0.15 + Math.random() * 0.45,
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particles) {
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = Math.random() > 0.82 ? "#ff6b8a" : "#ffffff";
    ctx.font = `${p.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillText(p.char, p.x, p.y);

    p.y += p.speedY;
    p.x += p.speedX;

    if (p.y > p.height + 30) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
      p.char = CHARSET[Math.floor(Math.random() * CHARSET.length)];
    }
    if (p.x < -30) p.x = canvas.width + 10;
    if (p.x > canvas.width + 30) p.x = -10;
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();