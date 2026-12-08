'use client';

import { ArrowUpRight, Gauge, ListChecks, Search } from 'lucide-react';
import { patternsWeFix } from '../data/content';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

const iconMap = {
  speed: Gauge,
  flow: ListChecks,
  search: Search,
};

export function PatternWeFix() {
  return (
    <section id="pattern" className="border-t border-line bg-cream py-20 lg:py-28">
      <div className="site-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[13px] uppercase tracking-[0.14em] text-ash">The pattern we fix</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-ink">
              Most business websites look fine and quietly do <span className="text-coral">nothing.</span>
            </h2>
            <p className="mt-5 max-w-[420px] text-[15px] leading-[1.6] text-ash">
              A visitor lands, cannot tell what you sell in four seconds, cannot find a way to ask, and leaves. Three
              fixes carry most of the results.
            </p>
            <div className="mt-7">
              <Button href="/pricing/" variant="dark">
                See what a build costs
              </Button>
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-7">
            {patternsWeFix.map((item, i) => {
              const Icon = iconMap[item.icon] || ArrowUpRight;
              return (
                <Reveal key={item.title} delay={i * 0.07}>
                  <article className="group flex gap-5 rounded-2xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-ink/30 lg:p-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-cream text-coral transition-colors duration-300 group-hover:border-coral group-hover:bg-coral group-hover:text-cream">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="font-display text-[20px] leading-[1.2] tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-ash">{item.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
