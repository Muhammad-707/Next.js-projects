import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  return {
    title: t('title'),
    description: t('lede'),
    alternates: {
      canonical: `/${locale}/about`,
      languages: Object.fromEntries(routing.locales.map((item) => [item, `/${item}/about`])),
    },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('about');

  const sections = [
    { title: t('stackTitle'), body: t('stackBody') },
    { title: t('typeTitle'), body: t('typeBody') },
    { title: t('imagesTitle'), body: t('imagesBody') },
    { title: t('licenceTitle'), body: t('licenceBody') },
  ];

  return (
    <section className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8">
      <p className="eyebrow">{t('eyebrow')}</p>
      <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-ink">
        {t('title')}
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-dim">{t('lede')}</p>

      <dl className="mt-16 border-t border-rule">
        {sections.map((section, position) => (
          <div
            key={section.title}
            className="grid gap-4 border-b border-rule py-10 md:grid-cols-[16rem_minmax(0,48ch)] md:gap-12"
          >
            <dt className="flex items-baseline gap-4">
              <span className="font-mono text-[0.68rem] text-accent">
                {String(position + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-2xl text-ink">{section.title}</span>
            </dt>
            <dd className="leading-relaxed text-dim">{section.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
