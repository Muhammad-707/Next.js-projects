import { getTranslations } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { getAllPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function escape(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: 'site' });
  const posts = getAllPosts(locale);

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/${locale}/blog/${post.slug}`;
      return `    <item>
      <title>${escape(post.frontmatter.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.frontmatter.dek)}</description>
      <pubDate>${post.frontmatter.date.toUTCString()}</pubDate>
      <category>${escape(post.frontmatter.category)}</category>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${t('name')} — ${t('tagline')}`)}</title>
    <link>${SITE_URL}/${locale}</link>
    <description>${escape(t('description'))}</description>
    <language>${locale}</language>
    <atom:link href="${SITE_URL}/${locale}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
