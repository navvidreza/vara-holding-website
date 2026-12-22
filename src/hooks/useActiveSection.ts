import {useEffect, useState} from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleSet = new Set<string>();

    const updateActive = () => {
      // Near top of page: clear active section highlight
      if (window.scrollY < 140) {
        setActiveId('');
        return;
      }

      // Near bottom of page: highlight last section (contact)
      const docBottom =
        document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (docBottom < 48) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Pick the first visible section in document order
      for (const id of sectionIds) {
        if (visibleSet.has(id)) {
          setActiveId(id);
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        updateActive();
      },
      {
        rootMargin: '-20% 0px -58% 0px',
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener('scroll', updateActive, {passive: true});
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActive);
    };
  }, [sectionIds]);

  return activeId;
}

export function scrollToSection(hashOrTop: string) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

  if (hashOrTop === '#top' || hashOrTop === '#') {
    window.scrollTo({top: 0, behavior});
    return;
  }

  const targetId = hashOrTop.replace(/^#/, '');
  const targetEl = document.getElementById(targetId);
  if (targetEl) {
    targetEl.scrollIntoView({behavior, block: 'start'});
  }
}
