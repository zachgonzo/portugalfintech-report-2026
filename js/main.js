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
