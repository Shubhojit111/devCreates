import { Home } from '../views/Home';
import { JsonLd } from '../components/JsonLd';
import { faqs } from '../data/content';
import { buildPageMetadata, faqJsonLd } from '../lib/seo';

export const metadata = buildPageMetadata({
  title: 'dev.creates — Websites & SaaS Development Agency for Businesses',
  description:
    'dev.creates designs & builds portfolio sites (from ₹9,999), SEO-ready business websites (from ₹14,999), e-commerce & booking systems (from ₹29,999) and scalable SaaS products (from ₹59,999). Fixed quotes, launch in weeks.',
  path: '/',
  ogTitle: 'dev.creates — Websites & SaaS products that win customers',
  ogDescription:
    'Business websites from ₹14,999. Stores & bookings from ₹29,999. SaaS builds from ₹59,999. See live work + transparent pricing.',
});

// Override template on root home page so it doesn't append "| dev.creates" twice
metadata.title = {
  absolute: 'dev.creates — Websites & SaaS Development Agency for Businesses',
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <Home />
    </>
  );
}
