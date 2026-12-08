'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STATEMENT =
  'A website is not a brochure. It is the only salesperson that shows up for every person who searches for you at eleven at night.';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}
    </motion.span>
  );
}

export function TaglineReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = STATEMENT.split(' ');

  return (
    <section ref={ref} className="border-t border-line bg-cream py-20 lg:py-28" aria-labelledby="tagline-title">
      <div className="site-container">
        <div className="mx-auto max-w-[920px] text-center">
          <h2
            id="tagline-title"
            className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.18] tracking-[-0.03em] text-ink"
          >
            {words.map((word, i) => {
              const start = i / words.length;
              const end = Math.min(1, start + 1.5 / words.length);
              return (
                <span key={`${word}-${i}`}>
                  <Word progress={scrollYProgress} range={[start, end]}>
                    {word}
                  </Word>{' '}
                </span>
              );
            })}
          </h2>
          <p className="mt-6 text-[14px] tracking-[0.02em] text-ash">
            That is the whole brief behind every build.
          </p>
        </div>
      </div>
    </section>
  );
}
