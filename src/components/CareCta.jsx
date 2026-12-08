'use client';

import { Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

const careItems = [
  'Content & photo updates, two rounds a month',
  'Speed & PageSpeed check every month',
  'Local SEO: Google Business posts & review replies',
  'Small feature drops, up to four hours a month',
  'Broken link & uptime monitoring',
  'Leave any month and keep the site',
];

export function CareCta() {
  return (
    <section className="border-t border-line bg-cream pt-20 lg:pt-24" aria-labelledby="care-cta-title">
      <div className="site-container">
        <Reveal>
          <div className="grid gap-10 rounded-3xl border border-line bg-paper p-7 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
            <div className="lg:col-span-6">
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">After launch</p>
              <h2
                id="care-cta-title"
                className="mt-3 font-display text-[clamp(1.8rem,3.5vw,2.75rem)] leading-[1.05] tracking-[-0.03em] text-ink"
              >
                Care, SEO &amp; growth.
              </h2>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] text-ash">
                Optional, monthly, and stoppable any time. For owners who would rather someone else keep the site fast,
                fresh and ranking.
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-[32px] tracking-[-0.03em] text-ink">₹4,999</span>
                <span className="text-[14px] text-ash">/ month, cancel any time</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact/#book" variant="dark">
                  Book a free discovery call
                </Button>
                <Button href="/services/#care" variant="outline-dark">
                  See care details
                </Button>
              </div>
            </div>

            <ul className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
              {careItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-line bg-cream p-4 text-[14px] leading-[1.5] text-ink/85"
                >
                  <Check size={16} className="mt-0.5 shrink-0 text-coral" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
