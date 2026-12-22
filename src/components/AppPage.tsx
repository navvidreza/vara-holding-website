import {ArrowRight, Crown, Download, FileText, Sparkles} from 'lucide-react';
import DownloadAppPage from './DownloadAppPage';
import GuidePage from './GuidePage';
import ProductSection from './ProductSection';
import {Reveal} from './Reveal';
import {AppSliderSection, VipSliderSection} from './SliderSections';
import VipPage from './VipPage';
import WordReveal from './WordReveal';
import {scrollToSection} from '../hooks/useActiveSection';

interface AppPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

const APP_ANCHORS = [
  {hash: '#app-intro', label: 'معرفی اپ'},
  {hash: '#download', label: 'دانلود'},
  {hash: '#changes', label: 'تغییرات نسخه 1.3.0'},
  {hash: '#vip', label: 'VIP و آزمایش رایگان'},
  {hash: '#tutorials', label: 'آموزش‌های VIP'},
  {hash: '#guide', label: 'راهنمای نصب و استفاده'},
];

const VERSION_130_CHANGES = [
  {
    title: 'اتصال ESP32 برای کاربران VIP',
    text: 'اتصال برد ESP32 به اپ؛ از تست با برد مجازی تا خواندن ورودی‌های واقعی و گرفتن خروجی روی رله، با توقف امن هنگام STOP یا قطع اتصال.',
  },
  {
    title: 'منوی کشویی تازه',
    text: 'منوی کشویی تازه برای دسترسی سریع‌تر به بخش‌های اپ، پروژه‌ها و خروجی‌ها.',
  },
  {
    title: 'تم روشن اصلاح‌شده',
    text: 'تم روشن اپ اصلاح و خواناتر شده است تا کار با مدار در نور روز هم راحت باشد.',
  },
  {
    title: 'سرعت بیشتر',
    text: 'سرعت بیشتر در باز شدن اپ، جابه‌جایی بین بخش‌ها و اجرای شبیه‌سازی مدار.',
  },
  {
    title: 'ورود حساب از راه سرور با تأیید مدیر',
    text: 'ورود حساب از راه سرور انجام می‌شود و حساب تازه پس از تأیید مدیر فعال می‌شود؛ برای ورود اتصال اینترنت نیاز است.',
  },
];

export default function AppPage({onNavigate}: AppPageProps) {
  const goAnchor = (hash: string) => {
    try {
      window.history.pushState(null, '', `/app${hash}`);
    } catch {
      window.location.hash = hash.replace('#', '');
    }
    scrollToSection(hash);
  };

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* App page hero */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-stage)]">
        <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-14 sm:px-10 sm:py-20 lg:px-14">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            aria-label="بازگشت به صفحه اصلی هلدینگ وارا"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded text-xs font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span>بازگشت به صفحه اصلی هلدینگ وارا</span>
          </button>

          <Reveal>
            <div className="mt-8 max-w-3xl">
              <p className="section-kicker">صفحه اپ · معرفی، دانلود، VIP، آموزش‌ها و راهنما</p>
              <WordReveal
                as="h1"
                immediate
                text="اپ SIMATIC LAD Studio Mobile"
                className="mt-4 font-display text-[clamp(1.95rem,4.4vw,3.4rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]"
              />
              <p className="mt-5 text-base leading-[1.95] text-[var(--text-secondary)] sm:text-lg">
                شبیه‌ساز و ویرایشگر لدر PLC زیمنس روی گوشی اندرویدی؛ با ۶۵ قطعه S7، اجرای زنده
                مدار و کنترل قوانین لاجیک زیمنس، برای آموزش، تست منطق برنامه و تمرین بدون نیاز به
                سخت‌افزار صنعتی. دانلود، آزمایش رایگان ۷ روزه VIP و راهنمای نصب و استفاده، همه
                در همین صفحه است.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goAnchor('#download')}
                className="btn-primary-blue inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-8 py-3 text-sm font-bold transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                دانلود نسخه اندروید
              </button>
              <button
                type="button"
                onClick={() => goAnchor('#vip')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-7 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <Crown className="h-4 w-4 text-[var(--blue-link)]" aria-hidden="true" />
                بخش VIP و آزمایش رایگان
              </button>
              <button
                type="button"
                onClick={() => goAnchor('#tutorials')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-7 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <Sparkles className="h-4 w-4 text-[var(--blue-link)]" aria-hidden="true" />
                آموزش‌های VIP
              </button>
              <button
                type="button"
                onClick={() => goAnchor('#guide')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-7 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <FileText className="h-4 w-4 text-[var(--blue-link)]" aria-hidden="true" />
                راهنمای استفاده
              </button>
            </div>
          </Reveal>

          <nav aria-label="بخش‌های صفحه اپ" className="mt-10 flex flex-wrap gap-2">
            {APP_ANCHORS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => goAnchor(item.hash)}
                className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-4 py-1.5 text-xs font-semibold text-[var(--blue-link)] transition-colors duration-150 hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* App introduction */}
      <div id="app-intro" className="scroll-mt-20">
        <ProductSection onNavigate={onNavigate} />
        <AppSliderSection onNavigate={onNavigate} />
      </div>

      {/* Download */}
      <section id="download" className="scroll-mt-20" aria-label="دانلود اپلیکیشن">
        <DownloadAppPage
          embedded
          onNavigateHome={() => onNavigate('/')}
          onNavigateGuide={() => goAnchor('#guide')}
          onNavigateVip={() => goAnchor('#vip')}
        />
      </section>

      {/* Version 1.3.0 changes */}
      <section
        id="changes"
        className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-section)]"
        aria-labelledby="changes-title"
      >
        <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
          <Reveal>
            <div className="max-w-3xl">
              <p className="section-kicker">تازه‌های اپ</p>
              <h2
                id="changes-title"
                className="mt-3.5 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--text-primary)] [text-wrap:balance]"
              >
                تغییرات نسخه 1.3.0
              </h2>
              <p className="mt-4 text-[15px] leading-[1.95] text-[var(--text-secondary)] sm:text-base">
                مهم‌ترین تغییرات این نسخه از اپ، از اتصال ESP32 تا ورود حساب از راه سرور:
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VERSION_130_CHANGES.map((change, idx) => (
              <Reveal key={change.title} delayMs={idx * 50}>
                <div className="surface-card h-full rounded-lg p-5">
                  <span className="inline-flex items-center gap-2 font-display text-xs font-semibold tabular-nums text-[var(--blue-link)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    ۰{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                    {change.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.9] text-[var(--text-secondary)] sm:text-[13px]">
                    {change.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VIP */}
      <section id="vip" className="scroll-mt-20" aria-label="بخش VIP اپلیکیشن">
        <VipPage
          embedded
          onNavigateHome={() => onNavigate('/')}
          onNavigateDownload={() => goAnchor('#download')}
        />
        <div id="tutorials" className="scroll-mt-20">
          <VipSliderSection onNavigate={onNavigate} />
        </div>
      </section>

      {/* Install + usage guide */}
      <section id="guide" className="scroll-mt-20" aria-label="راهنمای نصب و استفاده از اپ">
        <GuidePage
          embedded
          onNavigateHome={() => onNavigate('/')}
          onNavigateDownload={() => goAnchor('#download')}
        />
      </section>
    </div>
  );
}
