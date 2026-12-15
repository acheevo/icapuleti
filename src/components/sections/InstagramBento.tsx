import {
  fallbackTiles,
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  type InstagramPost,
} from '@/content/instagram';

interface InstagramBentoProps {
  posts: InstagramPost[];
  english: boolean;
}

const captionLimit = 140;

function excerpt(caption: string) {
  const text = caption
    .replace(/(^|\s)[#@][\p{L}\p{N}_.]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > captionLimit ? `${text.slice(0, captionLimit - 1).trimEnd()}…` : text;
}

function formatDate(timestamp: string, english: boolean) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;
  return {
    iso: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString(english ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

function MediaBadge({ type, english }: { type: InstagramPost['mediaType']; english: boolean }) {
  if (type === 'IMAGE') return null;
  const label = type === 'VIDEO' ? (english ? 'Video' : 'Video') : (english ? 'Gallery' : 'Galleria');
  return (
    <span className="insta-badge">
      <svg className="icon" aria-hidden="true" viewBox="0 0 24 24">
        {type === 'VIDEO'
          ? <path d="M8 5v14l11-7z" />
          : <path d="M8 8V4h12v12h-4M4 8h12v12H4z" />}
      </svg>
      <span>{label}</span>
    </span>
  );
}

/** Bento grid of Instagram posts; renders site photos linked to the profile when no posts are synced. */
export default function InstagramBento({ posts, english }: InstagramBentoProps) {
  const profileLabel = english ? 'Follow us on Instagram' : 'Seguici su Instagram';

  return (
    <section className="insta" id="instagram" aria-labelledby="insta-title">
      <div className="wrap insta-inner">
        <ul className="insta-grid" data-scroll-reveal="heading" role="list">
          <li className="insta-intro">
            <p className="insta-handle">
              <svg className="brand-icon" aria-hidden="true"><use href="#brand-instagram" /></svg>
              <span>@{INSTAGRAM_HANDLE}</span>
            </p>
            <h2 id="insta-title">{english ? 'Fresh from our oven' : 'Appena sfornato'}</h2>
            <p className="insta-lede">
              {english
                ? 'Pizzas, specials and evenings at the restaurant, straight from our Instagram.'
                : 'Pizze, piatti del giorno e serate al ristorante, direttamente dal nostro Instagram.'}
            </p>
            <a className="button button-primary insta-follow" href={INSTAGRAM_PROFILE_URL}>
              {profileLabel}
              <svg className="icon" aria-hidden="true"><use href="#external" /></svg>
            </a>
          </li>

          {posts.length > 0
            ? posts.map((post, index) => {
              const date = formatDate(post.timestamp, english);
              const text = excerpt(post.caption);
              const alt = (english ? post.alt?.en : post.alt?.it) || text
                || (english ? 'Instagram post from I Capuleti' : 'Post Instagram dei Capuleti');
              return (
                <li key={post.id} className={`insta-tile insta-tile-${index + 1}`}>
                  <a href={post.permalink} aria-describedby={date ? `insta-date-${post.id}` : undefined}>
                    <img src={post.image} alt={alt} style={post.position ? { objectPosition: post.position } : undefined} loading="lazy" decoding="async" />
                    <MediaBadge type={post.mediaType} english={english} />
                    <span className="insta-overlay" aria-hidden="true">
                      {text && <span className="insta-caption" lang="it">{text}</span>}
                    </span>
                  </a>
                  {date && <time className="insta-date" id={`insta-date-${post.id}`} dateTime={date.iso}>{date.label}</time>}
                </li>
              );
            })
            : fallbackTiles.map((tile, index) => (
              <li key={tile.image} className={`insta-tile insta-tile-${index + 1}`}>
                <a href={INSTAGRAM_PROFILE_URL} aria-label={`${english ? tile.alt.en : tile.alt.it}. ${english ? 'More photos on Instagram' : 'Altre foto su Instagram'}`}>
                  <img src={tile.image} alt="" width={tile.width} height={tile.height} loading="lazy" decoding="async" />
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
