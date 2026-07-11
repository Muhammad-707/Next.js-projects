import { ImageResponse } from 'next/og';

import { routing, type Locale } from '@/i18n/routing';
import { getAllSlugs, getPost } from '@/lib/posts';

export const alt = 'Apex & Keel';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getAllSlugs().map((slug) => ({ locale, slug })));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);

  const title = post?.frontmatter.title ?? 'Apex & Keel';
  const kicker = post?.frontmatter.kicker ?? 'Apex & Keel';
  const hue = post?.frontmatter.hue ?? 34;
  const specs = post?.frontmatter.specs.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#0b0a08',
          backgroundImage: `radial-gradient(120% 90% at 50% 120%, hsl(${hue} 42% 30%) 0%, transparent 60%)`,
          color: '#ece7df',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            letterSpacing: 6,
            textTransform: 'uppercase',
            color: '#cba24f',
          }}
        >
          <span>{kicker}</span>
          <span>Lot {String(post?.lot ?? 0).padStart(3, '0')}</span>
        </div>

        <div style={{ display: 'flex', fontSize: 86, lineHeight: 1.05, maxWidth: 900 }}>
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            gap: 48,
            borderTop: '1px solid #2a2622',
            paddingTop: 28,
            fontSize: 24,
            color: '#a9a29a',
          }}
        >
          {specs.map((spec) => (
            <span key={spec.labelKey}>{spec.value}</span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
