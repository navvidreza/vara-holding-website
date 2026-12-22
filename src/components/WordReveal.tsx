import {useEffect, useRef, useState} from 'react';

interface WordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  baseDelayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
}

export default function WordReveal({
  text,
  as: Tag = 'h2',
  className = '',
  baseDelayMs = 30,
  staggerMs = 36,
  immediate = false,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.14, rootMargin: '0px 0px -28px 0px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(' ');

  return (
    <Tag ref={ref} data-visible={visible ? 'true' : 'false'} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-top py-[0.14em] -my-[0.14em]">
              <span
                className="word-reveal-inner inline-block"
                style={{
                  transitionDelay: visible ? `${baseDelayMs + idx * staggerMs}ms` : '0ms',
                }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </Tag>
  );
}
