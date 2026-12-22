import {useState, type MouseEvent} from 'react';
import {Check, Copy, ExternalLink, Globe, Mail, Phone, PhoneCall, Send} from 'lucide-react';
import {scrollToSection} from '../hooks/useActiveSection';
import {useCardTilt} from '../hooks/useCardTilt';
import {Reveal} from './Reveal';
import WordReveal from './WordReveal';

export const TELEGRAM_CONTACTS = [
  {handle: '@Varaleader', url: 'https://t.me/Varaleader'},
  {handle: '@mat4815', url: 'https://t.me/mat4815'},
] as const;

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const panel1TiltRef = useCardTilt<HTMLDivElement>({maxTilt: 2.8, perspective: 950});
  const panel2TiltRef = useCardTilt<HTMLDivElement>({maxTilt: 2.8, perspective: 950});

  const copyToClipboard = async (key: string, text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {/* Header Block with domain chip */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">۰۶ · ارتباط مستقیم و مشاوره فنی</p>
              <WordReveal
                as="h2"
                text="راه‌های ارتباطی هلدینگ وارا"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.28] tracking-[-0.018em] text-[var(--text-primary)] [text-wrap:balance]"
              />
              <p className="mt-3.5 text-[15px] leading-[1.9] text-[var(--text-secondary)] sm:text-base">
                مشاوره فنی، استعلام ساخت تابلو و پروژه‌های اتوماسیون صنعتی. همواره پاسخ‌گوی صنعت‌گران و تولیدکنندگان هستیم.
              </p>
            </div>

            {/* Official Domain Chip */}
            <div className="flex items-center">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 shadow-sm transition-colors duration-200 hover:border-[var(--border-card-hover)]">
                <span className="flex h-2 w-2 rounded-full bg-[var(--blue-link)]" />
                <span className="text-xs font-medium text-[var(--text-muted)]">دامنه رسمی:</span>
                <span dir="ltr" className="font-mono text-sm font-semibold text-[var(--blue-link)]">
                  varaholding.ir
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard('domain', 'varaholding.ir')}
                  aria-label="کپی نشانی دامنه varaholding.ir"
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-3 py-1 text-xs font-semibold text-[var(--blue-link)] transition-all duration-150 hover:border-[var(--blue-primary)] hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  {copiedKey === 'domain' ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--blue-link)]" aria-hidden="true" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>کپی</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2 Modern Elegant Contact Panels */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Panel 1: خطوط تلفنی مستقیم و تلگرام */}
          <Reveal delayMs={60}>
            <div
              ref={panel1TiltRef}
              className="surface-card-interactive group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 will-change-transform sm:p-8"
            >
              {/* Dynamic cursor border highlight (matte navy) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
                style={{
                  background:
                    'radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight-card) 0%, transparent 68%)',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: '1px',
                }}
              />

              {/* Top steel rim line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--blue-primary)] transition-colors duration-200 group-hover:bg-[var(--blue-hover)]"
              />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                          تماس تلفنی و تلگرام
                        </h3>
                        <span className="inline-flex shrink-0 items-center rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--blue-link)] whitespace-nowrap">
                          پاسخ‌گویی مستقیم
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        پاسخ‌گویی مستقیم و هماهنگی پروژه‌ها
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone Rows */}
                <div className="mt-5 space-y-3.5">
                  {/* Phone 1 */}
                  <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-4 transition-all duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)]/40 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                        <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          خط مستقیم ۱
                        </span>
                        <div dir="ltr" className="text-left font-mono text-base font-bold tracking-wider text-[var(--text-primary)]">
                          09306782275
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <a
                        href="tel:+989306782275"
                        className="btn-primary-blue inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>تماس</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('phone1', '09306782275')}
                        aria-label="کپی شماره 09306782275"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        {copiedKey === 'phone1' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                            <span className="text-[var(--blue-link)]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Phone 2 */}
                  <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-4 transition-all duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)]/40 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                        <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          خط مستقیم ۲
                        </span>
                        <div dir="ltr" className="text-left font-mono text-base font-bold tracking-wider text-[var(--text-primary)]">
                          09398550849
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <a
                        href="tel:+989398550849"
                        className="btn-primary-blue inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>تماس</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('phone2', '09398550849')}
                        aria-label="کپی شماره 09398550849"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        {copiedKey === 'phone2' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                            <span className="text-[var(--blue-link)]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Telegram Rows */}
                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                  <span className="text-xs font-semibold text-[var(--blue-link)]">
                    پیام‌رسان تلگرام (پاسخ‌گویی مستقیم و ارسال فایل)
                  </span>

                  <div className="mt-3 space-y-3">
                    {TELEGRAM_CONTACTS.map((item, tIdx) => {
                      const isItemCopied = copiedKey === `tg_${item.handle}`;
                      return (
                        <div
                          key={item.handle}
                          className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-3.5 transition-all duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)]/40 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                              <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <div>
                              <span className="text-[10px] text-[var(--text-muted)]">
                                {tIdx === 0 ? 'ارتباط رسمی تلگرام' : 'ارتباط فنی تلگرام'}
                              </span>
                              <div dir="ltr" className="text-left font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                                {item.handle}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`ارسال پیام در تلگرام به ${item.handle}`}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-3.5 py-1 text-xs font-semibold text-[var(--blue-link)] transition-all hover:bg-[var(--blue-primary)] hover:text-[var(--text-on-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                            >
                              <span>پیام</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(`tg_${item.handle}`, item.handle)}
                              aria-label={`کپی آیدی ${item.handle}`}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                            >
                              {isItemCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-[var(--blue-link)]" aria-hidden="true" />
                                  <span className="text-[var(--blue-link)]">کپی شد</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>کپی آیدی</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Panel 2: پست الکترونیک رسمی و مستندات پروژه */}
          <Reveal delayMs={120}>
            <div
              ref={panel2TiltRef}
              className="surface-card-interactive group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 will-change-transform sm:p-8"
            >
              {/* Dynamic cursor border highlight (matte navy) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
                style={{
                  background:
                    'radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight-card) 0%, transparent 68%)',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: '1px',
                }}
              />

              {/* Top steel rim line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--blue-primary)] transition-colors duration-200 group-hover:bg-[var(--blue-hover)]"
              />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                          مکاتبات رسمی و ارسال نقشه
                        </h3>
                        <span className="inline-flex shrink-0 items-center rounded-full border border-[var(--border-tint)] bg-[var(--blue-tint)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--blue-link)] whitespace-nowrap">
                          پشتیبانی فنی
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        ارسال اسناد مهندسی، مناقصات و مستندات فنی
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email Rows */}
                <div className="mt-5 space-y-3.5">
                  {/* Email 1 */}
                  <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-3.5 sm:p-4 transition-all duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)]/40 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          پست الکترونیک ۱
                        </span>
                        <div dir="ltr" className="break-all font-mono text-[12px] sm:text-[13px] font-bold text-left text-[var(--text-primary)] select-all leading-tight">
                          matnderakhshan@gmail.com
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end shrink-0 sm:self-auto">
                      <a
                        href="mailto:matnderakhshan@gmail.com"
                        className="btn-primary-blue inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ایمیل</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('email1', 'matnderakhshan@gmail.com')}
                        aria-label="کپی ایمیل matnderakhshan@gmail.com"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        {copiedKey === 'email1' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                            <span className="text-[var(--blue-link)]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Email 2 */}
                  <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-3.5 sm:p-4 transition-all duration-200 hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-card-hover)]/40 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          پست الکترونیک ۲
                        </span>
                        <div dir="ltr" className="break-all font-mono text-[12px] sm:text-[13px] font-bold text-left text-[var(--text-primary)] select-all leading-tight">
                          navvidreza@gmail.com
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end shrink-0 sm:self-auto">
                      <a
                        href="mailto:navvidreza@gmail.com"
                        className="btn-primary-blue inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ایمیل</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('email2', 'navvidreza@gmail.com')}
                        aria-label="کپی ایمیل navvidreza@gmail.com"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        {copiedKey === 'email2' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--blue-link)]" aria-hidden="true" />
                            <span className="text-[var(--blue-link)]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Domain & Software Platform Card */}
                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-card)] bg-[var(--bg-stage)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-tint)] bg-[var(--blue-tint)] text-[var(--blue-link)]">
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="text-[10px] text-[var(--text-muted)]">
                          پایگاه نرم‌افزاری و دریافت مستقیم اپ
                        </span>
                        <div dir="ltr" className="text-left font-mono text-sm font-semibold text-[var(--blue-link)]">
                          varaholding.ir
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => copyToClipboard('domain2', 'varaholding.ir')}
                        aria-label="کپی نشانی دامنه varaholding.ir"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                      >
                        {copiedKey === 'domain2' ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--blue-link)]" aria-hidden="true" />
                            <span className="text-[var(--blue-link)]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>کپی دامنه</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINK_CLASS =
  'group relative inline-flex min-h-[44px] sm:min-h-[32px] items-center rounded py-1 text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]';

