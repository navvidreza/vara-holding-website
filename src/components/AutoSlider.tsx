import {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {goToIndex, nextIndex, prevIndex, shouldAutoAdvance, swipeDirection} from './sliderLogic';

export interface SliderSlide {
  image: string;
  alt: string;
  tag: string;
  title: string;
  text: string;
  points?: string[];
  /** Numbered step-by-step educational instructions shown on the slide. */
  steps?: string[];
}

interface AutoSliderProps {
  id: string;
  ariaLabel: string;
  slides: SliderSlide[];
  /** Auto-advance interval in ms (default 5000). */
  intervalMs?: number;
  /** Accent gradient classes for the fallback panel per slide index. */
  fallbackClassName?: string;
  /**
   * overlay: caption over the image on sm+ (company/app sliders).
   * guide: image on top, caption below at every size (VIP tutorials,
   * where the image itself carries step labels that must stay visible).
   */
  variant?: 'overlay' | 'guide';
}

const FALLBACK_GRADIENTS = [
  'from-[#1B2A44] via-[#16202F] to-[#10151D]',
  'from-[#14303A] via-[#152330] to-[#10151D]',
  'from-[#232B4A] via-[#182233] to-[#10151D]',
  'from-[#2A2438] via-[#1A2233] to-[#10151D]',
];

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const faNum = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

export default function AutoSlider({
  id,
  ariaLabel,
  slides,
  intervalMs = 5000,
  fallbackClassName = '',
  variant = 'overlay',
}: AutoSliderProps) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [documentHidden, setDocumentHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [cycle, setCycle] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const paused = hoverPaused || touchPaused || focusPaused || userPaused;
  const autoPlaying = shouldAutoAdvance({
    count,
    paused,
    reducedMotion,
    inViewport,
    documentHidden,
  });

  const goNext = useCallback(() => {
    setIndex((i) => nextIndex(i, count));
    setCycle((c) => c + 1);
  }, [count]);

  const goPrev = useCallback(() => {
    setIndex((i) => prevIndex(i, count));
    setCycle((c) => c + 1);
  }, [count]);

  const goTo = useCallback(
    (target: number) => {
      setIndex(goToIndex(target, count));
      setCycle((c) => c + 1);
    },
    [count],
  );

  // Auto-advance: one slide stays ~intervalMs, then the next one comes in.
  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setTimeout(goNext, intervalMs);
    return () => window.clearTimeout(timer);
  }, [autoPlaying, index, cycle, intervalMs, goNext]);

  // Pause when the tab is hidden or the slider is off-screen.
  useEffect(() => {
    const onVisibility = () => setDocumentHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInViewport(entries.some((e) => e.isIntersecting)),
      {threshold: 0.25},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    setTouchPaused(false);
    const startX = touchStartX.current;
    const startY = touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (startX === null || startY === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    // Ignore mostly-vertical gestures (page scroll).
    if (Math.abs(endY - startY) > Math.abs(endX - startX)) return;
    const dir = swipeDirection(endX - startX);
    if (dir === 1) goNext();
    else if (dir === -1) goPrev();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    // RTL: ArrowLeft = next, ArrowRight = previous.
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goPrev();
    }
  };

  if (count === 0) return null;
  const active = slides[index];
  const guide = variant === 'guide';

  return (
    <div
      ref={rootRef}
      id={id}
      role="region"
      aria-roledescription="اسلایدر"
      aria-label={ariaLabel}
      className="group/slider relative mx-auto w-full max-w-5xl"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setFocusPaused(true)}
      onBlur={() => setFocusPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => setTouchPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="relative overflow-hidden rounded-2xl border sm:rounded-3xl border-[#2B3644] bg-[#10151D] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
        {/*
          Slides. Mobile: grid stack (height = tallest slide, no jump),
          image fully visible 16/9 on top, caption in normal flow below it
          so title/text/steps are never clipped. sm+: fixed-aspect overlay.
        */}
        <div className={guide ? "relative grid w-full" : "relative grid w-full sm:block sm:aspect-[16/10] lg:aspect-[16/8]"}>
          {slides.map((slide, i) => {
            const isActive = i === index;
            const imageFailed = failedImages[slide.image];
            return (
              <article
                key={slide.image + slide.title}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-700 ease-out motion-reduce:transition-none ${guide ? '' : 'sm:absolute sm:inset-0 sm:block'} ${
                  isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                }`}
              >
                {/* Media: full 16/9 image on mobile, full-bleed backdrop on sm+ */}
                <div className={`relative aspect-video w-full shrink-0 overflow-hidden bg-[#10151D] ${guide ? '' : 'sm:absolute sm:inset-0 sm:aspect-auto sm:h-full'}`}>
                  {/* Gradient fallback (shown until the Gemini image is dropped in) */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-br ${FALLBACK_GRADIENTS[i % FALLBACK_GRADIENTS.length]} ${fallbackClassName}`}
                  >
                    <div className="blueprint-grid absolute inset-0 opacity-60" />
                    <span className="absolute top-5 left-6 font-display text-6xl font-bold text-white/10 sm:text-7xl">
                      {faNum(i + 1)}
                    </span>
                  </div>

                  {!imageFailed && (
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [slide.image]: true}))
                      }
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out motion-reduce:transition-none ${
                        isActive && !guide ? 'sm:scale-105' : 'scale-100'
                      }`}
                    />
                  )}

                  {/* Readability scrim (overlay caption on sm+; light edge fade on mobile) */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-t from-[#0E141E]/70 via-transparent to-transparent ${guide ? '' : 'sm:from-[#0B0F16]/95 sm:via-[#0B0F16]/45'}`}
                  />
                </div>

                {/* Caption: below the image on mobile, overlay on sm+ */}
                <div className={`relative flex-1 bg-[#0E141E] p-4 text-right sm:p-8 ${guide ? 'sm:py-6' : 'sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:pb-20'}`}>
                  <span className="inline-flex items-center rounded-full border border-[#7FB2F0]/40 bg-[#131922]/70 px-3 py-1 text-[11px] font-semibold text-[#A9C8F5] backdrop-blur-sm">
                    {slide.tag}
                  </span>
                  <h3 className="mt-2.5 font-display text-[21px] font-bold leading-snug text-white sm:mt-3 sm:text-4xl">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-[13.5px] leading-7 text-[#C6D2E0] sm:mt-2 sm:text-base sm:leading-8">
                    {slide.text}
                  </p>
                  {slide.steps && slide.steps.length > 0 && (
                    <ol className="mt-4 grid max-w-[68ch] gap-2 rounded-2xl border border-white/12 bg-[#0B0F16]/55 p-3 backdrop-blur-md sm:grid-cols-2 sm:p-4">
                      {slide.steps.map((step, stepIdx) => (
                        <li key={step} className="flex items-start gap-2.5 text-[12px] leading-6 text-[#E3ECF7] sm:text-[13px] sm:leading-7">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2E7CF6] font-display text-[11px] font-bold tabular-nums text-white">
                            {faNum(stepIdx + 1)}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {slide.points && slide.points.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {slide.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#DCE6F2] backdrop-blur-sm sm:text-xs"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}

          {/* Counter */}
          <div
            aria-hidden="true"
            className="absolute top-4 right-4 z-20 rounded-full border border-white/15 bg-[#0B0F16]/60 px-3 py-1 font-display text-xs font-semibold tabular-nums text-white/90 backdrop-blur-sm"
          >
            {faNum(index + 1)} / {faNum(count)}
          </div>

          {/*
            Prev / Next (RTL: next points left). Bare chevrons only —
            no disc/halo/backdrop behind them (Matin's request); a soft
            drop-shadow on the glyph itself keeps it legible on photos.
            Mobile: vertically centered on the 16/9 image area.
          */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`اسلاید قبلی ${ariaLabel}`}
            className={`absolute right-0.5 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-transparent text-white transition hover:scale-110 hover:text-[#A9C8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FB2F0] ${guide ? 'top-[calc((100vw-2.5rem)*0.28125)] sm:top-[min(calc((100vw-5rem)*0.28125),16.9rem)] sm:right-2' : 'top-[calc((100vw-2.5rem)*0.28125)] sm:top-1/2 sm:right-3'}`}
          >
            <ChevronRight
              className="h-8 w-8 [filter:drop-shadow(0_1px_5px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(0,0,0,0.65))]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`اسلاید بعدی ${ariaLabel}`}
            className={`absolute left-0.5 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-transparent text-white transition hover:scale-110 hover:text-[#A9C8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FB2F0] ${guide ? 'top-[calc((100vw-2.5rem)*0.28125)] sm:top-[min(calc((100vw-5rem)*0.28125),16.9rem)] sm:left-2' : 'top-[calc((100vw-2.5rem)*0.28125)] sm:top-1/2 sm:left-3'}`}
          >
            <ChevronLeft
              className="h-8 w-8 [filter:drop-shadow(0_1px_5px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(0,0,0,0.65))]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Controls bar: dots + pause/play + progress */}
        <div className={`relative z-20 flex items-center justify-between gap-4 border-t border-white/8 bg-[#0E141E] px-4 py-3 sm:px-8 ${guide ? '' : 'sm:absolute sm:inset-x-0 sm:bottom-0 sm:border-t-0 sm:bg-transparent sm:pb-5 sm:pt-0'}`}>
          <div className="flex items-center gap-2" role="tablist" aria-label={`انتخاب اسلاید ${ariaLabel}`}>
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`اسلاید ${faNum(i + 1)}: ${slide.title}`}
                onClick={() => goTo(i)}
                className={`h-3 rounded-full transition-all duration-300 sm:h-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FB2F0] ${
                  i === index ? 'w-9 bg-[#7FB2F0]' : 'w-3 bg-white/35 hover:bg-white/60 sm:w-2.5'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? `ادامه پخش خودکار ${ariaLabel}` : `توقف پخش خودکار ${ariaLabel}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B0F16]/55 text-white backdrop-blur-sm transition hover:bg-[#1E2733]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FB2F0]"
          >
            {userPaused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Auto-advance progress */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10">
          {autoPlaying && (
            <div
              key={`${index}-${cycle}`}
              className="slider-progress h-full origin-right bg-[#7FB2F0]"
              style={{animationDuration: `${intervalMs}ms`}}
            />
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        اسلاید {faNum(index + 1)} از {faNum(count)}: {active.title}
      </p>
    </div>
  );
}
