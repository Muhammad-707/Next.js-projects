import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { formatPrice } from '@/lib/format';
import type { Post } from '@/lib/posts';
import { SpecPlate } from './SpecPlate';
import { VehicleImage } from './VehicleImage';

type Props = {
  post: Post;
  locale: Locale;
};

export async function FeaturedPost({ post, locale }: Props) {
  const t = await getTranslations('post');
  const { frontmatter } = post;

  return (
    <article className="group grid gap-8 lg:grid-cols-2 lg:gap-12">
      <Link href={`/blog/${post.slug}`} className="block outline-offset-4">
        <VehicleImage
          slug={post.slug}
          lot={post.lot}
          frontmatter={frontmatter}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="aspect-4/3 w-full"
          priority
        />
      </Link>

      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-4">
          <span className="eyebrow">{frontmatter.kicker}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          <span className="eyebrow">
            {t('lot')} {String(post.lot).padStart(3, '0')}
          </span>
        </div>

        <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.04] text-ink">
          <Link href={`/blog/${post.slug}`} className="draw-rule inline-block pb-1">
            {frontmatter.title}
          </Link>
        </h2>

        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-dim">{frontmatter.dek}</p>

        <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <SpecPlate specs={frontmatter.specs.slice(0, 3)} />
          <p className="font-mono text-2xl text-accent-ink">
            {formatPrice(frontmatter.price, locale)}
          </p>
        </div>
      </div>
    </article>
  );
}
