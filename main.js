// ── NAVBAR SCROLL ─────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── SCROLL REVEAL ─────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.skill-card, .timeline-item, .project-card, .edu-card, .contact-card, .about-text, .about-edu'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ───────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--accent)' : '';
  });
});

// ── TYPING EFFECT ─────────────────────────────────────────
const roles = ['Data Analyst', 'Business Analyst', 'Project Manager', 'Problem Solver'];
const rolesEl = document.querySelectorAll('.role-tag');
let roleIdx = 0;

setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  if (rolesEl[0]) {
    rolesEl[0].style.opacity = '0';
    setTimeout(() => {
      rolesEl[0].textContent = roles[roleIdx];
      rolesEl[0].style.opacity = '1';
      rolesEl[0].style.transition = 'opacity 0.4s';
    }, 300);
  }
}, 2500);

// ── SMOOTH ANCHOR ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
