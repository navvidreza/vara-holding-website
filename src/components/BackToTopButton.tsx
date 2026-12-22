import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {scrollToSection} from '../hooks/useActiveSection';

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToSection('#top')}
      aria-label="بازگشت به بالای صفحه"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)]/95 text-[var(--text-secondary)] md:backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-[opacity,transform,border-color,background-color,color] duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--blue-link)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
