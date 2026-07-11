import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import readingTimeOf from 'reading-time';
import GithubSlugger from 'github-slugger';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { toString as mdastToString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';

import { routing, type Locale } from '@/i18n/routing';
import { frontmatterSchema, type Category, type Frontmatter } from './schema';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type Post = {
  slug: string;
  locale: Locale;
  /** The locale the body actually came from — differs when a translation is missing. */
  sourceLocale: Locale;
  translated: boolean;
  frontmatter: Frontmatter;
  content: string;
  readingTime: number;
  lot: number;
  headings: Heading[];
};

function fileFor(locale: Locale, slug: string) {
  return path.join(CONTENT_DIR, locale, `${slug}.mdx`);
}

function slugsIn(locale: Locale): string[] {
  const dir = path.join(CONTENT_DIR, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

/** Every slug in the publication, in lot order (alphabetical, stable across locales). */
export function getAllSlugs(): string[] {
  const all = new Set<string>();
  for (const locale of routing.locales) for (const slug of slugsIn(locale)) all.add(slug);
  return [...all].sort();
}

function lotOf(slug: string) {
  return getAllSlugs().indexOf(slug) + 1;
}

/** Parse the MDX AST so fenced code blocks and JSX never masquerade as headings. */
function headingsOf(markdown: string): Heading[] {
  const tree = fromMarkdown(markdown, {
    extensions: [gfm()],
    mdastExtensions: [gfmFromMarkdown()],
  });

  const slugger = new GithubSlugger();
  const headings: Heading[] = [];

  visit(tree, 'heading', (node) => {
    if (node.depth !== 2 && node.depth !== 3) return;
    const text = mdastToString(node).trim();
    if (!text) return;
    headings.push({ id: slugger.slug(text), text, depth: node.depth });
  });

  return headings;
}

function read(locale: Locale, slug: string): Post | null {
  let sourceLocale: Locale = locale;
  let file = fileFor(locale, slug);

  if (!fs.existsSync(file)) {
    // Fallback rule: render the localized route with the English body rather than 404.
    sourceLocale = routing.defaultLocale;
    file = fileFor(routing.defaultLocale, slug);
    if (!fs.existsSync(file)) return null;
  }

  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/${sourceLocale}/${slug}.mdx:\n${JSON.stringify(
        parsed.error.issues,
        null,
        2,
      )}`,
    );
  }

  return {
    slug,
    locale,
    sourceLocale,
    translated: sourceLocale === locale,
    frontmatter: parsed.data,
    content,
    readingTime: Math.max(1, Math.round(readingTimeOf(content).minutes)),
    lot: lotOf(slug),
    headings: headingsOf(content),
  };
}

export function getPost(locale: Locale, slug: string): Post | null {
  const post = read(locale, slug);
  if (!post) return null;
  if (IS_PRODUCTION && post.frontmatter.draft) return null;
  return post;
}

export function getAllPosts(locale: Locale): Post[] {
  return getAllSlugs()
    .map((slug) => getPost(locale, slug))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => b.frontmatter.date.getTime() - a.frontmatter.date.getTime());
}

export function getByCategory(locale: Locale, category: Category): Post[] {
  return getAllPosts(locale).filter((post) => post.frontmatter.category === category);
}

export function getFeatured(locale: Locale): Post[] {
  return getAllPosts(locale).filter((post) => post.frontmatter.featured);
}

export function getTags(locale: Locale): string[] {
  const tags = new Set<string>();
  for (const post of getAllPosts(locale)) for (const tag of post.frontmatter.tags) tags.add(tag);
  return [...tags].sort();
}

export function getPostsByTag(locale: Locale, tag: string): Post[] {
  return getAllPosts(locale).filter((post) => post.frontmatter.tags.includes(tag));
}

/** Same discipline first, then anything sharing tags. */
export function getRelated(locale: Locale, post: Post, limit = 3): Post[] {
  const others = getAllPosts(locale).filter((other) => other.slug !== post.slug);

  const score = (other: Post) => {
    const sameCategory = other.frontmatter.category === post.frontmatter.category ? 10 : 0;
    const shared = other.frontmatter.tags.filter((tag) =>
      post.frontmatter.tags.includes(tag),
    ).length;
    return sameCategory + shared;
  };

  return others
    .filter((other) => score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
