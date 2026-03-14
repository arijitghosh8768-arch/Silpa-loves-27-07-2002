// proposal.js — Yes/No page with FULL MOBILE TOUCH support
// The No button runs away on: touchstart, mouseenter, and click

const NO_MESSAGES = [
  "No 😒",
  "Are you sure?? 🤔",
  "Pookie please 🥺",
  "I will literally cry 😭",
  "My heart... 💔",
  "PLEASEEEE!! 🙏",
  "You can't catch me 😜"
];

const QUESTIONS = [
  "Will you be my\nGirlfriend? 🥺",
  "You didn't mean that... right? 😟",
  "What if I say pretty please? 🐣",
  "I'll be SO sad without you 😿",
  "My heart is actually breaking 💔",
  "One more chance? I beg you! 🙏",
  "I give up... unless... 👉👈"
];

let noCount  = 0;
let yesScale = 1;

const noBtn  = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const qEl    = document.getElementById('proposalQuestion');
const hint   = document.getElementById('noHint');

// ── Place No button on screen initially ──────────────────
function placeNoBtn() {
  const bw = noBtn.offsetWidth  || 110;
  const bh = noBtn.offsetHeight || 44;
  // Start below the Yes button, centred
  const cx = Math.max(10, window.innerWidth  / 2 - bw / 2);
  const cy = Math.min(window.innerHeight - bh - 20,
             Math.max(60, window.innerHeight * 0.62));
  noBtn.style.left = cx + 'px';
  noBtn.style.top  = cy + 'px';
}

// ── Move No button to a random spot far from current pos ──
function moveNoBtn() {
  const bw  = noBtn.offsetWidth  || 110;
  const bh  = noBtn.offsetHeight || 44;
  const pad = 16;
  const curL = parseFloat(noBtn.style.left) || window.innerWidth  / 2;
  const curT = parseFloat(noBtn.style.top)  || window.innerHeight / 2;

  let nx, ny, dist = 0, tries = 0;
  do {
    nx = pad + Math.random() * (window.innerWidth  - bw - pad * 2);
    ny = pad + Math.random() * (window.innerHeight - bh - pad * 2);
    dist = Math.hypot(nx - curL, ny - curT);
    tries++;
  } while (dist < 130 && tries < 40);

  noBtn.style.left = nx + 'px';
  noBtn.style.top  = ny + 'px';

  // ── Update state ──────────────────────────────────────
  noCount++;
  const idx = Math.min(noCount, NO_MESSAGES.length - 1);

  noBtn.textContent  = NO_MESSAGES[idx];

  // Shrink & fade the No button
  noBtn.style.fontSize = Math.max(0.45, 1.0  - noCount * 0.07) + 'rem';
  noBtn.style.opacity  = Math.max(0.12, 1.0  - noCount * 0.10);
  noBtn.style.padding  =
    `${Math.max(0.2, 0.6 - noCount * 0.04)}rem ` +
    `${Math.max(0.5, 1.8 - noCount * 0.15)}rem`;

  // Grow Yes button
  yesScale += 0.22;
  yesBtn.style.fontSize = (1.3 * yesScale) + 'rem';
  yesBtn.style.padding  = `${1.0 * yesScale}rem ${3.0 * yesScale}rem`;

  // Update question text
  if (qEl) {
    qEl.innerHTML = QUESTIONS[Math.min(noCount, QUESTIONS.length - 1)]
      .replace('\n', '<br/>');
  }

  if (noCount >= 4 && hint) hint.textContent = "You literally cannot catch it! 😂";
  if (noCount >= 6 && hint) hint.textContent = "Just press Yes already 😭💕";
}

// ── Event listeners ───────────────────────────────────────
// touchstart  — fires immediately on tap (mobile)
noBtn.addEventListener('touchstart', function (e) {
  e.preventDefault();   // prevents the ghost click that follows
  moveNoBtn();
}, { passive: false });

// mouseenter  — runs away as cursor approaches (desktop)
noBtn.addEventListener('mouseenter', moveNoBtn);

// click       — fallback for devices where touchstart isn't caught
noBtn.addEventListener('click', function (e) {
  e.preventDefault();
  moveNoBtn();
});

// ── Yes ───────────────────────────────────────────────────
function sayYes() {
  const screen  = document.getElementById('proposalScreen');
  const yesScr  = document.getElementById('yesScreen');

  noBtn.style.display = 'none';
  screen.style.display = 'none';
  yesScr.classList.remove('hidden');

  launchConfetti();
}

// ── Confetti ──────────────────────────────────────────────
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ff69b4','#ff1493','#ffb6c1','#ffd700','#da70d6','#ff6347','#e0185a','#00bfff'];
  const pieces = Array.from({ length: 180 }, () => ({
    x:   Math.random() * canvas.width,
    y:   Math.random() * canvas.height - canvas.height,
    r:   Math.random() * 7 + 3,
    c:   colors[Math.floor(Math.random() * colors.length)],
    sp:  Math.random() * 3 + 2,
    ta:  0,
    tai: Math.random() * 0.07 + 0.04,
  }));

  let frame = 0;
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.lineWidth   = p.r / 2;
      ctx.strokeStyle = p.c;
      ctx.moveTo(p.x + Math.sin(p.ta) * 15 + p.r / 3, p.y);
      ctx.lineTo(p.x + Math.sin(p.ta) * 15, p.y + p.r);
      ctx.stroke();
      p.ta += p.tai;
      p.y  += p.sp;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
    });
    if (frame++ < 420) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  })();
}

// ── Init ──────────────────────────────────────────────────
window.addEventListener('load', placeNoBtn);

// Re-clamp if window resizes
window.addEventListener('resize', () => {
  const bw = noBtn.offsetWidth  || 110;
  const bh = noBtn.offsetHeight || 44;
  const l  = Math.min(parseFloat(noBtn.style.left) || 0, window.innerWidth  - bw - 10);
  const t  = Math.min(parseFloat(noBtn.style.top)  || 0, window.innerHeight - bh - 10);
  noBtn.style.left = Math.max(10, l) + 'px';
  noBtn.style.top  = Math.max(10, t) + 'px';
});
