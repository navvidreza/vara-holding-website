import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {VARA_LETTERS} from '../data/varaContent';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

function renderDescriptionWithLtrTerms(text: string) {
  const parts = text.split(/(PLC)/g);
  return parts.map((part, idx) =>
    part === 'PLC' ? (
      <span
        key={idx}
        dir="ltr"
        className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
      >
        PLC
      </span>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export default function AboutAndVaraSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const varaSectionRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeLetter = VARA_LETTERS[activeIdx];

  const [isTabVisible, setIsTabVisible] = useState(true);

  // Track document visibility
  useEffect(() => {
    const handleVis = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVis);
    return () => document.removeEventListener('visibilitychange', handleVis);
  }, []);

  // Track prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Only auto-cycle when VARA block is in viewport and tab is visible
  useEffect(() => {
    const el = varaSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsSectionVisible(visible);
      },
      {threshold: 0.2},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Calm automatic cycle across V - A - R - A when user is not hovering/focusing
  useEffect(() => {
    if (prefersReduced || isPaused || !isSectionVisible || !isTabVisible) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % VARA_LETTERS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, isSectionVisible, isTabVisible]);

  // LTR keyboard navigation across V - A - R - A buttons
  const handleLetterKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % VARA_LETTERS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + VARA_LETTERS.length) % VARA_LETTERS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = VARA_LETTERS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIdx(nextIdx);
      letterRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="about"
      className="surface-band-subtle relative scroll-mt-20 overflow-hidden border-b border-[var(--border-hairline)]"
    >
      <div className="relative mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        {/* 01 · Architectural Company Introduction */}
        <div className="px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="section-kicker">۰۱ · معرفی شرکت</p>
              <WordReveal
                as="h2"
                text="سیستم کنترلی که درست طراحی شود، تمیز ساخته شود و مطمئن کار کند."
                className="mt-4 font-display text-[clamp(1.85rem,4vw,3.1rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]"
              />
              <div
                aria-hidden="true"
                className="intro-accent-line mt-7 h-[2px] w-20 bg-[var(--blue-link)]"
              />
            </Reveal>

            <div className="flex flex-col justify-end lg:col-span-5">
              <Reveal delayMs={100}>
                <p className="max-w-[54ch] text-base leading-[1.95] text-[var(--text-secondary)] sm:text-[17px]">
                  هلدینگ وارا در حوزه برق و اتوماسیون صنعتی فعالیت می‌کند؛ از طراحی و ساخت
                  تابلوهای برق قدرت و فرمان تا برنامه‌نویسی{' '}
                  <span
                    dir="ltr"
                    className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
                  >
                    PLC
                  </span>{' '}
                  و راه‌اندازی سیستم‌های کنترل صنعتی.
                </p>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.9] text-[var(--text-muted)] sm:text-base">
                  تمرکز ما بر مهندسی دقیق، اجرای استاندارد و پایداری عملکرد در شرایط کاری واقعی است.
                </p>
              </Reveal>

              <Reveal delayMs={180}>
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-xs font-medium text-[var(--text-secondary)] sm:grid sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-x-reverse sm:divide-[var(--border-hairline)] sm:text-[13px]">
                  <span className="sm:pl-3">طراحی دقیق</span>
                  <span className="sm:px-3 sm:text-center">ساخت استاندارد</span>
                  <span className="sm:pr-3 sm:text-left">راه‌اندازی مطمئن</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Interactive Big Typographic VARA Breakdown */}
        <div
          id="vara-meaning"
          ref={varaSectionRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          className="scroll-mt-20 border-t border-[var(--border-hairline)]"
        >
          <Reveal className="px-5 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:px-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">معنی چهار حرف VARA</p>
                <WordReveal
                  as="h3"
                  text="نام شرکت، در چهار محور مهندسی"
                  className="mt-3 font-display text-[clamp(1.45rem,2.9vw,2.2rem)] font-bold leading-[1.34] tracking-[-0.012em] text-[var(--text-primary)]"
                />
              </div>
              <p className="text-xs leading-6 text-[var(--text-muted)] sm:text-sm">
                روی هر حرف کلیک یا اشاره کنید تا تعریف آن نمایش داده شود
              </p>
            </div>
          </Reveal>

          {/* 4 Giant Interactive Letter Buttons in true V-A-R-A LTR order with proximity hover */}
          <Reveal delayMs={80}>
            <div
              dir="ltr"
              role="tablist"
              aria-label="حروف تشکیل‌دهنده نام VARA"
              onPointerMove={(e) => {
                if (prefersReduced) return;
                const rect = e.currentTarget.getBoundingClientRect();
                if (!rect || rect.width === 0) return;
                const ratio = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
                const targetIdx = Math.floor(ratio * VARA_LETTERS.length);
                if (targetIdx !== activeIdx) {
                  setActiveIdx(targetIdx);
                }
              }}
              className="grid grid-cols-4 gap-px border-t border-[var(--border-hairline)] bg-[var(--border-hairline)]"
            >
              {VARA_LETTERS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={`${item.letter}-${idx}`}
                    ref={(el) => {
                      letterRefs.current[idx] = el;
                    }}
                    id={`vara-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="vara-detail-panel"
                    tabIndex={isActive ? 0 : -1}
                    onPointerEnter={() => setActiveIdx(idx)}
                    onPointerMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mouse-x', `${(e.clientX - rect.left).toFixed(1)}px`);
                      e.currentTarget.style.setProperty('--mouse-y', `${(e.clientY - rect.top).toFixed(1)}px`);
                    }}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleLetterKeyDown(e, idx)}
                    className={`group relative flex flex-col justify-between overflow-hidden px-3 py-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:px-8 sm:py-10 lg:px-10 lg:py-12 ${
                      isActive
                        ? 'bg-[var(--bg-card-hover)]'
                        : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)]/70'
                    }`}
                  >
                    {/* Subtle cursor highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
                      style={{
                        background:
                          'radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight-letter) 0%, transparent 70%)',
                      }}
                    />

                    {/* Animated steel-navy top hairline indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--blue-primary)] transition-transform duration-300 motion-reduce:transition-none ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                      }`}
                    />

                    <div className="relative z-10 flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-display text-[11px] font-medium tabular-nums transition-colors duration-200 sm:text-xs ${
                          isActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                          isActive ? 'bg-[var(--blue-link)]' : 'bg-[var(--border-card-hover)]'
                        }`}
                      />
                    </div>

                    <span
                      className={`relative z-10 mt-5 block origin-left font-display text-[clamp(2.35rem,7.2vw,6.25rem)] font-bold leading-none tracking-tight transition-[color,transform] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                        isActive
                          ? '-translate-y-1 scale-[1.09] text-[var(--blue-link)]'
                          : 'scale-100 text-[var(--text-muted)] group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.letter}
                    </span>

                    <span
                      className={`relative z-10 mt-5 hidden break-words font-mono text-xs transition-colors duration-200 sm:block ${
                        isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {item.english}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active VARA Detail Highlight Strip with smooth transition & stable height */}
            <div
              id="vara-detail-panel"
              role="tabpanel"
              aria-labelledby={`vara-tab-${activeIdx}`}
              className="border-t border-[var(--border-hairline)] bg-[var(--bg-stage)]/80 px-5 py-8 sm:px-10 sm:py-10 lg:px-14"
            >
              <div
                key={`${activeLetter.letter}-${activeIdx}`}
                className="preview-fade-in flex min-h-[76px] flex-col gap-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                  <span
                    dir="ltr"
                    className="font-display text-2xl font-bold text-[var(--blue-link)] sm:text-3xl"
                  >
                    {activeLetter.letter}
                  </span>
                  <span aria-hidden="true" className="text-[var(--border-card-hover)]">
                    ·
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-medium text-[var(--text-primary)] sm:text-base"
                  >
                    {activeLetter.english}
                  </span>
                  <span aria-hidden="true" className="text-[var(--border-card-hover)]">
                    —
                  </span>
                  <span className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {activeLetter.persian}
                  </span>
                </div>

                <p className="max-w-[54ch] text-sm leading-[1.9] text-[var(--text-secondary)] sm:text-[15px]">
                  {renderDescriptionWithLtrTerms(activeLetter.description)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
