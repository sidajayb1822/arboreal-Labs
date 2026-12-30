'use client';
import { useEffect } from 'react';

// The original animation scripts. They are decoration only, so they wait until the page has loaded and
// never compete with the first paint. Files load in order; the ones with a selector load only on pages that contain it.
const FILES: [file: string, onlyIf?: string][] = [
  ['vendor/gsap/gsap.min.js'], ['vendor/gsap/ScrollTrigger.min.js'], ['js/script.js'],
  ['js/one-system.js', '.one-system'], ['js/portfolio.js', '.pf-card, .pf-desk'],
  ['js/blog.js', '[data-blog-filter], .blog-article'], ['js/mascot.js', 'html:not([data-ad]) footer, [data-sprout-lost]'], // Sprout: every page, except for visitors who came from an ad
];

export function LegacyScripts() {
  useEffect(() => {
    if (document.documentElement.dataset.legacy) return;
    document.documentElement.dataset.legacy = '1';
    const load = () => FILES.forEach(([file, onlyIf]) => {
      if (onlyIf && !document.querySelector(onlyIf)) return;
      const s = document.createElement('script');
      s.src = `/assets/${file}`;
      s.async = false; // keep execution order
      document.body.appendChild(s);
    });
    const afterLoad = (fn: () => void) => (document.readyState === 'complete' ? fn() : window.addEventListener('load', fn, { once: true }));

    if (window.matchMedia('(min-width: 900px)').matches) {
      afterLoad(() => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300)));
      return;
    }
    // Phones: the first touch or scroll, or 3 seconds after load, whichever comes first.
    const events = ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, start));
      load();
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true }));
    afterLoad(() => setTimeout(start, 3000));
  }, []);
  return null;
}
