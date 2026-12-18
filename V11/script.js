/* =========================================================
   SUB-SAVIOURS WEBSITE
   MAIN JAVASCRIPT

   Features:
   1. Light / Dark Mode
   2. Mobile Navigation
   3. Reef Run Thumbnail
   4. Waste Tracker Thumbnail
   5. Responsive Thumbnail Styling
   6. Asset Credits Card on Home Page

   Existing website functionality is preserved.
========================================================= */


/* =========================================================
   1. WEBSITE NAVIGATION AND THEME
========================================================= */

(function setupSiteChrome() {

  const root = document.documentElement;

  const themeToggle = document.getElementById('themeToggle');

  const navToggle = document.getElementById('navToggle');

  const primaryNav = document.getElementById('primaryNav');


  /* -------------------------
     LIGHT / DARK MODE
  ------------------------- */

  function applyTheme(theme) {

    const isDark = theme === 'dark';

    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {

      themeToggle.setAttribute(
        'aria-pressed',
        String(isDark)
      );

      themeToggle.setAttribute(
        'aria-label',
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      );

      themeToggle.innerHTML = isDark
        ? '<span aria-hidden="true">&#9728;</span><span class="theme-label"> Light</span>'
        : '<span aria-hidden="true">&#9790;</span><span class="theme-label"> Dark</span>';

    }

  }


  let savedTheme = 'light';

  try {
    savedTheme =
      localStorage.getItem('subSavioursTheme') || 'light';
  } catch (_) {}


  applyTheme(savedTheme);


  if (themeToggle) {

    themeToggle.addEventListener('click', () => {

      const nextTheme =
        root.getAttribute('data-theme') === 'dark'
          ? 'light'
          : 'dark';

      applyTheme(nextTheme);

      try {
        localStorage.setItem(
          'subSavioursTheme',
          nextTheme
        );
      } catch (_) {}

    });

  }


  /* -------------------------
     MOBILE NAVIGATION
  ------------------------- */

  if (navToggle && primaryNav) {

    function closeNav() {

      primaryNav.classList.remove('open');

      navToggle.setAttribute(
        'aria-expanded',
        'false'
      );

    }


    navToggle.addEventListener('click', () => {

      const isOpen =
        primaryNav.classList.toggle('open');

      navToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
      );

    });


    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });


    window.addEventListener('keydown', (e) => {

      if (
        e.key === 'Escape' &&
        primaryNav.classList.contains('open')
      ) {

        closeNav();
        navToggle.focus();

      }

    });

  }

})();



/* =========================================================
   2. INTERACTIVE MISSION THUMBNAILS
========================================================= */

(function setupMissionThumbnails() {

  const missions = [

    {
      href: 'play.html',
      image: 'ReefRun.webp',
      alt: 'Reef Run minigame featuring a sea turtle swimming through a colourful coral reef',
      label: 'Play Reef Run'
    },

    {
      href: 'tracker.html',
      image: 'WasteTracker.webp',
      alt: 'Waste Tracker interactive tool showing rubbish travelling through Singapore coastal waters',
      label: 'Open Waste Tracker'
    }

  ];


  missions.forEach((mission) => {

    const existingLink = document.querySelector(
      `.preview-card a[href="${mission.href}"]`
    );

    if (!existingLink) return;

    const card = existingLink.closest('.preview-card');

    if (!card) return;

    // Prevent duplicate thumbnails if already in index.html.
    if (card.querySelector('.mission-thumbnail')) {
      return;
    }

    const thumbnailLink = document.createElement('a');

    thumbnailLink.className = 'mission-thumbnail';
    thumbnailLink.href = mission.href;

    thumbnailLink.setAttribute(
      'aria-label',
      mission.label
    );

    const thumbnailImage = document.createElement('img');

    thumbnailImage.src = mission.image;
    thumbnailImage.alt = mission.alt;
    thumbnailImage.loading = 'lazy';
    thumbnailImage.decoding = 'async';

    thumbnailLink.appendChild(thumbnailImage);

    card.insertBefore(
      thumbnailLink,
      card.firstElementChild
    );

  });

})();



