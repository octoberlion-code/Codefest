(function setupSiteChrome() {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  /* Light / Dark Mode with Screen-Reader-Safe Icon */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.innerHTML = isDark
        ? '<span aria-hidden="true">&#9728;</span><span class="theme-label"> Light</span>'
        : '<span aria-hidden="true">&#9790;</span><span class="theme-label"> Dark</span>';
    }
  }

  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('subSavioursTheme') || 'light';
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('subSavioursTheme', nextTheme);
      } catch (_) {}
    });
  }

  /* Mobile Navigation Menu */
  if (navToggle && primaryNav) {
    function closeNav() {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }
})();