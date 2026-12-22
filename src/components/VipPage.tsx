import {
  ArrowRight,
  CalendarCheck,
  Crown,
  Download,
  FileDown,
  FileJson,
  Gauge,
  Infinity as InfinityIcon,
  LayoutTemplate,
  ShieldCheck,
  Cpu,
  FileOutput,
} from 'lucide-react';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';
import {useMagnetic} from '../hooks/useMagnetic';

interface VipPageProps {
  onNavigateHome: () => void;
  onNavigateDownload: () => void;
  embedded?: boolean;
}

const WORKFLOW_STEPS = [
  {
    num: '۱',
    title: 'دانلود نمونه',
    text: 'یک پروژه را باز کن و از منوی برنامه گزینه Export JSON را بزن تا فایل JSON پروژه دانلود شود. این فایل قالب استاندارد مدار در اپ است.',
  },
  {
    num: '۲',
    title: 'دادن نمونه به هوش مصنوعی',
    text: 'فایل JSON نمونه را به هوش مصنوعی بده و خواسته‌ات را بنویس؛ مثلاً: «بر اساس همین قالب، مدار راه‌اندازی ستاره‌مثلث با تایمر ۵ ثانیه بساز و فایل JSON آن را بده.»',
  },
  {
    num: '۳',
    title: 'گرفتن مدار جدید',
    text: 'هوش مصنوعی فایل JSON مدار تازه را تحویل می‌دهد.',
  },
  {
    num: '۴',
    title: 'بازکردن در اپ',
    text: 'در اپ گزینه Import JSON را بزن و فایل را انتخاب کن؛ مدار ساخته‌شده با همه شبکه‌ها و سمبل‌ها داخل اپ باز می‌شود و آماده اجرا و ویرایش است.',
  },
];

const VIP_FEATURES = [
  {
    icon: FileJson,
    title: 'وارد و خارج‌کردن JSON',
    text: 'ساخت مدار با هوش مصنوعی، جابه‌جایی پروژه بین گوشی‌ها و نگهداری نسخه پشتیبان از مدارها.',
  },
  {
    icon: LayoutTemplate,
    title: 'پنج قالب آماده صنعتی',
    text: 'راه‌اندازی مستقیم موتور با خودنگهدار، ستاره‌مثلث، چپ‌گرد راست‌گرد، نوار نقاله با سنسور و چراغ راهنمایی زمان‌دار؛ هر قالب با یک لمس به پروژه تبدیل می‌شود.',
  },
  {
    icon: FileDown,
    title: 'خروجی‌های حرفه‌ای',
    text: 'PDF مدار، عکس شبکه‌ها، مشاهده و کپی کد STL، فایل JSON پروژه و خروجی OB1 برای SIMATIC Manager.',
  },
  {
    icon: Gauge,
    title: 'شبیه‌سازی پیشرفته',
    text: 'اجرای گام‌به‌گام اسکن، تنظیم سرعت از ۰٫۲۵ تا ۲ برابر و تاریخچه تغییر ورودی‌ها و خروجی‌ها برای عیب‌یابی مدارهای ترتیبی و تایمردار.',
  },
  {
    icon: InfinityIcon,
    title: 'پروژه نامحدود',
    text: 'حساب رایگان حداکثر سه پروژه دارد؛ با VIP محدودیتی نیست.',
  },
  {
    icon: Cpu,
    title: 'اتصال ESP32',
    text: 'اتصال برد ESP32 برای کاربران VIP؛ از تست با برد مجازی تا خواندن ورودی‌های واقعی و گرفتن خروجی روی رله، با توقف امن هنگام STOP یا قطع اتصال.',
  },
  {
    icon: FileOutput,
    title: 'خروجی OB1 برای SIMATIC Manager',
    text: 'خروجی سورس OB1 از مدار ساخته‌شده در اپ، برای وارد کردن در STEP 7 و SIMATIC Manager و کامپایل روی بلوک‌های برنامه.',
  },
  {
    icon: CalendarCheck,
    title: 'آزمایش رایگان ۷ روزه VIP',
    text: 'آزمایش رایگان ۷ روزه VIP، یک‌بار برای هر حساب؛ همه قابلیت‌های VIP در این مدت فعال است.',
  },
];

