import {ArrowLeft, Blocks, Download, Play, Smartphone} from 'lucide-react';
import {Reveal} from './Reveal';

interface HomeAppIntroProps {
  onNavigate: (path: string, hash?: string) => void;
}

export default function HomeAppIntro({onNavigate}: HomeAppIntroProps) {
  return (
    <section
      id="app"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-section)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="section-kicker">محصول نرم‌افزاری وارا</p>
            <h2 className="mt-3.5 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]">
              اپ <span dir="ltr" className="inline-block">SIMATIC LAD Studio Mobile</span>؛
              استودیوی لدر زیمنس روی گوشی
            </h2>
            <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.95] text-[var(--text-secondary)] sm:text-base">
              یکی از کارهای هلدینگ وارا، اپلیکیشن اندرویدی آموزش، تمرین و شبیه‌سازی مدار لدر PLC
              زیمنس است؛ با ۶۵ قطعه S7، اجرای زنده مدار و کنترل قوانین لاجیک زیمنس، بدون نیاز به
              سخت‌افزار صنعتی. معرفی کامل، دانلود، بخش VIP و راهنمای استفاده در صفحه جدا‌ی اپ است.
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5 text-xs font-medium text-[var(--text-secondary)]">
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-2">
                <Blocks className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                ۶۵ قطعه S7
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-2">
                <Play className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                اجرای زنده مدار لدر
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-2">
                <Smartphone className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                اندروید ۶ به بالا
              </li>
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/app"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app');
                }}
                className="btn-primary-blue inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-8 py-3 text-sm font-bold transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                دانلود اپ
              </a>
              <a
                href="/app#guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app', '#guide');
                }}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-7 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                راهنمای استفاده
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2 shadow-sm">
              <img
                src="/assets/aistudio/01-app-ladder-running_52550352.png"
                alt="اسکرین‌شات اجرای زنده مدار لدر در اپ SIMATIC LAD Studio Mobile"
                loading="lazy"
                decoding="async"
                width={752}
                height={1338}
                className="aspect-[9/16] w-full rounded-xl object-cover object-top"
              />
              <figcaption className="px-2 py-3 text-center text-xs font-semibold leading-6 text-[var(--text-secondary)]">
                اجرای زنده مدار لدر و پایش ورودی و خروجی‌ها در اپ
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
