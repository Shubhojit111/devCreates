import { ServicesPage } from '../../views/ServicesPage';
import { JsonLd } from '../../components/JsonLd';
import { services } from '../../data/content';
import { breadcrumbJsonLd, buildPageMetadata, servicesJsonLd } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Services & Pricing — Websites, SaaS, E-commerce',
  description:
    'Business websites from ₹14,999, portfolio sites from ₹9,999, stores & bookings from ₹29,999, and SaaS products from ₹59,999. Fixed scope, SEO-ready Next.js builds, 2–8 week launches.',
  path: '/services/',
  keywords: [
    'website development services India',
    'business website development',
    'Next.js development agency',
    'e-commerce website development',
    'SaaS MVP development',
    'technical SEO services',
  ],
});

export default function ServicesRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ])}
      />
      <JsonLd data={servicesJsonLd(services)} />
      <ServicesPage />
    </>
  );
}
