import fs from 'node:fs';
import path from 'node:path';

import type { Frontmatter } from './schema';

/**
 * Build-time image resolver, in priority order:
 *   1. A photo on disk at public/images/{slug}.{ext} — the owner's own file always wins.
 *      public/images/credits.json may carry attribution for it (see scripts/fetch-images.mjs).
 *   2. Unsplash, via the official API, only when `UNSPLASH_ACCESS_KEY` is set.
 *   3. Nothing — the caller draws the silhouette plate instead.
 *
 * Unsplash results are for reference/demo use. For commercial use, confirm licensing with
 * the rights holder or drop your own photographs into public/images/.
 */

export type Credit = {
  name: string;
  profileUrl?: string;
  sourceUrl?: string;
  license?: string;
  provider: 'unsplash' | 'local';
};

export type ResolvedImage = {
  src: string;
  width?: number;
  height?: number;
  credit?: Credit;
};

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
const PUBLIC_IMAGES = path.join(process.cwd(), 'public', 'images');
const CREDITS_FILE = path.join(PUBLIC_IMAGES, 'credits.json');
const CACHE_FILE = path.join(process.cwd(), '.unsplash-cache.json');

type LocalCredit = { name: string; profileUrl?: string; sourceUrl?: string; license?: string };

let localCredits: Record<string, LocalCredit> | null = null;

function readLocalCredits(): Record<string, LocalCredit> {
  if (localCredits) return localCredits;
  try {
    localCredits = JSON.parse(fs.readFileSync(CREDITS_FILE, 'utf8')) as Record<string, LocalCredit>;
  } catch {
    localCredits = {};
  }
  return localCredits;
}

function findLocal(slug: string): ResolvedImage | null {
  for (const ext of IMAGE_EXTENSIONS) {
    const file = path.join(PUBLIC_IMAGES, `${slug}.${ext}`);
    if (fs.existsSync(file)) {
      const credit = readLocalCredits()[slug];
      return {
        src: `/images/${slug}.${ext}`,
        credit: credit ? { ...credit, provider: 'local' } : undefined,
      };
    }
  }
  return null;
}

type CacheEntry = { src: string; width: number; height: number; credit: Credit } | { none: true };

function readCache(): Record<string, CacheEntry> {
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) as Record<string, CacheEntry>;
  } catch {
    return {};
  }
}

function writeCache(cache: Record<string, CacheEntry>) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
  } catch {
    // A read-only build filesystem just means no cache — not a failure.
  }
}

type UnsplashPhoto = {
  urls: { regular: string };
  width: number;
  height: number;
  user: { name: string; links: { html: string } };
  links: { html: string; download_location: string };
};

async function fromUnsplash(query: string): Promise<ResolvedImage | null> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) return null;

  const cache = readCache();
  const cached = cache[query];
  if (cached) return 'none' in cached ? null : cached;

  const auth = { Authorization: `Client-ID ${accessKey}` };

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?per_page=1&orientation=landscape&query=${encodeURIComponent(query)}`,
      { headers: auth },
    );
    if (!response.ok) throw new Error(`Unsplash ${response.status}`);

    const { results } = (await response.json()) as { results: UnsplashPhoto[] };
    const photo = results[0];

    if (!photo) {
      cache[query] = { none: true };
      writeCache(cache);
      return null;
    }

    // Required by the Unsplash API guidelines whenever a photo is displayed.
    await fetch(photo.links.download_location, { headers: auth }).catch(() => undefined);

    const resolved: ResolvedImage & { credit: Credit } = {
      src: photo.urls.regular,
      width: photo.width,
      height: photo.height,
      credit: {
        name: photo.user.name,
        profileUrl: `${photo.user.links.html}?utm_source=apex_and_keel&utm_medium=referral`,
        sourceUrl: `${photo.links.html}?utm_source=apex_and_keel&utm_medium=referral`,
        provider: 'unsplash',
      },
    };

    cache[query] = resolved as CacheEntry;
    writeCache(cache);
    return resolved;
  } catch {
    return null;
  }
}

export async function resolveImage(
  slug: string,
  frontmatter: Frontmatter,
): Promise<ResolvedImage | null> {
  return findLocal(slug) ?? (await fromUnsplash(frontmatter.image.query));
}
