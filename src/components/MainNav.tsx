'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';

export const NAV_ITEMS = [
  { href: '/blog', key: 'register' },
  { href: '/category/cars', key: 'cars' },
  { href: '/category/motorcycles', key: 'motorcycles' },
  { href: '/category/yachts', key: 'yachts' },
  { href: '/category/jets', key: 'jets' },
  { href: '/about', key: 'about' },
] as const;

type Props = {
  orientation?: 'row' | 'column';
  onNavigate?: () => void;
};

export function MainNav({ orientation = 'row', onNavigate }: Props) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <ul
      className={
        orientation === 'row'
          ? 'flex items-center gap-6'
          : 'flex flex-col gap-5 text-lg'
      }
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`border-b py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-colors ${
                active
                  ? 'border-accent text-ink'
                  : 'border-transparent text-faint hover:text-ink'
              }`}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
