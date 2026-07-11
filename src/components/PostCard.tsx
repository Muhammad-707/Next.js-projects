import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { formatPrice } from '@/lib/format';
import type { Post } from '@/lib/posts';
import { VehicleImage } from './VehicleImage';

type Props = {
  post: Post;
  locale: Locale;
  priority?: boolean;
};

/** The lot card: image, kicker, serif title, mono spec row, price. */
export async function PostCard({ post, locale, priority = false }: Props) {
  const t = await getTranslations('categories');
  const { frontmatter } = post;
  const headline = frontmatter.specs.slice(0, 2);

  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block outline-offset-4">
        <VehicleImage
          slug={post.slug}
          lot={post.lot}
          frontmatter={frontmatter}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-4/3 w-full"
          priority={priority}
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="eyebrow">{frontmatter.kicker}</span>
          <span className="eyebrow">{t(`${frontmatter.category}.label`)}</span>
        </div>

        <h3 className="draw-rule mt-2 inline-block pb-1 font-display text-2xl leading-tight text-ink">
          {frontmatter.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-dim">
          {frontmatter.dek}
        </p>

        <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-rule pt-3">
          <span className="flex gap-4 font-mono text-[0.72rem] text-faint">
            {headline.map((spec) => (
              <span key={spec.labelKey}>{spec.value}</span>
            ))}
          </span>
          <span className="font-mono text-[0.72rem] text-accent-ink">
            {formatPrice(frontmatter.price, locale, true)}
          </span>
        </div>
      </Link>
    </article>
  );
}
