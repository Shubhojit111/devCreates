'use client';

import { useState } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { PricingTeaser } from '../components/PricingTeaser';
import { ComparisonTable } from '../components/ComparisonTable';
import { MoneyFaq } from '../components/MoneyFaq';
import { BookInFourTaps } from '../components/BookInFourTaps';
import { Faq } from '../components/Faq';
import { pricing } from '../data/content';

export function PricingPage() {
  const [prefill, setPrefill] = useState(null);

  const handleSelectService = (id) => {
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
                <p className="text-[13px] uppercase tracking-[0.14em] text-cream/60">(05) — Pricing</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.04em]">
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)]">Simple,</span>
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)] text-coral">fixed pricing.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-cream/75 lg:text-[16px]">
                  Starting points, not surprise bills. Your exact fixed scope and quote land after one free discovery
                  call — agreed before anything starts.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="#pricing" variant="coral">
                    Explore plans below
                  </Button>
                  <Button href="#book" variant="outline-light">
                    Get my fixed quote
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="lg:col-span-5">
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-6 backdrop-blur-sm">
                <p className="text-[12px] uppercase tracking-[0.14em] text-cream/55">Starting benchmarks</p>
                <ul className="mt-4 divide-y divide-cream/10">
                  {pricing.map((t) => (
                    <li key={t.name} className="flex items-baseline justify-between py-2.5 text-[14px]">
                      <span className="font-display text-cream">{t.name}</span>
                      <span className="font-display text-coral">{t.price}</span>
                    </li>
                  ))}
                  <li className="flex items-baseline justify-between py-2.5 text-[14px]">
                    <span className="font-display text-cream">Social Media Management</span>
                    <span className="font-display text-coral">₹12,000–₹40,000/mo</span>
                  </li>
                  <li className="flex items-baseline justify-between py-2.5 text-[14px]">
                    <span className="font-display text-cream">Advanced SEO</span>
                    <span className="font-display text-coral">from ₹15,000/mo</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4">
            {[
              ['Zero', 'Hourly billing'],
              ['50 / 50', 'Milestone splits'],
              ['2 rounds', 'Revisions included'],
              ['Day 1', 'Code & domain yours'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[22px] text-cream lg:text-[26px]">{v}</dd>
                <dt className="mt-0.5 text-[12px] uppercase tracking-[0.1em] text-cream/55">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PricingTeaser bare onSelectService={handleSelectService} />

      <ComparisonTable />
      <MoneyFaq />
      <BookInFourTaps prefillService={prefill} />
      <Faq />
    </>
  );
}
