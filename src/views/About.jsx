'use client';

import { ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { Marquee } from '../components/Marquee';
import { milestones, honestNumbers } from '../data/content';

const principles = [
  {
    number: '01',
    title: 'Business first, design second',
    description:
      'Every page has a job — rank, explain, convert. We design backwards from enquiries, checkouts and signups, not from dribbble shots.',
  },
  {
    number: '02',
    title: 'Built to rank & load fast',
    description:
      'Semantic HTML, meta + sitemap, 90+ PageSpeed targets and local SEO wiring. If Google cannot find it, it does not ship.',
  },
  {
    number: '03',
    title: 'Owned by you, supported by us',
    description:
      'Fixed quotes, and you own the code and domain from day one. Optional care plans keep you fast and ranking — staying is never a lock-in.',
  },
];

export function About() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-black pb-12 pt-28 text-cream lg:h-screen lg:pb-14">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/hero-poster.png')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/35" aria-hidden="true" />
        <div className="site-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[13px] uppercase tracking-[0.14em] text-cream/70">(01) — About dev.creates</p>
              </Reveal>
              <Reveal delay={0.07}>
                <h1 className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.04em]">
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)]">A web agency</span>
                  <span className="block text-[clamp(2.2rem,6vw,5.25rem)] text-coral">for businesses.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[540px] text-[15px] leading-[1.6] text-cream/80 lg:text-[16px]">
                  dev.creates designs, builds and grows business websites, e-commerce &amp; booking systems, UI/UX
                  design systems, SEO, and SaaS products — fixed quotes, launch dates in writing.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="/contact/#book" variant="coral">
                    Book a Free Call
                  </Button>
                  <Button href="/work/" variant="outline-light">
                    See our live work
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="lg:col-span-5">
              <div className="rounded-2xl border border-cream/15 bg-black/60 p-6 backdrop-blur-md">
                <p className="text-[12px] uppercase tracking-[0.14em] text-cream/55">How we operate</p>
                <ul className="mt-4 space-y-3 text-[14px] text-cream/85">
                  <li className="border-b border-cream/10 pb-2.5">
                    <strong className="font-display text-cream">Based in Kolkata, India</strong> — working remotely with
                    businesses across India.
                  </li>
                  <li className="border-b border-cream/10 pb-2.5">
                    <strong className="font-display text-cream">Custom Next.js &amp; Node</strong> — no bloated themes
                    or page builders.
                  </li>
                  <li>
                    <strong className="font-display text-cream">Direct builder access</strong> — talk straight to the
                    person shipping your site.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4">
            {honestNumbers.map((item) => (
              <div key={item.label}>
                <dd className="font-display text-[22px] text-cream lg:text-[26px]">{item.value}</dd>
                <dt className="mt-0.5 text-[12px] uppercase tracking-[0.1em] text-cream/55">{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why we exist — pinned left column + glowing buttons */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">Why we exist</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                Most business websites don&apos;t sell. Ours are built to.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-ash">
                We combine custom Next.js engineering, conversion-focused UI/UX, and technical SEO so your site works
                like a 24/7 salesperson.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact/#book" variant="dark">
                  Book a free call
                </Button>
                <Button href="/work/" variant="outline-dark">
                  See live work
                </Button>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-2xl border border-line bg-paper p-7">
                <h3 className="font-display text-[20px] text-ink">Three jobs every business site must do</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate/[0.78]">
                  A business site has three jobs: show up on Google when nearby buyers search, explain the offer in 10
                  seconds, and make enquiring effortless on a phone. Stores add a fourth — checkout without friction.
                  SaaS adds auth, dashboards and billing that just work.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-7">
                <h3 className="font-display text-[20px] text-ink">Full-stack + growth under one roof</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate/[0.78]">
                  That&apos;s what we do at dev.creates: Next.js websites, stores, SaaS, UI/UX design, Advanced SEO
                  (including AEO &amp; GEO), and monthly Social Media Management — with WhatsApp/call enquiry flows,
                  payments, and analytics wired in from day one.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-7">
                <h3 className="font-display text-[20px] text-ink">No bloat, no lock-in</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate/[0.78]">
                  We don&apos;t hand you a slow page-builder theme packed with 30 plugins. You get clean, hand-written
                  code, a fixed quote before we start, and 100% ownership of your domain and repository.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate py-16 text-cream lg:py-24">
        <div className="site-container">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.14em] text-cream/55">How we work</p>
            <h2 className="mt-4 font-display uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(2.2rem,4.8vw,4.2rem)]">
              Fixed scope.
              <br />
              <span className="text-coral">Fixed price. Launch date.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 border-t border-cream/20 pt-8 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-cream/15 bg-black/20 p-6">
                  <span className="font-display text-[14px] text-coral">({item.number})</span>
                  <h3 className="mt-4 font-display text-[23px] leading-[1.15] tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-cream/70">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* Milestones — pinned left heading while timeline scrolls */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">The road here</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02] tracking-[-0.04em] text-ink">
                Milestones, not promises.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.6] text-ash">
                Every capability we offer today was proven on real client builds first.
              </p>
            </div>
            <div className="lg:col-span-8">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.06}>
                  <article className="grid gap-3 border-t border-line py-7 sm:grid-cols-12 sm:gap-6">
                    <span className="font-display text-[22px] text-coral sm:col-span-2">{m.year}</span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-[20px] tracking-[-0.02em] text-ink">{m.title}</h3>
                      <p className="mt-2 max-w-[560px] text-[14px] leading-[1.6] text-ash">{m.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
              <div className="border-t border-line" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16 lg:py-24" aria-labelledby="numbers-title">
        <div className="site-container">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.14em] text-ash">The honest dashboard</p>
            <h2
              id="numbers-title"
              className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02] tracking-[-0.04em] text-ink"
            >
              Numbers we can stand behind.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="mt-8 grid grid-cols-2 border-y border-line lg:grid-cols-4">
              {honestNumbers.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-7 ${
                    idx % 2 !== 0 ? 'border-l border-line pl-6' : 'pr-6'
                  } ${idx >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${
                    idx > 0 ? 'lg:border-l lg:border-line lg:px-6' : 'lg:pr-6'
                  }`}
                >
                  <dd className="font-display text-[30px] tracking-[-0.02em] text-ink lg:text-[36px]">
                    {item.value}
                  </dd>
                  <dt className="mt-1.5 text-[14px] text-ash">{item.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] text-ash">
              No invented client counts, no borrowed awards. If a number here is not one we can show you, it does not
              belong on the page.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="site-container">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <p className="text-[13px] uppercase tracking-[0.14em] text-ash">The next step</p>
              <h2 className="mt-4 max-w-[700px] font-display text-[clamp(2rem,4.2vw,3.8rem)] leading-[1.02] tracking-[-0.04em] text-ink">
                Get a fixed quote for your site or SaaS idea.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Button href="/contact/" variant="dark">
                Let&apos;s talk
              </Button>
            </Reveal>
          </div>
          <a
            href="/work/"
            className="mt-10 flex items-center justify-between border-t border-line py-5 font-display text-[16px] text-ink hover:text-coral"
          >
            See our live work <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
