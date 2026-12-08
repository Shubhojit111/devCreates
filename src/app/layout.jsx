import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { JsonLd } from '../components/JsonLd';
import { MotionProvider } from '../components/MotionProvider';
import { site } from '../config/site';
import { organizationJsonLd } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: 'dev.creates — Websites & SaaS Development Agency for Businesses',
    template: '%s | dev.creates',
  },
  description:
    'dev.creates designs & builds portfolio sites (from ₹9,999), SEO-ready business websites (from ₹14,999), e-commerce & booking systems (from ₹29,999) and scalable SaaS products (from ₹59,999). Fixed quotes, launch in weeks.',
  keywords: [
    'web development agency India',
    'business website design',
    'SaaS product development',
    'Next.js development agency',
    'ecommerce website cost India',
    'booking website for business',
    'local SEO websites',
    'dev.creates',
  ],
  authors: [{ name: site.brandName }],
  creator: site.brandName,
  publisher: site.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'dev.creates — Websites & SaaS products that win customers',
    description:
      'Business websites from ₹14,999. Stores & bookings from ₹29,999. SaaS builds from ₹59,999. See live work + transparent pricing.',
    url: `${site.siteUrl}/`,
    siteName: site.brandName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: site.defaultOgImage,
        width: 1333,
        height: 1102,
        alt: 'dev.creates — Websites & SaaS development agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'dev.creates — Websites & SaaS for businesses',
    description: 'SEO-ready websites, stores, bookings & SaaS products. Live work, fixed pricing, 2–8 week launches.',
    images: [site.defaultOgImage],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#151513',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationJsonLd()} />
        <MotionProvider>
          <div className="min-h-screen bg-cream font-sans text-ink antialiased">
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            {/* <ScrollToTop /> */}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
