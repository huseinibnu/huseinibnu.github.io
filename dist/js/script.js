// Keep the back-to-top control hidden near the top of the page.
function updateScrollControls() {
  const header = document.querySelector('header');
  const fixedNav = header.offsetTop;
  const toTop = document.querySelector('#to-top');
  const homeSection = document.querySelector('#home');

  if (window.scrollY > fixedNav) {
    header.classList.add('navbar-fixed');
  } else {
    header.classList.remove('navbar-fixed');
  }

  const hasPassedHome = homeSection && homeSection.getBoundingClientRect().bottom <= 0;
  if (hasPassedHome) {
    toTop.classList.remove('hidden');
    toTop.classList.add('flex');
  } else {
    toTop.classList.remove('flex');
    toTop.classList.add('hidden');
  }
}

window.addEventListener('scroll', updateScrollControls, { passive: true });
updateScrollControls();

// Hamburger
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

hamburger.addEventListener('click', function () {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

function setMenuOpen(isOpen) {
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  hamburger.classList.toggle('hamburger-active', isOpen);
  navMenu.classList.toggle('hidden', !isOpen);
}

document.addEventListener('click', function (event) {
  if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
    setMenuOpen(false);
  }
});

navMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    setMenuOpen(false);
  });
});

// Mark the section nearest the reading position in the navigation.
const sectionLinks = Array.from(navMenu.querySelectorAll('a[href^="#"]'));
const navSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveNavigation() {
  if (!navSections.length) return;

  const marker = Math.min(window.innerHeight * 0.4, 320);
  const currentSection = navSections.find((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= marker && bounds.bottom > marker;
  });
  const previousSections = navSections.filter((section) => section.getBoundingClientRect().top <= marker);
  const activeSection = currentSection || previousSections[previousSections.length - 1] || navSections[0];

  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeSection.id}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

let activeNavigationFrame = 0;
window.addEventListener('scroll', function () {
  if (activeNavigationFrame) return;
  activeNavigationFrame = window.requestAnimationFrame(function () {
    updateActiveNavigation();
    activeNavigationFrame = 0;
  });
}, { passive: true });
window.addEventListener('resize', updateActiveNavigation);
window.addEventListener('load', updateActiveNavigation);
updateActiveNavigation();

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    hamburger.focus();
  }
});

// Darkmode toggle
const darkToggle = document.querySelector('#dark-toggle');
const html = document.querySelector('html');

darkToggle.addEventListener('click', function () {
  if (darkToggle.checked) {
    html.classList.add('dark');
    localStorage.theme = 'dark';
  } else {
    html.classList.remove('dark');
    localStorage.theme = 'light';
  }
});

// pindahkan posisi toggle sesuai mode
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  darkToggle.checked = true;
} else {
  darkToggle.checked = false;
}
