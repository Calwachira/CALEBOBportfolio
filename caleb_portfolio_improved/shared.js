// shared.js — cursor, nav, scroll reveal, theme system

// ── Cursor
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animateCursor() {
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  if(cursor){ cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
  if(ring){ ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
  requestAnimationFrame(animateCursor);
})();
document.querySelectorAll('a, button, .card, input, textarea, select').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// ── Active Nav
const page = document.body.dataset.page;
document.querySelectorAll('.nav-link[data-page]').forEach(l => {
  if (l.dataset.page === page) l.classList.add('active');
});

// ── Mobile Nav
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

// ── Scroll Reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ── Visit Tracking
(function trackVisit() {
  const today = new Date().toISOString().split('T')[0];
  try {
    const v = JSON.parse(localStorage.getItem('cw_visits') || '{}');
    if (!v[today]) v[today] = 0;
    v[today]++;
    localStorage.setItem('cw_visits', JSON.stringify(v));
    const el = document.getElementById('todayVisits');
    if (el) el.textContent = v[today];
    const tEl = document.getElementById('totalVisits');
    if (tEl) tEl.textContent = Object.values(v).reduce((a,b)=>a+b,0);
  } catch(e){}
})();
