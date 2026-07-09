import type { MetadataRoute } from "next";

// sitemap.ts — файли махсус, ки sitemap.xml-ро барои search engine-ҳо тавлид мекунад.
// Дар роҳи /sitemap.xml дастрас мешавад.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "yearly", priority: 1 },
    {
      url: `${base}/blog/hello-world`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
