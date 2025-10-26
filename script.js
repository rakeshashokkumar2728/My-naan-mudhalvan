// Basic interactivity and form handling for the portfolio

// Elements
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('main-nav');
const themeToggle = document.getElementById('theme-toggle');
const yearEl = document.getElementById('year');
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

// Update year
yearEl.textContent = new Date().getFullYear();

// Nav toggle for small screens
navToggle?.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    // allow anchor if it links to top or external-ish
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close nav on mobile after click
      nav.classList.remove('open');
    }
  });
});

// Theme toggle: persists in localStorage
(function initTheme() {
  const stored = localStorage.getItem('site-theme');
  if (stored === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.textContent = '🌙';
  }
})();

themeToggle?.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('site-theme', 'light');
    themeToggle.textContent = '🌙';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('site-theme', 'dark');
    themeToggle.textContent = '☀️';
  }
});

// Simple form validation and (mock) submit
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = '';
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill out all fields.';
    formStatus.style.color = 'crimson';
    return;
  }

  // basic email pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    formStatus.style.color = 'crimson';
    return;
  }

  // Mock sending...
  formStatus.textContent = 'Sending…';
  formStatus.style.color = '';
  setTimeout(() => {
    formStatus.textContent = 'Thanks — your message has been received! I will get back to you soon.';
    formStatus.style.color = 'green';
    form.reset();
  }, 900);
});