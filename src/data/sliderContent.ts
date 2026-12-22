import type {SliderSlide} from '../components/AutoSlider';

/**
 * Slide images are generated separately (Gemini) and dropped into
 * public/slides/ with exactly these file names:
 *   company-1.jpg … company-4.jpg
 *   app-1.jpg     … app-4.jpg
 *   vip-1.jpg     … vip-4.jpg
 * Until a file exists, the slider shows a dark industrial gradient fallback.
 * Generated images must be TEXT-FREE backgrounds: all Persian educational
 * text is rendered as a crisp overlay panel on the slide, never baked in.
 */

export const COMPANY_SLIDES: SliderSlide[] = [
  {
    image: '/slides/company-1.jpg',
    alt: 'هلدینگ وارا؛ برق و اتوماسیون صنعتی',
    tag: 'معرفی شرکت',
    title: 'هلدینگ وارا؛ از تابلو تا برنامه',
    text: 'برق و اتوماسیون صنعتی را یکجا تحویل می‌دهیم؛ از طراحی و ساخت تابلوهای قدرت و فرمان تا برنامه‌نویسی PLC زیمنس و راه‌اندازی خط تولید.',
    points: ['تابلوسازی', 'PLC زیمنس', 'درایو و کنترل موتور', 'راه‌اندازی'],
  },
  {
    image: '/slides/company-2.jpg',
    alt: 'ساخت و مونتاژ تابلو برق صنعتی در هلدینگ وارا',
    tag: 'تابلوسازی',
    title: 'تابلو برق قدرت و فرمان',
    text: 'طراحی و ساخت تابلوهای توزیع، کنترل موتور MCC و فرمان ماشین‌آلات؛ با چیدمان استاندارد تجهیزات، سیم‌کشی شماره‌گذاری‌شده و تست پیش از تحویل.',
    points: ['تابلو توزیع', 'MCC', 'فرمان ماشین‌آلات', 'تست پیش از تحویل'],
  },
  {
    image: '/slides/company-3.jpg',
    alt: 'برنامه‌نویسی PLC زیمنس S7 در هلدینگ وارا',
    tag: 'اتوماسیون صنعتی',
    title: 'برنامه‌نویسی PLC زیمنس',
    text: 'پیاده‌سازی منطق کنترل و اینترلاک‌ها روی S7-300، S7-1200 و S7-1500 با STEP 7 و TIA Portal، همراه با کنترل موتور و درایو.',
    points: ['S7-300 / 1200 / 1500', 'STEP 7', 'TIA Portal', 'درایو و کنترل موتور'],
  },
  {
    image: '/slides/company-4.jpg',
    alt: 'راه‌اندازی و پشتیبانی سیستم کنترل صنعتی توسط هلدینگ وارا',
    tag: 'راه‌اندازی و پشتیبانی',
    title: 'راه‌اندازی در محل، کنار خط تولید',
    text: 'نصب و تست گام‌به‌گام ورودی و خروجی‌ها زیر بار واقعی، عیب‌یابی مدار قدرت و فرمان، آموزش اپراتور و پشتیبانی نگهداری.',
    points: ['تست I/O در محل', 'عیب‌یابی مدار', 'آموزش اپراتور', 'پشتیبانی'],
  },
];

