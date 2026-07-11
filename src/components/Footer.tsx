import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { CATEGORIES } from '@/lib/schema';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const site = await getTranslations('site');
  const categories = await getTranslations('categories');

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl text-ink">{site('name')}</p>
          <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-dim">{t('builtWith')}</p>
        </div>

        <nav aria-label={t('disciplines')}>
          <p className="eyebrow">{t('disciplines')}</p>
          <ul className="mt-4 space-y-2">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  href={`/category/${category}`}
                  className="text-sm text-dim transition-colors hover:text-accent-ink"
                >
                  {categories(`${category}.label`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('publication')}>
          <p className="eyebrow">{t('publication')}</p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="/blog"
                className="text-sm text-dim transition-colors hover:text-accent-ink"
              >
                {nav('register')}
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-sm text-dim transition-colors hover:text-accent-ink"
              >
                {t('colophon')}
              </Link>
            </li>
            <li>
              <a
                href={`/${locale}/rss.xml`}
                className="text-sm text-dim transition-colors hover:text-accent-ink"
              >
                {t('rss')}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-rule">
        <p className="mx-auto max-w-[80rem] px-5 py-5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint sm:px-8">
          © {new Date().getFullYear()} {site('name')} — {t('rights')}
        </p>
      </div>
    </footer>
  );
}