/* =========================================================
   3. THUMBNAIL STYLING
========================================================= */

(function setupMissionThumbnailStyles() {

  if (document.getElementById('missionThumbnailStyles')) {
    return;
  }

  const style = document.createElement('style');

  style.id = 'missionThumbnailStyles';

  style.textContent = `

    .mission-thumbnail {
      display: block;
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      overflow: hidden;
      border: 3px solid var(--outline-color);
      border-radius: var(--radius-md);
      background: var(--teal-deep);
      box-shadow: 3px 3px 0 var(--shadow-color);
      text-decoration: none;
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
    }

    .mission-thumbnail img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transition: transform 0.3s ease;
    }

    .mission-thumbnail:hover {
      transform: translateY(-3px);
      box-shadow: 5px 5px 0 var(--shadow-color);
    }

    .mission-thumbnail:hover img {
      transform: scale(1.025);
    }

    .mission-thumbnail:focus-visible {
      outline: 3px solid var(--coral);
      outline-offset: 4px;
    }

    @media (max-width: 640px) {
      .mission-thumbnail {
        border-radius: 16px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mission-thumbnail,
      .mission-thumbnail img {
        transition: none !important;
      }

      .mission-thumbnail:hover,
      .mission-thumbnail:hover img {
        transform: none !important;
      }
    }

  `;

  document.head.appendChild(style);

})();



/* =========================================================
   4. ASSET CREDITS CARD
   HOME PAGE ONLY

   Automatically inserted immediately above the footer.

   Asset Credits:
   - Theme song: Suno
   - Welcome voice-over: ElevenLabs.io
   - Hero banner and illustrations: Gemini Nano Banana
   - Hero video: Dreamina AI
========================================================= */

