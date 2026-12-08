'use client';

import { Check, KeyRound, Search, ShieldCheck, Terminal } from 'lucide-react';
import { whatYouGetCards } from '../data/content';
import { Reveal } from './ui/Reveal';

const iconMap = {
  terminal: Terminal,
  check: Check,
  key: KeyRound,
  shield: ShieldCheck,
  search: Search,
};

// Intentional palette variety across the 5 bento cards without leaving the brand theme
const cardStyles = [
  {
    card: 'border-line bg-white text-ink hover:border-coral/60',
    icon: 'border-coral/20 bg-coral/10 text-coral',
    desc: 'text-ash',
  },
  {
    card: 'border-slate bg-slate text-cream hover:border-cream/40',
    icon: 'border-cream/20 bg-cream/10 text-cream',
    desc: 'text-cream/75',
  },
  {
    card: 'border-line bg-white text-ink hover:border-ink/40',
    icon: 'border-ink bg-ink text-cream',
    desc: 'text-ash',
  },
  {
    card: 'border-ink bg-ink text-cream hover:border-coral/60',
    icon: 'border-coral bg-coral text-cream',
    desc: 'text-cream/75',
  },
  {
    card: 'border-coral bg-coral text-cream hover:border-ink',
    icon: 'border-cream/30 bg-black/20 text-cream',
    desc: 'text-cream/90',
  },
];

export function WhatYouGet({
  eyebrow = 'Included in every build',
  title = 'What you get, whatever you pick.',
  subtitle = 'Ranking, speed and enquiries — built in from day one, never billed as extras.',
}) {
  return (
    <section id="what-you-get" className="border-t border-line bg-paper py-16 lg:py-24">
      <div className="site-container">
        <Reveal>
          <p className="text-[13px] uppercase tracking-[0.14em] text-ash">{eyebrow}</p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-[660px] font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.0] tracking-[-0.04em] text-ink">
              {title}
            </h2>
            <p className="max-w-[340px] text-[14px] leading-[1.55] text-ash lg:text-right">{subtitle}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whatYouGetCards.map((card, i) => {
            const Icon = iconMap[card.icon] || Check;
            const style = cardStyles[i % cardStyles.length];
            return (
              <Reveal
                key={card.title}
                delay={i * 0.06}
                className={card.wide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:p-8 ${style.card}`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.icon}`}>
                    <Icon size={18} />
                  </span>
                  <div className="mt-7">
                    <h3 className="font-display text-[21px] leading-[1.15] tracking-[-0.02em]">{card.title}</h3>
                    <p className={`mt-2.5 max-w-[540px] text-[14px] leading-[1.6] ${style.desc}`}>{card.desc}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
