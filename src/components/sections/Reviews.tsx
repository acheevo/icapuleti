import GalleryArrow from '@/components/ui/GalleryArrow';
import { useEffect, useId, useRef, useState } from 'react';
import { isEnglish, language } from '@/content/restaurant';
import { googleReviews, reviews, type Review } from '@/content/reviews';

const { average, distribution, checked, url, topics } = googleReviews;
const total = distribution.reduce((sum, count) => sum + count, 0);
const ratings = distribution.map((count, i) => ({ stars: 5 - i, count }));
const locale = isEnglish ? 'en-GB' : 'it-IT';
const totalLabel = isEnglish ? total.toLocaleString(locale) : total.toLocaleString('en-GB').replaceAll(',', '.');
const date = new Date(checked).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' });
const categories = isEnglish ? ['Food', 'Service', 'Atmosphere'] : ['Cibo', 'Servizio', 'Ambiente'];
const filters = [
  { label: isEnglish ? 'All' : 'Tutte', entries: reviews },
  { label: isEnglish ? 'With comments' : 'Con commento', entries: reviews.filter(r => r.excerpt) },
  { label: 'Pizza', entries: reviews.filter(r => r.pizza) },
  { label: 'Local Guide', entries: reviews.filter(r => r.guide) },
  { label: isEnglish ? '5 stars' : '5 stelle', entries: reviews.filter(r => r.rating === 5) },
].filter(option => option.entries.length > 0);

