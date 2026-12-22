import {useEffect, useRef} from 'react';

interface UseCardTiltOptions {
  maxTilt?: number;
  perspective?: number;
  speed?: number;
}

export function useCardTilt<T extends HTMLElement = HTMLDivElement>({
  maxTilt = 3.2,
  perspective = 900,
  speed = 0.16,
}: UseCardTiltOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (prefersReduced.matches || !finePointer.matches) return;

    let rafId = 0;
    let rect: DOMRect | null = null;
    let isHovering = false;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const updateRect = () => {
      if (el) rect = el.getBoundingClientRect();
    };

    const animate = () => {
      currentRotX += (targetRotX - currentRotX) * speed;
      currentRotY += (targetRotY - currentRotY) * speed;

      if (el) {
        el.style.transform = `perspective(${perspective}px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg)`;
      }

      if (!isHovering && Math.abs(currentRotX) < 0.05 && Math.abs(currentRotY) < 0.05) {
        if (el) {
          el.style.transform = '';
        }
        currentRotX = 0;
        currentRotY = 0;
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
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      // Update cursor position CSS variables for border/edge highlight
      el.style.setProperty('--mouse-x', `${localX.toFixed(1)}px`);
      el.style.setProperty('--mouse-y', `${localY.toFixed(1)}px`);

      // Normalized coordinates [-1, 1]
      const normX = Math.max(-1, Math.min(1, (localX / rect.width) * 2 - 1));
      const normY = Math.max(-1, Math.min(1, (localY / rect.height) * 2 - 1));

      targetRotX = -normY * maxTilt;
      targetRotY = normX * maxTilt;

      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      isHovering = false;
      targetRotX = 0;
      targetRotY = 0;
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
  }, [maxTilt, perspective, speed]);

  return ref;
}
