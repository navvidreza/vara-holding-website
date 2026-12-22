import {lazy, Suspense, useEffect, useState} from 'react';
import AboutAndVaraSection from './components/AboutAndVaraSection';
import ArchitectureFlowSection from './components/ArchitectureFlowSection';
import BackToTopButton from './components/BackToTopButton';
import {ContactSection, SiteFooter} from './components/ContactAndFooter';
import FaqSection from './components/FaqSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HomeAppIntro from './components/HomeAppIntro';
import ScrollProgressBar from './components/ScrollProgressBar';
import ServicesSection from './components/ServicesSection';
import TechMarqueeStrip from './components/TechMarqueeStrip';
import WorkflowSection from './components/WorkflowSection';
import {scrollToSection} from './hooks/useActiveSection';

const AppPage = lazy(() => import('./components/AppPage'));

const DEFAULT_PAGE_TITLE = 'هلدینگ وارا | تابلوسازی، اتوماسیون صنعتی و برنامه‌نویسی PLC زیمنس';
const APP_PAGE_TITLE = 'اپ SIMATIC LAD Studio Mobile | دانلود، VIP و راهنما | هلدینگ وارا';

const APP_ANCHOR_BY_OLD_ROUTE: Record<string, string> = {
  '/download': '#download',
  '/guide': '#guide',
  '/vip': '#vip',
};

function isAppRoute(path: string, hash: string): boolean {
  return (
    path === '/app' ||
    path in APP_ANCHOR_BY_OLD_ROUTE ||
    hash === '#download' ||
    hash === '#guide' ||
    hash === '#vip' ||
    hash === '#tutorials' ||
    hash === '#changes' ||
    hash === '#app-intro'
  );
}

function appAnchorFor(path: string, hash: string): string | undefined {
  if (['#download', '#guide', '#vip', '#tutorials', '#changes', '#app-intro'].includes(hash)) return hash;
  return APP_ANCHOR_BY_OLD_ROUTE[path];
}

function getInitialPath(): string {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return isAppRoute(path, window.location.hash) ? '/app' : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/\/+$/, '') || '/';
      const hash = window.location.hash;
      if (isAppRoute(path, hash)) {
        setCurrentPath('/app');
        document.title = APP_PAGE_TITLE;
        const anchor = appAnchorFor(path, hash);
        if (anchor) {
          window.setTimeout(() => scrollToSection(anchor), 80);
        }
      } else {
        setCurrentPath('/');
        document.title = DEFAULT_PAGE_TITLE;
      }
    };

    // Sync on initial mount
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigate = (path: string, hash?: string) => {
    const oldAnchor = APP_ANCHOR_BY_OLD_ROUTE[path];
    if (path === '/app' || oldAnchor) {
      const anchor = hash || oldAnchor;
      try {
        window.history.pushState(null, '', anchor ? `/app${anchor}` : '/app');
      } catch {
        window.location.hash = anchor ? anchor.replace('#', '') : 'app';
      }
      setCurrentPath('/app');
      document.title = APP_PAGE_TITLE;
      if (anchor) {
        window.setTimeout(() => scrollToSection(anchor), 80);
      } else {
        window.scrollTo({top: 0, behavior: 'instant'});
      }
      return;
    }

    try {
      window.history.pushState(null, '', hash ? `/${hash}` : '/');
    } catch {
      window.location.hash = hash ? hash.replace('#', '') : '';
    }
    setCurrentPath('/');
    document.title = DEFAULT_PAGE_TITLE;

    if (hash) {
      window.setTimeout(() => {
        scrollToSection(hash);
      }, 50);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const isAppPage = currentPath === '/app';

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:rounded-full focus:border focus:border-[var(--blue-primary)] focus:bg-[var(--bg-card)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--text-primary)]"
      >
        رفتن به محتوای اصلی
      </a>
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {isAppPage ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center py-24 text-center text-sm text-[var(--text-secondary)]">
                در حال بارگذاری صفحه اپ...
              </div>
            }
          >
            <AppPage onNavigate={navigate} />
          </Suspense>
        ) : (
          <>
            <HeroSection />
            <TechMarqueeStrip />
            <AboutAndVaraSection />
            <ArchitectureFlowSection />
            <ServicesSection />
            <HomeAppIntro onNavigate={navigate} />
            <WorkflowSection />
            <FaqSection />
            <ContactSection />
          </>
        )}
      </main>

      <SiteFooter onNavigate={navigate} />
      <BackToTopButton />
    </div>
  );
}
