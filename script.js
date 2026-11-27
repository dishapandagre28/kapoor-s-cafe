/* ═══════════════════════════════════════════════════════════════
   KAPOOR'S CAFÉ — JAVASCRIPT
═══════════════════════════════════════════════════════════════ */

// ── Utility ──────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const qsa = sel => [...document.querySelectorAll(sel)];

// ── Loader ───────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    $('loader').classList.add('hidden');
    initCounters();
  }, 2200);
});

// ── Custom Cursor ─────────────────────────────────────────────
const cursor = $('cursor');
const trail  = $('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animCursor() {
  const dx = mx - tx, dy = my - ty;
  tx += dx * 0.15; ty += dy * 0.15;
  cursor.style.left  = mx + 'px';
  cursor.style.top   = my + 'px';
  trail.style.left   = tx + 'px';
  trail.style.top    = ty + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a, button, .menu-card-inner, .exp-card, .gallery-item, .tab').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform  = 'translate(-50%,-50%) scale(2)';
    trail.style.transform   = 'translate(-50%,-50%) scale(1.5)';
    trail.style.borderColor = 'var(--gold)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform  = 'translate(-50%,-50%) scale(1)';
    trail.style.transform   = 'translate(-50%,-50%) scale(1)';
    trail.style.borderColor = 'var(--red)';
  });
});

// ── Navbar scroll behavior ────────────────────────────────────
const navbar = $('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger menu ────────────────────────────────────────────
const ham  = $('hamburger');
const navL = $('nav-links');
ham.addEventListener('click', () => {
  ham.classList.toggle('active');
  navL.classList.toggle('open');
});
navL.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    ham.classList.remove('active');
    navL.classList.remove('open');
  });
});

// ── Hero Canvas — floating orbs & ring ───────────────────────
const canvas = $('hero-canvas');
const ctx    = canvas.getContext('2d');
let W, H, orbs = [];

function resizeCanvas() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function makeOrb() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: 60 + Math.random() * 160,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    hue: Math.random() < 0.5 ? 0 : 270,   // red or purple
    alpha: 0.03 + Math.random() * 0.05,
  };
}
for (let i = 0; i < 8; i++) orbs.push(makeOrb());

function drawCanvas() {
  ctx.clearRect(0, 0, W, H);
  orbs.forEach(o => {
    const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    g.addColorStop(0, `hsla(${o.hue},80%,50%,${o.alpha})`);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fill();
    o.x += o.dx; o.y += o.dy;
    if (o.x < -o.r || o.x > W + o.r) o.dx *= -1;
    if (o.y < -o.r || o.y > H + o.r) o.dy *= -1;
  });
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

// Hero parallax on mouse move
document.addEventListener('mousemove', e => {
  const nx = (e.clientX / window.innerWidth  - 0.5) * 20;
  const ny = (e.clientY / window.innerHeight - 0.5) * 20;
  const cup = $('hero3dCup');
  if (cup) cup.style.transform = `translateY(-50%) translate(${nx * 0.5}px, ${ny * 0.5}px)`;
});

// ── Particles ─────────────────────────────────────────────────
const particlesEl = $('particles');
const colors = ['#E8192C','#F5A623','#7B2FBE','#ffffff'];
function spawnParticle() {
  const p  = document.createElement('div');
  const sz = 2 + Math.random() * 4;
  p.className = 'particle';
  p.style.cssText = `
    width:${sz}px; height:${sz}px;
    background:${colors[Math.floor(Math.random()*colors.length)]};
    left:${Math.random()*100}%;
    animation-duration:${6 + Math.random()*8}s;
    animation-delay:${-Math.random()*8}s;
    opacity:0;
  `;
  particlesEl.appendChild(p);
  setTimeout(() => p.remove(), 15000);
}
setInterval(spawnParticle, 300);

// ── Scroll reveal ─────────────────────────────────────────────
function addReveal() {
  qsa('.about-visual').forEach(el => el.classList.add('reveal-left'));
  qsa('.about-content').forEach(el => el.classList.add('reveal-right'));
  qsa('.exp-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.12}s`;
  });
  qsa('.menu-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
  });
  qsa('.gallery-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
  qsa('.testimonial-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
  qsa('.contact-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
  qsa('.feature').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
  qsa('.section-title, .section-label').forEach(el => el.classList.add('reveal'));
}
addReveal();

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

function observeAll() {
  qsa('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}
observeAll();

// ── Menu Tabs ──────────────────────────────────────────────────
const tabs    = qsa('.tab');
const cards   = qsa('.menu-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.category;

    cards.forEach((card, i) => {
      const show = card.dataset.category === cat;
      card.style.display = show ? 'block' : 'none';
      if (show) {
        card.style.animationDelay = `${i * 0.06}s`;
        card.classList.remove('reveal');
        // force reflow
        void card.offsetWidth;
        card.classList.add('reveal');
        setTimeout(() => card.classList.add('visible'), 10 + i * 60);
      }
    });
  });
});

// ── Card Mousemove Glow ───────────────────────────────────────
qsa('.menu-card-inner').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
    const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});

