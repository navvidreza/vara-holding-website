import {useEffect, useRef, useState} from 'react';

const MARQUEE_TERMS: Array<{label: string; accent?: boolean}> = [
  {label: 'Voltage'},
  {label: 'Automation', accent: true},
  {label: 'Relay & Control'},
  {label: 'Assembly'},
  {label: 'S7-300'},
  {label: 'S7-1200'},
  {label: 'S7-1500', accent: true},
  {label: 'ESP32'},
  {label: 'MCC'},
  {label: 'TIA Portal', accent: true},
  {label: 'STEP 7'},
];

function MarqueeSequence({duplicate = false}: {duplicate?: boolean}) {
  return (
    <div
      aria-hidden={duplicate ? true : undefined}
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center ${
        duplicate ? 'tech-marquee-duplicate' : ''
      }`}
    >
      {MARQUEE_TERMS.map((item) => (
        <span
          key={`${duplicate ? 'dup-' : ''}${item.label}`}
          className="inline-flex shrink-0 items-center"
        >
          <span
            className={`px-4 py-1 font-mono text-[11px] font-medium tracking-[0.04em] whitespace-nowrap sm:px-5 sm:text-xs ${
              item.accent ? 'text-[var(--blue-link)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            {item.label}
          </span>
          <span
            aria-hidden="true"
            className="text-[11px] text-[var(--border-card-hover)] select-none"
          >
            ·
          </span>
        </span>
      ))}
    </div>
  );
}

export default function TechMarqueeStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      {threshold: 0},
    );

    observer.observe(el);

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const shouldPlay = isVisible && isTabVisible;

  return (
    <section
      ref={containerRef}
      aria-label="فهرست کلیدواژه‌ها و فناوری‌های فنی هلدینگ وارا"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-stage)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        <div
          dir="ltr"
          className="tech-marquee-container tech-marquee-mask overflow-hidden py-3.5 sm:py-4"
        >
          <div
            className="tech-marquee-track"
            style={{
              animationPlayState: shouldPlay ? 'running' : 'paused',
            }}
          >
            <MarqueeSequence />
            <MarqueeSequence duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
