// memories.js — Lightbox + polaroid reveal

function initLightbox() {
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:500;align-items:center;justify-content:center;flex-direction:column;gap:1rem;cursor:pointer;';
  lb.innerHTML = `<img id="lbImg" style="max-width:90vw;max-height:75vh;border-radius:8px;box-shadow:0 12px 50px #0008;" src="" alt=""><p id="lbCaption" style="color:white;font-family:'Playfair Display',serif;font-style:italic;font-size:1.1rem;"></p><span style="color:#aaa;font-size:0.85rem;">Tap to close</span>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', () => { lb.style.display = 'none'; });

  document.querySelectorAll('.polaroid').forEach(pol => {
    const img     = pol.querySelector('img.polaroid-img');
    const caption = pol.querySelector('.polaroid-caption');
    if (!img) return;
    pol.style.cursor = 'pointer';
    pol.addEventListener('click', () => {
      document.getElementById('lbImg').src = img.src;
      document.getElementById('lbCaption').textContent = caption ? caption.textContent : '';
      lb.style.display = 'flex';
    });
  });
}

function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => { initLightbox(); initReveal(); });
