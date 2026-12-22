import {Crown, Download} from 'lucide-react';
import AutoSlider from './AutoSlider';
import {APP_SLIDES, VIP_ESP32_SLIDES, VIP_JSON_SLIDES, VIP_OB1_SLIDES} from '../data/sliderContent';
import type {SliderSlide} from './AutoSlider';
import {Reveal} from './Reveal';

interface SliderSectionsProps {
  onNavigate: (path: string, hash?: string) => void;
}

function SectionHeading({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="section-kicker">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-snug text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-[62ch] text-base leading-8 text-[var(--text-secondary)]">
        {text}
      </p>
    </Reveal>
  );
}

export function AppSliderSection({onNavigate}: SliderSectionsProps) {
  return (
    <section
      id="app-slider-section"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-section)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
        <SectionHeading
          kicker="محصول نرم‌افزاری وارا"
          title="اپ SIMATIC را بشناسید"
          text="هر چند ثانیه یک اسلاید؛ از ویرایشگر لدر تا اجرای زنده مدار و قالب‌های صنعتی آماده. برای نگه‌داشتن اسلاید، نشانگر را روی آن نگه دارید یا لمسش کنید."
        />

        <Reveal className="mt-10">
          <AutoSlider
            id="app-slider"
            ariaLabel="معرفی اپلیکیشن SIMATIC LAD Studio Mobile"
            slides={APP_SLIDES}
            intervalMs={5000}
          />
        </Reveal>

        <Reveal className="mt-8 flex items-center justify-center">
          <a
            href="/app#download"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/app', '#download');
            }}
            className="btn-primary-blue inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            دانلود نسخه اندروید (APK)
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function VipGuideSlider({
  id,
  title,
  text,
  slides,
}: {
  id: string;
  title: string;
  text: string;
  slides: SliderSlide[];
}) {
  return (
    <Reveal className="mt-12">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="font-display text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h3>
        <p className="mx-auto mt-2 max-w-[62ch] text-sm leading-7 text-[var(--text-secondary)] sm:text-base sm:leading-8">
          {text}
        </p>
      </div>
      <div className="mt-6">
        <AutoSlider
          id={id}
          ariaLabel={title}
          slides={slides}
          intervalMs={6000}
          variant="guide"
        />
      </div>
    </Reveal>
  );
}

export function VipSliderSection({onNavigate}: SliderSectionsProps) {
  return (
    <section
      id="vip-features"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
        <SectionHeading
          kicker="آموزش قابلیت‌های VIP"
          title="با VIP چه کارهایی می‌شود کرد؟"
          text="سه قابلیت اصلی نسخه VIP، هرکدام با اسلایدر آموزشی جدا و قدم‌به‌قدم: اتصال به ESP32 واقعی، جابه‌جایی پروژه با JSON و خروجی OB1 برای SIMATIC Manager."
        />

        <VipGuideSlider
          id="vip-esp32-slider"
          title="آموزش اتصال ESP32"
          text="از تست با برد مجازی تا اتصال برد واقعی و گرفتن خروجی روی رله؛ با توقف امن در پایان."
          slides={VIP_ESP32_SLIDES}
        />
        <VipGuideSlider
          id="vip-json-slider"
          title="آموزش ورودی و خروجی JSON"
          text="پروژه را به فایل JSON خروجی بگیر، نگه دار یا بفرست؛ بعد با ورودی JSON همان پروژه را برگردان."
          slides={VIP_JSON_SLIDES}
        />
        <VipGuideSlider
          id="vip-ob1-slider"
          title="آموزش خروجی OB1 برای STEP 7"
          text="از خروجی گرفتن در اپ تا وارد کردن در SIMATIC Manager، کامپایل و آماده شدن بلوک‌ها برای دانلود روی CPU."
          slides={VIP_OB1_SLIDES}
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/app#vip"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/app', '#vip');
            }}
            className="btn-primary-blue inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
          >
            <Crown className="h-4 w-4" aria-hidden="true" />
            مشاهده بخش VIP
          </a>
        </Reveal>
      </div>
    </section>
  );
}
