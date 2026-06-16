// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}

// ===== ACTIVE NAV LINK =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// ===== SCROLL FADE IN =====
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target) {
  let start = 0;
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + '+'; clearInterval(timer); }
    else el.textContent = start + '+';
  }, 16);
}

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, parseInt(entry.target.dataset.count));
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
counters.forEach(c => counterObserver.observe(c));

// ===== CHAT POPUP =====
const chatBtn = document.querySelector('.chat-btn');
const chatBubble = document.querySelector('.chat-bubble');
if (chatBtn && chatBubble) {
  chatBtn.addEventListener('click', () => {
    chatBubble.classList.toggle('visible');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.chat-trigger')) chatBubble.classList.remove('visible');
  });
}

// ===== CHAT AVATAR (add your image path here) =====
// To set a chat button image, replace null with the image path:
// e.g. setChatAvatar('images//chat-agent.jpg');
function setChatAvatar(src) {
  const btn = document.querySelector('.chat-btn');
  const avatar = document.querySelector('.chat-btn .chat-avatar');
  if (avatar && src) { avatar.src = src; btn.classList.add('has-avatar'); }
}
setChatAvatar(null); // <-- Replace null with your image path
