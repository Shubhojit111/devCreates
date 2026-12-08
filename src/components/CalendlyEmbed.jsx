'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '../data/content';

let calendlyScriptPromise = null;

function loadCalendlyScript() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.Calendly) return Promise.resolve();
  if (calendlyScriptPromise) return calendlyScriptPromise;

  calendlyScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-calendly-widget="true"]');
    if (existing) {
      existing.addEventListener('load', resolve, { once: true });
      existing.addEventListener('error', reject, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.dataset.calendlyWidget = 'true';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  return calendlyScriptPromise;
}

export function CalendlyEmbed({ baseUrl, selectedServiceId }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [scheduled, setScheduled] = useState(false);

  const selectedService = services.find((s) => s.id === selectedServiceId);

  useEffect(() => {
    if (!baseUrl) return;
    let active = true;
    setStatus('loading');

    loadCalendlyScript()
      .then(() => {
        if (!active || !containerRef.current || !window.Calendly) return;
        containerRef.current.innerHTML = '';

        const url = new URL(baseUrl);
        url.searchParams.set('hide_gdpr_banner', '1');
        url.searchParams.set('background_color', 'f7f7f2');
        url.searchParams.set('text_color', '222725');
        url.searchParams.set('primary_color', 'ea4f53');

        window.Calendly.initInlineWidget({
          url: url.toString(),
          parentElement: containerRef.current,
          utm: selectedService
            ? {
                utmSource: 'devcreates_website',
                utmContent: selectedService.title,
              }
            : { utmSource: 'devcreates_website' },
        });
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [baseUrl, selectedService]);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== 'https://calendly.com') return;
      if (event.data?.event === 'calendly.event_scheduled') {
        setScheduled(true);
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'calendly_event_scheduled', {
            service_category: selectedService?.title || 'General Discovery Call',
          });
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [selectedService]);

  if (status === 'error') {
    return (
      <div className="rounded-[14px] border border-cream/20 bg-cream p-8 text-center text-ink">
        <p className="font-display text-[18px]">Unable to load the scheduling widget right now.</p>
        <p className="mt-2 text-[14px] text-ash">You can open the booking page directly in a new tab.</p>
        <a
          href={baseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center rounded-[14px] bg-ink px-6 py-3 font-display text-[15px] text-cream transition-colors hover:bg-coral"
        >
          Open Calendly
        </a>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[14px] border border-cream/15 bg-cream text-ink">
      {selectedService && (
        <div className="flex items-center justify-between border-b border-line px-6 py-3 text-[13px] text-ash">
          <span>
            Selected topic: <strong className="font-medium text-ink">{selectedService.title}</strong>
          </span>
          {scheduled && <span className="font-medium text-coral">Call scheduled</span>}
        </div>
      )}
      {status === 'loading' && (
        <div className="flex min-h-[560px] items-center justify-center p-8 text-[14px] text-ash" role="status">
          Loading available call slots…
        </div>
      )}
      <div
        ref={containerRef}
        className="w-full"
        style={{ minWidth: '280px', height: status === 'loading' ? '0px' : '660px' }}
      />
    </div>
  );
}
