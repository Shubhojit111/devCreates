'use client';

import { useState } from 'react';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { PatternWeFix } from '../components/PatternWeFix';
import { WhatYouGet } from '../components/WhatYouGet';
import { TaglineReveal } from '../components/TaglineReveal';
import { ProjectCarouselBanner } from '../components/ProjectCarouselBanner';
import { Work } from '../components/Work';
import { Process } from '../components/Process';
import { PricingTeaser } from '../components/PricingTeaser';
import { WhyUs } from '../components/WhyUs';
import { BookInFourTaps } from '../components/BookInFourTaps';
import { CareCta } from '../components/CareCta';
import { Faq } from '../components/Faq';

export function Home() {
  const [prefill, setPrefill] = useState(null);

  const handleServiceSelect = (id) => {
    setPrefill(id);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero />
      <Marquee />
      <PatternWeFix />
      <WhatYouGet
        eyebrow="What you get"
        title="Built for the three things that pay you back."
        subtitle="Ranking, speed and enquiries. Everything else is decoration."
      />
      <TaglineReveal />
      <ProjectCarouselBanner />
      <Work limit={4} />
      <Process />
      <PricingTeaser onSelectService={handleServiceSelect} />
      <WhyUs />
      <BookInFourTaps prefillService={prefill} />
      <CareCta />
      <Faq />
    </>
  );
}
