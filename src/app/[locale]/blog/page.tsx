import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { getAllPosts, getTags } from '@/lib/posts';
import { CATEGORIES, type Category } from '@/lib/schema';
import { PostCard } from '@/components/PostCard';
import { RegisterExplorer, type IndexEntry } from '@/components/RegisterExplorer';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });

  return {
    title: t('title'),
    description: t('lede'),
    alternates: {
      canonical: `/${locale}/blog`,
      languages: Object.fromEntries(routing.locales.map((item) => [item, `/${item}/blog`])),
    },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('blog');
  const categories = await getTranslations('categories');
  const posts = getAllPosts(locale);

  const index: IndexEntry[] = posts.map((post) => ({
    slug: post.slug,
    category: post.frontmatter.category,
    tags: post.frontmatter.tags,
    haystack: [
      post.frontmatter.title,
      post.frontmatter.brand,
      post.frontmatter.model,
      post.frontmatter.dek,
      post.frontmatter.kicker,
      String(post.frontmatter.year),
      post.frontmatter.tags.join(' '),
      post.frontmatter.specs.map((spec) => spec.value).join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const cards = posts.map((post) => <PostCard key={post.slug} post={post} locale={locale} />);

  const categoryLabels = Object.fromEntries(
    CATEGORIES.map((category) => [category, categories(`${category}.label`)]),
  ) as Record<Category, string>;

  return (
    <section className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
      <p className="eyebrow">{t('eyebrow')}</p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-ink">
        {t('title')}
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg text-dim">{t('lede')}</p>

      <div className="mt-12 border-t border-rule pt-8">
        <RegisterExplorer
          index={index}
          cards={cards}
          tags={getTags(locale)}
          categoryLabels={categoryLabels}
        />
      </div>
    </section>
  );
}
