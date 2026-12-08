'use client';

import { Work } from '../components/Work';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { projects } from '../data/content';

export function WorkPage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden border-b border-line bg-cream pb-12 pt-28 text-ink lg:h-screen lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(rgba(34, 39, 37, 0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="site-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[13px] uppercase tracking-[0.14em] text-ash">(03) — Selected work</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.04em] text-ink">
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)]">Work that</span>
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)] text-coral">speaks for itself.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[540px] text-[15px] leading-[1.6] text-ash lg:text-[16px]">
                  Real websites, online stores, SaaS platforms, UI/UX systems, and social media campaigns — each built
                  around measurable business outcomes.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="#work" variant="dark">
                    Browse all {projects.length} builds
                  </Button>
                  <Button href="/contact/#book" variant="coral">
                    Start a project
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-paper p-5 shadow-sm">
                <p className="text-[12px] uppercase tracking-[0.12em] text-ash">Featured highlights</p>
                <div className="mt-3 space-y-2.5">
                  {featured.map((p) => (
                    <a
                      key={p.id}
                      href={p.liveUrl || `#${p.id}`}
                      target={p.liveUrl ? '_blank' : undefined}
                      rel={p.liveUrl ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 rounded-xl border border-line bg-cream p-2.5 transition-colors hover:border-coral"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        width={96}
                        height={54}
                        className="h-12 w-20 shrink-0 rounded-lg object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[14px] text-ink">{p.name}</p>
                        <p className="truncate text-[12px] text-ash">{p.category}</p>
                      </div>
                      <span className="text-[12px] font-medium text-coral">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
            {[
              [`${projects.length}`, 'Case studies'],
              ['5', 'Service categories'],
              ['Next.js', 'Core web stack'],
              ['90+', 'PageSpeed target'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[22px] text-ink lg:text-[26px]">{v}</dd>
                <dt className="mt-0.5 text-[12px] uppercase tracking-[0.1em] text-ash">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Work showFilters />

      <section className="bg-cream py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-start gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-8">
              <Reveal>
                <p className="text-[13px] uppercase tracking-[0.14em] text-ash">Your business could be next</p>
                <h2 className="mt-4 max-w-[720px] font-display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.02] tracking-[-0.04em] text-ink">
                  Tell us what you sell. We&apos;ll map exactly how to build it.
                </h2>
                <p className="mt-4 max-w-[540px] text-[15px] leading-[1.6] text-ash">
                  One 30-min call → fixed scope, fixed price, launch date in writing. No pitch decks, no pressure.
                </p>
              </Reveal>

              <div className="grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
                {[
                  ['01 · Scope in writing', 'Exact pages, integrations, and timeline agreed before a rupee moves.'],
                  ['02 · Staging link week 1', 'Review real responsive pages on your phone, not static slide decks.'],
                  ['03 · Full ownership', 'Domain, repository, and hosting accounts sit in your name from day one.'],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-2xl border border-line bg-paper p-5">
                    <p className="font-display text-[15px] text-ink">{t}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-ash">{d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-line bg-paper p-6 lg:p-7">
                <p className="text-[12px] uppercase tracking-[0.12em] text-ash">Ready to start?</p>
                <p className="mt-2 font-display text-[20px] leading-[1.2] text-ink">
                  Pick a starting package or book your discovery call.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Button href="/pricing/" variant="outline-dark" className="w-full">
                    See pricing
                  </Button>
                  <Button href="/contact/#book" variant="dark" className="w-full">
                    Start a project
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
