/**
 * Downloads one freely-licensed photograph per article into public/images/{slug}.jpg and
 * records attribution in public/images/credits.json.
 *
 *   node scripts/fetch-images.mjs [slug ...]
 *
 * Source: the Openverse API (openverse.org) — an index of CC-licensed and public-domain
 * images. Only commercially-usable licences are requested, and every photo keeps its
 * creator, licence and source page so the article can credit it. Delete a file from
 * public/images/ to fall back to the drawn silhouette plate.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'public', 'images');
const CREDITS = path.join(OUT_DIR, 'credits.json');
const UA = 'ApexAndKeel/1.0 (editorial demo; contact: owner@example.com)';
const MIN_WIDTH = 1000;
const SEARCH_DELAY = 20_000;

/** Search terms per machine, most specific first. */
const QUERIES = {
  'bugatti-chiron-super-sport': ['Bugatti Chiron Super Sport', 'Bugatti Chiron'],
  'ferrari-sf90-stradale': ['Ferrari SF90 Stradale', 'Ferrari SF90'],
  'lamborghini-revuelto': ['Lamborghini Revuelto', 'Lamborghini Aventador'],
  'mercedes-amg-g63': ['Mercedes-AMG G63', 'Mercedes G-Class'],
  'bmw-m8-competition': ['BMW M8 Competition', 'BMW M8'],
  'ducati-panigale-v4-sp2': ['Ducati Panigale V4', 'Ducati Panigale'],
  'bmw-m-1000-rr': ['BMW M 1000 RR', 'BMW S1000RR'],
  'kawasaki-ninja-h2r': ['Kawasaki Ninja H2R', 'Kawasaki Ninja H2'],
  'riva-100-corsaro': ['Riva yacht', 'motor yacht Riva'],
  'azimut-grande-27-metri': ['Azimut Grande', 'Azimut yacht', 'motor yacht', 'superyacht'],
  'gulfstream-g700': ['Gulfstream G650', 'Gulfstream jet'],
  'bombardier-global-7500': ['Bombardier Global 7500', 'Bombardier Global Express'],
};

/** Flickr serves larger renditions under different suffixes; try them before the default. */
function candidates(url) {
  const flickr = url.match(/^(https:\/\/live\.staticflickr\.com\/.*_[0-9a-f]+)_[a-z]\.jpg$/i);
  if (!flickr) return [url];
  return [`${flickr[1]}_k.jpg`, `${flickr[1]}_h.jpg`, `${flickr[1]}_b.jpg`, url];
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Anonymous Openverse access is heavily rate-limited and bursts trigger a Cloudflare
 * challenge, so queries are spaced out and backed off. (The `size`/`aspect_ratio` filters
 * require an API key, so the filtering below is done client-side instead.)
 */
async function politeFetch(url, attempt = 1) {
  await wait(attempt === 1 ? SEARCH_DELAY : SEARCH_DELAY * 2 * attempt);
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (response.status === 200 || attempt >= 4) return response;
  process.stdout.write(`  (${response.status} — backing off)\n`);
  return politeFetch(url, attempt + 1);
}

async function search(query) {
  const url = new URL('https://api.openverse.org/v1/images/');
  url.search = new URLSearchParams({
    q: query,
    license_type: 'commercial', // no NonCommercial licences
    page_size: '20',
  }).toString();

  const response = await politeFetch(url);
  if (!response.ok) throw new Error(`Openverse ${response.status}`);

  const { results = [] } = await response.json();

  // Openverse falls back to loose matches, so require the title to actually mention the
  // machine — otherwise a search for a yacht can return a photograph of a monkey valley.
  const keywords = query.toLowerCase().split(/\s+/).filter((word) => word.length > 2);

  return results.filter((item) => {
    const title = (item.title ?? '').toLowerCase();
    return (
      item.width >= MIN_WIDTH &&
      item.width > item.height &&
      keywords.some((word) => title.includes(word)) &&
      // Wikimedia's robot policy forbids automated downloads; honour it and use other hosts.
      !/(^|\.)wikimedia\.org$/.test(new URL(item.url).hostname)
    );
  });
}

async function download(item) {
  for (const candidate of candidates(item.url)) {
    try {
      const response = await fetch(candidate, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) continue;
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 40_000) continue; // a thumbnail slipped through
      return buffer;
    } catch {
      // A flaky host or a missing rendition: try the next candidate.
    }
  }
  return null;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  let credits = {};
  try {
    credits = JSON.parse(await fs.readFile(CREDITS, 'utf8'));
  } catch {
    credits = {};
  }

  const only = process.argv.slice(2);
  const slugs = only.length > 0 ? only : Object.keys(QUERIES);

  for (const slug of slugs) {
    // Resumable: an existing photo with a credit is left alone.
    if (credits[slug]) {
      const exists = await fs
        .access(path.join(OUT_DIR, `${slug}.jpg`))
        .then(() => true)
        .catch(() => false);
      if (exists) {
        console.log(`· ${slug}: already on disk`);
        continue;
      }
    }

    let saved = false;

    for (const query of QUERIES[slug] ?? []) {
      const results = await search(query).catch((error) => {
        console.warn(`  search failed for "${query}": ${error.message}`);
        return [];
      });

      for (const item of results.slice(0, 12)) {
        const buffer = await download(item);
        if (!buffer) continue;

        await fs.writeFile(path.join(OUT_DIR, `${slug}.jpg`), buffer);
        credits[slug] = {
          name: item.creator || 'Unknown',
          sourceUrl: item.foreign_landing_url ?? item.url,
          license: `CC ${String(item.license).toUpperCase()} ${item.license_version ?? ''}`.trim(),
        };
        console.log(
          `✓ ${slug.padEnd(28)} ${(buffer.length / 1024).toFixed(0).padStart(5)} KB  ${credits[slug].license}  ${item.title ?? ''}`.trim(),
        );
        saved = true;
        break;
      }

      if (saved) break;
    }

    if (!saved) console.warn(`· ${slug}: no usable photo — keeping the silhouette plate`);
  }

  await fs.writeFile(CREDITS, `${JSON.stringify(credits, null, 2)}\n`);
  console.log(`\nWrote ${Object.keys(credits).length} credits to public/images/credits.json`);
}

await main();
