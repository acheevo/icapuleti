export default function mount({ clearInterval, listen, setInterval }) {
  const reviewCarousel = document.querySelector('.review-carousel');
  const reviewDeck = reviewCarousel.querySelector('.review-slides');
  const reviewSlides = Array.from(reviewDeck.querySelectorAll('.review-slide'));
  const reviewControls = reviewCarousel.querySelector('.review-controls');
  const playReviews = reviewControls.querySelector('.review-play');
  const playReviewsLabel = playReviews.querySelector('.review-play-label');
  const reviewCount = reviewControls.querySelector('.review-count');
  let activeReview = 0;
  let reviewTimer;
  let firstTouch;

  function showReview(index) {
    activeReview = (index + reviewSlides.length) % reviewSlides.length;
    reviewSlides.forEach((slide, position) => { slide.hidden = position !== activeReview; });
    reviewCount.textContent = (activeReview + 1) + ' / ' + reviewSlides.length;
  }

  function stopReviews() {
    if (reviewTimer === undefined) return;
    clearInterval(reviewTimer);
    reviewTimer = undefined;
    playReviewsLabel.textContent = playReviews.dataset.play;
    playReviews.removeAttribute('data-playing');
    reviewDeck.setAttribute('aria-live', 'polite');
  }

  function stepReview(step) {
    stopReviews();
    showReview(activeReview + step);
  }

  listen(playReviews, 'click', () => {
    if (reviewTimer !== undefined) {
      stopReviews();
      return;
    }
    playReviewsLabel.textContent = playReviews.dataset.pause;
    playReviews.setAttribute('data-playing', '');
    reviewDeck.setAttribute('aria-live', 'off');
    reviewTimer = setInterval(() => showReview(activeReview + 1), 6500);
  });

  reviewControls.querySelectorAll('[data-step]').forEach(button => {
    listen(button, 'click', () => stepReview(Number(button.dataset.step)));
  });

  listen(reviewCarousel, 'keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepReview(event.key === 'ArrowLeft' ? -1 : 1);
  });

  listen(reviewCarousel, 'focusin', stopReviews);
  listen(reviewCarousel, 'mouseenter', stopReviews);
  listen(document, 'visibilitychange', () => {
    if (document.hidden) stopReviews();
  });

  listen(reviewDeck, 'pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    firstTouch = { x: event.clientX, y: event.clientY };
    stopReviews();
  });
  listen(reviewDeck, 'pointerup', event => {
    if (!firstTouch || event.pointerType !== 'touch' || !event.isPrimary) return;
    const dx = event.clientX - firstTouch.x;
    const dy = event.clientY - firstTouch.y;
    firstTouch = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) stepReview(dx < 0 ? 1 : -1);
  });
  listen(reviewDeck, 'pointercancel', () => { firstTouch = undefined; });

  reviewCarousel.classList.add('is-enhanced');
  reviewCarousel.setAttribute('role', 'group');
  reviewCarousel.setAttribute('aria-roledescription', reviewCarousel.dataset.carouselLabel);
  reviewCarousel.setAttribute('aria-labelledby', 'reviews-title');
  reviewSlides.forEach((slide, index) => {
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', reviewCarousel.dataset.slideLabel);
    slide.setAttribute('aria-label', [index + 1, reviewCarousel.dataset.separator, reviewSlides.length].join(' '));
  });
  showReview(0);
  reviewDeck.setAttribute('aria-live', 'polite');
  reviewControls.hidden = false;
}
