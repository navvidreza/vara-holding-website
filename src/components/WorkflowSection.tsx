import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {COLLABORATION_STEPS} from '../data/varaContent';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

type DetailSegment = {
  text: string;
  ltr?: boolean;
};

function renderSegments(segments: DetailSegment[]) {
  return segments.map((seg, idx) =>
    seg.ltr ? (
      <span
        key={idx}
        dir="ltr"
        className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
      >
        {seg.text}
      </span>
    ) : (
      <span key={idx}>{seg.text}</span>
    ),
  );
}

export default function WorkflowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStep = COLLABORATION_STEPS[activeIdx];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-linked horizontal/vertical progress track + calm scroll-driven step highlight
  useEffect(() => {
    if (prefersReduced) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = trackWrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.78;
      const endY = vh * 0.28;
      const totalTravel = Math.max(1, startY - endY + rect.height * 0.55);
      const raw = (startY - rect.top) / totalTravel;
      const clamped = Math.min(1, Math.max(0, raw));

      setScrollProgress(clamped);

      if (!userLocked && clamped > 0.02) {
        const autoIdx = Math.min(
          COLLABORATION_STEPS.length - 1,
          Math.floor(clamped * COLLABORATION_STEPS.length),
        );
        setActiveIdx(autoIdx);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReduced, userLocked]);

  const handleSelectStep = (idx: number) => {
    setUserLocked(true);
    setActiveIdx(idx);
  };

  // RTL-aware keyboard navigation across 5 steps
  const handleStepKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % COLLABORATION_STEPS.length;
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + COLLABORATION_STEPS.length) % COLLABORATION_STEPS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = COLLABORATION_STEPS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectStep(nextIdx);
      stepRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="workflow"
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        {/* Section Header */}
        <Reveal className="px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
          <p className="section-kicker">۰۴ · مسیر همکاری</p>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <WordReveal
              as="h2"
              text="از بررسی نیاز تا راه‌اندازی در محل"
              className="max-w-2xl font-display text-[clamp(1.65rem,3.4vw,2.6rem)] font-bold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="max-w-[44ch] text-[15px] leading-[1.9] text-[var(--text-secondary)] sm:text-base">
              پنج مرحله مشخص برای اجرای پروژه‌های برق و اتوماسیون صنعتی؛ روی هر گام کلیک کنید
              تا جزئیات اجرایی آن نمایش داده شود.
            </p>
          </div>
        </Reveal>

        {/* Scroll-Tracked Interactive 5-Step Workflow */}
        <div
          ref={trackWrapperRef}
          className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-section)]/45"
        >
          {/* Desktop Scroll-Linked Horizontal Progress Rail (RTL: fills right-to-left) */}
          <div
            aria-hidden="true"
            className="hidden lg:block relative mx-14 pt-10"
          >
            <div className="relative h-px w-full bg-[var(--border-hairline)]">
              <div
                className="h-full w-full origin-right bg-[var(--blue-primary)] transition-transform duration-150 ease-out motion-reduce:transition-none"
                style={{
                  transform: `scaleX(${prefersReduced ? 1 : scrollProgress.toFixed(4)})`,
                }}
              />
            </div>
          </div>

          {/* Mobile/Tablet Vertical Scroll Progress Rail (RTL right edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 right-5 w-px bg-[var(--border-hairline)] sm:right-10 lg:hidden"
          >
            <div
              className="h-full w-full origin-top bg-[var(--blue-primary)] transition-transform duration-150 ease-out motion-reduce:transition-none"
              style={{
                transform: `scaleY(${prefersReduced ? 1 : scrollProgress.toFixed(4)})`,
              }}
            />
          </div>

          {/* 5 Steps Grid (1-col vertical on mobile, 5-col horizontal on desktop) */}
          <div
            role="tablist"
            aria-label="گام‌های مسیر همکاری"
            className="grid grid-cols-1 gap-px bg-[var(--border-hairline)] lg:mt-6 lg:grid-cols-5 lg:border-t lg:border-[var(--border-hairline)]"
          >
            {COLLABORATION_STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              const nodeThreshold = idx / COLLABORATION_STEPS.length;
              const isPassedByScroll = !prefersReduced && scrollProgress >= nodeThreshold + 0.04;
              const isLit = isActive || isPassedByScroll;

              return (
                <Reveal
                  key={step.id}
                  delayMs={idx * 65}
                  className="bg-[var(--bg-canvas)]"
                >
                  <div
                    className={`relative h-full transition-colors duration-200 ${
                      isActive
                        ? 'bg-[var(--bg-card)]'
                        : 'bg-[var(--bg-canvas)] hover:bg-[var(--bg-card)]/70'
                    }`}
                  >
                    {/* Desktop top active hairline */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute inset-x-0 top-0 h-[2px] origin-right bg-[var(--blue-primary)] transition-transform duration-200 motion-reduce:transition-none ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />

                    {/* Mobile scroll rail node dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 right-[16px] z-10 h-2 w-2 rounded-full border transition-colors duration-200 sm:right-[36px] lg:hidden ${
                        isActive
                          ? 'border-[var(--blue-link)] bg-[var(--blue-link)]'
                          : isLit
                            ? 'border-[var(--blue-primary)] bg-[var(--bg-canvas)]'
                            : 'border-[var(--border-card-hover)] bg-[var(--bg-canvas)]'
                      }`}
                    />

                    <button
                      ref={(el) => {
                        stepRefs.current[idx] = el;
                      }}
                      id={`workflow-tab-${step.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="workflow-detail-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleSelectStep(idx)}
                      onKeyDown={(e) => handleStepKeyDown(e, idx)}
                      className="flex w-full cursor-pointer flex-col justify-start pr-11 pl-5 py-6 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:pr-16 sm:pl-10 sm:py-7 lg:h-full lg:px-6 lg:py-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-xs font-semibold tabular-nums transition-colors duration-200 sm:text-sm ${
                              isActive
                                ? 'text-[var(--blue-link)]'
                                : isLit
                                  ? 'text-[var(--blue-link)]/80'
                                  : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {step.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`hidden lg:inline-block h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                              isActive
                                ? 'bg-[var(--blue-link)]'
                                : isLit
                                  ? 'bg-[var(--blue-primary)]'
                                  : 'bg-[var(--border-card-hover)]'
                            }`}
                          />
                        </div>

                        <h3
                          className={`mt-3 font-display text-base font-bold leading-snug transition-colors duration-200 sm:text-lg ${
                            isActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {step.title}
                        </h3>

                        <p className="mt-2.5 text-xs leading-[1.85] text-[var(--text-secondary)] sm:text-[13px]">
                          {step.summary}
                        </p>
                      </div>
                    </button>

                    {/* Mobile inline highlighted detail expansion right below the trigger button */}
                    <div
                      aria-hidden={!isActive}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden ${
                        isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pr-11 pl-5 pb-6 sm:pr-16 sm:pl-10 sm:pb-7">
                          <p className="border-t border-[var(--border-hairline)] pt-3 text-xs leading-[1.9] text-[var(--text-primary)]/90 sm:text-sm">
                            {renderSegments(step.details)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Desktop Dedicated Highlighted Detail Strip */}
          <div
            id="workflow-detail-panel"
            role="tabpanel"
            aria-labelledby={`workflow-tab-${activeStep.id}`}
            aria-live="polite"
            className="hidden lg:block border-t border-[var(--border-hairline)] bg-[var(--bg-stage)]/85 px-14 py-9"
          >
            <div
              key={activeStep.id}
              className="preview-fade-in grid min-h-[76px] grid-cols-12 items-center gap-8"
            >
              <div className="col-span-5 flex items-baseline gap-4">
                <span className="font-display text-xl font-bold tabular-nums text-[var(--blue-link)]">
                  {activeStep.index}
                </span>
                <span aria-hidden="true" className="text-[var(--border-card-hover)]">
                  —
                </span>
                <span className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {activeStep.title}
                </span>
              </div>

              <div className="col-span-7 border-r border-[var(--border-hairline)] pr-8">
                <p className="max-w-[60ch] text-sm leading-[1.95] text-[var(--text-primary)]/90">
                  {renderSegments(activeStep.details)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
