'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { services, projects } from '../data/content';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { PricingTeaser } from '../components/PricingTeaser';
import { BookInFourTaps } from '../components/BookInFourTaps';
import { StickyGallery } from '../components/StickyGallery';
import { WhatYouGet } from '../components/WhatYouGet';

const CATEGORY_TABS = [
  {
    id: 'web',
    label: 'Website Development',
    intro: 'Custom Next.js marketing sites, portfolios, online stores, SaaS platforms, and monthly care.',
    items: [
      services.find((s) => s.id === 'websites'),
      services.find((s) => s.id === 'portfolio'),
      services.find((s) => s.id === 'ecommerce'),
      services.find((s) => s.id === 'saas'),
      services.find((s) => s.id === 'care'),
    ].filter(Boolean),
  },
  {
    id: 'uiux',
    label: 'UI/UX Design',
    intro: 'Research-backed user flows, Figma design systems, and brand identity before engineering begins.',
    items: [
      services.find((s) => s.id === 'uiux'),
      {
        id: 'uiux-systems',
        num: '02',
        title: 'Design Systems & Prototypes',
        hero: 'One token library. Every screen consistent.',
        short: 'Figma components, typography & motion specs',
        desc: 'Reusable Figma component libraries, responsive grid rules, and interactive prototypes that cut engineering guesswork and keep your product cohesive as it scales.',
        price: 'from ₹19,999',
        timeline: '2–3 weeks',
        deliverables: ['Tokenized Figma UI kit', 'Responsive mobile + desktop frames', 'Developer handoff & motion spec'],
        gallery: ['kinode', 'hyperware', 'uncentered'],
        bookId: 'uiux',
      },
      {
        id: 'uiux-conversion',
        num: '03',
        title: 'Conversion & Landing Page UX',
        hero: 'Pages structured to turn visits into calls.',
        short: 'Information architecture, copy & CRO',
        desc: 'Redesigning existing landing pages that get traffic but fail to convert — tightening the offer hierarchy, proof placement, and enquiry paths.',
        price: 'from ₹12,999',
        timeline: '1–2 weeks',
        deliverables: ['UX audit & wireframe restructure', 'High-contrast visual refresh', 'Mobile-first CTA & form flow'],
        gallery: ['creamy', 'wearit', 'techzuno'],
        bookId: 'uiux',
      },
    ].filter(Boolean),
  },
  {
    id: 'seo',
    label: 'Advanced SEO',
    intro: 'Technical SEO, structured data, Core Web Vitals, Answer Engine Optimization (AEO), and GEO.',
    items: [
      services.find((s) => s.id === 'seo'),
      {
        id: 'seo-technical',
        num: '02',
        title: 'Technical SEO & Core Web Vitals',
        hero: 'Fix what stops Google from indexing you.',
        short: 'Crawlability, speed, canonicals & sitemaps',
        desc: 'Deep technical audits fixing broken internal links, duplicate canonicals, slow LCP/INP on mobile, XML sitemaps, and clean semantic HTML.',
        price: 'Starting at ₹15,000/month',
        timeline: 'ongoing monthly',
        deliverables: ['Full crawl & indexability audit', 'Canonical, redirect & sitemap cleanup', 'Mobile Core Web Vitals optimization'],
        gallery: ['hostzuno', 'techzuno', 'visit-india'],
        bookId: 'seo',
      },
      {
        id: 'seo-aeo-geo',
        num: '03',
        title: 'Local SEO, AEO & GEO',
        hero: 'Clear entity signals for search & AI engines.',
        short: 'JSON-LD schema, Google Business & GEO',
        desc: 'Structured JSON-LD schema, local service signals, and clear entity-rich content architecture so both traditional search and AI answer engines understand your business.',
        price: 'Starting at ₹15,000/month',
        timeline: 'ongoing monthly',
        deliverables: ['Organization, Service & FAQPage schema', 'Google Business Profile alignment', 'Monthly visibility & technical report'],
        gallery: ['fight-club', 'creamy', 'visit-india'],
        bookId: 'seo',
      },
    ].filter(Boolean),
  },
  {
    id: 'social',
    label: 'Social Media Marketing',
    intro: 'Monthly strategy, content calendars, static posts, carousels, reels, profile optimisation, and reporting.',
    items: [
      services.find((s) => s.id === 'social'),
      {
        id: 'social-content',
        num: '02',
        title: 'Content Calendar & Creative Production',
        hero: 'Planned by the 25th. Batched ahead of time.',
        short: 'Static posts, carousels, reels & story sets',
        desc: 'Monthly topics, captions, hashtags, and CTAs planned around your offers and festivals — with 2 rounds of revisions per creative.',
        price: '₹12,000–₹40,000/month',
        timeline: 'monthly retainer',
        deliverables: ['6–8 static posts & 2–4 carousels/mo', '2–8 reels & 4–12 story sets/mo', '2 rounds of revisions per creative'],
        gallery: ['gobs', 'dial', 'wellgreen'],
        bookId: 'social',
      },
      {
        id: 'social-community',
        num: '03',
        title: 'Profile Optimisation & Community Growth',
        hero: 'Turn profile visits into followers and DMs.',
        short: 'Bio, highlights, engagement & strategy calls',
        desc: 'Bio, highlights, and link optimisation paired with active comment/DM replies and monthly performance insights shared by the 5th.',
        price: '₹18,000–₹40,000/month',
        timeline: 'monthly retainer',
        deliverables: ['Bio, highlights & link-in-bio setup', 'Active comment & DM management', 'Monthly insights & strategy call'],
        gallery: ['wellgreen', 'gobs', 'dial'],
        bookId: 'social',
      },
    ].filter(Boolean),
  },
];

