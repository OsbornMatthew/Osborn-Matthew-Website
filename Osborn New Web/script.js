// ---- Navigation scroll state + accessible mobile drawer ----
const nav = document.getElementById('siteNav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

if (nav) {
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function closeMenu(returnFocus = false) {
  if (!links || !toggle) return;
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation menu');
  if (returnFocus) toggle.focus();
}

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      closeMenu(true);
    }
  });
}

// ---- Scroll reveal (respects reduced motion) ----
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el, i) => {
      el.style.setProperty('--i', i % 5);
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
}

// ---- Homepage featured video switcher ----
const videoStage = document.getElementById('featuredVideoFrame');
const videoTabs = document.querySelectorAll('.video-tab[data-embed]');
if (videoStage && videoTabs.length > 0) {
  videoTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const src = tab.getAttribute('data-embed');
      const title = tab.getAttribute('data-title') || 'YouTube video player';
      if (src) {
        videoStage.src = src;
        videoStage.title = title;
      }
      videoTabs.forEach(t => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
    });
  });
}

// ---- Accessible accordions (Joyful Turn page) ----
document.querySelectorAll('.accordion-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    btn.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

// ---- Marquee Pause / Play accessibility button ----
const marqueeToggle = document.getElementById('marqueeToggle');
const communityMarquee = document.getElementById('communityMarquee');
if (marqueeToggle && communityMarquee) {
  marqueeToggle.addEventListener('click', () => {
    const isPaused = communityMarquee.classList.toggle('paused');
    marqueeToggle.setAttribute('aria-pressed', String(isPaused));
    marqueeToggle.textContent = isPaused ? 'Resume Gallery Scroll' : 'Pause Gallery Scroll';
  });
}

// ---- Listen page catalog filter ----
const filterButtons = document.querySelectorAll('.filter-pill[data-filter]');
const songRows = document.querySelectorAll('.song-row[data-category]');
const songCountEl = document.getElementById('songCount');
if (filterButtons.length > 0 && songRows.length > 0) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');

      let visibleCount = 0;
      songRows.forEach(row => {
        const match = filter === 'all' || row.getAttribute('data-category') === filter;
        row.hidden = !match;
        if (match) visibleCount += 1;
      });
      if (songCountEl) {
        songCountEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'track' : 'tracks'}`;
      }
    });
  });
}

// ---- Prayer page confirmation banner & interactive prayer counter ----
const sentBanner = document.getElementById('prayerSentBanner');
if (sentBanner && new URLSearchParams(window.location.search).get('sent') === 'true') {
  sentBanner.hidden = false;
  sentBanner.focus();
}

document.querySelectorAll('.pray-btn').forEach(btn => {
  const key = btn.getAttribute('data-pray-id');
  const countSpan = btn.querySelector('.pray-count');
  let baseCount = parseInt(btn.getAttribute('data-base') || '0', 10);

  if (key && localStorage.getItem(`prayed_${key}`) === '1') {
    btn.setAttribute('aria-pressed', 'true');
    if (countSpan) countSpan.textContent = String(baseCount + 1);
  }

  btn.addEventListener('click', () => {
    const pressed = btn.getAttribute('aria-pressed') === 'true';
    const next = !pressed;
    btn.setAttribute('aria-pressed', String(next));
    if (key) {
      if (next) localStorage.setItem(`prayed_${key}`, '1');
      else localStorage.removeItem(`prayed_${key}`);
    }
    if (countSpan) countSpan.textContent = String(baseCount + (next ? 1 : 0));
  });
});

// ---- Footer year ----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
