// ── Smooth nav background on scroll ──────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(10,10,10,0.98)';
  } else {
    nav.style.background = 'rgba(10,10,10,0.9)';
  }
});

// ── Animated stat counters ────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString() + (target >= 1000 ? '+' : '');
  }, 16);
}

// ── Trigger counters when stats section is visible ────
const statsSection = document.querySelector('.stats');
let countersStarted = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      document.querySelectorAll('.stat-num').forEach(animateCounter);
    }
  });
}, { threshold: 0.3 });

observer.observe(statsSection);

// ── Fade-in on scroll for cards ───────────────────────
const fadeEls = document.querySelectorAll('.service-card, .price-card, .testimonial-card');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

// ── CTA & plan buttons ────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-outline, .btn-white, .nav-cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector('#pricing');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});