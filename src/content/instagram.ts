export const INSTAGRAM_HANDLE = 'ristorantepizzeriaicapuleti';
export const INSTAGRAM_PROFILE_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
export const INSTAGRAM_FEED_URL = '/assets/instagram.json';
export const INSTAGRAM_TILE_COUNT = 6;

export type InstagramMediaType = 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';

export interface InstagramPost {
  id: string;
  permalink: string;
  image: string;
  caption: string;
  mediaType: InstagramMediaType;
  timestamp: string;
  /** Optional curated description of the image; the caption is used when missing. */
  alt?: { it?: string; en?: string };
  /** Optional CSS object-position for the tile crop, e.g. "50% 30%". */
  position?: string;
}

export interface InstagramFallbackTile {
  image: string;
  alt: { it: string; en: string };
  width: number;
  height: number;
}

/** Site photos shown, linked to the profile, until the synced feed has posts. */
export const fallbackTiles: InstagramFallbackTile[] = [
  { image: '/assets/gallery/pizza-04.webp', width: 1000, height: 1000, alt: { it: 'Cinque pizze con farciture diverse', en: 'Five pizzas with different toppings' } },
  { image: '/assets/gallery/cucina-07.webp', width: 896, height: 1120, alt: { it: 'Spaghetti con crostacei e cozze su un piatto azzurro', en: 'Spaghetti with shellfish and mussels on a blue plate' } },
  { image: '/assets/gallery/pizza-03.webp', width: 1000, height: 991, alt: { it: 'Pizza con pomodorini, mozzarella e basilico', en: 'Pizza with cherry tomatoes, mozzarella and basil' } },
  { image: '/assets/gallery/cucina-12.webp', width: 1000, height: 750, alt: { it: 'Pasta con crostacei su piatti decorati', en: 'Pasta with shellfish on patterned plates' } },
  { image: '/assets/gallery/cucina-09.webp', width: 896, height: 1120, alt: { it: 'Capesante nei gusci con una guarnizione verde', en: 'Scallops in their shells with a green topping' } },
  { image: '/assets/gallery/pizza-05.webp', width: 1000, height: 1000, alt: { it: 'Pizza ai frutti di mare con cozze in guscio', en: 'Seafood pizza topped with mussels in their shells' } },
];

const mediaTypes = new Set<InstagramMediaType>(['IMAGE', 'VIDEO', 'CAROUSEL_ALBUM']);

function isPost(value: unknown): value is InstagramPost {
  if (!value || typeof value !== 'object') return false;
  const post = value as Record<string, unknown>;
  return typeof post.id === 'string'
    && typeof post.permalink === 'string' && post.permalink.startsWith('https://www.instagram.com/')
    && typeof post.image === 'string' && post.image.length > 0
    && typeof post.caption === 'string'
    && typeof post.timestamp === 'string'
    && mediaTypes.has(post.mediaType as InstagramMediaType)
    && (post.alt === undefined || (typeof post.alt === 'object' && post.alt !== null))
    && (post.position === undefined || (typeof post.position === 'string' && /^\d{1,3}% \d{1,3}%$/.test(post.position)));
}

/**
 * Validates the feed file and keeps the newest well-formed posts.
 * The first video moves into the tall second tile, where its vertical frame fits.
 */
export function parseInstagramFeed(data: unknown): InstagramPost[] {
  const posts = (data as { posts?: unknown } | null)?.posts;
  if (!Array.isArray(posts)) return [];
  const latest = posts.filter(isPost).slice(0, INSTAGRAM_TILE_COUNT);
  const video = latest.findIndex(post => post.mediaType === 'VIDEO');
  if (video > 1) latest.splice(1, 0, ...latest.splice(video, 1));
  return latest;
}
