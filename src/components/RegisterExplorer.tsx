'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';

import { CATEGORIES, type Category } from '@/lib/schema';

export type IndexEntry = {
  slug: string;
  category: Category;
  tags: string[];
  /** Everything searchable, lower-cased at build time. */
  haystack: string;
};

type Props = {
  index: IndexEntry[];
  /** Cards are rendered on the server; this component only decides which ones show. */
  cards: ReactNode[];
  tags: string[];
  categoryLabels: Record<Category, string>;
};

export function RegisterExplorer({ index, cards, tags, categoryLabels }: Props) {
  const t = useTranslations('blog');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [tag, setTag] = useState<string | 'all'>('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return index.map(
      (entry) =>
        (category === 'all' || entry.category === category) &&
        (tag === 'all' || entry.tags.includes(tag)) &&
        (needle === '' || entry.haystack.includes(needle)),
    );
  }, [index, category, tag, query]);

  const count = visible.filter(Boolean).length;
  const chip = (active: boolean) =>
    `border px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${
      active
        ? 'border-accent bg-accent/10 text-accent-ink'
        : 'border-rule text-faint hover:border-rule-strong hover:text-ink'
    }`;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setCategory('all')} className={chip(category === 'all')}>
          {t('allCategories')}
        </button>
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={chip(category === item)}
          >
            {categoryLabels[item]}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setTag('all')} className={chip(tag === 'all')}>
          {t('allTags')}
        </button>
        {tags.map((item) => (
          <button key={item} type="button" onClick={() => setTag(item)} className={chip(tag === item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-3">
        <label className="flex flex-1 items-center gap-3">
          <span className="sr-only">{t('search')}</span>
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 shrink-0 text-faint"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5 14 14" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full min-w-0 max-w-sm bg-transparent py-1 text-sm text-ink outline-none placeholder:text-faint"
          />
        </label>
        <p className="eyebrow" aria-live="polite">
          {t('results', { count })}
        </p>
      </div>

      {count === 0 ? (
        <div className="mt-16 border border-rule px-6 py-20 text-center">
          <p className="font-display text-3xl text-ink">{t('emptyTitle')}</p>
          <p className="mx-auto mt-3 max-w-[42ch] text-sm leading-relaxed text-dim">
            {t('emptyBody')}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setTag('all');
              setQuery('');
            }}
            className="mt-6 border border-rule px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-dim transition-colors hover:border-accent hover:text-accent-ink"
          >
            {t('clear')}
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, position) =>
            visible[position] ? <li key={index[position].slug}>{card}</li> : null,
          )}
        </ul>
      )}
    </div>
  );
}
