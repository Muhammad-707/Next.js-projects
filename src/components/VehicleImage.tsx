import Image from 'next/image';

import { resolveImage } from '@/lib/images';
import { formatLot } from '@/lib/format';
import type { Frontmatter } from '@/lib/schema';
import { Silhouette } from './Silhouette';

type Props = {
  slug: string;
  lot: number;
  frontmatter: Frontmatter;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * Tier 1/2 render a photograph; tier 3 draws the silhouette plate — a tinted studio
 * stage, a measurement grid, a diagonal sheen, the wordmark and a lot badge.
 */
export async function VehicleImage({
  slug,
  lot,
  frontmatter,
  sizes,
  className = '',
  priority = false,
}: Props) {
  const image = await resolveImage(slug, frontmatter);
  const { hue, brand, year, category, image: meta } = frontmatter;

  if (image) {
    return (
      <div className={`relative overflow-hidden bg-plate ${className}`}>
        <Image
          src={image.src}
          alt={meta.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={meta.alt}
      className={`relative overflow-hidden border border-rule bg-plate ${className}`}
      style={
        {
          '--plate-tint': `hsl(${hue} 42% 42%)`,
        } as React.CSSProperties
      }
    >
      {/* studio stage */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.30]"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 115%, var(--plate-tint) 0%, transparent 62%), radial-gradient(90% 70% at 50% -10%, var(--plate-tint) 0%, transparent 55%)',
        }}
      />
      {/* measurement grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: 'var(--ak-rule-strong)',
        }}
      />
      {/* diagonal sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          background:
            'linear-gradient(105deg, transparent 34%, var(--ak-ink) 48%, transparent 62%)',
        }}
      />

      <Silhouette
        category={category}
        className="absolute inset-x-[12%] top-1/2 w-[76%] -translate-y-1/2 text-dim opacity-90"
      />

      <span className="absolute bottom-4 start-4 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-dim">
        {brand}
      </span>
      <span className="absolute bottom-4 end-4 border border-rule-strong px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
        Lot {formatLot(lot)} / {year}
      </span>
    </div>
  );
}
