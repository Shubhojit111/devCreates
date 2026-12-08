'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import { Reveal } from './ui/Reveal';

const FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'websites', label: 'Business sites' },
  { id: 'stores', label: 'Stores & bookings' },
  { id: 'saas', label: 'SaaS products' },
  { id: 'design', label: 'UI/UX & branding' },
  { id: 'social', label: 'Social media' },
];

export function Work({ limit, showFilters = false }) {
  const [filter, setFilter] = useState('all');

  const base = limit ? projects.slice(0, limit) : projects;
  const list = showFilters && filter !== 'all' ? base.filter((p) => p.filterGroup === filter) : base;

  return (
    <section id="work" className="bg-slate py-24 lg:py-32">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Reveal>
              <p className="text-[13px] uppercase tracking-[0.14em] text-cream/50">
                {showFilters ? `${projects.length} selected builds` : 'Live builds'}
              </p>
              <h2 className="mt-4 font-display uppercase leading-[0.88] tracking-[-0.03em] text-cream/[0.58]">
                {showFilters ? (
                  <>
                    <span className="block text-[clamp(2.4rem,5.8vw,4.5rem)]">Filter by the kind</span>
                    <span className="block text-[clamp(2.4rem,5.8vw,4.5rem)] text-cream">of build you need.</span>
                  </>
                ) : (
                  <>
                    <span className="block text-[clamp(2.4rem,5.8vw,4.5rem)]">Real projects,</span>
                    <span className="block text-[clamp(2.4rem,5.8vw,4.5rem)] text-cream">open in a tab.</span>
                  </>
                )}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-3">
            <p className="text-[14px] leading-[1.5] text-cream/60 lg:ml-auto lg:max-w-[260px] lg:text-right">
              Real websites, stores, SaaS flows, UI/UX systems and social campaigns — open the live ones, or ask for a
              walkthrough on a call.
            </p>
          </Reveal>
        </div>

        {showFilters && (
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`rounded-xl border px-4 py-2 font-display text-[14px] transition-colors duration-200 ${
                    active
                      ? 'border-cream bg-cream text-ink'
                      : 'border-cream/20 bg-black/20 text-cream/80 hover:border-cream/50 hover:text-cream'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}

        <div className={`${showFilters ? 'mt-10' : 'mt-16 lg:mt-20'} grid gap-x-6 gap-y-14 md:grid-cols-2`}>
          {list.map((p, i) => {
            const Card = (
              <>
                <div className="relative overflow-hidden border border-cream/10 bg-black/20">
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.tagline}`}
                    width={1919}
                    height={937}
                    decoding="async"
                    loading="lazy"
                    className="aspect-[21/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1.5 text-[12px] font-medium text-cream backdrop-blur-sm">
                    {p.year} · {p.category}
                  </span>
                  {p.liveUrl ? (
                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  ) : (
                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  )}
                </div>
                <div className="mt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[26px] leading-[1.1] tracking-[-0.02em] text-cream">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 max-w-[440px] text-[14px] leading-[1.5] text-cream/65">{p.tagline}</p>
                    </div>
                    <span className="shrink-0 text-[14px] text-cream/40">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-cream/15 px-2.5 py-1 text-[12px] text-cream/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
                    <p className="text-[13px] text-emerald-300/90">✓ {p.result}</p>
                    <span className="inline-flex items-center gap-1 font-display text-[13px] text-cream/85 group-hover:text-coral">
                      {p.liveUrl ? 'Open live site ↗' : 'View project & scope →'}
                    </span>
                  </div>
                </div>
              </>
            );

            const href =
              p.liveUrl ||
              `/contact/?service=${encodeURIComponent(
                p.filterGroup === 'saas'
                  ? 'saas'
                  : p.filterGroup === 'stores'
                    ? 'ecommerce'
                    : p.filterGroup === 'design'
                      ? 'uiux'
                      : p.filterGroup === 'social'
                        ? 'social'
                        : 'websites',
              )}&project=${encodeURIComponent(p.id)}#book`;

            return (
              <Reveal key={p.id} delay={(i % 2) * 0.08}>
                <article id={p.id} className="group scroll-mt-28">
                  <a
                    href={href}
                    target={p.liveUrl ? '_blank' : undefined}
                    rel={p.liveUrl ? 'noopener noreferrer' : undefined}
                    aria-label={`${p.name} — ${p.liveUrl ? 'open live site' : 'view project and scope'}`}
                  >
                    {Card}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-cream/15 bg-black/25 p-7 lg:flex-row lg:items-center lg:p-9">
            <p className="max-w-[560px] text-[15px] leading-[1.55] text-cream/70">
              <span className="font-display text-[18px] text-cream">Like what you see? </span>
              Tell us about your business on a free 30-min call — you&apos;ll leave with a fixed scope, a fixed quote
              and a launch date in writing.
            </p>
            <div className="flex flex-wrap gap-3">
              {limit && (
                <a
                  href="/work/"
                  className="rounded-full border border-cream/25 px-6 py-3 font-display text-[15px] text-cream transition-colors hover:bg-cream hover:text-ink"
                >
                  View all work
                </a>
              )}
              <a
                href="/pricing/"
                className="rounded-full border border-cream/25 px-6 py-3 font-display text-[15px] text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                See pricing
              </a>
              <a
                href="/contact/#book"
                className="rounded-full bg-coral px-6 py-3 font-display text-[15px] text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                Get my quote →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
