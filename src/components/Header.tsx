'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';
import { LocaleSwitcher } from './LocaleSwitcher';
import { MainNav } from './MainNav';
import { ThemeToggle } from './ThemeToggle';

function Wordmark() {
  const t = useTranslations('site');
  return (
    <span className="flex items-baseline gap-1.5 font-display text-[1.35rem] leading-none tracking-tight">
      <span className="text-ink">{t('wordmarkA')}</span>
      <span className="text-accent" aria-hidden="true">
        &amp;
      </span>
      <span className="text-ink">{t('wordmarkB')}</span>
    </span>
  );
}

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile nav on navigation: adjust during render, not in an effect.
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0 outline-offset-4">
          <Wordmark />
        </Link>

        <div className="hidden lg:block">
          <MainNav />
        </div>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t('closeMenu') : t('openMenu')}
            className="flex h-8 w-8 items-center justify-center border border-rule text-dim transition-colors hover:border-accent hover:text-accent-ink lg:hidden"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              {open ? (
                <path d="M3 3l10 10M13 3L3 13" />
              ) : (
                <path d="M2 4h12M2 8h12M2 12h12" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-rule bg-bg px-5 py-8 sm:px-8 lg:hidden">
          <MainNav orientation="column" onNavigate={() => setOpen(false)} />
        </div>
      ) : null}
    </header>
  );
}
