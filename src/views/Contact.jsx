'use client';

import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { BookInFourTaps } from '../components/BookInFourTaps';
import { Faq } from '../components/Faq';

export function Contact() {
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
                <p className="text-[13px] uppercase tracking-[0.14em] text-cream/60">(04) — Get a fixed quote</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.04em]">
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)]">Tell us what</span>
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)] text-coral">you sell.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[480px] text-[15px] leading-[1.6] text-cream/75 lg:text-[16px]">
                  Website, store, UI/UX, SEO, social media or SaaS — pick a 30-min slot below. You&apos;ll leave with
                  a fixed scope, a fixed quote and a launch date.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="#book" variant="coral">
                    Book my free call
                  </Button>
                  <Button href="/pricing/" variant="outline-light">
                    See pricing first
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="lg:col-span-5">
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-6 backdrop-blur-sm">
                <p className="text-[12px] uppercase tracking-[0.14em] text-cream/55">What the 30-min call covers</p>
                <ul className="mt-4 space-y-3 text-[14px] text-cream/85">
                  <li className="border-b border-cream/10 pb-2.5">
                    <span className="mr-2 font-display text-coral">01.</span> Pages, features &amp; integrations you
                    actually need
                  </li>
                  <li className="border-b border-cream/10 pb-2.5">
                    <span className="mr-2 font-display text-coral">02.</span> Realistic launch date &amp; milestone plan
                  </li>
                  <li>
                    <span className="mr-2 font-display text-coral">03.</span> Fixed quote in writing — no pressure, no
                    pitch deck
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4">
            {[
              ['30 min', 'Free discovery call'],
              ['1 day', 'Written quote turnaround'],
              ['Zero', 'Obligation or advance'],
              ['Remote', 'Across India & beyond'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[22px] text-cream lg:text-[26px]">{v}</dd>
                <dt className="mt-0.5 text-[12px] uppercase tracking-[0.1em] text-cream/55">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-3">
            <p className="text-[13px] uppercase tracking-[0.14em] text-ash">What happens next</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-9">
            <h2 className="max-w-[900px] font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.04em] text-ink">
              One call. Fixed quote. No pressure.
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                ['1 — Pick', 'Service + a time that suits you.'],
                ['2 — Talk', 'We map scope, price & launch date live.'],
                ['3 — Launch', 'Design → build → rank in 2–8 weeks.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-line bg-paper p-5">
                  <p className="font-display text-[16px]">{t}</p>
                  <p className="mt-2 text-[14px] leading-[1.55] text-ash">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        </div>
      </section>

      <BookInFourTaps />
      <Faq />
    </>
  );
}
