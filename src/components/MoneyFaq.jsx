'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { moneyFaqs } from '../data/content';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

const EASE = [0.22, 1, 0.36, 1];

export function MoneyFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="border-t border-line bg-cream py-16 lg:py-24" aria-labelledby="money-faq-title">
      <div className="site-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal delay={0.06}>
              <div className="border-b border-line">
                {moneyFaqs.map((f, i) => (
                  <div key={f.q} className="border-t border-line">
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={open === i}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-display text-[17px] tracking-[-0.01em] text-ink lg:text-[18px]">
                        {f.q}
                      </span>
                      <Plus
                        size={18}
                        className={`shrink-0 text-slate transition-transform duration-300 ${
                          open === i ? 'rotate-45' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open === i && (
                        <motion.div
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[620px] pb-6 text-[15px] leading-[1.55] text-slate/[0.72]">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28 lg:text-right">
            <Reveal>
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">Money questions</p>
              <h2
                id="money-faq-title"
                className="mt-4 font-display uppercase leading-[0.88] tracking-[-0.04em] text-ink"
              >
                <span className="block text-[clamp(2.1rem,3.6vw,3.1rem)]">Answered</span>
                <span className="block text-[clamp(2.1rem,3.6vw,3.1rem)] text-coral">before you ask.</span>
              </h2>
              <p className="mt-4 text-[14px] leading-[1.6] text-ash lg:ml-auto lg:max-w-[300px]">
                Clear answers on quotes, milestone payments, scope changes, and full ownership.
              </p>
              <div className="mt-7 lg:flex lg:justify-end">
                <Button href="#book" variant="dark">
                  Ask on a free call
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
