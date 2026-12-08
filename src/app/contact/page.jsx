import { Contact } from '../../views/Contact';
import { JsonLd } from '../../components/JsonLd';
import { faqs } from '../../data/content';
import { breadcrumbJsonLd, buildPageMetadata, faqJsonLd } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact — Get a Fixed Quote in One Call',
  description:
    'Tell us about your business website, store or SaaS idea. Pick a 30-min slot and get a fixed scope, price and launch date in writing.',
  path: '/contact/',
  keywords: [
    'contact dev.creates',
    'book web development call',
    'website quote India',
    'SaaS consultation',
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Contact />
    </>
  );
}
