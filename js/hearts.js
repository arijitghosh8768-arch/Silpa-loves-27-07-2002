// hearts.js — Floating hearts background
(function () {
  const HEARTS = ['💖','💕','💗','💓','🌸','✨','💝'];
  const container = document.getElementById('heartsBg');
  if (!container) return;

  function createHeart() {
    const el   = document.createElement('span');
    el.className = 'heart-particle';
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    const size  = Math.random() * 14 + 10;
    const left  = Math.random() * 100;
    const dur   = Math.random() * 8 + 6;
    const delay = Math.random() * 5;
    el.style.cssText = `left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;`;
    container.appendChild(el);
    setTimeout(() => el.remove(), (dur + delay) * 1000);
  }

  for (let i = 0; i < 12; i++) createHeart();
  setInterval(createHeart, 800);
})();
