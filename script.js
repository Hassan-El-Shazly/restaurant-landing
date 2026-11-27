// ===== Tasty Bites - small JavaScript touches =====
// 1. Mobile menu toggle
// 2. Booking form validation (front-end only, nothing is sent anywhere)
// 3. Reveal sections on scroll (IntersectionObserver)

// ----- 1. Mobile menu -----
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  toggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

// Close the menu after clicking a link (mobile)
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.textContent = '☰';
  });
});

// ----- 2. Booking form validation -----
const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const guests = document.getElementById('guests').value;

  message.className = 'form-message';

  if (name.length < 2) {
    message.textContent = 'Please enter your name.';
    message.classList.add('err');
    return;
  }
  // Egyptian numbers are 11 digits and start with 01; keep the check simple
  if (!/^01[0-9]{9}$/.test(phone)) {
    message.textContent = 'Please enter a valid Egyptian phone number (11 digits, starts with 01).';
    message.classList.add('err');
    return;
  }
  if (!guests || guests < 1 || guests > 20) {
    message.textContent = 'Guests must be between 1 and 20.';
    message.classList.add('err');
    return;
  }

  message.textContent = `Thank you, ${name}! We will call ${phone} to confirm a table for ${guests}.`;
  message.classList.add('ok');
  form.reset();
});

// ----- 3. Reveal on scroll -----
// Elements with .reveal get .visible when they enter the viewport
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
