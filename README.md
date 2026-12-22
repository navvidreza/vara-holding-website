<div align="center">

# هلدینگ وارا — وب‌سایت رسمی

**اتوماسیون صنعتی، تابلوسازی برق و برنامه‌نویسی PLC زیمنس**

[![React](https://img.shields.io/badge/React-19-61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**نسخه زنده:** [vara-holding-4pg.pages.dev](https://vara-holding-4pg.pages.dev) · **دامنه:** varaholding.ir

</div>

<div dir="rtl">

---

## درباره وارا

وب‌سایت فارسی و راست‌چین **هلدینگ وارا**؛ VARA از حروف اول این واژه‌ها ساخته شده است: **V**oltage (ولتاژ)، **A**utomation (اتوماسیون)، **R**elay & Control (رله و کنترل) و **A**ssembly (مونتاژ). سایت، فعالیت‌های شرکت را معرفی می‌کند: تابلوسازی برق (قدرت و فرمان، MCC)، برنامه‌نویسی PLC زیمنس (S7-300/1200/1500 با STEP 7 / TIA Portal و زبان LAD)، HMI، درایو و کنترل موتور، راه‌اندازی و پشتیبانی — و در کنار آن **SIMATIC LAD Studio Mobile**، اپلیکیشن شبیه‌ساز منطق لدر زیمنس برای اندروید.

## ویژگی‌های سایت

- 🏭 معرفی شرکت، معنای VARA، شش حوزه فعالیت، مسیر همکاری و پرسش‌های متداول
- 🪜 دموی تعاملی مدار لدر و مدار خودنگهدار موتور، مستقیم در مرورگر
- 📱 صفحه محصول SIMATIC LAD Studio Mobile با دانلود، راهنمای تصویری استفاده و بخش VIP
- 🌗 تم روشن و تیره (روشن به‌صورت پیش‌فرض) با دکمه تغییر تم در هدر
- 🖱️ انیمیشن‌های واکنش‌گرا به حرکت موس (نور و پارالاکس بخش اصلی، کارت‌های سه‌بعدی، پالس مدار لدر و زنجیره ایستگاه‌ها، دکمه‌های مغناطیسی) با جایگزین لمسی در موبایل و پشتیبانی از `prefers-reduced-motion`
- ⚡ سریع و روان: بارگذاری تنبل تصاویر، انیمیشن‌های transform/opacity، توقف انیمیشن‌های خارج از دید و بدون کتابخانه سنگین
- 📞 بخش تماس مدرن با دکمه‌های تماس، ایمیل و تلگرام

<!-- اسکرین‌شات: docs/screenshot-home.png (تم روشن) و docs/screenshot-dark.png را اضافه کنید و این بخش را فعال کنید
<p align="center">
  <img src="docs/screenshot-home.png" width="640" alt="صفحه اصلی هلدینگ وارا (تم روشن)" />
</p>
-->

## اجرای محلی

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # ساخت نسخه نهایی در dist/
npm run lint     # tsc --noEmit
```

## تکنولوژی‌ها

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · lucide-react

خروجی سایت استاتیک است و روی Cloudflare Pages، GitHub Pages یا هر هاست استاتیک دیگری قابل انتشار است.

## نکته‌ها

- فایل `public/SIMATIC-LAD-Studio-Mobile-v1.0.51.apk` (۳٫۲ مگابایت) همان دانلود اپ در صفحه دانلود سایت است و داخل ریپو نگه داشته شده تا انتشار استاتیک سایت کامل و مستقل باشد. فایل‌های باینری بزرگ‌تر بهتر است در GitHub Releases منتشر شوند.
- اطلاعات تماسی که در سایت نمایش داده می‌شود، اطلاعات تماس عمومی شرکت است.

## مجوز

[MIT](LICENSE) — نام، لوگو و محتوای شرکتی هلدینگ وارا متعلق به خود هلدینگ وارا است.

</div>

---

## English summary

Official Persian (RTL) website of **Vara Holding** — industrial automation, electrical panel building (power/control, MCC), Siemens PLC programming (S7-300/1200/1500, TIA Portal, LAD), HMI, drives and commissioning, plus the SIMATIC LAD Studio Mobile ladder-logic simulator app. Built with React 19, TypeScript, Vite 6 and Tailwind CSS 4; light/dark themes, mouse-reactive animations, interactive ladder demo, and a product page with app download, illustrated guide and VIP section. Static output, deployable to Cloudflare Pages or any static host.

---

<div dir="rtl" align="center">

ساخته‌شده توسط [نویدرضا نصیری](https://github.com/navvidreza) ⭐ اگر خوشت آمد، به ریپو استار بده!

</div>
