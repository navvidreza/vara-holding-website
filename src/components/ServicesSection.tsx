import {useEffect, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import {ArrowLeft} from 'lucide-react';
import {ACTIVITY_AREAS} from '../data/varaContent';
import {scrollToSection} from '../hooks/useActiveSection';
import {useCardTilt} from '../hooks/useCardTilt';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

type TextSegment = {
  text: string;
  ltr?: boolean;
};

function renderFormattedSegments(segments: TextSegment[]) {
  return segments.map((seg, idx) =>
    seg.ltr ? (
      <span
        key={idx}
        dir="ltr"
        className="inline-block font-mono text-[0.9em] text-[var(--text-primary)]"
      >
        {seg.text}
      </span>
    ) : (
      <span key={idx}>{seg.text}</span>
    ),
  );
}

export default function ServicesSection() {
  const [desktopActiveId, setDesktopActiveId] = useState<string>(ACTIVITY_AREAS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previewTiltRef = useCardTilt<HTMLDivElement>({maxTilt: 2.5, perspective: 900});

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
    };
  }, []);

  const activeArea =
    ACTIVITY_AREAS.find((area) => area.id === desktopActiveId) ?? ACTIVITY_AREAS[0];

  const handleRowSelect = (id: string) => {
    setDesktopActiveId(id);
    setMobileOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % ACTIVITY_AREAS.length;
    } else if (e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + ACTIVITY_AREAS.length) % ACTIVITY_AREAS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = ACTIVITY_AREAS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setDesktopActiveId(ACTIVITY_AREAS[nextIdx].id);
      triggerRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        {/* Section Header with word-by-word kinetic reveal */}
        <Reveal className="px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
          <p className="section-kicker">۰۲ · حوزه‌های فعالیت</p>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <WordReveal
              as="h2"
              text="شش حوزه فعالیت مهندسی و اجرایی"
              className="max-w-2xl font-display text-[clamp(1.65rem,3.4vw,2.6rem)] font-bold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="max-w-[44ch] text-[15px] leading-[1.9] text-[var(--text-secondary)] sm:text-base">
              <span className="hidden lg:inline">
                با اشاره یا جابه‌جایی روی هر ردیف، جزئیات فنی آن در پنل کناری نمایش داده می‌شود.
              </span>
              <span className="lg:hidden">
                برای مشاهده جزئیات و محدوده فنی هر حوزه، روی ردیف مربوطه کلیک کنید.
              </span>
            </p>
          </div>
        </Reveal>

        {/* Split Interactive Area: 7-col Rows + 5-col Sticky Fixed Preview Panel on Desktop; Single-Open Accordion on Mobile */}
        <div className="grid grid-cols-1 border-t border-[var(--border-hairline)] lg:grid-cols-12">
          {/* Right Column (RTL): Interactive Hairline Rows (۰۱..۰۶) */}
          <div className="divide-y divide-[var(--border-hairline)] lg:col-span-7">
            {ACTIVITY_AREAS.map((area, idx) => {
              const isDesktopActive = desktopActiveId === area.id;
              const isMobileOpen = mobileOpenId === area.id;
              const triggerId = `service-trigger-${area.id}`;
              const panelId = `service-panel-${area.id}`;

              return (
                <Reveal key={area.id} delayMs={idx * 45}>
                  <div
                    onMouseEnter={() => setDesktopActiveId(area.id)}
                    onPointerMove={(e: PointerEvent<HTMLDivElement>) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mouse-x', `${(e.clientX - rect.left).toFixed(1)}px`);
                      e.currentTarget.style.setProperty('--mouse-y', `${(e.clientY - rect.top).toFixed(1)}px`);
                    }}
                    className={`group relative overflow-hidden transition-colors duration-200 ${
                      isDesktopActive
                        ? 'lg:bg-[var(--bg-card)]/90'
                        : 'lg:bg-[var(--bg-canvas)] lg:hover:bg-[var(--bg-card)]/70'
                    } ${isMobileOpen ? 'bg-[var(--bg-card)]/90 lg:bg-transparent' : ''}`}
                  >
                    {/* Dynamic cursor edge highlight on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
                      style={{
                        background:
                          'radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight-card) 0%, transparent 70%)',
                      }}
                    />

                    {/* Animated vertical steel hairline on right edge (RTL) */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 w-[2px] origin-center bg-[var(--blue-primary)] transition-transform duration-200 motion-reduce:transition-none ${
                        isMobileOpen ? 'scale-y-100' : 'scale-y-0'
                      } ${
                        isDesktopActive
                          ? 'lg:scale-y-100'
                          : 'lg:scale-y-0 lg:group-hover:scale-y-100 lg:group-focus-within:scale-y-100'
                      }`}
                    />

                    {/* Animated bottom horizontal steel hairline sweeping right-to-left */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-right bg-[var(--blue-primary)]/70 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        isMobileOpen ? 'scale-x-100' : 'scale-x-0'
                      } ${isDesktopActive ? 'lg:scale-x-100' : 'lg:scale-x-0 lg:group-hover:scale-x-100'}`}
                    />

                    <h3 className="relative z-10 m-0">
                      <button
                        ref={(el) => {
                          triggerRefs.current[idx] = el;
                        }}
                        id={triggerId}
                        type="button"
                        aria-expanded={isDesktop ? undefined : isMobileOpen}
                        aria-pressed={isDesktop ? isDesktopActive : undefined}
                        aria-controls={isDesktop ? 'service-desktop-preview' : panelId}
                        onFocus={() => setDesktopActiveId(area.id)}
                        onClick={() => handleRowSelect(area.id)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-6 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:px-10 sm:py-7 lg:px-10 lg:py-7"
                      >
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex items-baseline gap-3.5">
                            <span
                              className={`inline-block font-display text-xs font-semibold tabular-nums transition-[transform,color] duration-200 motion-reduce:transition-none sm:text-sm ${
                                isMobileOpen
                                  ? '-translate-x-1 text-[var(--blue-link)]'
                                  : 'text-[var(--text-muted)]'
                              } ${
                                isDesktopActive
                                  ? 'lg:-translate-x-1 lg:text-[var(--blue-link)]'
                                  : 'lg:text-[var(--text-muted)] lg:group-hover:-translate-x-1 lg:group-hover:text-[var(--blue-link)]'
                              }`}
                            >
                              {area.index}
                            </span>

                            <span
                              className={`font-display text-base font-bold leading-snug transition-[transform,color] duration-200 motion-reduce:transition-none sm:text-lg lg:text-[1.22rem] ${
                                isMobileOpen
                                  ? '-translate-x-1 text-[var(--blue-link)]'
                                  : 'text-[var(--text-primary)]'
                              } ${
                                isDesktopActive
                                  ? 'lg:-translate-x-1 lg:text-[var(--blue-link)]'
                                  : 'lg:text-[var(--text-primary)] lg:group-hover:-translate-x-1 lg:group-hover:text-[var(--blue-link)]'
                              }`}
                            >
                              {area.title}
                            </span>
                          </div>

                          <p className="max-w-[54ch] text-sm leading-[1.85] text-[var(--text-secondary)]">
                            {renderFormattedSegments(area.segments)}
                          </p>
                        </div>

                        {/* Desktop directional indicator */}
                        <span
                          aria-hidden="true"
                          className={`hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded border transition-[transform,border-color,color,background-color] duration-200 motion-reduce:transition-none ${
                            isDesktopActive
                              ? '-translate-x-1 border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]'
                              : 'border-[var(--border-card)] bg-[var(--bg-stage)] text-[var(--text-muted)] group-hover:-translate-x-1 group-hover:border-[var(--border-tint)] group-hover:text-[var(--blue-link)]'
                          }`}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </span>

                        {/* Mobile/Tablet Plus/Minus Hairline Indicator */}
                        <span
                          aria-hidden="true"
                          className={`relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors duration-200 lg:hidden ${
                            isMobileOpen
                              ? 'border-[var(--border-tint)] bg-[var(--blue-tint)]'
                              : 'border-[var(--border-card)] bg-[var(--bg-stage)]'
                          }`}
                        >
                          <span
                            className={`h-[1.5px] w-2.5 transition-colors duration-200 ${
                              isMobileOpen ? 'bg-[var(--blue-link)]' : 'bg-[var(--text-secondary)]'
                            }`}
                          />
                          <span
                            className={`absolute h-2.5 w-[1.5px] transition-[transform,opacity,background-color] duration-200 motion-reduce:transition-none ${
                              isMobileOpen
                                ? 'rotate-90 opacity-0 bg-[var(--blue-link)]'
                                : 'rotate-0 opacity-100 bg-[var(--text-secondary)]'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    {/* Mobile & Tablet Inline Accordion Panel (< lg) */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isMobileOpen}
                      className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden ${
                        isMobileOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-4 border-t border-[var(--border-hairline)]/80 px-5 pt-4 pb-7 sm:px-10 sm:pb-8">
                          <p className="max-w-[54ch] text-sm leading-[1.9] text-[var(--text-primary)]/90">
                            {renderFormattedSegments(area.details)}
                          </p>

                          <div className="flex flex-wrap items-center gap-2">
                            {area.tags.map((tag) => (
                              <span
                                key={tag.label}
                                dir={tag.ltr ? 'ltr' : 'rtl'}
                                className={`inline-block rounded border border-[var(--border-card)] bg-[var(--bg-stage)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] ${
                                  tag.ltr ? 'font-mono' : ''
                                }`}
                              >
                                {tag.label}
                              </span>
                            ))}
                          </div>

                          {area.linkToProduct && (
                            <div>
                              <a
                                href="#app"
                                tabIndex={isMobileOpen ? 0 : -1}
                                onClick={(e) => {
                                  e.preventDefault();
                                  scrollToSection('#app');
                                }}
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded text-xs font-medium text-[var(--blue-link)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                              >
                                <span>مشاهده جزئیات محصول و شبیه‌ساز لدر</span>
                                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Left Column (RTL, Desktop Only): Fixed Sticky Technical Preview Panel with Zero Layout Shift */}
          <aside
            id="service-desktop-preview"
            aria-label="پیش‌نمایش جزئیات حوزه انتخاب‌شده"
            className="hidden lg:block lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--bg-section)]/65"
          >
            <div className="sticky top-20 p-10 xl:p-12">
              <div
                ref={previewTiltRef}
                aria-live="polite"
                className="surface-card group relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-lg p-7 xl:p-8 will-change-transform"
              >
                {/* Dynamic cursor border highlight (matte navy) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
                  style={{
                    background:
                      'radial-gradient(340px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight-card) 0%, transparent 68%)',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                    padding: '1px',
                  }}
                />

                {/* Top hairline steel edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--blue-primary)]"
                />

                <div key={activeArea.id} className="preview-fade-in flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                      <span className="section-kicker">
                        {activeArea.index} · پیش‌نمایش فنی
                      </span>
                      <span className="font-display text-xs tabular-nums text-[var(--text-muted)]">
                        {activeArea.index} / ۰۶
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[var(--text-primary)] xl:text-2xl">
                      {activeArea.title}
                    </h3>

                    <div
                      aria-hidden="true"
                      className="mt-3 h-[2px] w-10 bg-[var(--blue-link)]"
                    />

                    <p className="mt-5 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                      {renderFormattedSegments(activeArea.segments)}
                    </p>

                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        محدوده اجرایی و جزئیات فنی
                      </p>
                      <p className="mt-2.5 text-sm leading-[1.9] text-[var(--text-primary)]/90">
                        {renderFormattedSegments(activeArea.details)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {activeArea.tags.map((tag) => (
                        <span
                          key={tag.label}
                          dir={tag.ltr ? 'ltr' : 'rtl'}
                          className={`inline-block rounded border border-[var(--border-card)] bg-[var(--bg-stage)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] ${
                            tag.ltr ? 'font-mono' : ''
                          }`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>

                    {activeArea.linkToProduct && (
                      <div className="mt-3">
                        <a
                          href="#app"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection('#app');
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded text-xs font-medium text-[var(--blue-link)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                        >
                          <span>مشاهده جزئیات محصول و شبیه‌ساز لدر</span>
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
