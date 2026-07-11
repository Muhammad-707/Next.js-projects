import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { getAllSlugs, getTags } from '@/lib/posts';
import { CATEGORIES } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/blog',
    '/about',
    ...CATEGORIES.map((category) => `/category/${category}`),
    ...getAllSlugs().map((slug) => `/blog/${slug}`),
    ...getTags(routing.defaultLocale).map((tag) => `/tags/${tag}`),
  ];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((item) => [item, `${SITE_URL}/${item}${path}`]),
        ),
      },
    })),
  );
}
