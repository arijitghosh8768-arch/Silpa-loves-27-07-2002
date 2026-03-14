// letter.js — Typewriter love letter  ✏️ EDIT PARAGRAPHS BELOW

const LETTER_PARAGRAPHS = [
  "I've been thinking about how to put this into words for a long time. And honestly, no matter how many times I try, I don't think words will ever be enough.",
  "From the very first time we talked, I knew there was something different about you. Something I couldn't quite explain but couldn't stop thinking about either.",
  "You make everything feel lighter. The bad days feel manageable, the good days feel extraordinary, and even the boring ordinary days feel worth remembering — all because you're in them.",
  "I don't say any of this to scare you or put pressure on anything. I say it because you deserve to know how much you mean to me. You deserve to know that someone sees you — really sees you — and thinks you are absolutely wonderful.",
  "So thank you. For being you. For every laugh, every conversation, every moment. I wouldn't trade any of it for anything in the world. 💕",
];

function setDate() {
  const el = document.getElementById('letterDate');
  if (!el) return;
  el.textContent = new Date().toLocaleDateString('en-GB', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

async function typewriter() {
  const body = document.getElementById('letterBody');
  if (!body) return;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  body.appendChild(cursor);
  for (const para of LETTER_PARAGRAPHS) {
    const p = document.createElement('p');
    body.insertBefore(p, cursor);
    for (const char of para) { p.textContent += char; await sleep(26); }
    await sleep(350);
  }
  cursor.remove();
  const cta = document.getElementById('letterCta');
  if (cta) cta.style.opacity = '1';
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

document.addEventListener('DOMContentLoaded', () => {
  setDate();
  const paper = document.querySelector('.letter-paper');
  if (!paper) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { typewriter(); obs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  obs.observe(paper);

  // scroll reveal
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
});
