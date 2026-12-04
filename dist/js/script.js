// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector('header');
  const fixedNav = header.offsetTop;
  const toTop = document.querySelector('#to-top');

  if (window.pageYOffset > fixedNav) {
    header.classList.add('navbar-fixed');
    toTop.classList.remove('hidden');
    toTop.classList.add('flex');
  } else {
    header.classList.remove('navbar-fixed');
    toTop.classList.remove('flex');
    toTop.classList.add('hidden');
  }
};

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
