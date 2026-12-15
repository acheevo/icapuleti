export default function mount({ clearTimeout, setTimeout, listen, requestAnimationFrame, observe, onCleanup }) {
  for (const gallery of document.querySelectorAll('.food-gallery')) {
    const controls = gallery.querySelector('.gallery-steps');
    const dots = gallery.querySelector('.pagination-dots');
    const thumbnails = gallery.querySelector('.food-gallery-thumbnails');
    const pages = gallery.querySelector('.thumbnail-pages');
    const pageSize = 5;
    const stepButtons = Array.from(controls.querySelectorAll('[data-step]'));
    const stage = gallery.querySelector('.food-gallery-stage');
    const tabList = gallery.querySelector('.food-gallery-tabs');
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 760px)');
    const sets = tabs.map(tab => {
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      const photos = panel.querySelector('.food-gallery-photos');
      return { panel, photos, slides: Array.from(photos.children), index: 0 };
    });
    let activeIndex = 0;
    let autoRotate = !motion.matches;
    let inView = !('IntersectionObserver' in window);
    let hovered = false;
    let timer;
    let swipe;
    let transition;
    let glide;

    function prepareNearby({ slides, index }) {
      if (!inView) return;
      for (const offset of [-1, 0, 1]) {
        slides[(index + offset + slides.length) % slides.length].firstElementChild.loading = 'eager';
      }
    }

    function syncRotation() {
      const { panel, photos } = sets[activeIndex];
      const rotating = !motion.matches && (mobile.matches
        ? !gallery.querySelector(':focus-visible')
        : autoRotate);
      clearTimeout(timer);
      photos.setAttribute('aria-live', rotating ? 'off' : 'polite');

      if (rotating && inView && !hovered && !document.hidden && !transition && !glide && !swipe) {
        timer = setTimeout(() => {
          step(1);
          syncRotation();
        }, Number(panel.dataset.interval));
      }
    }

    function createThumbnails(set) {
      return set.slides.map((slide, position) => {
        const image = slide.firstElementChild;
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-controls', set.photos.id);
        button.setAttribute('aria-label', `${position + 1}. ${image.alt}`);
        const thumbnail = image.cloneNode();
        thumbnail.alt = '';
        thumbnail.loading = 'lazy';
        button.append(thumbnail);
        listen(button, 'click', () => {
          if (position !== set.index) move(position - set.index);
          else pause();
        });
        return button;
      });
    }

    function pageOffset(page) {
      const start = thumbnails.children[page * pageSize].getBoundingClientRect().left;
      const offset = start - thumbnails.firstElementChild.getBoundingClientRect().left;
      return Math.min(offset, thumbnails.scrollWidth - thumbnails.clientWidth);
    }

    function showPage(page, instant = false) {
      thumbnails.scrollTo({
        left: pageOffset(page),
        behavior: instant || motion.matches ? 'instant' : 'smooth',
      });
    }

    function nearestPage() {
      let nearest = 0;
      for (let i = 1; i < pages.childElementCount; i++) {
        if (thumbnails.scrollLeft >= (pageOffset(i - 1) + pageOffset(i)) / 2) nearest = i;
      }
      return nearest;
    }

    function syncPages() {
      if (!pages.childElementCount || mobile.matches) return;
      const nearest = nearestPage();
      const current = pages.querySelector('[aria-current]');
      if (current === pages.children[nearest]) return;
      current?.removeAttribute('aria-current');
      pages.children[nearest].setAttribute('aria-current', 'page');
    }

    listen(thumbnails, 'scroll', syncPages);
    let drag;
    listen(thumbnails, 'pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !pages.childElementCount) return;
      drag = { id: event.pointerId, x: event.clientX, left: thumbnails.scrollLeft, page: nearestPage() };
      event.target.setPointerCapture(event.pointerId);
    });
    listen(thumbnails, 'pointermove', event => {
      if (event.pointerId !== drag?.id) return;
      const distance = drag.x - event.clientX;
      if (!drag.moving) {
        if (Math.abs(distance) < 5) return;
        drag.moving = true;
        pause();
        // Release over the strip, so dragging a thumbnail never clicks it.
        thumbnails.setPointerCapture(event.pointerId);
        thumbnails.dataset.dragging = '';
      }
      thumbnails.scrollLeft = drag.left + distance;
    });
    function finishDrag(event) {
      if (event.pointerId !== drag?.id) return;
      const { moving, page, left } = drag;
      drag = undefined;
      if (!moving) return;
      const distance = thumbnails.scrollLeft - left;
      let target = nearestPage();
      if (target === page && Math.abs(distance) > 45 && event.type === 'pointerup') {
        target = Math.max(0, Math.min(pages.childElementCount - 1, page + Math.sign(distance)));
      }
      delete thumbnails.dataset.dragging;
      showPage(target);
    }
    listen(thumbnails, 'pointerup', finishDrag);
    listen(thumbnails, 'pointercancel', finishDrag);
    listen(thumbnails, 'lostpointercapture', event => {
      if (event.target === thumbnails) finishDrag(event);
    });
    listen(pages, 'click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      pause();
      showPage(Number(button.dataset.page));
    });

    function updateIndicators(set) {
      const { index, slides } = set;
      if (!mobile.matches) {
        const buttons = set.buttons ??= createThumbnails(set);
        const changed = thumbnails.firstElementChild !== buttons[0];
        if (changed) {
          thumbnails.replaceChildren(...buttons);
          const total = slides.length > 6 ? Math.ceil(slides.length / pageSize) : 0;
          pages.replaceChildren(...Array.from({ length: total }, (_, page) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.page = page;
            button.setAttribute('aria-label', [pages.dataset.label, page + 1, gallery.dataset.separator, total].join(' '));
            return button;
          }));
        }
        buttons.forEach((button, position) => {
          button.setAttribute('aria-pressed', String(position === index));
          button.tabIndex = position === index ? 0 : -1;
        });
        if (pages.childElementCount) {
          const strip = thumbnails.getBoundingClientRect();
          const selected = buttons[index].getBoundingClientRect();
          if (changed || selected.left < strip.left || selected.right > strip.right) {
            showPage(Math.floor(index / pageSize), changed);
          }
          syncPages();
        }
      }
      if (dots.childElementCount !== slides.length) {
        dots.replaceChildren(...slides.map(() => document.createElement('span')));
      }
      dots.querySelector('[data-active]')?.removeAttribute('data-active');
      dots.children[index].dataset.active = 'true';
    }

    function clearTransition() {
      const current = transition;
      transition = undefined;
      current?.animation?.cancel();
      current?.layer.remove();
    }

    async function crossfade(previous, next) {
      if (motion.matches || !stage.animate) return;

      let layer = transition?.layer;
      const image = previous.firstElementChild;
      // Keep the last decoded frame visible when several selections arrive before the next photo loads.
      if ((!layer || transition.animation) && image.complete && image.naturalWidth) {
        layer = previous.cloneNode(true);
        layer.hidden = false;
        layer.classList.add('food-gallery-outgoing');
        layer.setAttribute('aria-hidden', 'true');
        layer.firstElementChild.loading = 'eager';
        clearTransition();
        stage.append(layer);
      }
      if (!layer) return;

      transition?.animation?.cancel();
      const current = { layer };
      transition = current;
      const incoming = next.firstElementChild;
      incoming.loading = 'eager';

      try {
        await incoming.decode();
        if (transition !== current) return;
        current.animation = layer.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 360, easing: 'ease-out', fill: 'forwards',
        });
        await current.animation.finished;
      } catch {
        // Remove the outgoing photo if an animation is interrupted or a photo fails to load.
      } finally {
        if (transition === current) {
          clearTransition();
          syncRotation();
        }
      }
    }

    // Keep real neighbouring photos on one track throughout a drag and its release.
    function positionSlides({ slides, index }, moving) {
      slides.forEach((slide, position) => {
        let distance = position - index;
        if (distance > slides.length / 2) distance -= slides.length;
        if (distance < -slides.length / 2) distance += slides.length;
        slide.hidden = distance !== 0 && (!moving || Math.abs(distance) > 2);
        slide.setAttribute('aria-hidden', String(distance !== 0));
        slide.style.transform = moving && !slide.hidden ? `translateX(${distance * 100}%)` : '';
      });
    }

    function stopGlide() {
      glide?.cancel();
      glide = undefined;
    }

    function trackOffset(photos) {
      if (!glide) return 0;
      const transform = getComputedStyle(photos).transform;
      return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41 / photos.clientWidth;
    }

    function settle(set, from) {
      stopGlide();
      set.photos.style.transform = '';
      if (motion.matches || Math.abs(from) < .001) {
        positionSlides(set, false);
        return;
      }
      positionSlides(set, true);
      glide = set.photos.animate([
        { transform: `translateX(${from * 100}%)` },
        { transform: 'translateX(0)' },
      ], {
        duration: 220 + 230 * Math.min(1, Math.abs(from)),
        easing: 'cubic-bezier(.22, .72, .24, 1)',
      });
      glide.onfinish = event => {
        if (glide !== event.target) return;
        glide = undefined;
        positionSlides(set, false);
        syncRotation();
      };
    }

    function step(direction, offset) {
      const set = sets[activeIndex];
      const { slides, photos } = set;
      const previous = slides[set.index];
      const from = offset ?? trackOffset(photos);
      set.index = (set.index + direction + slides.length) % slides.length;
      const slide = slides[set.index];
      slide.firstElementChild.loading = 'eager';
      if (mobile.matches) {
        clearTransition();
        settle(set, direction + from);
      } else {
        positionSlides(set, false);
        crossfade(previous, slide);
      }
      updateIndicators(set);
      prepareNearby(set);
    }

    function pause() {
      autoRotate = false;
      syncRotation();
    }

    function move(direction, offset) {
      if (!mobile.matches) autoRotate = false;
      step(direction, offset);
      syncRotation();
    }

    function selectSet(index) {
      const previous = sets[activeIndex];
      resetGesture();
      activeIndex = index;
      sets.forEach(({ panel }, position) => {
        const selected = position === index;
        panel.hidden = !selected;
        tabs[position].tabIndex = selected ? 0 : -1;
        tabs[position].setAttribute('aria-selected', String(selected));
      });

      const set = sets[index];
      for (const button of stepButtons) button.setAttribute('aria-controls', set.photos.id);
      updateIndicators(set);
      prepareNearby(set);
      if (set !== previous) crossfade(previous.slides[previous.index], set.slides[set.index]);
      syncRotation();
    }

    sets.forEach(({ panel, photos, slides }, index) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[index].id);
      panel.tabIndex = 0;
      panel.querySelector('h3').hidden = true;
      photos.removeAttribute('tabindex');
      photos.removeAttribute('role');
      photos.removeAttribute('aria-labelledby');
      slides.forEach((slide, position) => {
        slide.hidden = position !== 0;
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', gallery.dataset.photoLabel);
        slide.setAttribute('aria-label', [position + 1, gallery.dataset.separator, slides.length].join(' '));
      });
    });
    gallery.setAttribute('aria-roledescription', gallery.dataset.carousel);
    gallery.classList.add('is-enhanced');
    selectSet(0);
    tabList.hidden = false;
    controls.hidden = false;

    tabs.forEach((tab, index) => listen(tab, 'click', () => selectSet(index)));
    listen(tabList, 'keydown', event => {
      const index = tabs.indexOf(event.target);
      const target = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      selectSet(target);
      tabs[target].focus();
    });
    stepButtons.forEach(button => {
      listen(button, 'click', () => move(Number(button.dataset.step)));
    });
    listen(gallery, 'focusin', event => {
      if (mobile.matches) syncRotation();
      else if (event.target.matches(':focus-visible')) pause();
    });
    listen(gallery, 'focusout', () => {
      if (mobile.matches) requestAnimationFrame(syncRotation);
    });
    listen(gallery, 'keydown', event => {
      if (event.defaultPrevented || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
      if (thumbnails.contains(event.target)) thumbnails.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    });
    listen(gallery, 'pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      syncRotation();
    });
    listen(gallery, 'pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      hovered = false;
      syncRotation();
    });
    function resetGesture() {
      drag = undefined;
      delete thumbnails.dataset.dragging;
      const set = sets[activeIndex];
      stopGlide();
      if (swipe && stage.hasPointerCapture(swipe.id)) stage.releasePointerCapture(swipe.id);
      swipe = undefined;
      set.photos.style.transform = '';
      positionSlides(set, false);
    }

    listen(stage, 'pointerdown', event => {
      const set = sets[activeIndex];
      if (event.pointerType !== 'touch' || !event.isPrimary || !set.photos.contains(event.target)) return;
      const start = trackOffset(set.photos);
      if (glide) {
        stopGlide();
        set.photos.style.transform = `translateX(${start * 100}%)`;
      }
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY, start, offset: start };
      stage.setPointerCapture(event.pointerId);
      syncRotation();
    });

    listen(stage, 'pointermove', event => {
      if (swipe?.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      const set = sets[activeIndex];
      if (!swipe.horizontal) {
        if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;
        swipe.horizontal = true;
        clearTransition();
        if (mobile.matches && !motion.matches) positionSlides(set, true);
      }
      if (!mobile.matches || motion.matches) return;
      swipe.offset = Math.max(-1, Math.min(1, swipe.start + dx / set.photos.clientWidth));
      set.photos.style.transform = `translateX(${swipe.offset * 100}%)`;
    });

    function finishSwipe(event) {
      if (swipe?.id !== event.pointerId) return;
      const { horizontal, offset, x } = swipe;
      swipe = undefined;
      const dx = event.clientX - x;
      if (event.type === 'pointerup' && horizontal && Math.abs(dx) >= 45) {
        move(dx < 0 ? 1 : -1, offset);
      } else {
        if (mobile.matches) settle(sets[activeIndex], offset);
        syncRotation();
      }
    }
    listen(stage, 'pointerup', finishSwipe);
    listen(stage, 'pointercancel', finishSwipe);
    listen(stage, 'lostpointercapture', finishSwipe);

    if ('IntersectionObserver' in window) {
      const observer = observe(IntersectionObserver, ([entry]) => {
        inView = entry.isIntersecting;
        prepareNearby(sets[activeIndex]);
        syncRotation();
      }, { threshold: .2 });
      observer.observe(gallery);
    }
    listen(document, 'visibilitychange', () => {
      if (document.hidden) resetGesture();
      syncRotation();
    });
    listen(mobile, 'change', () => {
      resetGesture();
      updateIndicators(sets[activeIndex]);
      clearTransition();
      syncRotation();
    });
    listen(motion, 'change', () => {
      resetGesture();
      clearTransition();
      pause();
    });
    onCleanup(() => {
      pages.replaceChildren();
      thumbnails.replaceChildren();
      resetGesture();
      clearTransition();
    });
  }
}
