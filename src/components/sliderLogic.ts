// Pure slider navigation logic (kept separate so it can be unit-tested).

export function nextIndex(current: number, count: number): number {
  if (count <= 0) return 0;
  return (current + 1) % count;
}

export function prevIndex(current: number, count: number): number {
  if (count <= 0) return 0;
  return (current - 1 + count) % count;
}

export function goToIndex(target: number, count: number): number {
  if (count <= 0) return 0;
  return ((target % count) + count) % count;
}

/**
 * Decide swipe direction from horizontal delta (endX - startX).
 * In RTL, swiping left (negative delta) moves to the next slide and
 * swiping right moves to the previous one, matching the visual flow.
 * Returns 1 for next, -1 for previous, 0 for "not a swipe".
 */
export function swipeDirection(deltaX: number, threshold = 42): 1 | -1 | 0 {
  if (deltaX <= -threshold) return 1;
  if (deltaX >= threshold) return -1;
  return 0;
}

export function shouldAutoAdvance(opts: {
  count: number;
  paused: boolean;
  reducedMotion: boolean;
  inViewport: boolean;
  documentHidden: boolean;
}): boolean {
  return (
    opts.count > 1 &&
    !opts.paused &&
    !opts.reducedMotion &&
    opts.inViewport &&
    !opts.documentHidden
  );
}
