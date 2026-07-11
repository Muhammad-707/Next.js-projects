'use client';

import { useLocale, useTranslations } from 'next-intl';

import { usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

/**
 * Plain <a> on purpose. A client-side locale switch re-renders the root layout, and React
 * would then reconcile <html> and wipe the `.light` class that ThemeScript put there —
 * the theme would silently reset. A full document load re-runs ThemeScript instead, so
 * the chosen theme survives the switch. The pathname (slug, category, tag) is preserved.
 */
export function LocaleSwitcher() {
  const active = useLocale();
  const pathname = usePathname();
  const t = useTranslations('nav');

  return (
    <nav aria-label={t('locale')} className="flex border border-rule">
      {routing.locales.map((locale: Locale) => {
        const current = locale === active;
        return (
          <a
            key={locale}
            href={`/${locale}${pathname === '/' ? '' : pathname}`}
            hrefLang={locale}
            aria-current={current ? 'true' : undefined}
            className={`px-2 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${
              current
                ? 'bg-accent/15 text-accent-ink'
                : 'text-faint hover:bg-raised hover:text-ink'
            }`}
          >
            {locale}
          </a>
        );
      })}
    </nav>
  );
}
