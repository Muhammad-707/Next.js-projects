import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { getAllSlugs, getPost, getRelated } from '@/lib/posts';
import { resolveImage } from '@/lib/images';
import { formatPrice } from '@/lib/format';
import { Mdx } from '@/components/mdx/Mdx';
import { MarginRail } from '@/components/MarginRail';
import { PostCard } from '@/components/PostCard';
import { ReadingProgress } from '@/components/ReadingProgress';
import { SpecPlate } from '@/components/SpecPlate';
import { TableOfContents } from '@/components/TableOfContents';
import { TagPill } from '@/components/TagPill';
import { VehicleImage } from '@/components/VehicleImage';

type Params = Promise<{ locale: Locale; slug: string }>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};

  const { title, dek } = post.frontmatter;

  return {
    title,
    description: dek,
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}/blog/${slug}`]),
      ),
    },
    openGraph: {
      type: 'article',
      title,
      description: dek,
      publishedTime: post.frontmatter.date.toISOString(),
      modifiedTime: post.frontmatter.updated?.toISOString(),
      tags: post.frontmatter.tags,
    },
    twitter: { card: 'summary_large_image', title, description: dek },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) notFound();

  setRequestLocale(locale);

  const t = await getTranslations('post');
  const format = await getFormatter();
  const { frontmatter } = post;
  const image = await resolveImage(slug, frontmatter);
  const related = getRelated(locale, post);

  return (
    <article className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8">
      <ReadingProgress />

      <header className="border-b border-rule pb-10">
        <div className="flex items-center gap-4">
          <p className="eyebrow">{frontmatter.kicker}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          <p className="eyebrow">
            {t('lot')} {String(post.lot).padStart(3, '0')}
          </p>
        </div>

        <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[1.02] text-ink">
          {frontmatter.title}
        </h1>

        <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-dim">{frontmatter.dek}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-faint">
          <span>
            {t('publishedOn')}{' '}
            <time dateTime={frontmatter.date.toISOString()}>
              {format.dateTime(frontmatter.date, { dateStyle: 'long' })}
            </time>
          </span>
          {frontmatter.updated ? (
            <span>
              {t('updatedOn')}{' '}
              <time dateTime={frontmatter.updated.toISOString()}>
                {format.dateTime(frontmatter.updated, { dateStyle: 'long' })}
              </time>
            </span>
          ) : null}
          <span>{t('readingTime', { count: post.readingTime })}</span>
        </div>

        {!post.translated ? (
          <p className="mt-8 border-s-2 border-accent bg-raised/60 px-4 py-3 text-sm text-dim">
            {t('translationMissing')}
          </p>
        ) : null}
      </header>

      <figure className="mt-10">
        <VehicleImage
          slug={slug}
          lot={post.lot}
          frontmatter={frontmatter}
          sizes="(max-width: 1280px) 100vw, 76rem"
          className="aspect-16/9 w-full"
          priority
        />
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 border-t border-rule pt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-faint">
          <span>{frontmatter.image.alt}</span>
          {image?.credit ? (
            <a
              href={image.credit.profileUrl ?? image.credit.sourceUrl}
              rel="noreferrer"
              className="text-accent-ink"
            >
              {image.credit.provider === 'unsplash'
                ? t('photoBy', { name: image.credit.name })
                : `${image.credit.name}${image.credit.license ? ` · ${image.credit.license}` : ''}`}
            </a>
          ) : (
            <span>{t('plateNote')}</span>
          )}
        </figcaption>
      </figure>

      <div className="mt-14 grid gap-12 lg:grid-cols-[15rem_minmax(0,42rem)] lg:gap-16 xl:gap-24">
        <MarginRail>
          <TableOfContents headings={post.headings} label={t('toc')} />
        </MarginRail>

        <div>
          <div className="prose">
            <Mdx post={post} />
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <SpecPlate specs={frontmatter.specs} />
            <p className="font-mono text-2xl text-accent-ink">
              {formatPrice(frontmatter.price, locale)}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-rule pt-6">
            {frontmatter.tags.map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>

          <Link
            href="/blog"
            className="mt-10 inline-block border-b border-accent pb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent-ink"
          >
            {t('backToRegister')}
          </Link>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-24 border-t border-rule pt-10">
          <p className="eyebrow mb-8">{t('related')}</p>
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <PostCard post={item} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
