import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {scrollToSection, useActiveSection} from '../hooks/useActiveSection';
import {useMagnetic} from '../hooks/useMagnetic';

const NAV_LINKS = [
  {id: 'about', href: '#about', label: 'معرفی'},
  {id: 'vara-meaning', href: '#vara-meaning', label: 'معنی وارا'},
  {id: 'services', href: '#services', label: 'حوزه‌های فعالیت'},
  {id: 'app', href: '/app', label: 'دانلود اپ'},
  {id: 'workflow', href: '#workflow', label: 'مسیر همکاری'},
];

const OBSERVED_SECTIONS = [
  'about',
  'vara-meaning',
  'architecture-flow',
  'services',
  'app',
  'workflow',
  'faq',
  'contact',
] as const;

interface HeaderProps {
  currentPath?: string;
  onNavigate?: (path: string, hash?: string) => void;
}

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark' || current === 'light') return current;
  }
  return 'light';
}

export default function Header({currentPath = '/', onNavigate}: HeaderProps = {}) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);
  const contactBtnRef = useMagnetic<HTMLAnchorElement>(0.16);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  // Smooth background opacity / shadow adjustment on scroll without any layout shift
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 16);
          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll, manage focus, and handle Escape / desktop resize when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusRaf = window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        window.requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theming');
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem('vara-theme-v3', next);
    } catch {
      // storage unavailable; theme still applies for this session
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#131922' : '#F1F5F9');
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theming'), 400);
  };

  const themeToggleButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={theme === 'dark'}
      aria-label={theme === 'dark' ? 'تغییر به تم روشن' : 'تغییر به تم تاریک'}
      title={theme === 'dark' ? 'تم روشن' : 'تم تاریک'}
      className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-[border-color,background-color,color,transform] duration-200 hover:border-[var(--border-card-hover)] hover:text-[var(--blue-link)] hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] motion-reduce:transform-none"
    >
      <span
        key={theme}
        className="inline-flex transition-transform duration-300 motion-reduce:transition-none"
      >
        {theme === 'dark' ? (
          <Sun className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Moon className="h-5 w-5" aria-hidden="true" />
        )}
      </span>
    </button>
  );

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    if (href === '/app') {
      if (onNavigate) {
        onNavigate(href);
      } else {
        window.location.href = href;
      }
      return;
    }

    if (currentPath !== '/') {
      if (onNavigate) {
        onNavigate('/', href);
      } else {
        window.location.href = `/${href}`;
      }
      return;
    }

    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-[var(--border-hairline)] transition-colors duration-200 ease-out ${
          scrolled
            ? 'bg-[var(--header-bg-scrolled)] shadow-[var(--header-shadow)] md:backdrop-blur-md'
            : 'bg-[var(--header-bg)] md:backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8 md:gap-4 lg:gap-8 lg:px-14">
          {/* Zone 1: Official transparent VARA emblem + VARA wordmark + Persian name */}
          <a
            href="#top"
            aria-label="هلدینگ وارا — بازگشت به بالای صفحه"
            onClick={(e) => handleNavClick(e, '#top')}
            className="group inline-flex min-w-0 items-center gap-2 rounded py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] sm:gap-2.5"
          >
            <span className="logo-emblem-enter inline-flex shrink-0">
              <img
                src="/vara-emblem.png"
                alt=""
                width={256}
                height={256}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain transition-transform duration-200 ease-out group-hover:rotate-[8deg] motion-reduce:transform-none sm:h-9 sm:w-9"
              />
            </span>
            <span className="logo-wordmark-enter inline-flex items-center gap-2 sm:gap-2.5">
              <img
                src="/vara-wordmark.png"
                alt="VARA"
                width={360}
                height={72}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="theme-wordmark h-[13px] w-auto shrink-0 object-contain sm:h-[14px]"
              />
              <span
                aria-hidden="true"
                className="h-4 w-px bg-[var(--border-card)]"
              />
              <span className="font-display text-[13px] font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--blue-link)] sm:text-[15px]">
                هلدینگ وارا
              </span>
            </span>
          </a>

          {/* Zone 2: Scrollspy-aware single-line desktop nav links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden lg:flex items-center lg:gap-6 text-[13px] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/app'
                  ? currentPath === item.href
                  : currentPath === '/' && activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap shrink-0 rounded py-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-center rounded-full bg-[var(--blue-link)] transition-transform duration-200 motion-reduce:transition-none ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile menu button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {themeToggleButton}
            <a
              href="/app"
              onClick={(e) => handleNavClick(e, '/app')}
              aria-current={currentPath === '/app' ? 'location' : undefined}
              className="btn-primary-blue hidden lg:inline-flex min-h-[38px] items-center justify-center rounded-full px-5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              دانلود اپ
            </a>
            <a
              ref={contactBtnRef}
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              aria-current={currentPath === '/' && activeSection === 'contact' ? 'location' : undefined}
              className={`btn-primary-blue hidden lg:inline-flex min-h-[38px] items-center justify-center rounded-full px-5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                currentPath === '/' && activeSection === 'contact'
                  ? 'ring-2 ring-[var(--blue-link)]'
                  : ''
              }`}
            >
              تماس
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'بستن منوی موبایل' : 'باز کردن منوی موبایل'}
              className="inline-flex lg:hidden h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-width mobile drawer with focus management, scroll lock, and clean close */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="منوی موبایل"
          className="fixed inset-x-0 top-16 bottom-0 z-40 lg:hidden flex flex-col justify-between overflow-y-auto overscroll-contain border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-6"
        >
          <nav aria-label="لینک‌های منوی موبایل" className="flex flex-col gap-2">
            {NAV_LINKS.map((item, idx) => {
              const isActive =
                item.href === '/app'
                  ? currentPath === item.href
                  : currentPath === '/' && activeSection === item.id;
              return (
                <a
                  key={item.href}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[46px] items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                    isActive
                      ? 'border-[var(--border-tint)] bg-[var(--bg-card)] text-[var(--blue-link)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-card)]/70 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-4 w-0.5 rounded-full bg-[var(--blue-link)]"
                    />
                  )}
                </a>
              );
            })}

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-5">
              <a
                href="/app"
                onClick={(e) => handleNavClick(e, '/app')}
                aria-current={currentPath === '/app' ? 'location' : undefined}
                className="btn-primary-blue inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                دانلود اپ
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                aria-current={currentPath === '/' && activeSection === 'contact' ? 'location' : undefined}
                className={`btn-primary-blue inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                  currentPath === '/' && activeSection === 'contact'
                    ? 'ring-2 ring-[var(--blue-link)]'
                    : ''
                }`}
              >
                تماس
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.requestAnimationFrame(() => {
                    menuButtonRef.current?.focus();
                  });
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                بستن منو
              </button>
            </div>
          </nav>

          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5 text-xs text-[var(--text-muted)]">
            <span>هلدینگ وارا</span>
            <span dir="ltr" className="font-mono text-[var(--text-secondary)]">
              varaholding.ir
            </span>
          </div>
        </div>
      )}
    </>
  );
}
