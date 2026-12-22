import {ArrowLeft, ArrowRight, ChevronDown, Crown, Download, FileText, ShieldCheck, Smartphone} from 'lucide-react';
import {useState} from 'react';
import {APP_FEATURES} from '../data/varaContent';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';
import {useMagnetic} from '../hooks/useMagnetic';

interface DownloadAppPageProps {
  onNavigateHome: () => void;
  onNavigateGuide: () => void;
  onNavigateVip: () => void;
  embedded?: boolean;
}

export default function DownloadAppPage({onNavigateHome, onNavigateGuide, onNavigateVip, embedded = false}: DownloadAppPageProps) {
  const [changelogOpen, setChangelogOpen] = useState(false);
  const downloadV51Ref = useMagnetic<HTMLAnchorElement>(0.16);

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
              onClick={onNavigateGuide}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-4 py-1.5 text-xs font-semibold text-[var(--blue-link)] transition-colors duration-150 hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>راهنمای استفاده از اپ</span>
            </button>
            <span
              dir="ltr"
              className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline-block"
            >
              SIMATIC LAD Studio Mobile · APK
            </span>
          </div>
        </div>
      </section>)}

      {/* Main Download Content */}
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {/* Header Block */}
        <Reveal>
          <div className="max-w-3xl">
            <p className="section-kicker">محصول نرم‌افزاری · دریافت فایل نصب اندروید</p>
            <WordReveal
              as={embedded ? "h2" : "h1"}
              immediate
              text="دانلود اپلیکیشن SIMATIC LAD Studio Mobile"
              className="mt-4 font-display text-[clamp(1.95rem,4.4vw,3.4rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="mt-5 text-base leading-[1.9] text-[var(--text-secondary)] sm:text-lg">
              شبیه‌ساز و ویرایشگر لدر{' '}
              <span dir="ltr" className="inline-block font-mono text-[0.92em] text-[var(--text-primary)]">
                PLC
              </span>{' '}
              زیمنس روی گوشی اندرویدی؛ طراحی‌شده برای آموزش، تست منطق برنامه و تمرین بدون نیاز به
              سخت‌افزار صنعتی.
            </p>
          </div>
        </Reveal>

        {/* 4 Core Features Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {APP_FEATURES.map((feature, idx) => (
            <Reveal key={feature.id} delayMs={idx * 50}>
              <div className="surface-card h-full rounded-lg p-5">
                <span className="font-display text-xs font-semibold tabular-nums text-[var(--blue-link)]">
                  ۰{idx + 1}
                </span>
                <h2 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                  {feature.title}
                </h2>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Designated APK Download Card for v1.0.51 */}
        <Reveal delayMs={120}>
          <div className="surface-card relative mt-12 overflow-hidden rounded-xl border border-[var(--border-card)] p-7 sm:p-10 lg:p-12">
            {/* Top steel rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--blue-primary)]"
            />

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded border border-[var(--border-tint)] bg-[var(--blue-tint)] px-3 py-1 text-xs font-medium text-[var(--blue-link)]">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>نسخه جدید و پایدار · بسته نصبی رسمی اندروید</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  SIMATIC LAD Studio Mobile v1.0.51
                </h3>

                <p className="text-sm leading-[1.9] text-[var(--text-secondary)]">
                  برای ورود به اپ، ساخت حساب و تأیید مدیر لازم است و اتصال اینترنت برای ورود نیاز است.
                </p>
              </div>

              {/* Active Download CTA for v1.0.51 */}
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <a
                  ref={downloadV51Ref}
                  href="/SIMATIC-LAD-Studio-Mobile-v1.0.51.apk"
                  download="SIMATIC-LAD-Studio-Mobile-v1.0.51.apk"
                  className="btn-primary-blue inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-8 py-3 text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>دانلود نسخه اندروید</span>
                </a>

                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  نسخه 1.0.51 · حجم ۳٫۲ مگابایت · اندروید ۶ به بالا
                </p>
                <p dir="ltr" className="max-w-full break-all text-left font-mono text-[10px] leading-relaxed text-[var(--text-muted)]">
                  SHA-256: 79d472024fac4596c26377b83a43c21558db7590c068fcfaec509ddf3eedf993
                </p>
              </div>
            </div>

            {/* Technical Specifications Strip */}
            <div className="mt-10 border-t border-[var(--border-hairline)] pt-8">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-stage)]/80 p-3.5">
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">شماره نسخه</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    1.0.51
                  </p>
                </div>

                <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-stage)]/80 p-3.5">
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">حجم فایل</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    ۳٫۲ مگابایت
                  </p>
                </div>

                <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-stage)]/80 p-3.5">
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">سیستم‌عامل هدف</span>
                  <p className="mt-1 font-sans text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                    اندروید ۶.۰ به بالا
                  </p>
                </div>

                <div className="rounded border border-[var(--border-hairline)] bg-[var(--bg-stage)]/80 p-3.5">
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">فرمت بسته</span>
                  <p dir="ltr" className="mt-1 font-mono text-xs font-semibold text-[var(--blue-link)] sm:text-sm">
                    APK · Android Package
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* VIP Section Card */}
        <Reveal delayMs={130}>
          <div className="surface-card relative mt-8 overflow-hidden rounded-xl border border-[var(--border-card)] p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#F59E0B]"
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded border border-[#FCD34D] bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>بخش VIP</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  مدارت را به هوش مصنوعی بگو، داخل اپ بازش کن
                </h3>
                <p className="mt-3 text-sm leading-[1.9] text-[var(--text-secondary)]">
                  با نسخه VIP مدار را با فایل JSON و هوش مصنوعی بساز، از پنج قالب آماده صنعتی و
                  خروجی‌های PDF و STL استفاده کن و پروژه نامحدود داشته باش؛ هفت روز اول هم رایگان
                  امتحانش کن.
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateVip}
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-3 text-sm font-bold text-[#451A03] transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
              >
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span>مشاهده نسخه VIP</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Changelog Accordion Section for version 1.0.51 */}
        <Reveal delayMs={140}>
          <div className="surface-card mt-8 overflow-hidden rounded-xl border border-[var(--border-card)]">
            <button
              type="button"
              onClick={() => setChangelogOpen((prev) => !prev)}
              aria-expanded={changelogOpen}
              aria-controls="version-151-changelog-panel"
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-right transition-colors duration-150 hover:bg-[var(--bg-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    تغییرات نسخه 1.0.51
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    مشاهده جزئیات قابلیت‌های جدید VIP، اصلاحات و نکات نصب
                  </p>
                </div>
              </div>

              <ChevronDown
                className={`h-5 w-5 text-[var(--text-secondary)] transition-transform duration-200 motion-reduce:transition-none ${
                  changelogOpen ? 'rotate-180 text-[var(--blue-link)]' : 'rotate-0'
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="version-151-changelog-panel"
              role="region"
              aria-hidden={!changelogOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                changelogOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-stage)]/70 p-5 sm:p-8 space-y-6 text-sm text-[var(--text-secondary)]">
                  <div>
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--blue-link)]">
                      چه چیزهایی در این نسخه تازه است
                    </h4>
                    <ul className="mt-3 space-y-3 pr-4 list-disc text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]/90">
                      <li>
                        <strong className="text-[var(--text-primary)]">حساب VIP واقعی شد:</strong> تیک VIP از فرم ثبت‌نام حذف شد؛ حساب تازه به‌صورت عادی ساخته می‌شود و فعال‌سازی VIP فقط توسط مدیر انجام می‌شود.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">صفحه «ارتقا به VIP»</strong> داخل اپ اضافه شد؛ قابلیت‌های ویژه برای حساب عادی با قفل دیده می‌شوند تا کاربر بداند چه چیزی می‌خرد.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">کتابخانه قالب‌های آماده صنعتی</strong> برای کاربران VIP: راه‌اندازی مستقیم موتور با خودنگهدار، ستاره‌مثلث، چپ‌گرد راست‌گرد، نوار نقاله با سنسور و چراغ راهنمایی زمان‌دار. با یک ضربه، مدار کامل به‌صورت پروژه تازه ساخته می‌شود.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">خروجی‌های حرفه‌ای VIP:</strong> فایل JSON برای انتقال پروژه، گزارش PDF، عکس مدار و مشاهده کد STL برای گزارش و تحویل.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">شبیه‌سازی پیشرفته VIP:</strong> اجرای گام‌به‌گام مدار، تنظیم سرعت شبیه‌سازی از 0.25 تا 2 برابر و تاریخچه تغییرات ورودی و خروجی‌ها.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">محدودیت منصفانه نسخه رایگان:</strong> حساب رایگان حداکثر سه پروژه دارد و حساب VIP پروژه نامحدود.
                      </li>
                      <li>
                        <strong className="text-[var(--text-primary)]">دوره آزمایشی VIP:</strong> هر حساب یک بار می‌تواند هفت روز همه قابلیت‌های VIP را رایگان امتحان کند.
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-[var(--border-hairline)] pt-5">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--blue-link)]">
                      اصلاحات
                    </h4>
                    <ul className="mt-3 space-y-2.5 pr-4 list-disc text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]/90">
                      <li>رفع باگ خط عمودی اضافه در شبکه‌های پهن؛ در مدارهایی با بلوک‌های تایمر و فلیپ‌فلاپ، خطی از روی بلوک رد می‌شد و ریل سمت چپ بریده می‌شد.</li>
                      <li>رفع مشکل نرسیدن ثبت‌نام به سرور؛ حساب تازه حالا در فهرست در انتظار تأیید مدیر دیده می‌شود و اگر ارتباط برقرار نباشد، اپ خطای واقعی را نشان می‌دهد.</li>
                    </ul>
                  </div>

                  <div className="border-t border-[var(--border-hairline)] pt-5">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--blue-link)]">
                      نکته نصب
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      برای ورود به اپ اتصال اینترنت لازم است و حساب تازه باید به تأیید مدیر برسد. چون فایل خارج از گوگل‌پلی نصب می‌شود، هشدار Play Protect هنگام نصب عادی است؛ گزینه Scan app یا Install anyway را بزنید.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3-Step Android Installation Guide */}
        <Reveal delayMs={180}>
          <div className="mt-14">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5">
                <Smartphone className="h-5 w-5 text-[var(--blue-link)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  راهنمای نصب فایل APK در اندروید
                </h3>
              </div>

              <button
                type="button"
                onClick={onNavigateGuide}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--blue-link)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>مشاهده راهنمای کامل استفاده از اپ (گام‌به‌گام)</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-stage)] p-5">
                <span className="font-display text-xs font-semibold tabular-nums text-[var(--blue-link)]">
                  گام ۱
                </span>
                <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                  دانلود و مجوز مرورگر
                </h4>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  فایل APK را دانلود و باز کنید و اجازه نصب از مرورگر را بدهید.
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-stage)] p-5">
                <span className="font-display text-xs font-semibold tabular-nums text-[var(--blue-link)]">
                  گام ۲
                </span>
                <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                  تأیید هشدار Play Protect
                </h4>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  اگر هشدار Play Protect آمد، گزینه «Scan app» یا «Install anyway» را بزنید؛ این هشدار برای برنامه‌هایی که خارج از گوگل‌پلی نصب می‌شوند عادی است.
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-stage)] p-5">
                <span className="font-display text-xs font-semibold tabular-nums text-[var(--blue-link)]">
                  گام ۳
                </span>
                <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                  ساخت حساب و تأیید مدیر
                </h4>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--text-secondary)]">
                  بعد از نصب، حساب بسازید و منتظر تأیید مدیر بمانید. برای ورود اتصال اینترنت نیاز است.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Security & Offline Note */}
        <Reveal delayMs={200}>
          <div className="mt-10 flex items-start gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-4 text-xs leading-6 text-[var(--text-secondary)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-link)]" aria-hidden="true" />
            <p>
              برای ورود به اپ، ساخت حساب و تأیید مدیر لازم است و اتصال اینترنت برای ورود نیاز است؛
              پس از ورود و تأیید حساب، شبیه‌سازی مدار لدر، تایمرها، شمارنده‌ها و اجرای منطق به‌صورت
              آفلاین و بدون نیاز به سخت‌افزار PLC انجام می‌شود.
            </p>
          </div>
        </Reveal>

        {/* Bottom Navigation Back to Home */}
        {!embedded && (<div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row">
          <button
            type="button"
            onClick={onNavigateGuide}
            className="btn-primary-blue inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>مشاهده راهنمای کامل استفاده از اپ</span>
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
