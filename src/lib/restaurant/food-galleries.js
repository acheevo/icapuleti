export default function mount({ clearTimeout, setTimeout, listen, requestAnimationFrame, observe, onCleanup }) {
  for (const gallery of document.querySelectorAll('.food-gallery')) {
    const controls = gallery.querySelector('.food-gallery-controls');
    const rotation = gallery.querySelector('.food-gallery-rotation');
    const rotationLabel = rotation.querySelector('span');
    const count = gallery.querySelector('.food-gallery-count');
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
      rotation.hidden = motion.matches;
      rotationLabel.textContent = autoRotate ? rotation.dataset.pause : rotation.dataset.play;
      photos.setAttribute('aria-live', rotating ? 'off' : 'polite');

      if (rotating && inView && !hovered && !document.hidden && !transition && !swipe) {
        timer = setTimeout(() => {
          step(1);
          syncRotation();
        }, Number(panel.dataset.interval));
      }
    }

    function updateCount({ index, slides }) {
      count.textContent = (index + 1) + ' / ' + slides.length;
    }

    function clearTransition() {
      const current = transition;
      transition = undefined;
      current?.animations.forEach(animation => animation.cancel());
      current?.layer.remove();
    }

    async function animateChange(previous, next, direction = 0, offset = 0) {
      if (motion.matches || !stage.animate) return;

      let layer = transition?.layer;
      const image = previous.firstElementChild;
      // Keep the last decoded frame visible when several selections arrive before the next photo loads.
      if ((!layer || transition.animations.length) && image.complete && image.naturalWidth) {
        layer = previous.cloneNode(true);
        layer.hidden = false;
        layer.classList.add('food-gallery-outgoing');
        layer.setAttribute('aria-hidden', 'true');
        layer.firstElementChild.loading = 'eager';
        clearTransition();
        stage.append(layer);
      }
      if (!layer) return;

      transition?.animations.forEach(animation => animation.cancel());
      const current = { layer, animations: [] };
      transition = current;
      const incoming = next.firstElementChild;
      incoming.loading = 'eager';

      try {
        await incoming.decode();
        if (transition !== current) return;
        const slide = mobile.matches && direction !== 0;
        const timing = {
          duration: slide ? (offset ? 280 : 550) : 420,
          easing: 'cubic-bezier(.35, 0, .25, 1)',
          fill: 'forwards',
        };
        if (slide) {
          current.animations.push(
            layer.animate([{ transform: `translateX(${offset}%)` }, { transform: `translateX(${-direction * 100}%)` }], timing),
            next.animate([{ transform: `translateX(${direction * 100 + offset}%)` }, { transform: 'translateX(0)' }], timing),
          );
        } else {
          current.animations.push(layer.animate([{ opacity: 1 }, { opacity: 0 }], timing));
        }
        await Promise.all(current.animations.map(animation => animation.finished));
      } catch {
        // Remove the outgoing photo if an animation is interrupted or a photo fails to load.
      } finally {
        if (transition === current) {
          clearTransition();
          syncRotation();
        }
      }
    }

    function step(direction, offset = 0) {
      const set = sets[activeIndex];
      const { slides } = set;
      const previous = slides[set.index];
      previous.hidden = true;
      set.index = (set.index + direction + slides.length) % slides.length;
      const slide = slides[set.index];
      slide.firstElementChild.loading = 'eager';
      slide.hidden = false;
      animateChange(previous, slide, direction, offset);
      updateCount(set);
      prepareNearby(set);
    }

    function pause() {
      autoRotate = false;
      syncRotation();
    }

    function move(direction, offset = 0) {
      if (!mobile.matches) autoRotate = false;
      step(direction, offset);
      syncRotation();
    }

    function selectSet(index) {
      const previous = sets[activeIndex];
      activeIndex = index;
      clearSwipe();
      sets.forEach(({ panel }, position) => {
        const selected = position === index;
        panel.hidden = !selected;
        tabs[position].tabIndex = selected ? 0 : -1;
        tabs[position].setAttribute('aria-selected', String(selected));
      });

      const set = sets[index];
      for (const button of [rotation, ...stepButtons]) button.setAttribute('aria-controls', set.photos.id);
      updateCount(set);
      prepareNearby(set);
      if (set !== previous) animateChange(previous.slides[previous.index], set.slides[set.index]);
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
    listen(rotation, 'click', () => {
      autoRotate = !autoRotate;
      syncRotation();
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
    function clearSwipe() {
      if (!swipe) return;
      swipe.active.style.removeProperty('transform');
      swipe.preview?.remove();
      if (stage.hasPointerCapture(swipe.id)) stage.releasePointerCapture(swipe.id);
      swipe = undefined;
    }

    listen(stage, 'pointerdown', event => {
      const { photos, slides, index } = sets[activeIndex];
      if (event.pointerType !== 'touch' || !event.isPrimary || !photos.contains(event.target)) return;
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY, active: slides[index] };
      stage.setPointerCapture(event.pointerId);
      syncRotation();
    });
    listen(stage, 'pointermove', event => {
      if (swipe?.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      if (!swipe.horizontal && (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy))) return;
      swipe.horizontal = true;
      if (!mobile.matches || motion.matches) return;

      const { photos, slides, index } = sets[activeIndex];
      const direction = dx < 0 ? 1 : -1;
      if (swipe.direction !== direction) {
        clearTransition();
        swipe.preview?.remove();
        swipe.preview = slides[(index + direction + slides.length) % slides.length].cloneNode(true);
        swipe.preview.hidden = false;
        swipe.preview.setAttribute('aria-hidden', 'true');
        swipe.preview.classList.add('food-gallery-preview');
        photos.append(swipe.preview);
        swipe.direction = direction;
      }

      swipe.offset = Math.max(-100, Math.min(100, 100 * dx / photos.clientWidth));
      swipe.active.style.transform = `translateX(${swipe.offset}%)`;
      swipe.preview.style.transform = `translateX(${direction * 100 + swipe.offset}%)`;
    });
    listen(stage, 'pointerup', event => {
      if (swipe?.id !== event.pointerId) return;
      const { horizontal, x, direction, offset } = swipe;
      const dx = event.clientX - x;
      const next = dx < 0 ? 1 : -1;
      clearSwipe();
      if (horizontal && Math.abs(dx) >= 45) move(next, next === direction ? offset : 0);
      else syncRotation();
    });
    function cancelSwipe(event) {
      if (swipe?.id !== event.pointerId) return;
      clearSwipe();
      syncRotation();
    }
    listen(stage, 'pointercancel', cancelSwipe);
    listen(stage, 'lostpointercapture', cancelSwipe);

    if ('IntersectionObserver' in window) {
      const observer = observe(IntersectionObserver, ([entry]) => {
        inView = entry.isIntersecting;
        prepareNearby(sets[activeIndex]);
        syncRotation();
      }, { threshold: .2 });
      observer.observe(gallery);
    }
    listen(document, 'visibilitychange', syncRotation);
    listen(mobile, 'change', () => {
      clearSwipe();
      clearTransition();
      syncRotation();
    });
    listen(motion, 'change', () => {
      clearSwipe();
      clearTransition();
      pause();
    });
    onCleanup(() => {
      clearSwipe();
      clearTransition();
    });
  }
}
