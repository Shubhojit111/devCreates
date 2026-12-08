'use client';

import { Check, X } from 'lucide-react';
import { comparisonRows } from '../data/content';
import { Reveal } from './ui/Reveal';

export function ComparisonTable() {
  return (
    <section className="border-t border-line bg-paper py-20 lg:py-28" aria-labelledby="compare-title">
      <div className="site-container">
        <Reveal>
          <p className="text-[13px] uppercase tracking-[0.14em] text-ash">Straight comparison</p>
          <h2
            id="compare-title"
            className="mt-4 max-w-[700px] font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.04em] text-ink"
          >
            What a fixed quote actually buys.
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.6] text-ash">
            We are not the cheapest quote you will receive. Here is where the money goes.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="pb-4 text-left text-[13px] text-fog">
              dev.creates compared with a template build and an in-house hire
            </caption>
            <thead>
              <tr className="border-b border-line text-[13px] uppercase tracking-[0.08em] text-ash">
                <th scope="col" className="py-4 pr-4 font-semibold text-ink">
                  What matters
                </th>
                <th scope="col" className="px-4 py-4 font-semibold text-ink">
                  dev.creates
                </th>
                <th scope="col" className="px-4 py-4 font-semibold text-ash">
                  Template shop
                </th>
                <th scope="col" className="px-4 py-4 font-semibold text-ash">
                  In-house hire
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[14px]">
              {comparisonRows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">
                    {row.feature}
                  </th>
                  <td className="px-4 py-4 font-medium text-ink">
                    <span className="inline-flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-coral" />
                      {row.devCreates.text}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-ash">
                    <span className="inline-flex items-center gap-2">
                      {row.template.ok ? (
                        <Check size={15} className="shrink-0 text-coral" />
                      ) : (
                        <X size={15} className="shrink-0 text-fog" />
                      )}
                      {row.template.text}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-ash">
                    <span className="inline-flex items-center gap-2">
                      {row.inHouse.ok ? (
                        <Check size={15} className="shrink-0 text-coral" />
                      ) : (
                        <X size={15} className="shrink-0 text-fog" />
                      )}
                      {row.inHouse.text}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <p className="mt-5 max-w-[640px] text-[13px] leading-[1.6] text-ash">
          A comparison of approaches, not a claim about any specific competitor. Every line above is something we will
          put in your quote.
        </p>
      </div>
    </section>
  );
}
