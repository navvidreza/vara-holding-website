import {useEffect, useRef} from 'react';

export function useSubtleParallax<T extends HTMLElement = HTMLDivElement>(
  speed = 0.04,
  maxShift = 18,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;

        // Skip computation if section is well out of view
        if (rect.bottom < -100 || rect.top > vh + 100) return;

        const centerDelta = rect.top + rect.height / 2 - vh / 2;
        const rawShift = -centerDelta * speed;
        const shift = Math.max(-maxShift, Math.min(maxShift, rawShift));

        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed, maxShift]);

  return ref;
}
