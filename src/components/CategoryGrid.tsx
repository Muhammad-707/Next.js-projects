import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { CATEGORIES } from '@/lib/schema';
import { Silhouette } from './Silhouette';

export async function CategoryGrid({ counts }: { counts: Record<string, number> }) {
  const t = await getTranslations('categories');
  const blog = await getTranslations('blog');

  return (
    <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {CATEGORIES.map((category) => (
        <li key={category} className="bg-bg">
          <Link
            href={`/category/${category}`}
            className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-raised"
          >
            <Silhouette
              category={category}
              className="h-16 w-full text-faint transition-colors group-hover:text-accent"
            />
            <div>
              <h3 className="draw-rule inline-block pb-1 font-display text-2xl text-ink">
                {t(`${category}.label`)}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-dim">
                {t(`${category}.blurb`)}
              </p>
              <p className="eyebrow mt-4">{blog('count', { count: counts[category] ?? 0 })}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
