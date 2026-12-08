'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';

// Sticky image panel: swaps through `images` as the parent segment scrolls
// or when the user clicks any demo pill below the preview.
export function StickyGallery({ images }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.35'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const i = Math.min(images.length - 1, Math.max(0, Math.floor(v * images.length)));
    setIndex((prev) => (prev === i ? prev : i));
  });

  const current = images[index] || images[0];

  return (
    <div ref={ref} className="lg:sticky lg:top-28">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-line shadow-[0_24px_60px_-30px_rgba(21,21,19,0.28)]">
        {images.map((img, i) => (
          <motion.img
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={1919}
            height={937}
            decoding="async"
            loading={i === 0 ? 'eager' : 'lazy'}
            initial={false}
            animate={{
              opacity: i === index ? 1 : 0,
              scale: i === index ? 1 : 1.04,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ))}
        <span className="absolute bottom-3.5 left-3.5 rounded-full bg-black/75 px-3.5 py-1.5 text-[12px] font-medium text-cream backdrop-blur-sm">
          {current.label}
        </span>
      </div>

      {/* Interactive demo switcher pills */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Switch demo preview">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => {
                setManualLock(true);
                setIndex(i);
              }}
              className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                i === index
                  ? 'border-ink bg-ink text-cream'
                  : 'border-line bg-paper text-ash hover:border-ink/40 hover:text-ink'
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
        <a className="text-[13px] text-ash underline underline-offset-4 hover:text-coral" href={current.href}>
          View project →
        </a>
      </div>
    </div>
  );
}
