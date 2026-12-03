export default function mount({ listen, observe, onCleanup }) {
  const heroVideo = document.querySelector('.hero-video');
  const heroVideoToggle = document.querySelector('.hero-video-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;

  let heroInView = !('IntersectionObserver' in window);
  let heroPausedByVisitor = false;
  let heroVideoFailed = false;

  function updateVideoControl() {
    const playing = !heroVideo.paused;
    heroVideoToggle.toggleAttribute('data-playing', playing);
    heroVideoToggle.setAttribute('aria-label', playing
      ? heroVideoToggle.dataset.pause
      : heroVideoToggle.dataset.play);
  }

  function syncHeroVideo() {
    const motionAllowed = !reducedMotion.matches && !connection?.saveData;
    heroVideoToggle.hidden = !motionAllowed || heroVideoFailed;

    if (!motionAllowed) heroVideo.classList.remove('is-ready');
    if (!motionAllowed || heroVideoFailed || !heroInView || heroPausedByVisitor || document.hidden) {
      heroVideo.pause();
      return;
    }

    if (!heroVideo.getAttribute('src')) heroVideo.src = heroVideo.dataset.src;
    heroVideo.play().catch(updateVideoControl);
  }

  listen(heroVideo, 'playing', () => {
    heroVideo.classList.add('is-ready');
    updateVideoControl();
  });
  listen(heroVideo, 'play', updateVideoControl);
  listen(heroVideo, 'pause', updateVideoControl);
  listen(heroVideo, 'error', () => {
    heroVideoFailed = true;
    heroVideo.classList.remove('is-ready');
    heroVideoToggle.hidden = true;
  });

  listen(heroVideoToggle, 'click', () => {
    heroPausedByVisitor = !heroVideo.paused;
    syncHeroVideo();
  });

  if ('IntersectionObserver' in window) {
    const observer = observe(IntersectionObserver, ([entry]) => {
      heroInView = entry.isIntersecting;
      syncHeroVideo();
    });
    observer.observe(heroVideo.closest('.opening'));
  }

  listen(document, 'visibilitychange', syncHeroVideo);
  listen(reducedMotion, 'change', syncHeroVideo);
  listen(connection, 'change', syncHeroVideo);
  syncHeroVideo();
  onCleanup(() => heroVideo.pause());
}
