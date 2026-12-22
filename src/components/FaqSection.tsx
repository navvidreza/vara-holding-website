import {useRef, useState, type KeyboardEvent} from 'react';
import {FAQ_ITEMS} from '../data/varaContent';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

type TextSegment = {
  text: string;
  ltr?: boolean;
};

function renderFormattedText(segments: TextSegment[]) {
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

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % FAQ_ITEMS.length;
    } else if (e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = FAQ_ITEMS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      triggerRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="faq"
      className="surface-band-subtle relative scroll-mt-20 overflow-hidden border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Right Column (RTL): Section Heading */}
          <Reveal className="px-5 py-16 sm:px-10 sm:py-20 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:px-14 lg:py-24">
            <p className="section-kicker">۰۵ · پرسش‌های متداول</p>
            <WordReveal
              as="h2"
              text="پاسخ‌های کوتاه و فنی درباره خدمات و محصول وارا"
              className="mt-4 font-display text-[clamp(1.65rem,3.4vw,2.6rem)] font-bold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="mt-4 max-w-[40ch] text-sm leading-[1.9] text-[var(--text-secondary)] sm:text-[15px]">
              نکات پرتکرار درباره تابلوسازی برق قدرت و فرمان، برنامه‌نویسی کنترلرهای زیمنس،
              راه‌اندازی و شبیه‌ساز موبایل لدر.
            </p>
          </Reveal>

          {/* Left Column (RTL): Single-Open Accessible Accordion */}
          <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-7 lg:border-t-0">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <Reveal key={item.id} delayMs={idx * 45}>
                  <div
                    className={`group relative transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[var(--bg-card)]/85'
                        : 'bg-transparent hover:bg-[var(--bg-card)]/55'
                    }`}
                  >
                    {/* Subtle right steel hairline on open/hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 w-[2px] origin-center bg-[var(--blue-primary)] transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen
                          ? 'scale-y-100'
                          : 'scale-y-0 group-hover:scale-y-100 group-focus-within:scale-y-100'
                      }`}
                    />

                    <h3 className="m-0">
                      <button
                        ref={(el) => {
                          triggerRefs.current[idx] = el;
                        }}
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-6 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:px-10 sm:py-7 lg:px-12"
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span
                            className={`font-display text-xs font-semibold tabular-nums transition-colors duration-200 sm:text-sm ${
                              isOpen
                                ? 'text-[var(--blue-link)]'
                                : 'text-[var(--text-muted)] group-hover:text-[var(--blue-link)]'
                            }`}
                          >
                            {item.index}
                          </span>

                          <span
                            className={`font-display text-[15px] font-bold leading-[1.6] transition-colors duration-200 sm:text-base ${
                              isOpen
                                ? 'text-[var(--blue-link)]'
                                : 'text-[var(--text-primary)] group-hover:text-[var(--blue-link)]'
                            }`}
                          >
                            {renderFormattedText(item.question)}
                          </span>
                        </div>

                        {/* Minimal architectural + / − indicator */}
                        <span
                          aria-hidden="true"
                          className={`relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors duration-200 ${
                            isOpen
                              ? 'border-[var(--border-tint)] bg-[var(--blue-tint)]'
                              : 'border-[var(--border-card)] bg-[var(--bg-stage)] group-hover:border-[var(--border-tint)]'
                          }`}
                        >
                          <span
                            className={`h-[1.5px] w-2.5 transition-colors duration-200 ${
                              isOpen ? 'bg-[var(--blue-link)]' : 'bg-[var(--text-secondary)]'
                            }`}
                          />
                          <span
                            className={`absolute h-2.5 w-[1.5px] transition-[transform,opacity,background-color] duration-200 motion-reduce:transition-none ${
                              isOpen
                                ? 'rotate-90 opacity-0 bg-[var(--blue-link)]'
                                : 'rotate-0 opacity-100 bg-[var(--text-secondary)] group-hover:bg-[var(--blue-link)]'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-6 pl-5 pr-12 sm:pb-7 sm:pl-10 sm:pr-[4.5rem] lg:pl-12 lg:pr-[5rem]">
                          <p className="max-w-[60ch] text-sm leading-[1.95] text-[var(--text-secondary)]">
                            {renderFormattedText(item.answer)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