(function setupAssetCredits() {

  // Only display on the Home page.
  const pageName = window.location.pathname
    .split('/')
    .pop()
    .toLowerCase();

  if (pageName !== '' && pageName !== 'index.html') {
    return;
  }

  // Prevent duplicate cards.
  if (document.getElementById('asset-credits')) {
    return;
  }

  const footer = document.querySelector('.site-footer');

  if (!footer) return;


  /* -------------------------
     ASSET CREDIT INFORMATION
  ------------------------- */

  const assets = [

    {
      name: 'Theme song',
      credit: 'Made with Suno',
      url: 'https://suno.com',
      linkText: 'Visit Suno'
    },

    {
      name: 'Welcome voice-over',
      credit: 'ElevenLabs.io',
      url: 'https://elevenlabs.io',
      linkText: 'Visit ElevenLabs'
    },

    {
      name: 'Hero banner and illustrations',
      credit: 'Made with Gemini Nano Banana',
      url: 'https://gemini.google.com',
      linkText: 'Visit Gemini'
    },

    {
      name: 'Hero video',
      credit: 'Dreamina AI',
      url: 'https://dreamina.ai',
      linkText: 'Visit Dreamina'
    }

  ];


  /* -------------------------
     CREATE SECTION
  ------------------------- */

  const section = document.createElement('section');

  section.id = 'asset-credits';

  section.className = 'section asset-credits-section';

  section.setAttribute(
    'aria-labelledby',
    'assetCreditsHeading'
  );


  const container = document.createElement('div');

  container.className = 'container';


  /* -------------------------
     CREATE CREDIT CARD
  ------------------------- */

  const card = document.createElement('article');

  card.className = 'asset-credits-card';


  /* -------------------------
     CARD HEADER
  ------------------------- */

  const header = document.createElement('div');

  header.className = 'asset-credits-header';


  const eyebrow = document.createElement('span');

  eyebrow.className = 'eyebrow';

  eyebrow.textContent = 'Behind the Creativity';


  const heading = document.createElement('h2');

  heading.id = 'assetCreditsHeading';

  heading.textContent = 'Asset Credits';


  const introduction = document.createElement('p');

  introduction.className = 'asset-credits-intro';

  introduction.textContent =
    'Meet the creative AI tools that helped bring our underwater world to life.';


  header.appendChild(eyebrow);
  header.appendChild(heading);
  header.appendChild(introduction);

  card.appendChild(header);


  /* -------------------------
     CREATE ASSET CREDIT LIST
  ------------------------- */

  const list = document.createElement('ul');

  list.className = 'asset-credits-list';


  assets.forEach((asset) => {

    const item = document.createElement('li');

    item.className = 'asset-credit-item';


    const details = document.createElement('div');

    details.className = 'asset-credit-details';


    const assetName = document.createElement('strong');

    assetName.className = 'asset-credit-name';

    assetName.textContent = asset.name;


    const assetCredit = document.createElement('span');

    assetCredit.className = 'asset-credit-description';

    assetCredit.textContent = asset.credit;


    details.appendChild(assetName);
    details.appendChild(assetCredit);


    /* -------------------------
       EXTERNAL CREDIT LINK
    ------------------------- */

    const link = document.createElement('a');

    link.className = 'asset-credit-link';

    link.href = asset.url;

    link.target = '_blank';

    link.rel = 'noopener noreferrer';

    link.textContent = asset.linkText;

    link.setAttribute(
      'aria-label',
      `${asset.linkText} (opens in a new tab)`
    );


    item.appendChild(details);
    item.appendChild(link);

    list.appendChild(item);

  });


  card.appendChild(list);


  /* -------------------------
     PROMPT JOURNAL NOTE
  ------------------------- */

  const note = document.createElement('p');

  note.className = 'asset-credits-note';

  note.textContent =
    'All assets were made from AI from our own prompts. Promtps are in the prompt journal.';

  card.appendChild(note);


  /* -------------------------
     INSERT ABOVE FOOTER
  ------------------------- */

  container.appendChild(card);

  section.appendChild(container);

  footer.parentNode.insertBefore(section, footer);

})();



/* =========================================================
   5. ASSET CREDITS STYLING
   RESPONSIVE + DARK MODE
========================================================= */

