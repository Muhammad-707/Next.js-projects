import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[80rem] flex-col justify-center px-5 py-24 sm:px-8">
      <p className="eyebrow">{t('eyebrow')}</p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] leading-none text-ink">
        {t('title')}
      </h1>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-dim">{t('body')}</p>
      <Link
        href="/blog"
        className="mt-8 w-fit border border-accent px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent-ink transition-colors hover:bg-accent/10"
      >
        {t('cta')}
      </Link>
    </section>
  );
}
