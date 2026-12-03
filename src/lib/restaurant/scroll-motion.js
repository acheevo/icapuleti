export default function mount({ observe, listen, requestAnimationFrame, onCleanup }) {
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const inView = observe(IntersectionObserver, entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        inView.unobserve(target);

        if (target.hasAttribute('data-scroll-photo')) {
          target.animate?.(
            [{ clipPath: 'inset(1.8% round var(--photo-radius))' }, { clipPath: 'inset(0% round var(--photo-radius))' }],
            { duration: 520, easing: 'cubic-bezier(.2, .65, .35, 1)' },
          );
        } else {
          target.classList.add('accent-in-view');
        }
      }
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-scroll-photo], [data-scroll-accent]').forEach(element => inView.observe(element));
  }

  const masthead = document.querySelector('.masthead');
  const scrollRoot = document.scrollingElement;
  let mastheadHeight;
  let mastheadFrame;

  function readScrollPosition() {
    const maxScroll = Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
    return Math.min(maxScroll, Math.max(0, window.scrollY));
  }

  let previousScroll = readScrollPosition();

  function setMastheadHidden(hidden) {
    document.documentElement.toggleAttribute('data-masthead-hidden', hidden);
    if (hidden) masthead.querySelector('.language-switch[open]')?.removeAttribute('open');
  }

  function measureMasthead() {
    mastheadHeight = masthead.offsetHeight;
    document.documentElement.style.setProperty('--masthead-height', mastheadHeight + 'px');
    if (readScrollPosition() < mastheadHeight) setMastheadHidden(false);
  }

  measureMasthead();
  if ('ResizeObserver' in window) {
    observe(ResizeObserver, measureMasthead).observe(masthead);
  } else {
    listen(window, 'resize', measureMasthead);
  }

  listen(window, 'scroll', () => {
    if (mastheadFrame !== undefined) return;
    mastheadFrame = requestAnimationFrame(() => {
      mastheadFrame = undefined;
      const scroll = readScrollPosition();
      if (scroll < mastheadHeight || scroll < previousScroll) {
        setMastheadHidden(false);
      } else if (scroll > previousScroll && !masthead.querySelector(':focus-visible')) {
        setMastheadHidden(true);
      }
      previousScroll = scroll;
    });
  }, { passive: true });

  listen(masthead, 'focusin', () => setMastheadHidden(false));
  listen(window, 'pageshow', () => {
    previousScroll = readScrollPosition();
    setMastheadHidden(false);
  });

  const backToTop = document.querySelector('.back-to-top');
  const heroOpening = document.querySelector('.opening');

  function updateBackToTop() {
    backToTop.hidden = heroOpening.getBoundingClientRect().bottom > 0;
  }

  updateBackToTop();
  backToTop.classList.add('is-floating');

  if ('IntersectionObserver' in window) {
    const heroObserver = observe(IntersectionObserver, updateBackToTop);
    heroObserver.observe(heroOpening);
  } else {
    listen(window, 'scroll', updateBackToTop, { passive: true });
    listen(window, 'resize', updateBackToTop);
  }

  listen(backToTop, 'click', event => {
    if (event.detail !== 0) return;
    requestAnimationFrame(() => masthead.querySelector('.brand').focus({ preventScroll: true }));
  });
  onCleanup(() => {
    setMastheadHidden(false);
    document.documentElement.style.removeProperty('--masthead-height');
  });
}
