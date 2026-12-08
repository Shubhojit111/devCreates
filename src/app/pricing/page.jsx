import { PricingPage } from '../../views/PricingPage';
import { JsonLd } from '../../components/JsonLd';
import { faqs } from '../../data/content';
import { breadcrumbJsonLd, buildPageMetadata, faqJsonLd } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Pricing — Fixed Quotes for Websites, Stores & SaaS',
  description:
    'Simple starting points for business websites (from ₹14,999), portfolio sites (from ₹9,999), online stores (from ₹29,999) and SaaS products (from ₹59,999+). Fixed scope after one free call.',
  path: '/pricing/',
  keywords: [
    'website development cost India',
    'business website pricing',
    'ecommerce website cost',
    'SaaS development pricing',
  ],
});

export default function PricingRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing/' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PricingPage />
    </>
  );
}