interface SiteFooterProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export function SiteFooter({onNavigate}: SiteFooterProps = {}) {
  const handleInternalLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (onNavigate) {
      if (href.startsWith('/app#')) {
        onNavigate('/app', href.slice(4));
      } else if (href.startsWith('#')) {
        onNavigate('/', href);
      } else {
        onNavigate(href);
      }
    } else {
      scrollToSection(href);
    }
  };

  return (
    <footer className="bg-[var(--bg-stage)]">
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Larger Official Stacked Logo + Brand */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label="هلدینگ وارا — بازگشت به بالای صفحه"
              onClick={(e) => handleInternalLink(e, '#top')}
              className="group inline-flex flex-col items-start gap-3.5 rounded transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
            >
              <img
                src="/vara-logo-full-light.png"
                alt="لوگوی رسمی هلدینگ وارا شامل چرخ‌دنده، ماژول PLC، مدار و نشان VARA"
                width={440}
                height={447}
                loading="lazy"
                decoding="async"
                className="logo-for-light h-28 w-auto object-contain sm:h-32"
              />
              <img
                src="/vara-logo-full.png"
                alt=""
                aria-hidden="true"
                width={440}
                height={447}
                loading="lazy"
                decoding="async"
                className="logo-for-dark h-28 w-auto object-contain sm:h-32"
              />
              <span className="font-display text-base font-bold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--blue-link)]">
                هلدینگ وارا
              </span>
            </a>
            <p className="mt-2.5 max-w-[28ch] text-sm leading-[1.85] text-[var(--text-secondary)]">
              از تابلو تا برنامه؛ کنترل صنعتی، یکجا.
            </p>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold text-[var(--text-primary)]">
              شرکت
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleInternalLink(e, '#about')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>معرفی شرکت</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="#vara-meaning"
                  onClick={(e) => handleInternalLink(e, '#vara-meaning')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>معنی VARA</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="#workflow"
                  onClick={(e) => handleInternalLink(e, '#workflow')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>مسیر همکاری</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleInternalLink(e, '#faq')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>پرسش‌های متداول</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleInternalLink(e, '#contact')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>تماس</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold text-[var(--text-primary)]">
              حوزه‌های فعالیت
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleInternalLink(e, '#services')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span>درایو، راه‌اندازی و پشتیبانی</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Product & Communication */}
          <div className="lg:col-span-3 min-w-0">
            <h2 className="font-display text-xs font-semibold text-[var(--text-primary)]">
              محصول و ارتباط
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/app#download"
                  onClick={(e) => handleInternalLink(e, '/app#download')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span className="font-semibold text-[var(--blue-link)]">دانلود اپ</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="/app#guide"
                  onClick={(e) => handleInternalLink(e, '/app#guide')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span className="font-semibold text-[var(--text-primary)]">راهنمای استفاده از اپ</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li>
                <a
                  href="/app#vip"
                  onClick={(e) => handleInternalLink(e, '/app#vip')}
                  className={FOOTER_LINK_CLASS}
                >
                  <span className="font-semibold text-[var(--text-primary)]">بخش VIP اپ</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="/app"
                  onClick={(e) => handleInternalLink(e, '/app')}
                  dir="ltr"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span className="text-left font-mono">SIMATIC LAD Studio Mobile</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="https://t.me/Varaleader"
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  aria-label="کانال یا ارتباط تلگرام @Varaleader در تب جدید"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span className="text-left">تلگرام: @Varaleader</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="https://t.me/mat4815"
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  aria-label="ارتباط تلگرام @mat4815 در تب جدید"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span className="text-left">تلگرام: @mat4815</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="tel:+989306782275"
                  dir="ltr"
                  aria-label="تماس با شماره 09306782275"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span dir="ltr" className="text-left font-semibold">09306782275</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="tel:+989398550849"
                  dir="ltr"
                  aria-label="تماس با شماره 09398550849"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span dir="ltr" className="text-left font-semibold">09398550849</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="mailto:matnderakhshan@gmail.com"
                  dir="ltr"
                  aria-label="ارسال ایمیل به matnderakhshan@gmail.com"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-[11px] sm:text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span dir="ltr" className="break-all text-left">matnderakhshan@gmail.com</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href="mailto:navvidreza@gmail.com"
                  dir="ltr"
                  aria-label="ارسال ایمیل به navvidreza@gmail.com"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-[11px] sm:text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--blue-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
                >
                  <span dir="ltr" className="break-all text-left">navvidreza@gmail.com</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--blue-link)] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
              <li className="min-w-0">
                <span
                  dir="ltr"
                  className="group relative flex w-full min-w-0 max-w-full min-h-[44px] sm:min-h-[28px] items-center rounded py-1 font-mono text-xs sm:text-sm font-semibold text-[var(--blue-link)]"
                >
                  <span className="text-left">varaholding.ir</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>هلدینگ وارا · برق و اتوماسیون صنعتی</span>
          <span dir="ltr" className="font-mono text-[var(--text-secondary)]">
            varaholding.ir
          </span>
        </div>
      </div>
    </footer>
  );
}
