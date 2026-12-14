export default function mount({ listen, observe, onCleanup }) {
  const heroVideo = document.querySelector('.hero-video');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;

  let heroInView = !('IntersectionObserver' in window);
  let heroVideoFailed = false;

  function syncHeroVideo() {
    const motionAllowed = !reducedMotion.matches && !connection?.saveData;

    if (!motionAllowed) heroVideo.classList.remove('is-ready');
    if (!motionAllowed || heroVideoFailed || !heroInView || document.hidden) {
      heroVideo.pause();
      return;
    }

    if (!heroVideo.getAttribute('src')) heroVideo.src = heroVideo.dataset.src;
    heroVideo.play().catch(() => {
      if (heroVideo.paused) heroVideo.classList.remove('is-ready');
    });
  }

  listen(heroVideo, 'playing', () => {
    heroVideo.classList.add('is-ready');
  });
  listen(heroVideo, 'error', () => {
    heroVideoFailed = true;
    heroVideo.classList.remove('is-ready');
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
