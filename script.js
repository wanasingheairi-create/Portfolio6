/* =========================================================
   AMILA ASIRI — Premium Portfolio | script.js
   Vanilla JS: theme, cursor, particles, typing, tilt,
   reveal, counters, skill bars, filtering, form, nav
   ========================================================= */
'use strict';

/* ---------- 1. Loading screen ---------- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1700);
});

/* ---------- 2. Theme toggle (localStorage) ---------- */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('amila-theme');
if (savedTheme) html.setAttribute('data-theme', savedTheme);
themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('amila-theme', next);
});

/* ---------- 3. Custom cursor (desktop only) ---------- */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });
  (function animateRing() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateRing);
  })();
  document.querySelectorAll('a, button, .tilt, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
  });
}

/* ---------- 4. Floating particles canvas ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.6;
    this.speedX = (Math.random() - 0.5) * 0.35;
    this.speedY = (Math.random() - 0.5) * 0.35;
    this.opacity = Math.random() * 0.5 + 0.15;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = 'rgba(168, 85, 247, 0.8)';
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}
for (let i = 0; i < 60; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ---------- 5. Typing effect ---------- */
const typedEl = document.getElementById('typedText');
const phrases = ['Creative Web Developer', 'Frontend Specialist', 'UI/UX Enthusiast', 'Problem Solver'];
let phraseIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  typedEl.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) {
    charIndex++;
    setTimeout(typeLoop, 80);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 40);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1800);
  } else {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeLoop, 400);
  }
}
typeLoop();

/* ---------- 6. Header, scroll progress, back-to-top ---------- */
const header = document.getElementById('header');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  backToTop.classList.toggle('show', y > 500);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(y / max) * 100}%`;
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 7. Mobile navigation ---------- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});
navMenu.querySelectorAll('.nav__link').forEach(link =>
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
  })
);

/* ---------- 8. Active nav link on scroll (scroll-spy) ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active-link', l.getAttribute('href') === `#${sec.id}`));
    }
  });
});

/* ---------- 9. Scroll reveal animations ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- 10. Animated counters ---------- */
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, +entry.target.dataset.count);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ---------- 11. Animated skill bars ---------- */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.percent + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.skill__fill').forEach(el => skillObserver.observe(el));

/* ---------- 12. Project category filtering ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.classList.remove('hide');
        card.classList.add('visible');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

/* ---------- 13. 3D tilt effect ---------- */
if (finePointer) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateY(0) rotateX(0)';
    });
  });
}

/* ---------- 14. Subtle parallax on hero ---------- */
const heroImg = document.querySelector('.hero__img');
window.addEventListener('scroll', () => {
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.06}px)`;
  }
});

/* ---------- 15. Contact form validation ---------- */
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(input, message) {
  const group = input.closest('.form__group');
  group.classList.toggle('invalid', !!message);
  group.querySelector('.form__error').textContent = message || '';
}

function validateField(input) {
  const value = input.value.trim();
  switch (input.id) {
    case 'name':
      if (!value) return setError(input, 'Please enter your name.'), false;
      if (value.length < 2) return setError(input, 'Name must be at least 2 characters.'), false;
      return setError(input, ''), true;
    case 'email':
      if (!value) return setError(input, 'Please enter your email.'), false;
      if (!emailRegex.test(value)) return setError(input, 'Please enter a valid email address.'), false;
      return setError(input, ''), true;
    case 'subject':
      if (!value) return setError(input, 'Please enter a subject.'), false;
      return setError(input, ''), true;
    case 'message':
      if (!value) return setError(input, 'Please write your message.'), false;
      if (value.length < 10) return setError(input, 'Message must be at least 10 characters.'), false;
      return setError(input, ''), true;
  }
  return true;
}

form.querySelectorAll('input, textarea').forEach(input => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
    if (input.closest('.form__group').classList.contains('invalid')) validateField(input);
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = ['name', 'email', 'subject', 'message'].map(id => document.getElementById(id));
  const allValid = fields.map(validateField).every(Boolean);

  formStatus.className = 'form__status';
  if (!allValid) {
    formStatus.textContent = '⚠ Please fix the errors above and try again.';
    formStatus.classList.add('error');
    return;
  }

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending...';

  // Simulated send — swap this block with fetch() to your backend / EmailJS later.
  setTimeout(() => {
    form.reset();
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Message';
    formStatus.textContent = '✓ Message sent successfully! I will get back to you within 24 hours.';
    formStatus.classList.add('success');
    setTimeout(() => { formStatus.className = 'form__status'; }, 6000);
  }, 1400);
});

/* ---------- 16. Download CV placeholder ---------- */
document.getElementById('cvBtn').addEventListener('click', e => {
  e.preventDefault();
  alert('📄 CV download coming soon!\nReplace the cvBtn link with your real CV file, e.g. href="cv/amila-asiri-cv.pdf"');
});
