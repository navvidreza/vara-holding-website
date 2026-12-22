import {useEffect, useRef} from 'react';

export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.18) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (prefersReduced.matches || !finePointer.matches) return;

    let rafId = 0;
    let rect: DOMRect | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;

    const updateRect = () => {
      if (el) rect = el.getBoundingClientRect();
    };

    const animate = () => {
      // Lerp toward target (pull when hovering, smooth spring return to 0 when leaving)
      const lerpFactor = isHovering ? 0.22 : 0.16;
      currentX += (targetX - currentX) * lerpFactor;
      currentY += (targetY - currentY) * lerpFactor;

      if (el) {
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

      if (!isHovering && Math.abs(currentX) < 0.08 && Math.abs(currentY) < 0.08) {
        if (el) el.style.transform = '';
        currentX = 0;
        currentY = 0;
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (prefersReduced.matches) return;
      isHovering = true;
      updateRect();
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced.matches || !isHovering) return;
      if (!rect) updateRect();
      if (!rect) return;

      const offsetX = e.clientX - (rect.left + rect.width / 2);
      const offsetY = e.clientY - (rect.top + rect.height / 2);

      const maxX = 5.0;
      const maxY = 3.5;
      targetX = Math.max(-maxX, Math.min(maxX, offsetX * strength));
      targetY = Math.max(-maxY, Math.min(maxY, offsetY * strength));

      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      isHovering = false;
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    el.addEventListener('pointerenter', handlePointerEnter, {passive: true});
    el.addEventListener('pointermove', handlePointerMove, {passive: true});
    el.addEventListener('pointerleave', handlePointerLeave, {passive: true});
    window.addEventListener('resize', updateRect, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', updateRect);
      el.style.transform = '';
    };
  }, [strength]);

  return ref;
}
