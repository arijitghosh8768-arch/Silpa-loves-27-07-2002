// reasons.js — Edit REASONS array to personalise!

const REASONS = [
  { emoji:'😂', title:'Your Laugh',       desc:'The way you laugh at everything, even my bad jokes, makes my whole day.' },
  { emoji:'🧠', title:'Your Mind',        desc:'You think differently from everyone else, and I love that about you.' },
  { emoji:'💪', title:'Your Strength',    desc:'You face every challenge with so much grace and courage.' },
  { emoji:'🌙', title:'Late Night Talks', desc:'Those conversations that go on forever and feel like seconds.' },
  { emoji:'😊', title:'Your Smile',       desc:'Honestly it should be illegal. It lights up every room.' },
  { emoji:'🤝', title:'You Show Up',      desc:'You are always there when it matters, without being asked.' },
  { emoji:'💖', title:'Your Heart',       desc:'The way you care for the people around you is truly beautiful.' },
  { emoji:'🎵', title:'Your Taste',       desc:'Your music, food and movie taste is somehow always right.' },
  { emoji:'🌟', title:'Your Ambition',    desc:'Watching you chase your dreams motivates me every single day.' },
  { emoji:'🐣', title:'Little Things',    desc:'The tiny details you remember about me. Nobody else does that.' },
  { emoji:'🌈', title:"You're Unique",    desc:'There is literally nobody else like you in the entire world.' },
  { emoji:'🏡', title:'Home',             desc:'Being around you just feels like home. Safe, warm, and right.' },
];

function renderReasons() {
  const grid = document.getElementById('reasonsGrid');
  if (!grid) return;
  REASONS.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card wobble';
    card.innerHTML = `<span class="reason-emoji">${r.emoji}</span><div class="reason-title">${r.title}</div><div class="reason-desc">${r.desc}</div>`;
    grid.appendChild(card);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', renderReasons);
