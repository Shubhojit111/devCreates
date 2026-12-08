'use client';

import { ArrowUp, Dribbble, Instagram, Linkedin } from 'lucide-react';
import { site } from '../config/site';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
  { label: 'Dribbble', href: 'https://dribbble.com', Icon: Dribbble },
];

const webDevAndDesignLinks = [
  { label: 'Business Websites', href: '/services/#websites' },
  { label: 'Portfolio Websites', href: '/services/#portfolio' },
  { label: 'E-commerce & Bookings', href: '/services/#ecommerce' },
  { label: 'SaaS Product Development', href: '/services/#saas' },
  { label: 'UI/UX Design & Branding', href: '/services/#uiux' },
];

const seoAndSocialLinks = [
  { label: 'Advanced SEO (AEO & GEO)', href: '/services/#seo' },
  { label: 'Social Media Management', href: '/services/#social' },
  { label: 'Care, Speed & Growth', href: '/services/#care' },
  { label: 'SEO & Social Pricing', href: '/pricing/' },
];

const workLinks = [
  { label: 'All work + case studies', href: '/work/' },
  { label: 'Creamy — live site', href: 'https://creamy-five.vercel.app/' },
  { label: 'Hostzuno SaaS', href: '/work/#hostzuno' },
  { label: 'Dune Store', href: '/work/#dune' },
];

const moreLinks = [
  { label: 'About us', href: '/about/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Contact', href: '/contact/' },
];

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-[13px] uppercase tracking-[0.1em] text-cream/45">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="font-display text-[15px] text-cream/80 transition-colors hover:text-coral"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-black text-cream">
      <div className="px-6 md:px-16 pt-24 pb-12 lg:pt-28 lg:pb-16">
        <Reveal>
          <p className="text-[14px] leading-[1.4] text-cream/50">Websites, SaaS, SEO &amp; Social for growing businesses</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-7 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-[680px] font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.02em] text-cream">
              Get a website or SaaS product that brings enquiries, not just likes.
            </h2>
            <div className="flex flex-col items-start gap-3">
              <Button href={site.email ? `mailto:${site.email}` : site.contactHref} variant="white">
                Contact Us
              </Button>
              <a
                href={site.email ? `mailto:${site.email}` : site.contactHref}
                className="text-[14px] text-cream/60 underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                {site.email || 'Start a conversation'}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {/* Col 1: DC logo & agency summary */}
          <div>
            <img src="/brand/logo.svg" alt="Dev Creates" width={120} height={30} className="h-[30px] w-auto" />
            <p className="mt-5 max-w-[270px] text-[14px] leading-[1.6] text-cream/60">
              SEO-ready websites, online stores, UI/UX systems, SaaS products, and monthly social growth — designed,
              built, and launched for growing businesses.
            </p>
            <p className="mt-4 text-[13px] text-cream/45">Based in Kolkata, India — serving businesses across India</p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-coral hover:text-coral"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Website Dev & Design */}
          <FooterCol title="Website Dev & Design" links={webDevAndDesignLinks} />

          {/* Col 3: SEO & Social Media */}
          <FooterCol title="SEO & Social Media" links={seoAndSocialLinks} />

          {/* Col 4: Work + More at bottom of Work */}
          <div className="space-y-8">
            <FooterCol title="Work" links={workLinks} />
            <div className="border-t border-cream/10 pt-6">
              <FooterCol title="More" links={moreLinks} />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-cream/15 pt-6 text-[14px] text-cream/45 sm:flex-row">
          <span>© 2026 Dev Creates</span>
          <span>From concept to reality</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 transition-colors hover:text-cream"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>

      {/* Giant wordmark, bottom-clipped */}
      <div className="site-container overflow-hidden" aria-hidden>
        <div className="-mb-[0.14em] whitespace-nowrap text-center font-display text-[clamp(3rem,13.5vw,14rem)] leading-[0.8] tracking-[-0.03em] text-cream/[0.14]">
          Dev Creates
        </div>
      </div>
    </footer>
  );
}
