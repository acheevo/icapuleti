#!/usr/bin/env node
// Syncs the latest Instagram posts into public/assets/instagram.json.
// Run on a server or CI job: INSTAGRAM_ACCESS_TOKEN=... npm run instagram:sync
// The token stays server-side; images are copied locally because Instagram CDN URLs expire.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const token = process.env.INSTAGRAM_ACCESS_TOKEN;
const limit = Number(process.env.INSTAGRAM_POST_LIMIT || 6);
const root = path.resolve(import.meta.dirname, '..');
const imageDir = path.join(root, 'public/assets/instagram');
const feedFile = path.join(root, 'public/assets/instagram.json');

if (!token) {
  console.error('Set INSTAGRAM_ACCESS_TOKEN to an Instagram API access token for the business account.');
  process.exit(1);
}

const url = new URL('https://graph.instagram.com/me/media');
url.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
url.searchParams.set('limit', String(limit));

const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
if (!response.ok) {
  console.error(`Instagram API request failed: ${response.status} ${await response.text()}`);
  process.exit(1);
}

const { data = [] } = await response.json();
await mkdir(imageDir, { recursive: true });

const posts = [];
for (const media of data.slice(0, limit)) {
  const source = media.media_type === 'VIDEO' ? media.thumbnail_url : media.media_url;
  if (!source || !/^\w+$/.test(media.id)) continue;

  const image = await fetch(source);
  if (!image.ok) {
    console.warn(`Skipping ${media.permalink}: image download failed (${image.status}).`);
    continue;
  }

  const fileName = `${media.id}.jpg`;
  await writeFile(path.join(imageDir, fileName), Buffer.from(await image.arrayBuffer()));
  posts.push({
    id: media.id,
    permalink: media.permalink,
    image: `/assets/instagram/${fileName}`,
    caption: media.caption ?? '',
    mediaType: media.media_type,
    timestamp: media.timestamp,
  });
}

const keep = new Set(posts.map(post => path.basename(post.image)));
for (const file of await readdir(imageDir)) {
  if (!keep.has(file)) await rm(path.join(imageDir, file));
}

await writeFile(feedFile, `${JSON.stringify({ updated: new Date().toISOString(), posts }, null, 2)}\n`);
console.log(`Saved ${posts.length} Instagram posts to ${path.relative(root, feedFile)}.`);