const VIP_SCREENSHOTS = [
  {
    src: '/assets/vip/02-industrial-templates.jpg',
    caption: 'قالب‌های آماده صنعتی',
    alt: 'اسکرین‌شات کتابخانه قالب‌های آماده صنعتی در نسخه VIP اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/05-menu-json-import-export.jpg',
    caption: 'وارد و خارج‌کردن JSON',
    alt: 'اسکرین‌شات منوی وارد و خارج‌کردن فایل JSON در نسخه VIP اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/03-star-delta-circuit.jpg',
    caption: 'مدار ستاره‌مثلث ساخته‌شده در اپ',
    alt: 'اسکرین‌شات مدار راه‌اندازی ستاره‌مثلث در اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/04-menu-exports-pdf-png-stl.jpg',
    caption: 'خروجی‌های PDF، عکس و STL',
    alt: 'اسکرین‌شات منوی خروجی‌های حرفه‌ای PDF و عکس و کد STL در نسخه VIP اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/06-advanced-simulation.jpg',
    caption: 'شبیه‌سازی پیشرفته و تنظیم سرعت',
    alt: 'اسکرین‌شات شبیه‌سازی پیشرفته با اجرای گام‌به‌گام و تنظیم سرعت در نسخه VIP اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/07-advanced-simulation-history.jpg',
    caption: 'تاریخچه تغییر ورودی‌ها و خروجی‌ها',
    alt: 'اسکرین‌شات تاریخچه تغییر ورودی‌ها و خروجی‌ها در شبیه‌سازی پیشرفته نسخه VIP اپ',
    width: 756,
    height: 1344,
  },
  {
    src: '/assets/vip/08-star-delta-ladder-export.jpg',
    caption: 'خروجی مدار ستاره‌مثلث',
    alt: 'تصویر خروجی گرفته‌شده از مدار لدر ستاره‌مثلث در نسخه VIP اپ',
    width: 1360,
    height: 1708,
    contain: true,
  },
];

const VIP_PLANS = [
  {duration: 'یک‌ماهه', featured: false},
  {duration: 'دوماهه', featured: true},
  {duration: 'سه‌ماهه', featured: false},
];