// ── 3D Tilt on experience cards ───────────────────────────────
qsa('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
    const y  = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
    card.style.transform = `
      perspective(800px)
      rotateX(${(-y * 12).toFixed(1)}deg)
      rotateY(${( x * 12).toFixed(1)}deg)
      translateY(-10px)
      scale(1.02)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => card.style.transition = '', 500);
  });
});

// ── Counter Animation ─────────────────────────────────────────
function initCounters() {
  qsa('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    const dur    = 2000;
    const step   = target / (dur / 16);
    let   cur    = 0;
    const timer  = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.floor(cur).toLocaleString();
      if (cur >= target) clearInterval(timer);
    }, 16);
  });
}

// ── Testimonial Auto-scroll ───────────────────────────────────
const track = $('testimonial-track');
const dots  = $('testimonial-dots');
const tcards = qsa('.testimonial-card');
let activeIdx = 0;

// Build dots
tcards.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => goTo(i));
  dots.appendChild(d);
});

function goTo(i) {
  activeIdx = i;
  const card = tcards[i];
  track.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
  qsa('.dot').forEach((d, j) => d.classList.toggle('active', j === i));
}

let autoPlay = setInterval(() => {
  goTo((activeIdx + 1) % tcards.length);
}, 4000);

track.addEventListener('mouseenter', () => clearInterval(autoPlay));
track.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goTo((activeIdx + 1) % tcards.length), 4000);
});

// ── Contact form ──────────────────────────────────────────────
$('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const toast = $('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  e.target.reset();
});

// ── Smooth scroll for anchor links ────────────────────────────
qsa('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Parallax hero content on scroll ───────────────────────────
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const heroContent = qs('.hero-content');
  if (heroContent && sy < window.innerHeight) {
    heroContent.style.transform = `translateY(${sy * 0.3}px)`;
    heroContent.style.opacity   = 1 - sy / (window.innerHeight * 0.8);
  }
});

// ── Gallery lightbox ──────────────────────────────────────────
qsa('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const lb  = document.createElement('div');
    lb.style.cssText = `
      position:fixed; inset:0; z-index:9000;
      background:rgba(0,0,0,0.95);
      display:flex; align-items:center; justify-content:center;
      cursor:zoom-out; animation:fadeIn 0.3s ease;
    `;
    const i = document.createElement('img');
    i.src = img.src;
    i.style.cssText = 'max-width:90vw; max-height:90vh; border-radius:16px; box-shadow:0 0 60px rgba(232,25,44,0.4);';
    lb.appendChild(i);
    lb.addEventListener('click', () => lb.remove());
    document.body.appendChild(lb);
  });
});

// ── Active nav link on scroll ─────────────────────────────────
const sections = qsa('section[id]');
const navLinks = qsa('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(l => {
        l.classList.toggle('active-link', l.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Init visible cards for first tab ─────────────────────────
cards.filter(c => c.dataset.category === 'chai').forEach((c, i) => {
  setTimeout(() => c.classList.add('visible'), i * 80);
});

console.log("☕ Kapoor's Café — Brewed with love.");
