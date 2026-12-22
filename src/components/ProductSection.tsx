import {useRef, useState, type KeyboardEvent, type TouchEvent} from 'react';
import {
  Blocks,
  BookOpen,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Smartphone,
} from 'lucide-react';
import {APP_FEATURES, SCREENSHOT_SLOTS, type AppFeatureItem} from '../data/varaContent';
import LadderCircuitAnimation from './LadderCircuitAnimation';
import {Reveal} from './Reveal';
import {useMagnetic} from '../hooks/useMagnetic';

function FeatureIcon({name}: {name: AppFeatureItem['iconName']}) {
  const iconClass = 'h-4 w-4 text-[var(--blue-link)]';
  switch (name) {
    case 'blocks':
      return <Blocks className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'play':
      return <Play className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'check':
      return <CheckSquare className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

interface ProductSectionProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export default function ProductSection({onNavigate}: ProductSectionProps = {}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartRef = useRef<{x: number; y: number} | null>(null);

  const downloadBtnRef = useMagnetic<HTMLAnchorElement>(0.16);
  const guideBtnRef = useMagnetic<HTMLAnchorElement>(0.14);

  const activeSlot = SCREENSHOT_SLOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SCREENSHOT_SLOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SCREENSHOT_SLOTS.length - 1 ? 0 : prev + 1));
  };

  const handleImgError = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  // RTL-aware keyboard navigation across tabs
  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % SCREENSHOT_SLOTS.length;
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + SCREENSHOT_SLOTS.length) % SCREENSHOT_SLOTS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = SCREENSHOT_SLOTS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  // Horizontal touch swipe inside phone screen while preserving vertical page scroll
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = {x: touch.clientX, y: touch.clientY};
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      id="product"
      className="surface-band-subtle scroll-mt-20 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Right column (RTL): Product copy + 4 factual features + ladder circuit + 4 view tabs */}
          <Reveal className="px-5 py-16 sm:px-10 sm:py-20 lg:col-span-7 lg:border-l lg:border-[var(--border-hairline)] lg:px-14 lg:py-24">
            <p className="section-kicker">۰۳ · محصول نرم‌افزاری</p>

            <h2
              dir="ltr"
              className="mt-3.5 text-right font-display text-[1.5rem] font-bold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[1.875rem] lg:text-[2.125rem]"
            >
              SIMATIC LAD Studio Mobile
            </h2>

            <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.9] text-[var(--text-secondary)] sm:text-base sm:leading-[1.95]">
              شبیه‌ساز و ویرایشگر لدر{' '}
              <span
                dir="ltr"
                className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
              >
                PLC
              </span>{' '}
              زیمنس روی گوشی اندرویدی؛ طراحی‌شده برای یادگیری، تست منطق برنامه و تمرین بدون
              نیاز به سخت‌افزار.
            </p>

            {/* 4 structured factual app features with subtle blue icons */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {APP_FEATURES.map((feature) => (
                <div
                  key={feature.id}
                  className="flex items-start gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-bottom)] p-3.5 transition-colors duration-150 hover:border-[var(--border-card-hover)]"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)]">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Blue Ladder Logic Circuit Flow */}
            <div className="mt-8">
              <LadderCircuitAnimation />
            </div>

            {/* 4 equal-height interactive tabs switching real app screenshots */}
            <div className="mt-9">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <h3 className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  نماهای اپلیکیشن موبایل
                </h3>
                <span className="text-xs leading-6 text-[var(--text-muted)]">
                  با کلیک، کلیدهای جهت‌دار یا کشیدن روی گوشی جابه‌جا شوید
                </span>
              </div>

              <div
                role="tablist"
                aria-label="اسکرین‌شات‌های اپلیکیشن موبایل"
                className="mt-4 grid auto-rows-fr grid-cols-1 gap-3.5 sm:grid-cols-3"
              >
                {SCREENSHOT_SLOTS.map((slot, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slot.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`product-tab-${slot.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="product-phone-viewport"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`surface-card-interactive flex h-full min-h-[44px] flex-col justify-between rounded-lg p-4 sm:p-5 text-right hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                        isActive
                          ? '!border-[var(--blue-primary)] !bg-[var(--bg-card-hover)]'
                          : ''
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`font-display text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {slot.index}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            isActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {slot.tabLabel}
                        </span>
                      </div>

                      <div className="mt-3.5">
                        <p className="font-display text-sm font-semibold leading-snug text-[var(--text-primary)]">
                          {slot.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-6 text-[var(--text-secondary)]">
                          {slot.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Navigation Links to Download & Guide Pages */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  ref={downloadBtnRef}
                  href="/app#download"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/app', '#download');
                    } else {
                      window.location.href = '/app#download';
                    }
                  }}
                  className="btn-primary-blue inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>دانلود اپلیکیشن</span>
                  <ChevronLeft className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                </a>

                <a
                  ref={guideBtnRef}
                  href="/app#guide"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/app', '#guide');
                    } else {
                      window.location.href = '/app#guide';
                    }
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-stage)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <BookOpen className="h-4 w-4 text-[var(--blue-link)]" aria-hidden="true" />
                  <span>راهنمای استفاده از اپ</span>
                  <ChevronLeft className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Left column (RTL): Neutral charcoal stage & interactive phone frame */}
          <Reveal
            delayMs={120}
            className="relative flex flex-col items-center justify-center overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-stage)] px-6 py-16 sm:p-12 lg:col-span-5 lg:border-t-0 lg:p-14"
          >
            <div
              className="relative w-full max-w-[288px] sm:max-w-[304px] rounded-[2.25rem] border border-[var(--border-card-hover)] bg-[var(--phone-frame)] p-3"
              style={{
                boxShadow:
                  '0 20px 44px -16px rgba(0, 0, 0, 0.55)',
              }}
            >
              {/* Top speaker & camera */}
              <div className="mb-2.5 flex items-center justify-center gap-2 pt-1">
                <span className="h-1.5 w-10 rounded-full bg-[var(--bg-card)]" aria-hidden="true" />
                <span
                  className="h-2 w-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-canvas)]"
                  aria-hidden="true"
                />
              </div>

              {/* Stacked Real App Screenshots with cross-fade & touch swipe support */}
              <div
                id="product-phone-viewport"
                role="tabpanel"
                aria-labelledby={`product-tab-${activeSlot.id}`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative aspect-[752/1338] w-full touch-pan-y select-none overflow-hidden rounded-[1.4rem] border border-[var(--border-hairline)] bg-[var(--phone-screen)]"
              >
                {SCREENSHOT_SLOTS.map((slot, idx) => {
                  const isActive = idx === activeIndex;
                  return !failedImages[slot.id] ? (
                    <img
                      key={slot.id}
                      src={slot.imageSrc}
                      alt={slot.alt}
                      width={slot.width}
                      height={slot.height}
                      onError={() => handleImgError(slot.id)}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      aria-hidden={!isActive}
                      className={`screen-crossfade absolute inset-0 h-full w-full object-cover ${slot.objectPosition} ${
                        isActive
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.015] pointer-events-none z-0'
                      }`}
                    />
                  ) : isActive ? (
                    <div
                      key={slot.id}
                      className="flex h-full w-full items-center justify-center p-5 text-center"
                    >
                      <p className="font-display text-sm text-[var(--text-secondary)]">
                        {slot.title}
                      </p>
                    </div>
                  ) : null;
                })}
              </div>

              {/* Carousel & screen label bar neatly below screen */}
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="اسکرین‌شات قبلی"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-[border-color,color,transform] duration-150 hover:border-[var(--blue-hover)] hover:text-[var(--text-primary)] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                    {activeSlot.tabLabel} ·{' '}
                    <span className="tabular-nums text-[var(--blue-link)]">
                      {activeSlot.index}
                    </span>
                  </span>
                  <div className="flex items-center gap-0.5">
                    {SCREENSHOT_SLOTS.map((slot, idx) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`نمایش ${slot.title}`}
                        aria-current={idx === activeIndex ? 'true' : undefined}
                        className="inline-flex h-7 items-center justify-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`block h-1.5 w-5 origin-right rounded-full transition-[transform,background-color] duration-200 ${
                            idx === activeIndex
                              ? 'bg-[var(--blue-link)] scale-x-100'
                              : 'bg-[var(--border-card-hover)] scale-x-[0.35] hover:bg-[var(--text-muted)]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="اسکرین‌شات بعدی"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-[border-color,color,transform] duration-150 hover:border-[var(--blue-hover)] hover:text-[var(--text-primary)] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