export function ServicesPage() {
  const [activeCat, setActiveCat] = useState('web');
  const [prefill, setPrefill] = useState(null);

  const currentCategory = CATEGORY_TABS.find((c) => c.id === activeCat) || CATEGORY_TABS[0];

  const bookService = (id) => {
    setPrefill(id);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-black pb-12 pt-28 text-cream lg:h-screen lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(247, 247, 242, 0.16) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="site-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[13px] uppercase tracking-[0.14em] text-cream/60">
                  (02) — Services &amp; capabilities
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.04em]">
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)]">Websites, Design,</span>
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)] text-coral">SEO &amp; Social.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-cream/75 lg:text-[16px]">
                  Four core disciplines under one roof — custom Next.js builds, UI/UX design systems, technical SEO,
                  and monthly social media management.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="#book" variant="coral">
                    Book a Discovery Call
                  </Button>
                  <Button href="/pricing/" variant="outline-light">
                    View Pricing
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="lg:col-span-5">
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-6 backdrop-blur-sm">
                <p className="text-[12px] uppercase tracking-[0.14em] text-cream/55">Pick a discipline</p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CATEGORY_TABS.map((cat, idx) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCat(cat.id);
                        document.getElementById('services-tabs')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                        activeCat === cat.id
                          ? 'border-coral bg-coral/15 text-cream'
                          : 'border-cream/15 bg-black/30 text-cream/80 hover:border-cream/40 hover:text-cream'
                      }`}
                    >
                      <span className="font-display text-[14px]">{cat.label}</span>
                      <span className="text-[12px] text-cream/50">0{idx + 1}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4">
            {[
              ['4', 'Core disciplines'],
              ['2–8 wks', 'Launch timelines'],
              ['Fixed', 'Written scope & price'],
              ['100%', 'Ownership to you'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[22px] text-cream lg:text-[26px]">{v}</dd>
                <dt className="mt-0.5 text-[12px] uppercase tracking-[0.1em] text-cream/55">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Subtabbed Services Navigation Bar */}
      <div id="services-tabs" className="sticky top-20 z-30 border-b border-line bg-cream/95 backdrop-blur-md">
        <div className="site-container">
          <div
            role="tablist"
            aria-label="Service categories"
            className="no-scrollbar flex gap-6 overflow-x-auto"
          >
            {CATEGORY_TABS.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(cat.id)}
                  className={`relative shrink-0 py-4 font-display text-[15px] transition-colors ${
                    active ? 'text-ink' : 'text-ash hover:text-ink'
                  }`}
                >
                  {cat.label}
                  {active && (
                    <motion.span
                      layoutId="services-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-coral"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Category Intro & Sub-Services */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="bg-cream"
        >
          <div className="site-container pt-12 pb-4">
            <p className="text-[15px] leading-[1.6] text-ash">{currentCategory.intro}</p>
          </div>

          {currentCategory.items.map((service) => {
            const gallery = service.gallery
              .map((id) => projects.find((proj) => proj.id === id))
              .filter(Boolean)
              .map((p) => ({
                src: p.image,
                alt: `${p.name} — ${p.tagline}`,
                label: p.name,
                href: p.liveUrl || `/work/#${p.id}`,
                caption: `${p.name} — ${p.tagline}`,
              }));

            return (
              <section key={service.id} id={service.id} className="scroll-mt-36 bg-cream py-12 lg:py-16">
                <div className="site-container">
                  <div className="grid items-start gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:gap-14 lg:pt-12">
                    <div className="lg:col-span-6">
                      <span className="font-display text-[14px] text-fog">
                        ({service.num}) — {service.timeline}
                      </span>
                      <h2 className="mt-4 max-w-[600px] font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-ink">
                        {service.hero}
                      </h2>
                      <p className="mt-3 font-display text-[18px] text-coral">{service.price}</p>
                      <p className="mt-3 text-[13px] uppercase tracking-[0.1em] text-ash">
                        {service.title} — {service.short}
                      </p>
                      <p className="mt-4 max-w-[480px] text-[15px] leading-[1.6] text-ash">{service.desc}</p>
                      <ul className="mt-7 max-w-[480px] border-t border-line">
                        {service.deliverables.map((item, itemIndex) => (
                          <li
                            key={item}
                            className="flex items-center justify-between gap-4 border-b border-line py-3.5 font-display text-[15px] text-ink"
                          >
                            <span className="flex items-center gap-3">
                              <Check size={15} className="shrink-0 text-coral" />
                              {item}
                            </span>
                            <span className="text-[13px] text-fog">0{itemIndex + 1}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-7 flex flex-wrap gap-3">
                        <Button onClick={() => bookService(service.bookId || service.id)} variant="dark">
                          Discuss this service
                        </Button>
                      </div>
                    </div>

                    <div className="lg:col-span-6 lg:sticky lg:top-36">
                      <StickyGallery images={gallery} />
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <WhatYouGet />

      <PricingTeaser onSelectService={bookService} />

      <BookInFourTaps prefillService={prefill} />
    </>
  );
}
