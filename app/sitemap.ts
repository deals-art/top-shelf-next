import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.topshelfacquisitions.com'

  return [
    { url: `${base}/`,  changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/privacy`,  changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/terms`,  changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/sell-house-tampa` },
    { url: `${base}/sell-land-tampa` },
  ]
}
