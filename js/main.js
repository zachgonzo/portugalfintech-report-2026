// ============================================================
// HubSpot download form modal
// Embeds "Portugal Fintech Report 2026 - Download Link" (HubSpot form,
// portal 7354893) inside a popup, triggered by any [data-hubspot-download]
// button (hero + footer "DOWNLOAD REPORT"). The HubSpot embed script is
// lazy-loaded on first click rather than on page load, so it doesn't cost
// anything for visitors who never open the form.
// ============================================================
const HUBSPOT_PORTAL_ID = '7354893';
const HUBSPOT_DOWNLOAD_FORM_ID = 'e69ee076-1666-4422-a187-ac40766ebde8'; // "Portugal Fintech Report 2026 - Download Link"

const downloadModal = document.getElementById('downloadModal');
let hubspotFormRendered = false;

function loadHubspotEmbed(callback) {
  if (window.hbspt) { callback(); return; }
  const script = document.createElement('script');
  script.src = '//js.hsforms.net/forms/embed/v2.js';
  script.onload = callback;
  document.head.appendChild(script);
}

function openDownloadModal() {
  if (!downloadModal) return;
  downloadModal.classList.add('is-open');
  downloadModal.setAttribute('aria-hidden', 'false');
  trackClarity('hubspot_download_modal_open');
  if (!hubspotFormRendered) {
    loadHubspotEmbed(() => {
      window.hbspt.forms.create({
        portalId: HUBSPOT_PORTAL_ID,
        formId: HUBSPOT_DOWNLOAD_FORM_ID,
        target: '#hubspotFormTarget',
      });
      hubspotFormRendered = true;
    });
  }
}

function closeDownloadModal() {
  if (!downloadModal) return;
  downloadModal.classList.remove('is-open');
  downloadModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-hubspot-download]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openDownloadModal();
  });
});

const downloadModalClose = document.getElementById('downloadModalClose');
if (downloadModalClose) downloadModalClose.addEventListener('click', closeDownloadModal);
if (downloadModal) {
  downloadModal.addEventListener('click', (e) => {
    if (e.target === downloadModal) closeDownloadModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDownloadModal();
});

// ---------- scroll progress capsule ----------
const progressFill = document.getElementById('scrollProgressFill');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressFill) progressFill.style.height = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// ---------- reveal-on-scroll for chapter content ----------
document.querySelectorAll('.chapter-title, .chapter-copy, .article-headline, .partnership-item, .article-item, .wheel-wrap')
  .forEach(el => el.setAttribute('data-reveal', ''));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ---------- placeholder video play buttons ----------
// Swap this for a real <video> element or a Vimeo/YouTube embed once
// final video files are ready. This just demonstrates the custom-skin
// interaction (play button fades, progress bar animates).
document.querySelectorAll('.video-play').forEach(btn => {
  btn.addEventListener('click', () => {
    const embed = btn.closest('.video-embed');
    const bar = embed.querySelector('.video-progress span');
    btn.style.opacity = '0';
    if (bar) {
      bar.style.transition = 'width 6s linear';
      bar.style.width = '100%';
    }
  });
});

// ============================================================
// Microsoft Clarity custom event tracking
// Docs: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
// Requires the Clarity snippet in <head> (see index.html) — safe to call
// even before clarity.ms finishes loading, since the snippet queues calls.
// ============================================================
function slugify(text) {
  return (text || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}
function trackClarity(eventName) {
  if (typeof window.clarity === 'function') {
    window.clarity('event', eventName);
  }
}

// CTA clicks (Download Report, Know More, Get to Know the Fintechs) —
// tagged with which chapter/section they live in, so recordings/heatmaps
// can be filtered by exactly which button someone clicked.
document.querySelectorAll('.pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const chapter = btn.closest('.chapter');
    const context = chapter ? chapter.id
      : btn.closest('.hero') ? 'hero'
      : btn.closest('.site-footer') ? 'footer'
      : 'page';
    trackClarity(`cta_click__${context}__${slugify(btn.textContent)}`);
  });
});

// Video plays, tagged by chapter (or "intro" for the top video).
document.querySelectorAll('.video-play').forEach(btn => {
  btn.addEventListener('click', () => {
    const chapter = btn.closest('.chapter');
    trackClarity(`video_play__${chapter ? chapter.id : 'intro'}`);
  });
});

// Fires once per chapter the first time it scrolls into view — the
// cheapest possible read on how far people actually get into the report.
const chapterViewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      trackClarity(`chapter_view__${entry.target.id}`);
      chapterViewObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.chapter').forEach(ch => chapterViewObserver.observe(ch));

// Ecosystem wheel viewed (chapter 02) — separate from the chapter_view
// event so it's easy to see specifically whether people scroll past the
// wheel or actually pause on it in session recordings.
const wheelWrap = document.querySelector('.wheel-wrap');
if (wheelWrap) {
  const wheelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        trackClarity('ecosystem_wheel_viewed');
        wheelObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  wheelObserver.observe(wheelWrap);
}
