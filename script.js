// Tasty Bites - the small JavaScript parts
// 1. Navbar gets a solid background after you scroll
// 2. Mobile menu toggle
// 3. Booking form validation (nothing is sent anywhere)
// 4. "Today" opening status, worked out from the real date
// 5. Reveal sections when they scroll into view

// ----- 1. Navbar on scroll -----
const navbar = document.getElementById('navbar');
function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', updateNavbar);
updateNavbar();

// ----- 2. Mobile menu -----
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  // keep the bar solid while the menu is open
  navbar.classList.toggle('scrolled', open || window.scrollY > 60);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

// ----- 3. Booking form validation -----
const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const guestsInput = document.getElementById('guests');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const guests = Number(guestsInput.value);

  message.className = 'form-message';
  [nameInput, phoneInput, guestsInput].forEach((field) => field.removeAttribute('aria-invalid'));

  if (name.length < 2) {
    return showError('Please enter your name.', nameInput);
  }
  // Egyptian mobile numbers: 11 digits, start with 01
  if (!/^01[0-9]{9}$/.test(phone)) {
    return showError('Phone should be 11 digits and start with 01.', phoneInput);
  }
  if (!guests || guests < 1 || guests > 20) {
    return showError('Guests must be between 1 and 20.', guestsInput);
  }

  message.textContent = `Thanks ${name}. We would call ${phone} to confirm a table for ${guests}.`;
  message.classList.add('ok');
  form.reset();
  document.getElementById('guests').value = 2;
});

function showError(text, field) {
  message.textContent = text;
  message.classList.add('err');
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    field.focus();
  }
}

// ----- 4. Today's opening status -----
// getDay(): 0 = Sunday ... 6 = Saturday. Thu, Fri, Sat close at 1 am.
const day = new Date().getDay();
const lateNight = day >= 4 && day <= 6;
document.getElementById('today-status').textContent = lateNight ? '1 pm \u2013 1 am' : '1 pm \u2013 11 pm';

// ----- 5. Reveal on scroll -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
