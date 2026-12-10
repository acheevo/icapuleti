import { useEffect, useState } from 'react';
import { isEnglish } from '@/content/restaurant';
import { INSTAGRAM_FEED_URL, parseInstagramFeed, type InstagramPost } from '@/content/instagram';
import InstagramBento from './InstagramBento';

export default function Instagram() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(INSTAGRAM_FEED_URL, { cache: 'no-cache', signal: controller.signal })
      .then(response => (response.ok ? response.json() : null))
      .then(data => setPosts(parseInstagramFeed(data)))
      .catch(() => {
        // Keep the profile fallback when the feed is missing or the connection drops.
      });
    return () => controller.abort();
  }, []);

  return <InstagramBento posts={posts} english={isEnglish} />;
}