function Stars({ rating }: { rating: number }) {
  const gradient = useId();
  const score = rating.toLocaleString(locale);
  return (
    <svg className="review-stars" viewBox="0 0 120 24" role="img" aria-label={isEnglish ? `${score} out of 5 stars` : `${score} ${rating === 1 ? 'stella' : 'stelle'} su 5`}>
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2="120">
          <stop offset={rating / 5} stopColor="var(--star)" />
          <stop offset={rating / 5} stopColor="var(--star-empty)" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradient})`} stroke="var(--muted)" strokeLinejoin="round" strokeWidth="1.25">
        {[0, 24, 48, 72, 96].map(x => (
          <path key={x} d={`M${x + 12} 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6-5.9-3.1-5.9 3.1 1.2-6.6-4.8-4.6 6.6-.9z`} />
        ))}
      </g>
    </svg>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const { name, rating, guide, contributions, excerpt, note, scores } = review;
  const singular = isEnglish ? 'review' : 'recensione';
  const plural = isEnglish ? 'reviews' : 'recensioni';
  const meta = [
    guide && 'Local Guide',
    contributions && `${contributions} ${contributions === 1 ? singular : plural}`,
  ].filter(Boolean).join(' · ');

  return (
    <li className="review-card">
      <div className="review-author">
        <span className="review-avatar" aria-hidden="true">{name[0].toUpperCase()}</span>
        <div><strong>{name}</strong>{meta && <small>{meta}</small>}</div>
      </div>
      <div className="review-rating">
        <Stars rating={rating} />
        <span aria-hidden="true">{rating}/5</span>
      </div>
      {excerpt && <p className="review-quote">“{excerpt[language]}”</p>}
      {note && <p>{note[language]}</p>}
      {scores ? (
        <dl className="review-scores">
          {scores.map((score, i) => <div key={categories[i]}><dt>{categories[i]}</dt><dd>{score}/5</dd></div>)}
        </dl>
      ) : !excerpt && !note && <p>{isEnglish ? 'Rating only' : 'Valutazione senza commento'}</p>}
    </li>
  );
}

function cardStep(row: HTMLUListElement) {
  return row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
}

export default function Reviews() {
  const [filter, setFilter] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const { entries } = filters[filter];

  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const row = list.current;
    if (!row || entries.length < 2) return;

    function updatePosition() {
      if (!row) return;
      const step = cardStep(row);
      const end = row.scrollWidth - row.clientWidth;
      // The final snap can be shorter when a second card is partially visible.
      const last = Math.ceil((end - 1) / step);
      setPageCount(last + 1);
      const previous = Math.max(0, last - 1);
      const halfway = (previous * step + end) / 2;
      setPage(row.scrollLeft >= halfway ? last : Math.round(row.scrollLeft / step));
    }

    const observer = new ResizeObserver(updatePosition);
    observer.observe(row);
    observer.observe(row.children[0]);
    row.addEventListener('scroll', updatePosition, { passive: true });
    updatePosition();
    return () => {
      observer.disconnect();
      row.removeEventListener('scroll', updatePosition);
    };
  }, [entries]);

  function move(direction: number) {
    const row = list.current;
    if (!row || row.scrollWidth <= row.clientWidth || row.children.length < 2) return;
    const step = cardStep(row);
    const end = row.scrollWidth - row.clientWidth;
    if (direction > 0 && row.scrollLeft >= end - 1) row.scrollTo({ left: 0 });
    else if (direction < 0 && row.scrollLeft <= 1) row.scrollTo({ left: end });
    else row.scrollBy({ left: direction * step });
  }

  return (
    <section className="reviews" id="recensioni" aria-labelledby="reviews-title">
      <div className="wrap review-panel" data-scroll-reveal="content">
        <div className="review-heading">
          <h2 id="reviews-title"><svg aria-hidden="true"><use href="#google-mark" /></svg>{isEnglish ? 'Google reviews' : 'Recensioni Google'}</h2>
        </div>
        <div className="review-overview">
          <div className="review-distribution">
            {ratings.map(({ stars, count }) => (
              <div key={stars} aria-label={isEnglish ? `${count} ${stars}-star reviews` : `${count} recensioni da ${stars} ${stars === 1 ? 'stella' : 'stelle'}`} role="img">
                {stars}<span><span style={{ width: `${100 * count / total}%` }} /></span>{count}
              </div>
            ))}
          </div>
          <div className="review-average">
            <strong>{average.toLocaleString(locale)}</strong>
            <Stars rating={average} />
            <span>{totalLabel} {isEnglish ? 'reviews' : 'recensioni'}</span>
          </div>
          <div className="review-topics">
            <p>{isEnglish ? 'Most mentioned on Google' : 'Più citati su Google'}</p>
            <ul>
              {topics.map(topic => <li key={topic.it}>{topic[language]} <span>{topic.count}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="review-selection">
          <p>{isEnglish ? '10 recent reviews' : '10 recensioni recenti'} <span>· {isEnglish ? 'Updated' : 'Aggiornate il'} <time dateTime={checked}>{date}</time></span></p>
          <div className="review-filters" role="group" aria-label={isEnglish ? 'Filter reviews' : 'Filtra recensioni'}>
            {filters.map(({ label, entries: matches }, i) => (
              <button key={label} type="button" aria-pressed={i === filter} aria-controls="review-list"
                onClick={() => setFilter(i)}>
                {label} <span>{matches.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="review-gallery">
          <ul key={filter} className="review-list" id="review-list" ref={list} tabIndex={0} aria-labelledby="reviews-title" aria-live="polite"
            onKeyDown={event => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              if (event.currentTarget.scrollWidth <= event.currentTarget.clientWidth) return;
              event.preventDefault();
              move(event.key === 'ArrowLeft' ? -1 : 1);
            }}>
            {entries.map(review => <ReviewCard key={review.name} review={review} />)}
          </ul>
          <div className="gallery-steps" hidden={pageCount <= 1 || entries.length < 2}>
            {[-1, 1].map(step => (
              <button type="button" key={step} onClick={() => move(step)} aria-controls="review-list"
                aria-label={step < 0 ? (isEnglish ? 'Previous review' : 'Recensione precedente') : (isEnglish ? 'Next review' : 'Recensione successiva')}>
                <GalleryArrow />
              </button>
            ))}
          </div>
          {pageCount > 1 && entries.length > 1 && (
            <div className="pagination-dots" role="img" aria-label={isEnglish ? `Slide ${page + 1} of ${pageCount}` : `Pagina ${page + 1} di ${pageCount}`}>
              {entries.slice(0, pageCount).map((review, i) => (
                <span key={review.name} data-active={page === i} />
              ))}
            </div>
          )}
        </div>
        <a className="text-link" href={url}>{isEnglish ? 'View on Google Maps' : 'Vedi su Google Maps'}<svg className="icon" aria-hidden="true"><use href="#external" /></svg></a>
      </div>
    </section>
  );
}