export default function VipPage({onNavigateHome, onNavigateDownload, embedded = false}: VipPageProps) {
  const downloadBtnRef = useMagnetic<HTMLButtonElement>(0.16);

  return (
    <div className={embedded ? "bg-[var(--bg-canvas)] text-[var(--text-primary)]" : "min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]"}>
      {/* Top Breadcrumb Navigation */}
      {!embedded && (<section className="border-b border-[var(--border-hairline)] bg-[var(--bg-stage)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between border-x border-[var(--border-hairline)] px-5 py-4 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="بازگشت به صفحه اصلی هلدینگ وارا"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded text-xs font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span>بازگشت به صفحه اصلی هلدینگ وارا</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNavigateDownload}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-4 py-1.5 text-xs font-semibold text-[var(--blue-link)] transition-colors duration-150 hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>دانلود اپلیکیشن</span>
            </button>
            <span
              dir="ltr"
              className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline-block"
            >
              SIMATIC LAD Studio Mobile · VIP
            </span>
          </div>
        </div>
      </section>)}

      {/* Main VIP Content */}
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {/* Header Block */}
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded border border-[var(--border-tint)] bg-[var(--blue-tint)] px-3.5 py-1.5 text-xs font-medium text-[var(--blue-link)]">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>بخش VIP اپلیکیشن</span>
            </div>
            <WordReveal
              as={embedded ? "h2" : "h1"}
              immediate
              text="مدارت را به هوش مصنوعی بگو، داخل اپ بازش کن"
              className="mt-4 font-display text-[clamp(1.85rem,4.2vw,3.2rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="mt-5 text-base leading-[1.9] text-[var(--text-secondary)] sm:text-lg">
              با VIP لازم نیست هر مدار را از صفر و با دست بچینی. یک پروژه نمونه را به‌صورت فایل
              JSON از اپ دانلود کن، همان فایل را به هوش مصنوعی بده و مدار دلخواهت را توضیح بده؛ هوش
              مصنوعی بر اساس همان قالب، فایل JSON مدار جدید را می‌سازد. بعد فایل را داخل اپ وارد کن
              تا مدار آماده روی صفحه باز شود؛ اجرایش کن، تغییرش بده و تستش کن.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Workflow */}
        <Reveal delayMs={80}>
          <h2 className="mt-16 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            روند کار، قدم‌به‌قدم
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step, idx) => (
            <Reveal key={step.num} delayMs={idx * 50}>
              <div className="surface-card h-full rounded-lg p-5">
                <span className="font-display text-sm font-bold tabular-nums text-[var(--blue-link)]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* VIP Features */}
        <Reveal delayMs={80}>
          <h2 className="mt-16 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            قابلیت‌های VIP
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIP_FEATURES.map((feature, idx) => (
            <Reveal key={feature.title} delayMs={idx * 50}>
              <div className="surface-card h-full rounded-lg p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                  <feature.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  {feature.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Screenshots */}
        <Reveal delayMs={80}>
          <h2 className="mt-16 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            نگاهی به قابلیت‌های VIP در اپ
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {VIP_SCREENSHOTS.map((shot, idx) => (
            <Reveal key={shot.src} delayMs={idx * 40}>
              <figure className="surface-card h-full overflow-hidden rounded-xl border border-[var(--border-card)] p-2">
                <div className="overflow-hidden rounded-lg border border-[var(--border-card-hover)] bg-[var(--bg-stage)]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    width={shot.width}
                    height={shot.height}
                    className={`aspect-[9/16] w-full ${'contain' in shot && shot.contain ? 'object-contain' : 'object-cover object-top'}`}
                  />
                </div>
                <figcaption className="px-1.5 py-2.5 text-center text-xs font-semibold leading-6 text-[var(--text-secondary)]">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Activation Note */}
        <Reveal delayMs={120}>
          <div className="mt-14 flex items-start gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-5 text-sm leading-[1.9] text-[var(--text-secondary)]">
            <ShieldCheck
              className="mt-1 h-5 w-5 shrink-0 text-[var(--blue-link)]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-display font-bold text-[var(--text-primary)]">فعال‌سازی: </strong>
              VIP توسط مدیر فعال می‌شود؛ از بخش پروفایل داخل اپ درخواست VIP بفرست تا پس از بررسی
              فعال شود.
            </p>
          </div>
        </Reveal>

        {/* Yellow Subscription Box */}
        <Reveal delayMs={140}>
          <section
            aria-labelledby="vip-pricing-title"
            className="mt-8 rounded-xl border-2 border-[#F59E0B] bg-[#FEF3C7] p-6 text-[#451A03] sm:p-10"
          >
            <div className="flex items-center gap-2.5">
              <Crown className="h-6 w-6 text-[#B45309]" aria-hidden="true" />
              <h2 id="vip-pricing-title" className="font-display text-xl font-bold sm:text-2xl">
                هزینه اشتراک VIP
              </h2>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-[1.9] text-[#78350F]">
              اشتراک VIP در سه بازه یک‌ماهه، دوماهه و سه‌ماهه ارائه می‌شود. مبلغ هر اشتراک به‌زودی
              در همین بخش اعلام می‌شود.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VIP_PLANS.map((plan) => (
                <div
                  key={plan.duration}
                  className={
                    plan.featured
                      ? 'rounded-lg border-2 border-[#D97706] bg-[#FFFBEB] p-6 text-center shadow-sm sm:-translate-y-1.5'
                      : 'rounded-lg border border-[#FCD34D] bg-[#FFFBEB] p-6 text-center'
                  }
                >
                  <h3 className="font-display text-base font-bold">{plan.duration}</h3>
                  <p className="mt-4 font-display text-lg font-bold text-[#B45309]">
                    به‌زودی اعلام می‌شود
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-[#92400E]">
                    دسترسی کامل به همه قابلیت‌های VIP
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Bottom Actions */}
        {!embedded && (<div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row">
          <button
            ref={downloadBtnRef}
            type="button"
            onClick={onNavigateDownload}
            className="btn-primary-blue inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>دانلود اپلیکیشن</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-7 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <span>بازگشت به صفحه اصلی</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>)}
      </div>
    </div>
  );
}
