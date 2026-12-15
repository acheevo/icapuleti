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
  const controls = document.querySelector('.menu-controls');
  const menu = document.getElementById('menu');
  const booking = document.querySelector('.booking-call');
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
    const viewport = window.visualViewport?.height ?? window.innerHeight;
    const compact = mastheadHeight > viewport * .4;
    masthead.toggleAttribute('data-static', compact);
    document.documentElement.style.setProperty('--masthead-height', (compact ? 0 : mastheadHeight) + 'px');
    // Keep at least half the viewport available for results, even with a virtual keyboard.
    controls.toggleAttribute('data-static', mastheadHeight + controls.offsetHeight > viewport / 2);
    const sticky = getComputedStyle(controls).position === 'sticky';
    menu.style.setProperty('--menu-sticky-height', (sticky ? controls.offsetHeight : 0) + 'px');
    if (readScrollPosition() < mastheadHeight) setMastheadHidden(false);
  }

  measureMasthead();
  if ('ResizeObserver' in window) {
    const sizes = observe(ResizeObserver, measureMasthead);
    sizes.observe(masthead);
    sizes.observe(controls);
  }
  listen(window, 'resize', measureMasthead);
  listen(window.visualViewport, 'resize', measureMasthead);

  listen(window, 'scroll', () => {
    if (mastheadFrame !== undefined) return;
    mastheadFrame = requestAnimationFrame(() => {
      mastheadFrame = undefined;
      const scroll = readScrollPosition();
      updateFloatingActions();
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

  function updateFloatingActions() {
    booking.hidden = menu.getBoundingClientRect().bottom > 0;
    backToTop.hidden = mobile.matches
      ? about.getBoundingClientRect().top >= window.innerHeight
      : heroOpening.getBoundingClientRect().bottom > 0;
  }

  updateFloatingActions();
  backToTop.classList.add('is-floating');

  listen(window, 'resize', updateFloatingActions);
  if ('ResizeObserver' in window) {
    observe(ResizeObserver, updateFloatingActions).observe(document.body);
  }

  listen(backToTop, 'click', event => {
    if (event.detail !== 0) return;
    requestAnimationFrame(() => masthead.querySelector('.brand').focus({ preventScroll: true }));
  });
  onCleanup(() => {
    setMastheadHidden(false);
    masthead.removeAttribute('data-static');
    controls.removeAttribute('data-static');
    menu.style.removeProperty('--menu-sticky-height');
    document.documentElement.style.removeProperty('--masthead-height');
  });
}
