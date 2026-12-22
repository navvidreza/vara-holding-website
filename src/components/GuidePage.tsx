import {ArrowRight, BookOpen, Download, ShieldCheck, Smartphone} from 'lucide-react';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';
import {useMagnetic} from '../hooks/useMagnetic';

interface GuidePageProps {
  onNavigateHome: () => void;
  onNavigateDownload: () => void;
  embedded?: boolean;
}

interface GuideStep {
  stepNum: string;
  title: string;
  filename: string;
  imageSrc?: string;
  altText?: string;
  content: React.ReactNode;
}

export default function GuidePage({onNavigateHome, onNavigateDownload, embedded = false}: GuidePageProps) {
  const downloadBtnRef = useMagnetic<HTMLButtonElement>(0.16);
  const steps: GuideStep[] = [
    {
      stepNum: '۰۱',
      title: 'مرحله ۱: ساخت حساب کاربری',
      filename: '01-signup.png',
      imageSrc: '/assets/guide/01-signup.jpg',
      altText: 'اسکرین‌شات مرحله ۱: ساخت حساب کاربری در اپ SIMATIC LAD Studio Mobile',
      content: (
        <div className="space-y-3 text-sm leading-[1.9] text-[var(--text-secondary)]">
          <p>
            اپ را باز کنید و بالای صفحه روی زبانه <strong className="text-[var(--text-primary)]">Sign Up</strong> بزنید. فرم ثبت‌نام را کامل کنید:
          </p>
          <ul className="list-disc pr-5 space-y-1.5 text-xs sm:text-sm">
            <li><strong className="text-[var(--text-primary)] font-mono">Full name:</strong> نام و نام خانوادگی</li>
            <li><strong className="text-[var(--text-primary)] font-mono">Username:</strong> نام کاربری دلخواه برای ورود؛ بین ۳ تا ۲۰ نویسه، فقط حرف انگلیسی، عدد یا زیرخط. اگر نام کاربری قبلاً گرفته شده باشد، اپ خطا می‌دهد و باید نام دیگری انتخاب کنید.</li>
            <li><strong className="text-[var(--text-primary)] font-mono">Gmail:</strong> نشانی جیمیل شما</li>
            <li><strong className="text-[var(--text-primary)] font-mono">Create password:</strong> یک رمز عبور انتخاب کنید.</li>
            <li>گزینه <strong className="text-[var(--text-primary)] font-mono">VIP account</strong> را دست نزنید؛ این گزینه مخصوص تنظیمات مدیر است و حساب عادی بدون تیک آن ساخته می‌شود.</li>
          </ul>
          <p className="pt-1">
            در پایان روی دکمه <strong className="text-[var(--text-primary)] font-mono">Create Account</strong> بزنید. حساب شما ساخته می‌شود ولی برای ورود، اول باید مدیر آن را تأیید کند؛ پس اگر بلافاصله نتوانستید وارد شوید، منتظر تأیید بمانید.
          </p>
        </div>
      ),
    },
    {
      stepNum: '۰۲',
      title: 'مرحله ۲: ورود به اپ',
      filename: '02-login.png',
      imageSrc: '/assets/guide/02-login.jpg',
      altText: 'اسکرین‌شات مرحله ۲: ورود به اپ SIMATIC LAD Studio Mobile',
      content: (
        <p className="text-sm leading-[1.9] text-[var(--text-secondary)]">
          بعد از تأیید حساب، در زبانه <strong className="text-[var(--text-primary)]">Sign In</strong> نام کاربری (یا جیمیل) و رمز عبور را وارد کنید و روی <strong className="text-[var(--text-primary)] font-mono">Login</strong> بزنید. اگر گزینه <strong className="text-[var(--text-primary)] font-mono">Remember me</strong> فعال باشد، دفعه بعد بدون وارد کردن دوباره رمز وارد اپ می‌شوید.
        </p>
      ),
    },
    {
      stepNum: '۰۳',
      title: 'مرحله ۳: صفحه پروژه‌ها',
      filename: '03-projects.png',
      imageSrc: '/assets/guide/03-projects.jpg',
      altText: 'اسکرین‌شات مرحله ۳: صفحه پروژه‌ها در اپ SIMATIC LAD Studio Mobile',
      content: (
        <p className="text-sm leading-[1.9] text-[var(--text-secondary)]">
          بعد از ورود، صفحه <strong className="text-[var(--text-primary)] font-mono">PLC Workspace Projects</strong> باز می‌شود. پروژه‌های ذخیره‌شده شما اینجا هستند و با زدن روی هر پروژه، همان برنامه در ویرایشگر باز می‌شود. برای شروع یک برنامه تازه، روی <strong className="text-[var(--text-primary)] font-mono">New Project</strong> بزنید و یک نام برای پروژه انتخاب کنید.
        </p>
      ),
    },
    {
      stepNum: '۰۴',
      title: 'مرحله ۴: پروژه خالی و ساخت شبکه',
      filename: '04-new-project.png',
      imageSrc: '/assets/guide/04-new-project.jpg',
      altText: 'اسکرین‌شات مرحله ۴: پروژه خالی و ساخت شبکه در اپ SIMATIC LAD Studio Mobile',
      content: (
        <p className="text-sm leading-[1.9] text-[var(--text-secondary)]">
          پروژه تازه خالی است و هنوز شبکه‌ای ندارد. روی <strong className="text-[var(--text-primary)] font-mono">New Network</strong> بزنید تا اولین شبکه لدر (NW1) ساخته شود. بالای صفحه دکمه سبز <strong className="text-[var(--text-primary)] font-mono text-[var(--blue-link)]">RUN</strong> دیده می‌شود؛ یعنی برنامه هنوز در حالت توقف است و تا وقتی مدار را کامل نکرده‌اید، آن را نزنید.
        </p>
      ),
    },
    {
      stepNum: '۰۵',
      title: 'مرحله ۵: زدن یک مدار ساده',
      filename: '05-circuit.png',
      imageSrc: '/assets/guide/05-circuit.jpg',
      altText: 'اسکرین‌شات مرحله ۵: زدن یک مدار ساده در اپ SIMATIC LAD Studio Mobile',
      content: (
        <div className="space-y-3 text-sm leading-[1.9] text-[var(--text-secondary)]">
          <p>در این مثال ساده‌ترین مدار را می‌سازیم: یک کنتاکت ورودی که یک خروجی را روشن می‌کند.</p>
          <ol className="list-decimal pr-5 space-y-1.5 text-xs sm:text-sm">
            <li>از پایین صفحه وارد بخش <strong className="text-[var(--text-primary)]">Instructions</strong> شوید و در گروه <strong className="text-[var(--text-primary)]">Bit Logic</strong> روی کنتاکت <strong className="text-[var(--text-primary)] font-mono">NO</strong> بزنید تا در شبکه قرار بگیرد. آدرس آن را <strong className="text-[var(--text-primary)] font-mono">I0.0</strong> بگذارید.</li>
            <li>دوباره از همان گروه روی <strong className="text-[var(--text-primary)] font-mono">Coil</strong> بزنید تا کویل خروجی بعد از کنتاکت قرار بگیرد. آدرس کویل را <strong className="text-[var(--text-primary)] font-mono">Q0.0</strong> بگذارید.</li>
          </ol>
          <p className="pt-1">
            حالا مدار کامل است: هر وقت ورودی I0.0 فعال شود، خروجی Q0.0 روشن می‌شود. نشان <strong className="text-[var(--text-primary)] font-mono text-[var(--blue-link)]">OK</strong> کنار شبکه یعنی مدار از نظر قوانین لاجیک زیمنس درست است.
          </p>
        </div>
      ),
    },
    {
      stepNum: '۰۶',
      title: 'مرحله ۶: فعال کردن ورودی',
      filename: '06-input-on.png',
      imageSrc: '/assets/guide/06-input-on.jpg',
      altText: 'اسکرین‌شات مرحله ۶: فعال کردن ورودی در اپ SIMATIC LAD Studio Mobile',
      content: (
        <p className="text-sm leading-[1.9] text-[var(--text-secondary)]">
          از پایین صفحه وارد بخش <strong className="text-[var(--text-primary)] font-mono">I/O</strong> شوید. اینجا ورودی‌های دیجیتال دیده می‌شوند. روی <strong className="text-[var(--text-primary)] font-mono">I0.0</strong> بزنید تا روشن شود؛ رنگ آن سبز و وضعیتش <strong className="font-mono text-[var(--blue-link)]">ON</strong> می‌شود. بقیه ورودی‌ها خاموش می‌مانند.
        </p>
      ),
    },
    {
      stepNum: '۰۷',
      title: 'مرحله ۷: اجرا و گرفتن خروجی',
      filename: '07-output-run.png',
      imageSrc: '/assets/guide/07-output-run.jpg',
      altText: 'اسکرین‌شات مرحله ۷: اجرا و گرفتن خروجی در اپ SIMATIC LAD Studio Mobile',
      content: (
        <div className="space-y-3 text-sm leading-[1.9] text-[var(--text-secondary)]">
          <p>حالا دکمه سبز <strong className="text-[var(--text-primary)] font-mono text-[var(--blue-link)]">RUN</strong> بالای صفحه را بزنید. برنامه اجرا می‌شود:</p>
          <ul className="list-disc pr-5 space-y-1.5 text-xs sm:text-sm">
            <li>دکمه RUN به دکمه قرمز <strong className="font-mono text-[var(--text-primary)]">STOP</strong> تبدیل می‌شود.</li>
            <li>مسیر مدار سبز می‌شود؛ یعنی جریان از کنتاکت I0.0 عبور کرده و به کویل رسیده است.</li>
            <li>کویل <strong className="text-[var(--text-primary)] font-mono">Q0.0</strong> سبز می‌شود؛ یعنی خروجی روشن شده است. در بخش I/O هم وضعیت Q0.0 روشن دیده می‌شود.</li>
          </ul>
          <p className="pt-1">
            برای خاموش کردن خروجی، یا I0.0 را در بخش I/O خاموش کنید یا دکمه قرمز <strong className="font-mono text-[var(--text-primary)]">STOP</strong> را بزنید تا اجرای برنامه متوقف شود.
          </p>
        </div>
      ),
    },
  ];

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
              ref={downloadBtnRef}
              type="button"
              onClick={onNavigateDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-4 py-1.5 text-xs font-semibold text-[var(--blue-link)] transition-colors duration-150 hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>دانلود اپلیکیشن</span>
            </button>
            <span
              dir="ltr"
              className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline-block"
            >
              SIMATIC LAD Studio Mobile · Guide
            </span>
          </div>
        </div>
      </section>)}

      {/* Main Guide Content */}
      <div className="mx-auto max-w-4xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {/* Header Block */}
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded border border-[var(--border-tint)] bg-[var(--blue-tint)] px-3.5 py-1.5 text-xs font-medium text-[var(--blue-link)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>مستند رسمی راهنمای اپلیکیشن</span>
            </div>
            <WordReveal
              as={embedded ? "h2" : "h1"}
              immediate
              text="راهنمای استفاده از اپ SIMATIC LAD Studio Mobile"
              className="mt-4 font-display text-[clamp(1.85rem,4.2vw,3.2rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]"
            />
            <p className="mt-5 text-base leading-[1.9] text-[var(--text-secondary)] sm:text-lg">
              راهنمای گام‌به‌گام تصویری و متنی جهت راه‌اندازی، ورود به حساب کاربری، ساخت پروژه لدر و تست مدار روی گوشی اندرویدی.
            </p>
          </div>
        </Reveal>

        {/* Steps List */}
        <div className="mt-14 space-y-10">
          {steps.map((st, idx) => (
            <Reveal key={st.filename} delayMs={idx * 40}>
              <div className="surface-card rounded-xl border border-[var(--border-card)] p-6 sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-bold tabular-nums text-[var(--blue-link)]">
                        {st.stepNum}
                      </span>
                      <h2 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {st.title}
                      </h2>
                    </div>
                    <div className="mt-4">{st.content}</div>
                  </div>

                  {/* Screenshot Slot */}
                  <div className="w-full shrink-0 flex justify-center lg:w-[260px] lg:justify-end">
                    {st.imageSrc ? (
                      <div className="w-full max-w-[260px] overflow-hidden rounded-lg border border-[var(--border-card-hover)] bg-[var(--bg-stage)] p-1.5 shadow-sm">
                        <div className="relative aspect-[1080/2262] w-full max-h-[520px] overflow-hidden rounded-md bg-[var(--bg-stage)]">
                          <img
                            src={st.imageSrc}
                            alt={st.altText || st.title}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            width={1080}
                            height={2262}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[260px] flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border-card-hover)] bg-[var(--bg-stage)] p-5 text-center transition-colors duration-150 hover:border-[var(--blue-link)]/60">
                        <Smartphone className="h-8 w-8 text-[var(--blue-link)]/70 mb-2.5" aria-hidden="true" />
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          جای اسکرین‌شات اپ
                        </span>
                        <span dir="ltr" className="mt-1 font-mono text-xs font-semibold text-[var(--blue-link)]">
                          {st.filename}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Final Tips Section */}
        <Reveal delayMs={150}>
          <div className="mt-14 rounded-xl border border-[var(--border-card)] bg-[var(--bg-stage)] p-7 sm:p-8">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
              نکته‌های پایانی برای صفحه راهنما
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-[1.9] text-[var(--text-secondary)]">
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue-link)] mt-2 shrink-0" />
                <span>برای ورود به اپ اتصال اینترنت لازم است و حساب تازه باید به تأیید مدیر برسد.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue-link)] mt-2 shrink-0" />
                <span>اگر مدار از قوانین لاجیک زیمنس پیروی نکند، اپ هنگام زدن RUN خطا نشان می‌دهد و برنامه اجرا نمی‌شود؛ اول خطای شبکه را رفع کنید.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue-link)] mt-2 shrink-0" />
                <span>پروژه‌ها روی حساب خودتان ذخیره می‌شوند و هر وقت وارد شوید، از صفحه پروژه‌ها در دسترس‌اند.</span>
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Security / Offline Notice */}
        <Reveal delayMs={180}>
          <div className="mt-8 flex items-start gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-4 text-xs leading-6 text-[var(--text-secondary)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue-link)]" aria-hidden="true" />
            <p>
              اپلیکیشن پس از ورود و تأیید حساب، به صورت آفلاین برای شبیه‌سازی مدار لدر، تایمرها، شمارنده‌ها و اجرای منطق عمل می‌کند.
            </p>
          </div>
        </Reveal>

        {/* Bottom Actions */}
        {!embedded && (<div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row">
          <button
            type="button"
            onClick={onNavigateDownload}
            className="btn-primary-blue inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>دانلود اپلیکیشن SIMATIC LAD Studio Mobile</span>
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
