'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';

const EASE = [0.22, 1, 0.36, 1];

function MaskLine({ children, delay, className = '' }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.0, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const stats = [
  ['30+', 'Projects shipped'],
  ['2–3 wks', 'Avg. site launch'],
  ['90+', 'PageSpeed target'],
  ['100%', 'Code & domain yours'],
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] md:h-screen flex-col justify-end overflow-hidden bg-black pt-28 pb-12 lg:pb-16 "
    >
      {/* Clean ambient architectural backdrop — no noisy video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(247, 247, 242, 0.16) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px]  -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(234,79,83,0.45) 0%, rgba(25,50,60,0.4) 55%, transparent 100%)',
        }}
      />

      <div className="px-6 md:px-20 relative z-10 ">
        

        <h1 className="mt-7 max-w-[960px] font-display uppercase leading-[0.88] tracking-[-0.04em]">
          <MaskLine delay={0.1}>
            <span className="block text-[clamp(2.25rem,6vw,5.4rem)] text-cream">Websites &amp; SaaS</span>
          </MaskLine>
          <MaskLine delay={0.2}>
            <span className="block text-[clamp(2.25rem,6vw,5.4rem)] text-coral">
              that win customers<span className="text-cream">.</span>
            </span>
          </MaskLine>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.75, ease: EASE }}
            className="max-w-[520px] text-[16px] leading-[1.65] text-cream/75 lg:col-span-6 lg:text-[17px]"
          >
            Fast, search-ready business websites, online stores, UI/UX systems, and scalable SaaS products — shipped in
            weeks with a fixed quote and launch date in writing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.75, ease: EASE }}
            className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end"
          >
            <Button href="#book" variant="coral">
              Book a Free Discovery Call
            </Button>
            <a
              href="/work/"
              className="btn-glow-sheen inline-flex h-12 items-center gap-2 rounded-[14px] border border-cream/25 bg-cream/5 px-6 font-display text-[15px] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
            >
              See live builds <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Clean proof strip */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.75, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-cream/15 pt-8 sm:grid-cols-4"
        >
          {stats.map(([v, l]) => (
            <div key={l}>
              <dd className="font-display text-[26px] tracking-[-0.02em] text-cream lg:text-[32px]">{v}</dd>
              <dt className="mt-1 text-[12px] uppercase tracking-[0.12em] text-cream/55">{l}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