export const APP_SLIDES: SliderSlide[] = [
  {
    image: '/slides/app-1.jpg',
    alt: 'اپلیکیشن SIMATIC LAD Studio Mobile روی گوشی',
    tag: 'معرفی اپ',
    title: 'SIMATIC LAD Studio Mobile',
    text: 'استودیوی لدر زیمنس روی گوشی؛ مدار نردبانی PLC را طراحی، اجرا و عیب‌یابی کنید، بدون نیاز به سخت‌افزار.',
    points: ['ویرایشگر لدر', 'اجرای زنده', 'بدون سخت‌افزار'],
  },
  {
    image: '/slides/app-2.jpg',
    alt: 'ویرایشگر مدار لدر و قطعات S7 در اپ SIMATIC',
    tag: 'ویرایشگر لدر',
    title: '۶۵ قطعه S7، مثل SIMATIC واقعی',
    text: 'کنتاکت‌ها، کویل‌ها، تایمرها، شمارنده‌ها و بلوک‌های آنالوگ با آدرس‌دهی I/Q/M و کنترل قوانین لاجیک زیمنس، درست مثل محیط واقعی.',
    points: ['کنتاکت و کویل', 'تایمر و شمارنده', 'بلوک آنالوگ', 'قوانین زیمنس'],
  },
  {
    image: '/slides/app-3.jpg',
    alt: 'اجرای زنده مدار لدر و رک ورودی خروجی در اپ SIMATIC',
    tag: 'شبیه‌سازی زنده',
    title: 'RUN کن، ورودی بده، خروجی را ببین',
    text: 'مدار را در حالت RUN اجرا کنید، شستی‌های ورودی را بزنید و وضعیت خروجی‌ها، تایمرها و مقادیر آنالوگ را لحظه‌ای روی رک I/O ببینید.',
    points: ['RUN / STOP', 'رک I/O زنده', 'پایش تایمر و شمارنده'],
  },
  {
    image: '/slides/app-4.jpg',
    alt: 'قالب‌های صنعتی و تمرین برنامه‌نویسی PLC در اپ SIMATIC',
    tag: 'آموزش و تمرین',
    title: 'قالب صنعتی آماده، تمرین در هر مکان',
    text: 'از قالب‌های آماده مثل ستاره‌مثلث و خط تولید شروع کنید، تغییرشان بدهید و منطق کنترل را قدم‌به‌قدم روی گوشی تمرین کنید.',
    points: ['قالب‌های صنعتی', 'تمرین قدم‌به‌قدم', 'مناسب آموزش'],
  },
];

/** VIP guidance: one separate slider per feature, step by step. */
export const VIP_ESP32_SLIDES: SliderSlide[] = [
  {image:'/slides/vip-guide/esp32-1.jpg',alt:'تست برد مجازی ESP32 در اپ SIMATIC',tag:'آموزش ESP32 · گام ۱ از ۴',title:'اول با برد مجازی تست کن',text:'در بخش ESP32 با برد مجازی شروع کن؛ ورودی مجازی I0.0 را بزن و ببین خروجی Q0.0 روشن می‌شود. بدون هیچ سخت‌افزاری منطق مدار را مطمئن شو.',points:['بدون سخت‌افزار','ورودی و خروجی مجازی']},
  {image:'/slides/vip-guide/esp32-2.jpg',alt:'وارد کردن IP و کد جفت‌سازی برد ESP32 در اپ',tag:'آموزش ESP32 · گام ۲ از ۴',title:'برد واقعی را وصل کن',text:'برد ESP32 را به وای‌فای وصل کن، آدرس IP و کد جفت‌سازی را در اپ وارد کن و دکمه «اتصال» را بزن تا وضعیت اتصال سبز شود.',points:['اتصال وای‌فای','کد جفت‌سازی']},
  {image:'/slides/vip-guide/esp32-3.jpg',alt:'ورودی و خروجی زنده ESP32 در حالت RUN',tag:'آموزش ESP32 · گام ۳ از ۴',title:'RUN بزن؛ خروجی واقعی بگیر',text:'برنامه را RUN کن؛ ورودی‌های واقعی I0.0 تا I0.7 خوانده می‌شوند و خروجی‌ها Q0.0 تا Q0.7 روی رله عمل می‌کنند. وضعیت همه را زنده در اپ می‌بینی.',points:['I0.0 تا I0.7','Q0.0 تا Q0.7 روی رله']},
  {image:'/slides/vip-guide/esp32-4.jpg',alt:'خاموش شدن امن خروجی‌های ESP32 با STOP',tag:'آموزش ESP32 · گام ۴ از ۴',title:'توقف امن با STOP',text:'با زدن STOP یا قطع اتصال، همه خروجی‌ها خودکار خاموش می‌شوند تا مدار در وضعیت امن بماند؛ رله‌ای روشن نمی‌ماند.',points:['خاموشی خودکار خروجی‌ها','ایمنی مدار']},
];

