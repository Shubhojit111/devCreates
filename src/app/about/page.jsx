import { About } from '../../views/About';
import { JsonLd } from '../../components/JsonLd';
import { breadcrumbJsonLd, buildPageMetadata } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'About — A Web Agency for Businesses, Not Just Designs',
  description:
    'dev.creates is a websites & SaaS agency based in Kolkata, India. We ship SEO-ready sites, stores and SaaS products with fixed pricing and launch dates.',
  path: '/about/',
  keywords: [
    'about dev.creates',
    'web agency Kolkata',
    'Next.js agency India',
    'business website agency',
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ])}
      />
      <About />
    </>
  );
}
