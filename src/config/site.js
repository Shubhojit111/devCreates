// The owner has not supplied a real email address yet. Never route contact
// requests to an assumed or unverified mailbox.
export const site = {
  name: 'Dev Creates',
  brandName: 'dev.creates',
  initials: 'DC',
  email: null,
  contactHref: '/contact/#book',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://devcreates.example.com').replace(/\/+$/, ''),
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || null,
  location: 'Kolkata, India',
  areaServed: 'IN',
  defaultOgImage: '/hero-poster.png',
};
