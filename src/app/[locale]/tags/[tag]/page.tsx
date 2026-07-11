import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { getPostsByTag, getTags } from '@/lib/posts';
import { PostCard } from '@/components/PostCard';
import { Reveal } from '@/components/Reveal';
import { TagPill } from '@/components/TagPill';

type Params = Promise<{ locale: Locale; tag: string }>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getTags(locale).map((tag) => ({ locale, tag })),
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, tag } = await params;
  const t = await getTranslations({ locale, namespace: 'tags' });

  return {
    title: t('title', { tag }),
    description: t('lede'),
    alternates: {
      canonical: `/${locale}/tags/${tag}`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}/tags/${tag}`]),
      ),
    },
  };
}

export default async function TagPage({ params }: { params: Params }) {
  const { locale, tag } = await params;
  if (!getTags(locale).includes(tag)) notFound();

  setRequestLocale(locale);

  const t = await getTranslations('tags');
  const blog = await getTranslations('blog');
  const posts = getPostsByTag(locale, tag);
  const otherTags = getTags(locale).filter((item) => item !== tag);

  return (
    <section className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
      <div className="border-b border-rule pb-12">
        <div className="flex items-center gap-4">
          <p className="eyebrow">{t('eyebrow')}</p>
          <p className="eyebrow">{blog('count', { count: posts.length })}</p>
        </div>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-tight text-ink">
          {t('title', { tag })}
        </h1>
        <p className="mt-4 max-w-[52ch] text-dim">{t('lede')}</p>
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

      <div className="mt-20 border-t border-rule pt-8">
        <p className="eyebrow mb-4">{t('all')}</p>
        <div className="flex flex-wrap gap-2">
          {otherTags.map((item) => (
            <TagPill key={item} tag={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
