import {useEffect, useRef, useState} from 'react';
import {ArrowLeft} from 'lucide-react';
import {scrollToSection} from '../hooks/useActiveSection';
import AutoSlider from './AutoSlider';
import {COMPANY_SLIDES} from '../data/sliderContent';
import {useMagnetic} from '../hooks/useMagnetic';

const HERO_SERVICE_STRIP = [
  {id: '۰۱', label: 'تابلوسازی قدرت و فرمان', href: '#services'},
  {id: '۰۲', label: 'برنامه‌نویسی PLC زیمنس', href: '#services'},
  {id: '۰۳', label: 'درایو و کنترل موتور', href: '#services'},
  {id: '۰۴', label: 'راه‌اندازی و پشتیبانی', href: '#services'},
  {id: '۰۵', label: 'محصول نرم‌افزاری', href: '#app'},
] as const;

const HERO_LINE_1 = ['از', 'طراحی', 'تابلو'];
const HERO_LINE_2 = ['تا', 'راه‌اندازی', 'خط', 'تولید'];

export default function HeroSection() {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);
  const mouseLightRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const [headlineVisible, setHeadlineVisible] = useState(false);

  const primaryBtnRef = useMagnetic<HTMLAnchorElement>(0.18);
  const secondaryBtnRef = useMagnetic<HTMLAnchorElement>(0.15);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeadlineVisible(true);
      return;
    }

    const raf = window.requestAnimationFrame(() => setHeadlineVisible(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Soft dark-navy mouse light + subtle 2-layer mouse parallax (photo vs headline)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const heroEl = heroSectionRef.current;
    if (!heroEl || prefersReduced.matches || !finePointer.matches) return;

    let rafId = 0;
    let heroRect: DOMRect | null = null;
    let isInside = false;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currParallaxX = 0;
    let currParallaxY = 0;

    const updateRect = () => {
      if (heroEl) heroRect = heroEl.getBoundingClientRect();
    };

    const animate = () => {
      // Lerp mouse light position smoothly
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      // Lerp subtle parallax offset
      currParallaxX += (targetParallaxX - currParallaxX) * 0.08;
      currParallaxY += (targetParallaxY - currParallaxY) * 0.08;

      if (mouseLightRef.current) {
        mouseLightRef.current.style.transform = `translate3d(${(currentX - 260).toFixed(1)}px, ${(currentY - 260).toFixed(1)}px, 0)`;
        mouseLightRef.current.style.opacity = isInside ? '1' : '0';
      }

      // Counter-parallax on panel photo layer
      if (photoParallaxRef.current) {
        photoParallaxRef.current.style.transform = `translate3d(${(-currParallaxX * 7.5).toFixed(1)}px, ${(-currParallaxY * 5.5).toFixed(1)}px, 0) scale(1.025)`;
      }

      // Parallax on headline text layer (with scroll offset)
      if (parallaxRef.current) {
        const scrollShift = Math.min(26, Math.max(0, window.scrollY * 0.08));
        parallaxRef.current.style.transform = `translate3d(${(currParallaxX * 5).toFixed(1)}px, ${(currParallaxY * 3.5 + scrollShift).toFixed(1)}px, 0)`;
      }

      if (!isInside && Math.abs(currParallaxX) < 0.01 && Math.abs(currParallaxY) < 0.01) {
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const onPointerEnter = (e: PointerEvent) => {
      isInside = true;
      updateRect();
      if (heroRect) {
        targetX = e.clientX - heroRect.left;
        targetY = e.clientY - heroRect.top;
        currentX = targetX;
        currentY = targetY;
      }
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!heroRect) updateRect();
      if (!heroRect || heroRect.width === 0 || heroRect.height === 0) return;

      targetX = e.clientX - heroRect.left;
      targetY = e.clientY - heroRect.top;

      targetParallaxX = Math.max(-1, Math.min(1, (targetX / heroRect.width) * 2 - 1));
      targetParallaxY = Math.max(-1, Math.min(1, (targetY / heroRect.height) * 2 - 1));

      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const onPointerLeave = () => {
      isInside = false;
      targetParallaxX = 0;
      targetParallaxY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const onScroll = () => {
      if (!rafId && !isInside && parallaxRef.current) {
        const scrollShift = Math.min(26, Math.max(0, window.scrollY * 0.08));
        parallaxRef.current.style.transform = `translate3d(0, ${scrollShift.toFixed(2)}px, 0)`;
      }
    };

    heroEl.addEventListener('pointerenter', onPointerEnter, {passive: true});
    heroEl.addEventListener('pointermove', onPointerMove, {passive: true});
    heroEl.addEventListener('pointerleave', onPointerLeave, {passive: true});
    window.addEventListener('resize', updateRect, {passive: true});
    window.addEventListener('scroll', onScroll, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointerenter', onPointerEnter);
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', onScroll);
      if (mouseLightRef.current) mouseLightRef.current.style.opacity = '0';
      if (photoParallaxRef.current) photoParallaxRef.current.style.transform = '';
      if (parallaxRef.current) parallaxRef.current.style.transform = '';
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      id="top"
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      {/* Theme scrim over genuine industrial panel photo + masked drifting hairline grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={photoParallaxRef} className="absolute inset-0 overflow-hidden will-change-transform motion-reduce:transform-none">
          <img
            src="/assets/aistudio/vara-panel-background_7a2f4b97.jpg"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="hero-photo h-full w-full object-cover object-center mix-blend-luminosity filter contrast-125"
          />
          <div className="absolute inset-0" style={{backgroundColor: 'var(--hero-overlay)'}} />
        </div>

        <div className="hero-grid-mask absolute inset-0">
          <div className="hero-grid-drift blueprint-grid absolute -inset-8 opacity-90" />
        </div>

        {/* Controlled soft dark-navy cursor light (contained strictly within hero) */}
        <div
          ref={mouseLightRef}
          className="pointer-events-none absolute top-0 left-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform motion-reduce:hidden"
          style={{
            background:
              'radial-gradient(circle, var(--spotlight-hero-strong) 0%, var(--spotlight-hero-soft) 36%, var(--spotlight-hero-fade) 70%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl border-x border-[var(--border-hairline)]">
        {/* Spacious Modern Typographic Hero + kinetic word reveal & solid steel-navy underline */}
        <div
          ref={parallaxRef}
          className="relative px-5 pt-24 pb-20 text-center will-change-transform motion-reduce:transform-none sm:px-10 sm:pt-32 sm:pb-24 lg:px-14 lg:pt-36 lg:pb-28"
        >
          {/* Architectural hairline intersection crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[5px] -right-[5px] h-2.5 w-2.5 text-[var(--border-card-hover)]"
          >
            <svg viewBox="0 0 10 10" className="h-full w-full stroke-current" strokeWidth="1">
              <path d="M5 0V10M0 5H10" />
            </svg>
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 text-[var(--border-card-hover)]"
          >
            <svg viewBox="0 0 10 10" className="h-full w-full stroke-current" strokeWidth="1">
              <path d="M5 0V10M0 5H10" />
            </svg>
          </span>

          <p className="hero-enter section-kicker">
            هلدینگ وارا · برق و اتوماسیون صنعتی
          </p>

          <h1
            data-visible={headlineVisible ? 'true' : 'false'}
            className="mx-auto mt-6 max-w-5xl font-display text-[clamp(2.1rem,6.2vw,5.25rem)] font-bold leading-[1.28] tracking-[-0.022em] text-[var(--text-primary)] sm:leading-[1.2] [text-wrap:balance]"
          >
            <span className="sr-only">از طراحی تابلو تا راه‌اندازی خط تولید</span>

            <span aria-hidden="true" className="block">
              {HERO_LINE_1.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span className="inline-block overflow-hidden align-top py-[0.14em] -my-[0.14em]">
                    <span
                      className="word-reveal-inner inline-block"
                      style={{
                        transitionDelay: headlineVisible ? `${60 + idx * 45}ms` : '0ms',
                      }}
                    >
                      {word}
                    </span>
                  </span>
                  {idx < HERO_LINE_1.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>

            <span aria-hidden="true" className="relative mt-1 inline-block pb-2 sm:mt-2 sm:pb-3">
              <span>
                {HERO_LINE_2.map((word, idx) => (
                  <span key={`${word}-${idx}`}>
                    <span className="inline-block overflow-hidden align-top py-[0.14em] -my-[0.14em]">
                      <span
                        className="word-reveal-inner inline-block text-[var(--text-primary)]"
                        style={{
                          transitionDelay: headlineVisible
                            ? `${60 + (HERO_LINE_1.length + idx) * 45}ms`
                            : '0ms',
                        }}
                      >
                        {word}
                      </span>
                    </span>
                    {idx < HERO_LINE_2.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </span>

              {/* Animated flat steel-navy underline beneath the key phrase */}
              <span
                className="hero-slogan-underline pointer-events-none absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--blue-primary)]"
              />
            </span>
          </h1>

          <p className="hero-enter hero-enter-delay-2 mx-auto mt-7 max-w-[54ch] text-base leading-[1.9] text-[var(--text-secondary)] sm:mt-8 sm:text-[18px] sm:leading-[1.85]">
            طراحی و ساخت تابلوهای برق قدرت و فرمان، برنامه‌نویسی{' '}
            <span
              dir="ltr"
              className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]"
            >
              PLC
            </span>{' '}
            زیمنس و راه‌اندازی سیستم‌های کنترل صنعتی.
          </p>

          <div className="hero-enter hero-enter-delay-3 mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12">
            <a
              ref={primaryBtnRef}
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#services');
              }}
              className="btn-primary-blue inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-[background-color,box-shadow,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              <span>مشاهده خدمات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              ref={secondaryBtnRef}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)]/90 px-7 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-[border-color,background-color,color,transform,box-shadow] duration-200 ease-out hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              تماس
            </a>
          </div>
          {/* Design 1 stats row */}
          <dl className="hero-enter hero-enter-delay-4 mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--border-hairline)] text-center sm:grid-cols-4">
            {[
              {value: '۶', label: 'حوزه فعالیت تخصصی'},
              {value: 'S7-300/400/1200/1500', label: 'خانواده PLC زیمنس'},
              {value: '۶۵', label: 'قطعه S7 در اپ'},
              {value: '۵', label: 'مرحله مسیر همکاری'},
            ].map((stat) => (
              <div key={stat.label} className="min-w-0 bg-[var(--bg-card)]/90 px-2 py-4 sm:px-3">
                <dd className={`font-display font-bold leading-tight tabular-nums text-[var(--text-primary)] ${stat.value.length > 10 ? "text-[13px] sm:text-lg" : "text-base sm:text-2xl"}`} dir="auto">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-[11px] font-medium leading-snug text-[var(--text-muted)] [overflow-wrap:anywhere] sm:text-xs">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          {/* Company intro auto-slider (top-center) */}
          <div className="hero-enter hero-enter-delay-4 mt-10 text-right sm:mt-12">
            <AutoSlider
              id="company-slider"
              ariaLabel="معرفی هلدینگ وارا"
              slides={COMPANY_SLIDES}
              intervalMs={5000}
            />
          </div>
        </div>

        {/* Minimal Hairline Strip of 6 Activity Areas with lively hover indicator */}
        <nav
          aria-label="مرور سریع حوزه‌های فعالیت"
          className="hero-enter hero-enter-delay-4 border-t border-[var(--border-hairline)]"
        >
          <div className="grid grid-cols-2 gap-px bg-[var(--border-hairline)] sm:grid-cols-5">
            {HERO_SERVICE_STRIP.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="group relative flex min-h-[56px] last:col-span-2 sm:last:col-span-1 items-center justify-between gap-2 overflow-hidden bg-[var(--bg-stage)]/95 px-3 py-3 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue-primary)] sm:px-4 sm:text-xs"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-right scale-x-0 bg-[var(--blue-primary)] transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
                <span className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none leading-snug">
                  {item.label}
                </span>
                <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--text-muted)] transition-[color,transform] duration-200 group-hover:-translate-x-0.5 group-hover:text-[var(--blue-link)] motion-reduce:transform-none">
                  {item.id}
                </span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
