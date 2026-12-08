import { site } from '../config/site';

/**
 * Build consistent, route-specific Next.js Metadata API objects.
 * Ensures every route has its own canonical URL, Open Graph, and Twitter card.
 */
export function buildPageMetadata({
  title,
  description,
  path = '/',
  keywords,
  ogTitle,
  ogDescription,
}) {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  const canonicalUrl = `${site.siteUrl}${normalizedPath}`;
  const resolvedOgTitle = ogTitle || `${title} | ${site.brandName}`;
  const resolvedOgDescription = ogDescription || description;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: site.brandName,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: site.defaultOgImage,
          width: 1333,
          height: 1102,
          alt: `${site.brandName} — Websites & SaaS development agency`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [site.defaultOgImage],
    },
  };
}

/**
 * Core Organization + ProfessionalService + WebSite JSON-LD graph.
 * Uses only verified business details from site config and visible page copy.
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${site.siteUrl}/#organization`,
        name: site.brandName,
        alternateName: site.name,
        url: `${site.siteUrl}/`,
        logo: `${site.siteUrl}/brand/logo-dark.svg`,
        image: `${site.siteUrl}${site.defaultOgImage}`,
        description:
          'Web development and SaaS agency building SEO-ready business websites, portfolio sites, e-commerce stores, booking systems, and scalable SaaS products.',
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Website Development',
          'Web Design',
          'Next.js Development',
          'E-commerce Development',
          'SaaS Product Development',
          'Technical SEO',
          'Local SEO',
        ],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Portfolio Websites' },
            priceSpecification: { '@type': 'PriceSpecification', price: '9999', priceCurrency: 'INR' },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Business Websites' },
            priceSpecification: { '@type': 'PriceSpecification', price: '14999', priceCurrency: 'INR' },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'E-commerce & Bookings' },
            priceSpecification: { '@type': 'PriceSpecification', price: '29999', priceCurrency: 'INR' },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'SaaS Product Development' },
            priceSpecification: { '@type': 'PriceSpecification', price: '59999', priceCurrency: 'INR' },
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.siteUrl}/#website`,
        name: site.brandName,
        url: `${site.siteUrl}/`,
        publisher: {
          '@id': `${site.siteUrl}/#organization`,
        },
        inLanguage: 'en',
      },
    ],
  };
}

/**
 * BreadcrumbList JSON-LD for subpages.
 */
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.siteUrl}${item.path}`,
    })),
  };
}

/**
 * FAQPage JSON-LD matching the visible FAQ accordion.
 */
export function faqJsonLd(faqItems) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

/**
 * Service catalog JSON-LD for the Services page.
 */
export function servicesJsonLd(serviceList) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'dev.creates Services',
    itemListElement: serviceList.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.desc,
        provider: { '@id': `${site.siteUrl}/#organization` },
        url: `${site.siteUrl}/services/#${service.id}`,
      },
    })),
  };
}

/**
 * Portfolio CreativeWork ItemList JSON-LD for the Work page.
 */
export function workJsonLd(projectList) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Selected Work — dev.creates',
    url: `${site.siteUrl}/work/`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projectList.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.name,
          description: project.tagline,
          dateCreated: project.year,
          creator: { '@id': `${site.siteUrl}/#organization` },
          url: project.liveUrl || `${site.siteUrl}/work/#${project.id}`,
        },
      })),
    },
  };
}
