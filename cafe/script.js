/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hovered'); ring.classList.add('hovered'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hovered'); ring.classList.remove('hovered'); });
});

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('out');
    document.body.style.overflow = '';
  }, 1800);
});
document.body.style.overflow = 'hidden';

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('stuck', window.scrollY > 60);
}, { passive: true });

/* ===== BURGER ===== */
const burgerBtn  = document.getElementById('burgerBtn');
const mobOverlay = document.getElementById('mobOverlay');
const mobClose   = document.getElementById('mobClose');

const openMenu  = () => { mobOverlay.classList.add('open'); burgerBtn.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeMenu = () => { mobOverlay.classList.remove('open'); burgerBtn.classList.remove('open'); document.body.style.overflow = ''; };

burgerBtn.addEventListener('click', openMenu);
mobClose.addEventListener('click', closeMenu);
document.querySelectorAll('[data-close]').forEach(l => l.addEventListener('click', closeMenu));

/* ===== HERO SLIDESHOW ===== */
const slides    = document.querySelectorAll('.hero__slide');
const heroDots  = document.querySelectorAll('.hdot');
let   slideIdx  = 0, slideTimer;

function goSlide(i) {
  slides[slideIdx].classList.remove('active');
  heroDots[slideIdx].classList.remove('active');
  slideIdx = (i + slides.length) % slides.length;
  slides[slideIdx].classList.add('active');
  heroDots[slideIdx].classList.add('active');
}
function autoSlide() { slideTimer = setInterval(() => goSlide(slideIdx + 1), 5000); }
autoSlide();

heroDots.forEach(d => {
  d.addEventListener('click', () => {
    clearInterval(slideTimer);
    goSlide(+d.dataset.i);
    autoSlide();
  });
});

/* ===== SCROLL REVEAL ===== */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ===== STAT COUNTERS ===== */
function animCount(el, target) {
  const dur   = 1800;
  const start = performance.now();
  const step  = ts => {
    const p   = Math.min((ts - start) / dur, 1);
    const ease= 1 - Math.pow(1 - p, 3);
    const val = Math.round(target * ease);
    el.textContent = target >= 1000 ? val.toLocaleString() + '+' : val + (target >= 10 ? '+' : '+');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sn').forEach(n => animCount(n, +n.dataset.target));
      statObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelector('.stats-bar') && statObs.observe(document.querySelector('.stats-bar'));

/* ===== GALLERY LIGHTBOX ===== */
const galleryImgs = [
  'images/coffee1.jpg','images/coffee2.jpg','images/coffee3.jpg',
  'images/coffee5.jpg','images/coffee6.jpg','images/coffee7.jpg'
];
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbCount  = document.getElementById('lbCount');
let   lbIdx    = 0;

function openLb(i) {
  lbIdx = i;
  lbImg.src = galleryImgs[i];
  lbCount.textContent = (i + 1) + ' / ' + galleryImgs.length;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLb() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
function navLb(dir) {
  lbIdx = (lbIdx + dir + galleryImgs.length) % galleryImgs.length;
  lbImg.style.opacity = '0';
  setTimeout(() => { lbImg.src = galleryImgs[lbIdx]; lbImg.style.opacity = '1'; lbCount.textContent = (lbIdx + 1) + ' / ' + galleryImgs.length; }, 220);
}

document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('click', () => openLb(+item.dataset.idx));
});
document.getElementById('lbClose').addEventListener('click', closeLb);
document.getElementById('lbPrev').addEventListener('click', () => navLb(-1));
document.getElementById('lbNext').addEventListener('click', () => navLb(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  navLb(-1);
  if (e.key === 'ArrowRight') navLb(1);
  if (e.key === 'Escape')     closeLb();
});

/* ===== MENU TABS ===== */
const tabs     = document.querySelectorAll('.tab');
const menuGrid = document.getElementById('menuGrid');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    const cat = tab.dataset.cat;
    document.querySelectorAll('.m-card').forEach((card, i) => {
      const show = card.dataset.cat === cat;
      card.hidden = !show;
      if (show) {
        card.style.animationDelay = (i % 3 * 0.1) + 's';
        card.style.animation = 'none';
        requestAnimationFrame(() => { card.style.animation = 'cardPop .45s var(--ease) both'; });
      }
    });
  });
});

/* ===== CARD 3D TILT ===== */
document.querySelectorAll('.m-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-10px) scale(1.01)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ===== ADD TO CART TOAST ===== */
const toast = document.getElementById('toast');
let   toastTimer;

document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    toast.textContent = '✓ ' + btn.dataset.name + ' додано до кошику';
    toast.classList.add('show');
    btn.textContent = '✓ Додано!';
    btn.style.background = '#27ae60';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      btn.textContent = '+ В кошик';
      btn.style.background = '';
    }, 2800);
  });
});

/* ===== BLEND BAR ANIMATION ===== */
const blendObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.b-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
      blendObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelector('.blends') && blendObs.observe(document.querySelector('.blends'));

/* ===== BLENDS SCROLL ===== */
const blendsRow = document.getElementById('blendsRow');
document.getElementById('bPrev').addEventListener('click', () => blendsRow.scrollBy({ left: -294, behavior: 'smooth' }));
document.getElementById('bNext').addEventListener('click', () => blendsRow.scrollBy({ left:  294, behavior: 'smooth' }));

/* ===== CONTACT FORM ===== */
document.getElementById('cForm').addEventListener('submit', e => {
  e.preventDefault();
  const s = document.getElementById('fSuccess');
  s.classList.add('vis');
  e.target.reset();
  setTimeout(() => s.classList.remove('vis'), 5000);
});

/* ===== PARALLAX HERO ===== */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const y = window.scrollY * 0.35;
  document.querySelectorAll('.hero__slide.active').forEach(s => {
    s.style.transform = `scale(1) translateY(${y}px)`;
  });
}, { passive: true });
