import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {ArrowLeft} from 'lucide-react';
import {ARCHITECTURE_FLOW_STATIONS} from '../data/varaContent';
import {scrollToSection} from '../hooks/useActiveSection';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

type TextPart = {
  text: string;
  ltr?: boolean;
};

function renderParts(parts: TextPart[]) {
  return parts.map((part, idx) =>
    part.ltr ? (
      <span
        key={idx}
        dir="ltr"
        className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
      >
        {part.text}
      </span>
    ) : (
      <span key={idx}>{part.text}</span>
    ),
  );
}

export default function ArchitectureFlowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const [fillProgress, setFillProgress] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  // Mouse-reactive Animation 5: Track light pulse & station proximity hover
  const [mousePulseActive, setMousePulseActive] = useState(false);
  const [mouseTrackPercent, setMouseTrackPercent] = useState<number>(50);

  const flowContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stationCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stationBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStation = ARCHITECTURE_FLOW_STATIONS[activeIdx];

  const handleFlowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || prefersReduced) return;
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;

    // Relative position across the track (0% at left to 100% at right)
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setMouseTrackPercent(relX * 100);
    if (!mousePulseActive) setMousePulseActive(true);

    const count = ARCHITECTURE_FLOW_STATIONS.length;
    const colIdx = Math.max(0, Math.min(count - 1, Math.floor((1 - relX) * count)));
    if (colIdx !== activeIdx) {
      setActiveIdx(colIdx);
      setFillProgress((prev) => Math.max(prev, (colIdx + 1) / count));
    }
  };

  const handleFlowPointerLeave = () => {
    setMousePulseActive(false);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setFillProgress(1);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-triggered gradual line fill via IntersectionObserver only (no scroll listener)
  useEffect(() => {
    if (prefersReduced) {
      setFillProgress(1);
      return;
    }

    const container = flowContainerRef.current;
    if (!container) return;

    const containerObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const ratio = entry.intersectionRatio;
          const nextFill =
            ratio >= 0.72
              ? 1
              : ratio >= 0.48
                ? 0.78
                : ratio >= 0.28
                  ? 0.52
                  : ratio >= 0.12
                    ? 0.28
                    : 0;

          setFillProgress((prev) => Math.max(prev, nextFill));

          if (!userLocked && nextFill > 0) {
            const stageIdx = Math.min(
              ARCHITECTURE_FLOW_STATIONS.length - 1,
              Math.floor(nextFill * (ARCHITECTURE_FLOW_STATIONS.length - 0.01)),
            );
            setActiveIdx((prev) => Math.max(prev, stageIdx));
          }
        }
      },
      {
        threshold: [0.12, 0.28, 0.48, 0.72],
        rootMargin: '0px 0px -10% 0px',
      },
    );

    containerObserver.observe(container);

    // Individual station observer helps vertical mobile flow step forward smoothly
    const stationObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth >= 1024) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute('data-station-index');
          if (idxAttr === null) continue;
          const idx = Number(idxAttr);
          const stepFill = (idx + 1) / ARCHITECTURE_FLOW_STATIONS.length;
          setFillProgress((prev) => Math.max(prev, stepFill));
          if (!userLocked) {
            setActiveIdx(idx);
          }
        }
      },
      {
        threshold: 0.55,
        rootMargin: '-10% 0px -22% 0px',
      },
    );

    for (const card of stationCardRefs.current) {
      if (card) stationObserver.observe(card);
    }

    return () => {
      containerObserver.disconnect();
      stationObserver.disconnect();
    };
  }, [prefersReduced, userLocked]);

  const handleSelectStation = (idx: number) => {
    setUserLocked(true);
    setActiveIdx(idx);
    setFillProgress((prev) =>
      Math.max(prev, (idx + 1) / ARCHITECTURE_FLOW_STATIONS.length),
    );
  };

  // Full RTL + vertical keyboard navigation across the 4 stations
  const handleStationKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % ARCHITECTURE_FLOW_STATIONS.length;
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextIdx =
        (idx - 1 + ARCHITECTURE_FLOW_STATIONS.length) % ARCHITECTURE_FLOW_STATIONS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = ARCHITECTURE_FLOW_STATIONS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectStation(nextIdx);
      stationBtnRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="architecture-flow"
      aria-label="مسیر یکپارچه از تابلو تا برنامه"
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-stage)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        {/* Header */}
        <Reveal className="px-5 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:px-14">
          <p className="section-kicker">معماری کنترل · از تابلو تا برنامه</p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <WordReveal
              as="h2"
              text="زنجیره یکپارچه برق قدرت تا نرم‌افزار"
              className="max-w-2xl font-display text-[clamp(1.65rem,3.4vw,2.6rem)] font-bold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="max-w-[44ch] text-sm leading-[1.9] text-[var(--text-secondary)] sm:text-[15px]">
              روی هر ایستگاه کلیک یا تمرکز کنید تا نقش و جزئیات فنی آن در زنجیره کنترل نمایش داده شود.
            </p>
          </div>
        </Reveal>

        {/* Interactive Station Architecture Flow */}
        <div
          ref={flowContainerRef}
          onPointerMove={handleFlowPointerMove}
          onPointerLeave={handleFlowPointerLeave}
          className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60"
        >
          {/* Desktop Horizontal Connecting Track & Pulse Bead (RTL: right-to-left) */}
          <div ref={trackRef} aria-hidden="true" className="hidden lg:block relative mx-14 pt-10">
            <div className="relative h-px w-full overflow-hidden bg-[var(--border-hairline)]">
              <div
                className="h-full w-full origin-right bg-[var(--blue-primary)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{
                  transform: `scaleX(${prefersReduced ? 1 : fillProgress})`,
                }}
              />
              {/* Default ambient steel pulse bead traveling right-to-left along the track */}
              <span
                className={`flow-pulse-rtl absolute top-1/2 h-[3px] w-10 -translate-y-1/2 rounded-full bg-[var(--blue-link)] transition-opacity duration-200 ${
                  mousePulseActive ? 'opacity-25' : 'opacity-100'
                }`}
              />

              {/* Dynamic mouse-reactive light pulse bead gliding along the track */}
              {mousePulseActive && !prefersReduced && (
                <span
                  className="pointer-events-none absolute top-1/2 h-[3px] w-12 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[var(--blue-link)] transition-[left] duration-75 ease-out will-change-[left]"
                  style={{
                    left: `${mouseTrackPercent}%`,
                    boxShadow: '0 0 10px var(--pulse-glow)',
                  }}
                />
              )}
            </div>
          </div>

          {/* Station Cards Container with strictly contained mobile vertical track */}
          <div className="relative">
            {/* Mobile Vertical Connecting Track & Pulse Bead (Scoped exclusively between Station 1 and Station 4 dots) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-8 bottom-8 right-5 w-px overflow-hidden bg-[var(--border-hairline)] sm:right-10 lg:hidden"
            >
              <div
                className="h-full w-full origin-top bg-[var(--blue-primary)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{
                  transform: `scaleY(${prefersReduced ? 1 : fillProgress})`,
                }}
              />
              <span className="flow-pulse-vertical absolute left-1/2 h-7 w-[2px] -translate-x-1/2 rounded-full bg-[var(--blue-link)]" />
            </div>

            {/* Interactive Stations (Vertical on mobile, horizontal on desktop) */}
            <div
              role="tablist"
              aria-label="ایستگاه‌های مسیر از تابلو تا برنامه"
              className="grid grid-cols-1 gap-px bg-[var(--border-hairline)] lg:mt-6 lg:grid-cols-3 lg:border-t lg:border-[var(--border-hairline)]"
            >
              {ARCHITECTURE_FLOW_STATIONS.map((station, idx) => {
                const isActive = idx === activeIdx;
                const stationThreshold = (idx + 0.3) / ARCHITECTURE_FLOW_STATIONS.length;
                const isReached = prefersReduced || fillProgress >= stationThreshold || isActive;

                return (
                  <div
                    key={station.id}
                    ref={(el) => {
                      stationCardRefs.current[idx] = el;
                    }}
                    data-station-index={idx}
                    className={`relative transition-colors duration-200 ${
                      isActive
                        ? 'bg-[var(--bg-card)]'
                        : 'bg-[var(--bg-canvas)] hover:bg-[var(--bg-card)]/70'
                    }`}
                  >
                    {/* Desktop active top hairline */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute inset-x-0 top-0 h-[2px] origin-right bg-[var(--blue-primary)] transition-transform duration-200 motion-reduce:transition-none ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />

                    {/* Mobile active right inset pill indicator */}
                    <span
                      aria-hidden="true"
                      className={`lg:hidden absolute top-3 bottom-3 right-0 w-[3px] rounded-l-full bg-[var(--blue-link)] transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Mobile vertical node dot aligned to vertical hairline */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 right-[16px] z-10 h-2 w-2 rounded-full border transition-all duration-300 sm:right-[36px] lg:hidden ${
                        isActive
                          ? 'border-[var(--blue-link)] bg-[var(--blue-link)]'
                          : isReached
                            ? 'border-[var(--blue-primary)] bg-[var(--bg-canvas)]'
                            : 'border-[var(--border-card-hover)] bg-[var(--bg-canvas)]'
                      }`}
                    />

                    <button
                      ref={(el) => {
                        stationBtnRefs.current[idx] = el;
                      }}
                      id={`flow-tab-${station.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="flow-detail-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleSelectStation(idx)}
                      onMouseEnter={() => handleSelectStation(idx)}
                      onFocus={() => handleSelectStation(idx)}
                      onKeyDown={(e) => handleStationKeyDown(e, idx)}
                      className="flex h-full w-full cursor-pointer flex-col justify-between pr-11 pl-5 py-6 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:pr-16 sm:pl-10 sm:py-7 lg:px-7 lg:py-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-xs font-semibold tabular-nums transition-colors duration-200 sm:text-sm ${
                              isActive
                                ? 'text-[var(--blue-link)]'
                                : isReached
                                  ? 'text-[var(--blue-link)]/80'
                                  : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {station.index}
                          </span>

                          {/* Minimal station node dot (desktop) */}
                          <span
                            aria-hidden="true"
                            className={`hidden lg:inline-block h-2 w-2 rounded-full border transition-colors duration-300 ${
                              isActive
                                ? 'border-[var(--blue-link)] bg-[var(--blue-link)]'
                                : isReached
                                  ? 'border-[var(--blue-primary)] bg-[var(--bg-canvas)]'
                                  : 'border-[var(--border-card-hover)] bg-[var(--bg-canvas)]'
                            }`}
                          />
                        </div>

                        <h3
                          className={`mt-3 font-display text-base font-bold leading-snug transition-colors duration-200 sm:text-lg ${
                            isActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {station.titleParts.map((part, pIdx) =>
                            part.ltr ? (
                              <span key={pIdx} dir="ltr" className="inline font-mono text-[0.88em]">
                                {part.text}
                              </span>
                            ) : (
                              <span key={pIdx}>{part.text}</span>
                            ),
                          )}
                        </h3>

                        <p className="mt-2.5 text-xs leading-[1.85] text-[var(--text-secondary)] sm:text-[13px]">
                          {station.summary}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated Details Panel Below the Flow Path (Contained, Zero Overflow, Generous Spacing) */}
          <div
            id="flow-detail-panel"
            role="tabpanel"
            aria-labelledby={`flow-tab-${activeStation.id}`}
            aria-live="polite"
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-7 sm:px-10 sm:py-8 lg:px-14 lg:py-9"
          >
            <div
              key={activeStation.id}
              className="preview-fade-in flex flex-col gap-5 min-h-[168px] sm:min-h-[132px] lg:min-h-[148px] lg:flex-row lg:items-center lg:justify-between lg:gap-10"
            >
              <div className="flex flex-col gap-2 lg:w-5/12">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--blue-link)]">
                    ایستگاه {activeStation.index}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    نقش فنی در زنجیره
                  </span>
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {activeStation.titleParts.map((part, pIdx) =>
                    part.ltr ? (
                      <span key={pIdx} dir="ltr" className="inline font-mono text-[0.92em]">
                        {part.text}
                      </span>
                    ) : (
                      <span key={pIdx}>{part.text}</span>
                    ),
                  )}
                </h4>
              </div>

              <div className="flex flex-col gap-4 lg:w-7/12 lg:border-r lg:border-[var(--border-hairline)] lg:pr-8">
                <p className="text-[14px] leading-[2.1] text-[var(--text-primary)]/90 sm:text-[15px]">
                  {renderParts(activeStation.details)}
                </p>

                {activeStation.linkHref && activeStation.linkLabel && (
                  <div className="pt-1">
                    <a
                      href={activeStation.linkHref}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(activeStation.linkHref!);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-5 py-2 text-xs font-semibold text-[var(--blue-link)] transition-all duration-200 hover:border-[var(--blue-primary)] hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                    >
                      <span>{activeStation.linkLabel}</span>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
