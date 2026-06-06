// =============================================
//  Amazon MLSS 2026 — Script
//  Made by AdminXpert
// =============================================

/* ── IMAGE SLIDER ── */
let current = 0;
const total = 3;
let autoSlideTimer = null;
let progressTimer = null;
const SLIDE_INTERVAL = 4500;

const track = document.getElementById('sliderTrack');
const dots = document.querySelectorAll('.slider-dot');
const progressBar = document.getElementById('sliderProgress');
const slides = document.querySelectorAll('.slide');

function goToSlide(n) {
  slides[current].classList.remove('active');
  current = (n + total) % total;
  slides[current].classList.add('active');
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
  resetProgress();
}

function changeSlide(dir) {
  goToSlide(current + dir);
}

function resetProgress() {
  if (progressBar) {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${SLIDE_INTERVAL}ms linear`;
        progressBar.style.width = '100%';
      });
    });
  }
}

function startAutoSlide() {
  autoSlideTimer = setInterval(() => changeSlide(1), SLIDE_INTERVAL);
}

function stopAutoSlide() {
  clearInterval(autoSlideTimer);
}

// Init
slides[0].classList.add('active');
startAutoSlide();
resetProgress();

// Pause on hover
const sliderWrapper = document.querySelector('.slider-wrapper');
if (sliderWrapper) {
  sliderWrapper.addEventListener('mouseenter', stopAutoSlide);
  sliderWrapper.addEventListener('mouseleave', startAutoSlide);
}

// Touch swipe
let touchStartX = 0;
let touchEndX = 0;

if (sliderWrapper) {
  sliderWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      changeSlide(diff > 0 ? 1 : -1);
    }
  }, { passive: true });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') changeSlide(-1);
  if (e.key === 'ArrowRight') changeSlide(1);
});

/* ── COUNTDOWN TIMER ── */
function updateCountdown() {
  // 14 June 2026, 12:00 PM IST = 06:30 UTC
  const deadline = new Date('2026-06-14T06:30:00Z');
  const now = new Date();
  const diff = deadline - now;

  if (diff <= 0) {
    const cd = document.getElementById('countdown');
    if (cd) {
      cd.innerHTML = '<div class="cd-box"><div class="cd-num" style="font-size:0.8rem;color:#000;padding:4px 0">CLOSED</div></div>';
    }
    const daysEl = document.getElementById('days-left');
    if (daysEl) daysEl.textContent = '0';
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };

  set('cd-d', d);
  set('cd-h', h);
  set('cd-m', m);
  set('cd-s', s);

  const daysEl = document.getElementById('days-left');
  if (daysEl) daysEl.textContent = d;
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // Stagger sibling elements
      const siblings = e.target.parentElement.querySelectorAll('.reveal');
      siblings.forEach((el, idx) => {
        if (el === e.target) {
          setTimeout(() => {
            el.classList.add('visible');
          }, idx * 80);
        }
      });
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = document.querySelector('nav')?.offsetHeight || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── NAV SCROLL EFFECT ── */
const nav = document.getElementById('mainNav');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (nav) {
    nav.classList.toggle('scrolled', scrollY > 60);
  }

  if (backToTop) {
    backToTop.classList.toggle('visible', scrollY > 400);
  }
}, { passive: true });

/* ── MOBILE MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  mobileMenu?.classList.remove('open');
  hamburger?.classList.remove('open');
}

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open');
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (mobileMenu?.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
});

/* ── DATE CARD — fix green gradient date sub color ── */
document.querySelectorAll('.green-bg').forEach(el => {
  const info = el.nextElementSibling;
  if (info) {
    const sub = info.querySelector('.date-sub');
    if (sub) sub.style.color = '#4ADE80';
  }
});

/* ── ACTIVE NAV LINK ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--amazon-orange)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
