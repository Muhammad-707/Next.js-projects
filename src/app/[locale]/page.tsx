import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { getAllPosts, getFeatured } from '@/lib/posts';
import { CATEGORIES } from '@/lib/schema';
import { CategoryGrid } from '@/components/CategoryGrid';
import { FeaturedPost } from '@/components/FeaturedPost';
import { PostCard } from '@/components/PostCard';
import { Reveal } from '@/components/Reveal';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const posts = getAllPosts(locale);
  const featured = getFeatured(locale)[0] ?? posts[0];

  const counts = Object.fromEntries(
    CATEGORIES.map((category) => [
      category,
      posts.filter((post) => post.frontmatter.category === category).length,
    ]),
  );

  return (
    <>
      <section className="mx-auto max-w-[80rem] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="flex items-center gap-5">
          <p className="eyebrow whitespace-nowrap">{t('eyebrow')}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
        </div>

        <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] text-ink">
          {t('headlinePre')} <span className="text-accent">{t('headlineAccent')}</span>{' '}
          {t('headlinePost')}
        </h1>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-end">
          <p className="max-w-[52ch] text-lg leading-relaxed text-dim">{t('lede')}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href="/blog"
              className="border border-accent px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent-ink transition-colors hover:bg-accent/10"
            >
              {t('cta')}
            </Link>
            <Link
              href="/about"
              className="border border-rule px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dim transition-colors hover:border-rule-strong hover:text-ink"
            >
              {t('ctaSecondary')}
            </Link>
          </div>
        </div>
      </section>

      {featured ? (
        <section className="border-t border-rule">
          <div className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
            <div className="mb-10 flex items-center gap-5">
              <p className="eyebrow whitespace-nowrap">{t('featuredEyebrow')}</p>
              <span aria-hidden="true" className="h-px flex-1 bg-rule" />
            </div>
            <Reveal>
              <FeaturedPost post={featured} locale={locale} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="border-t border-rule">
        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
          <div className="mb-10 flex items-center gap-5">
            <p className="eyebrow whitespace-nowrap">{t('disciplinesEyebrow')}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          </div>
          <h2 className="mb-8 font-display text-[clamp(2rem,4vw,3rem)] text-ink">
            {t('disciplinesTitle')}
          </h2>
          <Reveal>
            <CategoryGrid counts={counts} />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
          <div className="mb-10 flex items-center gap-5">
            <p className="eyebrow whitespace-nowrap">{t('registerEyebrow')}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          </div>

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] text-ink">
                {t('registerTitle')}
              </h2>
              <p className="mt-2 text-dim">{t('registerLede')}</p>
            </div>
            <Link
              href="/blog"
              className="border-b border-accent pb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent-ink"
            >
              {t('viewAll')}
            </Link>
          </div>

          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, position) => (
              <li key={post.slug}>
                <Reveal delay={(position % 3) * 80}>
                  <PostCard post={post} locale={locale} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
