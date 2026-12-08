import { site } from '../config/site';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: `${site.brandName} — Websites & SaaS Agency`,
    short_name: site.brandName,
    description:
      'SEO-ready business websites, portfolio sites, e-commerce stores, booking systems, and scalable SaaS products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F7F2',
    theme_color: '#151513',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
