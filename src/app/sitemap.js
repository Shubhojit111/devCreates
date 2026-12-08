import { site } from '../config/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date('2026-12-09T00:00:00.000Z');

  return [
    {
      url: `${site.siteUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${site.siteUrl}/services/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${site.siteUrl}/work/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${site.siteUrl}/pricing/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${site.siteUrl}/about/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${site.siteUrl}/contact/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];
}
