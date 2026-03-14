// main.js — Index page

function openEnvelope() {
  const intro   = document.getElementById('introScreen');
  const content = document.getElementById('mainContent');
  const nav     = document.getElementById('loveNav');

  intro.style.transition = 'opacity 0.5s';
  intro.style.opacity = '0';
  setTimeout(() => {
    intro.style.display = 'none';
    content.classList.remove('hidden');
    nav.classList.remove('hidden');
    spawnPetals();
  }, 500);
}

function spawnPetals() {
  const container = document.getElementById('petals');
  if (!container) return;
  const emojis = ['🌸','🌺','🌹','✨','💐'];
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.cssText = `left:${Math.random()*100}%;font-size:${Math.random()*10+10}px;animation-duration:${Math.random()*6+5}s;animation-delay:${Math.random()*3}s;`;
    container.appendChild(p);
  }
}

// Scroll reveal
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-stagger');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);
