'use client';

import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';

function Strip({ items }) {
  return (
    <div className="flex shrink-0 items-center gap-5 pr-5">
      {items.map((p) => (
        <a
          key={p.id}
          href={p.liveUrl || `/work/#${p.id}`}
          target={p.liveUrl ? '_blank' : undefined}
          rel={p.liveUrl ? 'noopener noreferrer' : undefined}
          className="group flex w-[280px] shrink-0 items-center gap-3.5 rounded-2xl border border-line bg-paper p-3 transition-all duration-300 hover:border-coral sm:w-[320px]"
        >
          <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-cream">
            <img
              src={p.image}
              alt={p.name}
              width={192}
              height={128}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[15px] text-ink group-hover:text-coral">{p.name}</p>
            <p className="mt-0.5 truncate text-[12px] text-ash">{p.category}</p>
          </div>
          <ArrowUpRight
            size={15}
            className="shrink-0 text-fog transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral"
          />
        </a>
      ))}
    </div>
  );
}

export function ProjectCarouselBanner() {
  const rowA = projects.slice(0, 7);
  const rowB = projects.slice(7);

  return (
    <section
      aria-label="Project showcase carousel"
      className="overflow-hidden border-y border-line bg-cream py-10 lg:py-14"
    >
      <div className="site-container mb-6 flex items-center justify-between">
        <p className="text-[12px] uppercase tracking-[0.14em] text-ash">Shipped across web, SaaS, UI/UX &amp; social</p>
        <a href="/work/" className="font-display text-[13px] text-ink underline underline-offset-4 hover:text-coral">
          Explore all {projects.length} builds →
        </a>
      </div>

      {/* Row 1: rotates right-to-left */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Strip items={rowA} />
        <Strip items={rowA} />
      </div>

      {/* Row 2: rotates left-to-right */}
      <div className="mt-4 flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
        <Strip items={rowB} />
        <Strip items={rowB} />
      </div>
    </section>
  );
}
