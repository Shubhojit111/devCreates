import { WorkPage } from '../../views/WorkPage';
import { JsonLd } from '../../components/JsonLd';
import { projects } from '../../data/content';
import { breadcrumbJsonLd, buildPageMetadata, workJsonLd } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Work — Live Websites, Stores & SaaS Builds',
  description:
    'Explore real dev.creates builds: business websites, e-commerce stores, booking flows and SaaS platforms — each with the story, stack and outcome.',
  path: '/work/',
  keywords: [
    'web development portfolio',
    'Next.js portfolio projects',
    'SaaS case studies',
    'e-commerce website examples India',
  ],
});

export default function WorkRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work/' },
        ])}
      />
      <JsonLd data={workJsonLd(projects)} />
      <WorkPage />
    </>
  );
}
