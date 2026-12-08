'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import {
  advancedSeoOffer,
  pricing,
  socialInclusions,
  socialMediaPricing,
  socialMonthlyIncluded,
  socialWorkflow,
} from '../data/content';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

const TABS = [
  {
    id: 'websites',
    label: 'Website Development',
    heading: 'Fixed-scope websites, stores & SaaS builds.',
    description:
      'Pick a starting point. Your exact fixed quote lands after one free discovery call — agreed before anything starts.',
    serviceKey: 'websites',
  },
  {
    id: 'social',
    label: 'Social Media Management',
    heading: 'Consistent content. Real engagement. Clear results.',
    description:
      'Your social media planned, created, published, and reported every month — so you can focus on running your business.',
    serviceKey: 'social',
  },
  {
    id: 'seo',
    label: 'Advanced SEO',
    heading: 'Customized monthly SEO, AEO & GEO.',
    description:
      'Comprehensive technical, on-page, structured data, and answer-engine optimization tailored to your site and market.',
    serviceKey: 'seo',
  },
];

const EASE = [0.22, 1, 0.36, 1];

export function PricingTeaser({ bare = false, onSelectService }) {
  const [activeTab, setActiveTab] = useState('websites');
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleBookClick = (serviceKey) => {
    if (typeof onSelectService === 'function') {
      onSelectService(serviceKey);
    } else if (typeof document !== 'undefined') {
      const el = document.getElementById('book');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.location.href = `/contact/?service=${encodeURIComponent(serviceKey)}#book`;
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(index + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(index - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <section id="pricing" className="scroll-mt-20 border-t border-line bg-cream py-24 lg:py-32">
      <div className="site-container">
        {!bare && (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">Honest pricing</p>
              <h2 className="mt-4 max-w-[720px] font-display text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.0] tracking-[-0.04em] text-ink">
                Transparent plans across web, social &amp; SEO.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-4">
              <p className="text-[14px] leading-[1.55] text-ash lg:ml-auto lg:max-w-[300px] lg:text-right">
                Switch between services below. Your exact fixed scope lands after one free discovery call.
              </p>
            </Reveal>
          </div>
        )}

        {/* Accessible 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Service pricing categories"
          className={`${bare ? 'mt-0' : 'mt-10 lg:mt-12'} flex flex-wrap gap-2 rounded-2xl border border-line bg-paper p-2 sm:inline-flex`}
        >
          {TABS.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`w-full rounded-xl px-4 py-2.5 text-center font-display text-[14px] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:w-auto sm:px-5 sm:text-[15px] ${
                  selected
                    ? 'bg-ink text-cream shadow-sm'
                    : 'text-ash hover:bg-cream hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Intro */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-end">
          <div>
            <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] tracking-[-0.03em] text-ink">
              {currentTab.heading}
            </h3>
            <p className="mt-2 max-w-[620px] text-[14px] leading-[1.6] text-ash">{currentTab.description}</p>
          </div>
        </div>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'websites' && (
            <motion.div
              key="websites"
              role="tabpanel"
              id="panel-websites"
              aria-labelledby="tab-websites"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="mt-10"
            >
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {pricing.map((t) => (
                  <div
                    key={t.name}
                    className={`flex h-full flex-col rounded-2xl border p-7 transition-shadow duration-300 lg:p-8 ${
                      t.featured
                        ? 'border-ink bg-ink text-cream shadow-[0_24px_60px_-30px_rgba(21,21,19,0.5)]'
                        : 'border-line bg-white text-ink shadow-[0_2px_12px_-6px_rgba(21,21,19,0.12)] hover:border-ink/30'
                    }`}
                  >
                    {t.featured && (
                      <span className="mb-4 w-fit rounded-full bg-coral px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-cream">
                        Most popular
                      </span>
                    )}
                    <h4 className="font-display text-[22px]">{t.name}</h4>
                    <p
                      className={`mt-2 font-display text-[36px] tracking-[-0.03em] ${
                        t.featured ? 'text-cream' : 'text-ink'
                      }`}
                    >
                      {t.price}{' '}
                      <span className={`font-sans text-[14px] ${t.featured ? 'text-cream/60' : 'text-ash'}`}>
                        {t.unit}
                      </span>
                    </p>
                    <p className={`mt-2 text-[14px] leading-[1.55] ${t.featured ? 'text-cream/70' : 'text-ash'}`}>
                      {t.blurb}
                    </p>
                    <ul
                      className={`mt-6 flex-1 space-y-3 border-t pt-6 text-[14px] ${
                        t.featured ? 'border-cream/15' : 'border-line'
                      }`}
                    >
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check size={15} className="mt-0.5 shrink-0 text-coral" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Button
                        href="/contact/#book"
                        onClick={(e) => {
                          if (typeof onSelectService === 'function') {
                            e.preventDefault();
                            handleBookClick(t.name === 'SaaS Build' ? 'saas' : t.name === 'Store / Bookings' ? 'ecommerce' : 'websites');
                          }
                        }}
                        variant={t.featured ? 'white' : 'dark'}
                        className="w-full"
                      >
                        {t.cta}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'social' && (
            <motion.div
              key="social"
              role="tabpanel"
              id="panel-social"
              aria-labelledby="tab-social"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="mt-10 space-y-12"
            >
              {/* 3 Social Media Plans */}
              <div className="grid gap-5 md:grid-cols-3">
                {socialMediaPricing.map((plan) => (
                  <div
                    key={plan.name}
                    className={`flex h-full flex-col rounded-2xl border p-7 transition-shadow duration-300 lg:p-8 ${
                      plan.featured
                        ? 'border-ink bg-ink text-cream shadow-[0_24px_60px_-30px_rgba(21,21,19,0.5)]'
                        : 'border-line bg-white text-ink shadow-[0_2px_12px_-6px_rgba(21,21,19,0.12)] hover:border-ink/30'
                    }`}
                  >
                    {plan.featured && (
                      <span className="mb-4 w-fit rounded-full bg-coral px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-cream">
                        Recommended
                      </span>
                    )}
                    <h4 className="font-display text-[22px]">{plan.name}</h4>
                    <p
                      className={`mt-2 font-display text-[28px] tracking-[-0.03em] lg:text-[32px] ${
                        plan.featured ? 'text-cream' : 'text-ink'
                      }`}
                    >
                      {plan.price}
                      <span className={`ml-1.5 font-sans text-[14px] ${plan.featured ? 'text-cream/60' : 'text-ash'}`}>
                        {plan.unit}
                      </span>
                    </p>
                    <p className={`mt-2 text-[14px] leading-[1.55] ${plan.featured ? 'text-cream/70' : 'text-ash'}`}>
                      {plan.blurb}
                    </p>
                    <ul
                      className={`mt-6 flex-1 space-y-3 border-t pt-6 text-[14px] ${
                        plan.featured ? 'border-cream/15' : 'border-line'
                      }`}
                    >
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check size={15} className="mt-0.5 shrink-0 text-coral" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Button
                        href="/contact/?service=social#book"
                        onClick={(e) => {
                          if (typeof onSelectService === 'function') {
                            e.preventDefault();
                            handleBookClick('social');
                          }
                        }}
                        variant={plan.featured ? 'white' : 'dark'}
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Common Inclusions */}
              <div className="rounded-2xl border border-line bg-paper p-6 lg:p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ash">
                  Included &amp; optional add-ons across all social plans
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {socialInclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-[14px] text-ink">
                      <Check size={15} className="mt-0.5 shrink-0 text-coral" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What is included every month */}
              <div>
                <p className="text-[13px] uppercase tracking-[0.14em] text-ash">What is included every month</p>
                <h4 className="mt-2 font-display text-[24px] tracking-[-0.02em] text-ink">
                  Six pillars handled for your brand every month.
                </h4>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {socialMonthlyIncluded.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-line bg-paper p-6">
                      <h5 className="font-display text-[18px] text-ink">{item.title}</h5>
                      <p className="mt-2 text-[14px] leading-[1.55] text-ash">{item.desc}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* 4-Step Monthly Workflow */}
              <div className="rounded-2xl border border-line bg-ink p-7 text-cream lg:p-9">
                <p className="text-[12px] uppercase tracking-[0.14em] text-cream/60">Monthly workflow</p>
                <h4 className="mt-2 font-display text-[24px] tracking-[-0.02em] text-cream">
                  Predictable monthly cadence, zero last-minute scrambling.
                </h4>
                <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {socialWorkflow.map((step) => (
                    <div key={step.num} className="border-t border-cream/20 pt-4">
                      <span className="font-display text-[13px] text-coral">
                        {step.num}. {step.title}
                      </span>
                      <p className="mt-2 text-[14px] leading-[1.55] text-cream/80">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'seo' && (
            <motion.div
              key="seo"
              role="tabpanel"
              id="panel-seo"
              aria-labelledby="tab-seo"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="mt-10"
            >
              <div className="grid gap-8 rounded-3xl border border-ink bg-ink p-7 text-cream lg:grid-cols-12 lg:p-10">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="inline-block rounded-full bg-coral px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-cream">
                      Customized monthly engagement
                    </span>
                    <h4 className="mt-4 font-display text-[28px] tracking-[-0.03em] text-cream">
                      {advancedSeoOffer.title}
                    </h4>
                    <p className="mt-2 font-display text-[30px] tracking-[-0.03em] text-coral lg:text-[34px]">
                      {advancedSeoOffer.priceLabel}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-cream/75">{advancedSeoOffer.subtitle}</p>
                  </div>

                  <div className="mt-8 space-y-4">
                    <Button
                      href="/contact/?service=seo#book"
                      onClick={(e) => {
                        if (typeof onSelectService === 'function') {
                          e.preventDefault();
                          handleBookClick('seo');
                        }
                      }}
                      variant="white"
                      className="w-full sm:w-auto"
                    >
                      {advancedSeoOffer.cta}
                    </Button>
                    <p className="flex items-start gap-2 text-[12px] leading-[1.5] text-cream/55">
                      <Info size={14} className="mt-0.5 shrink-0 text-coral" />
                      <span>{advancedSeoOffer.disclaimer}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-6 border-t border-cream/15 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-cream/60">
                      Included capabilities (scoped to your site)
                    </p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {advancedSeoOffer.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] text-cream/90">
                          <Check size={15} className="mt-0.5 shrink-0 text-coral" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-cream/15 pt-5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-cream/60">
                      Optional &amp; separately quoted
                    </p>
                    <ul className="mt-3 space-y-2">
                      {advancedSeoOffer.optionalAndQuoted.map((opt) => (
                        <li key={opt} className="text-[13px] text-cream/70">
                          • {opt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal className="mt-8">
          <p className="mx-auto max-w-[660px] text-center text-[13px] leading-[1.6] text-ash">
            {bare ? (
              <>
                Need something custom — multi-branch sites, SaaS scope, SEO retainers, or combined web + social?
                Quoted fixed after one free call. Book below ↓
              </>
            ) : (
              <>
                Need something custom — multi-branch sites, SaaS scope, or combined web + social + SEO? Quoted fixed
                after one free call. Full breakdown on our{' '}
                <a href="/pricing/" className="font-medium text-ink underline underline-offset-4 hover:text-coral">
                  Pricing page
                </a>
                .
              </>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