(function setupAssetCreditsStyles() {

  if (document.getElementById('assetCreditsStyles')) {
    return;
  }

  const style = document.createElement('style');

  style.id = 'assetCreditsStyles';

  style.textContent = `

    /* ========================================
       ASSET CREDITS SECTION
    ======================================== */

    .asset-credits-section {
      background: var(--bg-page);
      padding: clamp(2.5rem, 6vw, 4.5rem) 0;
    }


    /* ========================================
       MAIN CARD
    ======================================== */

    .asset-credits-card {
      max-width: 920px;
      margin: 0 auto;

      background: var(--bg-card);
      color: var(--text-main);

      border: 3px solid var(--outline-color);
      border-radius: var(--radius-lg);

      box-shadow: 6px 6px 0 var(--shadow-color);

      padding: clamp(1.25rem, 4vw, 2.5rem);
    }


    /* ========================================
       CARD HEADER
    ======================================== */

    .asset-credits-header {
      text-align: center;
      margin-bottom: 1.75rem;
    }

    .asset-credits-header h2 {
      font-family: 'Fredoka', sans-serif;

      font-size: clamp(1.8rem, 4vw, 2.5rem);

      color: var(--text-heading);

      margin: 0.65rem 0;
    }

    .asset-credits-intro {
      color: var(--text-main);

      font-size: 1rem;

      line-height: 1.6;

      max-width: 58ch;

      margin: 0 auto;
    }


    /* ========================================
       CREDIT LIST
    ======================================== */

    .asset-credits-list {
      list-style: none;

      margin: 0;
      padding: 0;

      display: flex;
      flex-direction: column;

      gap: 0.85rem;
    }


    /* ========================================
       INDIVIDUAL CREDIT ROW
    ======================================== */

    .asset-credit-item {
      display: flex;

      align-items: center;
      justify-content: space-between;

      gap: 1rem;

      padding: 1rem 1.15rem;

      background: var(--bg-soft);

      border: 2px solid var(--outline-color);

      border-radius: var(--radius-sm);
    }


    /* ========================================
       ASSET NAME + CREDIT
    ======================================== */

    .asset-credit-details {
      display: flex;
      flex-direction: column;

      gap: 0.2rem;

      min-width: 0;
    }

    .asset-credit-name {
      font-family: 'Fredoka', sans-serif;

      font-size: 1.08rem;

      color: var(--text-heading);
    }

    .asset-credit-description {
      font-size: 0.95rem;

      font-weight: 600;

      color: var(--text-main);

      line-height: 1.5;
    }


    /* ========================================
       EXTERNAL LINKS
    ======================================== */

    .asset-credit-link {
      display: inline-flex;

      align-items: center;
      justify-content: center;

      flex-shrink: 0;

      min-height: 44px;

      padding: 0.55rem 1rem;

      background: var(--coral);

      color: var(--teal-ink);

      border: 2.5px solid var(--teal-ink);

      border-radius: 999px;

      font-family: 'Fredoka', sans-serif;

      font-size: 0.92rem;
      font-weight: 700;

      text-align: center;
      text-decoration: none;

      box-shadow: 2px 2px 0 var(--shadow-color);

      transition:
        background-color 0.15s ease,
        transform 0.15s ease;
    }

    .asset-credit-link:hover {
      background: var(--coral-hover);

      transform: translateY(-2px);
    }

    .asset-credit-link:focus-visible {
      outline: 3px solid var(--coral);

      outline-offset: 4px;
    }


    /* ========================================
       PROMPT JOURNAL NOTE
    ======================================== */

    .asset-credits-note {
      margin: 1.5rem 0 0;

      padding: 1rem 1.25rem;

      background: var(--teal-deep);

      color: var(--white);

      border: 2px solid var(--teal-ink);

      border-radius: var(--radius-sm);

      font-size: 0.95rem;
      font-weight: 600;

      line-height: 1.65;

      text-align: center;
    }


    /* ========================================
       DARK MODE
    ======================================== */

    [data-theme="dark"] .asset-credits-section {
      background: var(--bg-page);
    }

    [data-theme="dark"] .asset-credits-card {
      background: var(--bg-card);
      color: var(--text-main);
    }

    [data-theme="dark"] .asset-credit-item {
      background: var(--bg-soft);
    }

    [data-theme="dark"] .asset-credit-name {
      color: var(--text-heading);
    }

    [data-theme="dark"] .asset-credit-description {
      color: var(--text-main);
    }

    [data-theme="dark"] .asset-credit-link {
      background: var(--coral);
      color: var(--teal-ink);
    }

    [data-theme="dark"] .asset-credits-note {
      background: var(--teal-deep);
      color: var(--white);
    }


    /* ========================================
       MOBILE RESPONSIVENESS
    ======================================== */

    @media (max-width: 640px) {

      .asset-credits-card {
        padding: 1.25rem;
      }

      .asset-credit-item {
        flex-direction: column;

        align-items: stretch;

        gap: 0.75rem;

        padding: 1rem;
      }

      .asset-credit-details {
        text-align: left;
      }

      .asset-credit-link {
        width: 100%;
      }

      .asset-credits-note {
        padding: 1rem;

        font-size: 0.9rem;
      }

    }


    /* ========================================
       REDUCED MOTION
    ======================================== */

    @media (prefers-reduced-motion: reduce) {

      .asset-credit-link {
        transition: none !important;
      }

      .asset-credit-link:hover {
        transform: none !important;
      }

    }

  `;

  document.head.appendChild(style);

})();
