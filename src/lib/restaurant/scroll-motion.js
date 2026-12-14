import Lenis from 'lenis';

export default function mount({ observe, listen, requestAnimationFrame, onCleanup }) {
  const smoothDesktop = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
  let lenis;

  function syncScrolling() {
    lenis?.destroy();
    lenis = smoothDesktop.matches ? new Lenis({ autoRaf: true, lerp: 0.1 }) : null;
  }

  syncScrolling();
  listen(smoothDesktop, 'change', syncScrolling);
  // Let clicks and keyboard navigation interrupt wheel inertia.
  listen(document, 'pointerdown', () => lenis?.reset());
  listen(document, 'keydown', () => lenis?.reset());
  onCleanup(() => lenis?.destroy());

  if ('IntersectionObserver' in window) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const inView = observe(IntersectionObserver, entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        inView.unobserve(target);
        target.classList.remove('reveal-pending');
        if (!reducedMotion.matches) target.classList.add('is-revealed');
      }
    });

    const targets = document.querySelectorAll('[data-scroll-reveal]');
    targets.forEach(target => {
      target.classList.add('reveal-pending');
      inView.observe(target);
    });
    onCleanup(() => targets.forEach(target => target.classList.remove('reveal-pending', 'is-revealed')));
  }

  const masthead = document.querySelector('.masthead');
  const mobileMenu = masthead.querySelector('.mobile-menu');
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
    if (hidden) masthead.querySelectorAll('details[open]').forEach(picker => { picker.open = false; });
  }

  function measureMasthead() {
    // Anchor offsets use the header height after the navigation closes.
    mastheadHeight = masthead.offsetHeight - mobileMenu.offsetHeight;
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
      updateBackToTop();
      if (scroll < mastheadHeight || scroll < previousScroll) {
        setMastheadHidden(false);
      } else if (scroll > previousScroll && !masthead.hasAttribute('data-menu-open') && !masthead.querySelector(':focus-visible')) {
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

  const about = document.getElementById('chi-siamo');
  const mobile = window.matchMedia('(max-width: 760px)');

  function updateBackToTop() {
    backToTop.hidden = mobile.matches
      ? about.getBoundingClientRect().top >= window.innerHeight
      : heroOpening.getBoundingClientRect().bottom > 0;
  }

  updateBackToTop();
  backToTop.classList.add('is-floating');

  listen(window, 'resize', updateBackToTop);
  if ('ResizeObserver' in window) {
    observe(ResizeObserver, updateBackToTop).observe(document.body);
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