export const VIP_JSON_SLIDES: SliderSlide[] = [
  {image:'/slides/vip-guide/json-1.jpg',alt:'منوی خروجی‌ها در اپ SIMATIC',tag:'آموزش JSON · گام ۱ از ۴',title:'منو ← خروجی‌ها',text:'داخل پروژه، دکمه «منو» را بزن و وارد بخش «خروجی‌ها» شو؛ گزینه‌های خروجی و ورودی JSON آنجاست.',points:['منو','بخش خروجی‌ها']},
  {image:'/slides/vip-guide/json-2.jpg',alt:'گزینه خروجی JSON در اپ SIMATIC',tag:'آموزش JSON · گام ۲ از ۴',title:'خروجی JSON بگیر',text:'«خروجی JSON» را بزن تا فایل کامل پروژه روی گوشی ذخیره شود؛ برای پشتیبان‌گیری یا فرستادن پروژه برای دیگران.',points:['ذخیره فایل پروژه','پشتیبان‌گیری']},
  {image:'/slides/vip-guide/json-3.jpg',alt:'گزینه ورودی JSON در اپ SIMATIC',tag:'آموزش JSON · گام ۳ از ۴',title:'ورودی JSON را بزن',text:'برای برگرداندن پروژه یا باز کردن فایلی که گرفته‌ای، «ورودی JSON» را بزن.',points:['باز کردن پروژه ذخیره‌شده']},
  {image:'/slides/vip-guide/json-4.jpg',alt:'انتخاب فایل JSON پروژه در اپ SIMATIC',tag:'آموزش JSON · گام ۴ از ۴',title:'فایل را انتخاب کن',text:'فایل JSON را انتخاب کن؛ پروژه با همه شبکه‌ها و سمبل‌ها جای پروژه فعلی می‌نشیند و آماده اجرا و ویرایش است. با Undo می‌توانی برگردی.',points:['جایگزینی پروژه فعلی','امکان بازگشت با Undo']},
];

export const VIP_OB1_SLIDES: SliderSlide[] = [
  {image:'/slides/vip-guide/ob1-1.jpg',alt:'خروجی OB1 از بخش خروجی‌های اپ SIMATIC',tag:'آموزش OB1 · گام ۱ از ۴',title:'از اپ خروجی OB1 بگیر',text:'مدار را کامل کن، بعد از منو ← خروجی‌ها گزینه خروجی SIMATIC Manager (OB1) را بزن تا فایل سورس ساخته و ذخیره شود. نکته مهم: OB1 در STEP 7 باید از قبل خالی باشد.',points:['منو ← خروجی‌ها','OB1 باید خالی باشد']},
  {image:'/slides/vip-guide/ob1-2.jpg',alt:'وارد کردن فایل سورس در STEP 7 از مسیر External Source',tag:'آموزش OB1 · گام ۲ از ۴',title:'در STEP 7 واردش کن',text:'در SIMATIC Manager روی پوشه Sources راست‌کلیک کن و Insert New Object ← External Source را بزن؛ فایل خروجی اپ را انتخاب کن. یادت باشد OB1 باید خالی باشد تا برنامه درست بنشیند.',points:['Sources','External Source','OB1 خالی']},
  {image:'/slides/vip-guide/ob1-3.jpg',alt:'کامپایل فایل سورس در STEP 7',tag:'آموزش OB1 · گام ۳ از ۴',title:'کامپایل بگیر',text:'روی فایل سورس راست‌کلیک کن و Compile را بزن؛ با فشردن Ctrl+B هم می‌شود کامپایل کرد. اگر خطایی نبود، بلوک‌ها ساخته می‌شوند.',points:['Compile یا Ctrl+B','بدون خطا']},
  {image:'/slides/vip-guide/ob1-4.jpg',alt:'بلوک‌های OB1 و DB101 و SFB0 در بخش Blocks',tag:'آموزش OB1 · گام ۴ از ۴',title:'همه بلوک‌ها را با هم دانلود کن',text:'در بخش Blocks اول همه بلوک‌ها (OB1 و DB101 و SFB0) را انتخاب کن تا آبی شوند، بعد همه را با هم روی PLC دانلود کن تا برنامه بتواند کار کند.',points:['انتخاب همه بلوک‌ها تا آبی شوند','دانلود همه با هم روی PLC']},
];
