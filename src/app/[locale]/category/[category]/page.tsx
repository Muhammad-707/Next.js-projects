import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { getByCategory } from '@/lib/posts';
import { CATEGORIES, type Category } from '@/lib/schema';
import { PostCard } from '@/components/PostCard';
import { Reveal } from '@/components/Reveal';
import { Silhouette } from '@/components/Silhouette';

type Params = Promise<{ locale: Locale; category: string }>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CATEGORIES.map((category) => ({ locale, category })),
  );
}

function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isCategory(category)) return {};

  const t = await getTranslations({ locale, namespace: 'categories' });

  return {
    title: t(`${category}.label`),
    description: t(`${category}.blurb`),
    alternates: {
      canonical: `/${locale}/category/${category}`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}/category/${category}`]),
      ),
    },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { locale, category } = await params;
  if (!isCategory(category)) notFound();

  setRequestLocale(locale);

  const t = await getTranslations('categories');
  const blog = await getTranslations('blog');
  const posts = getByCategory(locale, category);

  return (
    <section className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
      <div className="grid gap-8 border-b border-rule pb-12 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <div className="flex items-center gap-4">
            <p className="eyebrow">{blog('eyebrow')}</p>
            <p className="eyebrow">{blog('count', { count: posts.length })}</p>
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-ink">
            {t(`${category}.label`)}
          </h1>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-dim">{t(`${category}.blurb`)}</p>
        </div>
        <Silhouette category={category} className="w-full text-rule-strong md:justify-self-end" />
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, position) => (
          <li key={post.slug}>
            <Reveal delay={(position % 3) * 80}>
              <PostCard post={post} locale={locale} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
