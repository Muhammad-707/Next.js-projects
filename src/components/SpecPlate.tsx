import { getTranslations } from 'next-intl/server';

import type { Frontmatter } from '@/lib/schema';

type Props = {
  specs: Frontmatter['specs'];
  className?: string;
};

/** The signature: a mono data block under an accent hairline that draws in on hover. */
export async function SpecPlate({ specs, className = '' }: Props) {
  const t = await getTranslations('specs');

  return (
    <section
      className={`group/plate border border-rule bg-raised/60 ${className}`}
      aria-label={t('plate')}
    >
      <header className="draw-rule flex items-center justify-between border-b border-rule px-4 py-2.5">
        <span className="eyebrow">{t('plate')}</span>
        <span aria-hidden="true" className="h-px w-8 bg-rule-strong" />
      </header>

      <dl className="divide-y divide-rule">
        {specs.map((spec) => (
          <div
            key={spec.labelKey}
            className="flex items-baseline justify-between gap-6 px-4 py-2.5"
          >
            <dt className="eyebrow shrink-0">{t(spec.labelKey)}</dt>
            <dd className="text-end font-mono text-[0.82rem] text-ink">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
