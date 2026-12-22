export interface VaraLetterItem {
  letter: string;
  index: string;
  english: string;
  persian: string;
  description: string;
}

export interface ActivityArea {
  id: string;
  index: string;
  title: string;
  segments: Array<{
    text: string;
    ltr?: boolean;
  }>;
  details: Array<{
    text: string;
    ltr?: boolean;
  }>;
  tags: Array<{
    label: string;
    ltr?: boolean;
  }>;
  linkToProduct?: boolean;
}

export interface WorkflowStep {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: Array<{
    text: string;
    ltr?: boolean;
  }>;
}

export const COLLABORATION_STEPS: WorkflowStep[] = [
  {
    id: 'needs-assessment',
    index: '۰۱',
    title: 'بررسی نیاز',
    summary: 'دریافت مشخصات فنی، شرایط کاری خط یا ماشین و بررسی ورودی‌ها و خروجی‌های کنترلی.',
    details: [
      {
        text: 'مرور فرآیند ماشین یا خط تولید، بررسی بارهای قدرت، نوع موتورها و نیازمندی‌های ایمنی و کنترلی برای تعیین دقیق محدوده کار پیش از شروع طراحی.',
      },
    ],
  },
  {
    id: 'design',
    index: '۰۲',
    title: 'طراحی',
    summary: 'تهیه نقشه مدارهای قدرت و فرمان، چیدمان تجهیزات تابلو و ساختار منطق کنترل.',
    details: [
      {
        text: 'انتخاب تجهیزات حفاظت و فرمان متناسب با بار، ترسیم نقشه‌های الکتریکی و مشخص‌کردن آدرس‌دهی ',
      },
      {text: 'I/O', ltr: true},
      {text: ' و معماری برنامه '},
      {text: 'PLC', ltr: true},
      {text: '.'},
    ],
  },
  {
    id: 'panel-assembly',
    index: '۰۳',
    title: 'ساخت و مونتاژ تابلو',
    summary: 'نصب منظم تجهیزات، سیم‌کشی استاندارد، شماره‌گذاری سیم‌ها و آماده‌سازی تابلو.',
    details: [
      {
        text: 'اجرای مونتاژ مکانیکی و الکتریکی تابلو برق مطابق نقشه، لیبل‌گذاری دقیق مدارها و ترمینال‌ها، همراه با بررسی اتصالات پیش از برق‌دارکردن.',
      },
    ],
  },
  {
    id: 'programming-testing',
    index: '۰۴',
    title: 'برنامه‌نویسی و تست',
    summary: 'پیاده‌سازی برنامه PLC و انجام تست عملکردی پیش از تحویل.',
    details: [
      {text: 'کدنویسی منطق لدر در '},
      {text: 'STEP 7', ltr: true},
      {text: ' یا '},
      {text: 'TIA Portal', ltr: true},
      {
        text: '، تنظیم پارامترهای درایو و تست اینترلاک‌ها و ورودی و خروجی‌های تابلو پیش از ارسال به محل.',
      },
    ],
  },
  {
    id: 'commissioning-support',
    index: '۰۵',
    title: 'راه‌اندازی و پشتیبانی',
    summary: 'نصب و تست نهایی در محل، رفع ایرادات احتمالی، آموزش اپراتور و پشتیبانی نگهداری.',
    details: [
      {
        text: 'بررسی مدار تحت بار واقعی در محل پروژه، تحویل مستندات فنی و همراهی با تیم بهره‌برداری برای کاربری مطمئن و نگهداری.',
      },
    ],
  },
];

export interface FlowStation {
  id: string;
  index: string;
  titleParts: Array<{
    text: string;
    ltr?: boolean;
  }>;
  summary: string;
  details: Array<{
    text: string;
    ltr?: boolean;
  }>;
  linkHref?: string;
  linkLabel?: string;
}

export const ARCHITECTURE_FLOW_STATIONS: FlowStation[] = [
  {
    id: 'electrical-panel',
    index: '۰۱',
    titleParts: [{text: 'تابلو برق'}],
    summary: 'طراحی، مونتاژ و سیم‌کشی قدرت، توزیع و فرمان.',
    details: [
      {
        text: 'نقطه شروع فیزیکی سیستم کنترل؛ طراحی نقشه الکتریکی، چیدمان استاندارد تجهیزات، شماره‌گذاری دقیق سیم‌ها و تست ایمنی پیش از تحویل برای تابلوهای قدرت و ',
      },
      {text: 'MCC', ltr: true},
      {text: '.'},
    ],
    linkHref: '#services',
    linkLabel: 'مشاهده خدمات تابلوسازی',
  },
  {
    id: 'siemens-plc',
    index: '۰۲',
    titleParts: [
      {text: 'PLC', ltr: true},
      {text: ' زیمنس'},
    ],
    summary: 'برنامه‌نویسی لدر کنترلرهای S7 و مدیریت منطق.',
    details: [
      {text: 'پیاده‌سازی منطق کنترل ترتیبی و اینترلاک‌ها روی کنترلرهای زیمنس '},
      {text: 'S7-300', ltr: true},
      {text: '، '},
      {text: 'S7-1200', ltr: true},
      {text: ' و '},
      {text: 'S7-1500', ltr: true},
      {text: ' در محیط '},
      {text: 'STEP 7', ltr: true},
      {text: ' و '},
      {text: 'TIA Portal', ltr: true},
      {text: '.'},
    ],
    linkHref: '#services',
    linkLabel: 'مشاهده جزئیات برنامه‌نویسی PLC',
  },
  {
    id: 'simatic-mobile',
    index: '۰۳',
    titleParts: [
      {text: 'اپ موبایل '},
      {text: 'SIMATIC LAD Studio Mobile', ltr: true},
    ],
    summary: 'آموزش، تمرین و شبیه‌سازی لدر بدون سخت‌افزار.',
    details: [
      {text: 'امتداد نرم‌افزاری وارا برای یادگیری و تست منطق نردبانی زیمنس؛ شامل ۶۵ قطعه '},
      {text: 'S7', ltr: true},
      {text: '، کنترل قوانین لاجیک زیمنس و اجرای زنده مدار لدر روی گوشی اندرویدی.'},
    ],
    linkHref: '#app',
    linkLabel: 'مشاهده معرفی اپ',
  },
];

export interface FaqItem {
  id: string;
  index: string;
  question: Array<{
    text: string;
    ltr?: boolean;
  }>;
  answer: Array<{
    text: string;
    ltr?: boolean;
  }>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'panel-types',
    index: '۰۱',
    question: [{text: 'چه نوع تابلوهای برقی طراحی و ساخته می‌شود؟'}],
    answer: [
      {
        text: 'تابلوهای برق قدرت، توزیع، کنترل موتور (',
      },
      {text: 'MCC', ltr: true},
      {
        text: ') و تابلوهای فرمان ماشین‌آلات صنعتی طراحی و ساخته می‌شوند؛ شامل چیدمان تجهیزات، مونتاژ، سیم‌کشی استاندارد، شماره‌گذاری سیم‌ها و تست پیش از تحویل.',
      },
    ],
  },
  {
    id: 'siemens-plcs',
    index: '۰۲',
    question: [
      {text: 'با کدام کنترلرهای '},
      {text: 'PLC', ltr: true},
      {text: ' زیمنس کار می‌کنید؟'},
    ],
    answer: [
      {text: 'برنامه‌نویسی و توسعه سیستم کنترل برای کنترلرهای زیمنس '},
      {text: 'S7-300', ltr: true},
      {text: '، '},
      {text: 'S7-1200', ltr: true},
      {text: ' و '},
      {text: 'S7-1500', ltr: true},
      {
        text: ' به زبان لدر و متناسب با نیاز ماشین یا خط تولید انجام می‌شود.',
      },
    ],
  },
  {
    id: 'plc-software',
    index: '۰۳',
    question: [
      {text: 'برنامه‌نویسی '},
      {text: 'PLC', ltr: true},
      {text: ' با چه نرم‌افزارهایی انجام می‌شود؟'},
    ],
    answer: [
      {
        text: 'کدنویسی منطق کنترل ترتیبی، پیاده‌سازی اینترلاک‌ها، ساختار شبکه و عیب‌یابی برنامه‌های موجود با نرم‌افزارهای ',
      },
      {text: 'STEP 7', ltr: true},
      {text: ' و '},
      {text: 'TIA Portal', ltr: true},
      {text: ' انجام می‌گیرد.'},
    ],
  },
  {
    id: 'drives-motor',
    index: '۰۴',
    question: [{text: 'آیا راه‌اندازی درایو و کنترل موتور هم انجام می‌شود؟'}],
    answer: [
      {
        text: 'بله؛ انتخاب و تنظیم اینورتر، سافت‌استارتر و مدارهای حفاظت موتور، همراه با تست عملکرد زیر بار انجام می‌شود.',
      },
    ],
  },
  {
    id: 'commissioning-training',
    index: '۰۵',
    question: [{text: 'راه‌اندازی در محل و آموزش اپراتور چگونه انجام می‌شود؟'}],
    answer: [
      {text: 'پس از نصب تابلو در محل، تست گام‌به‌گام ورودی‌ها و خروجی‌ها ('},
      {text: 'I/O', ltr: true},
      {
        text: ') و بررسی عملکرد مدار تحت بار انجام می‌شود؛ در ادامه نیز آموزش کاربری برای اپراتور و راهنمای نگهداری ارائه می‌گردد.',
      },
    ],
  },
  {
    id: 'simatic-app',
    index: '۰۶',
    question: [
      {text: 'اپلیکیشن '},
      {text: 'SIMATIC LAD Studio Mobile', ltr: true},
      {text: ' چیست و چه کاربردی دارد؟'},
    ],
    answer: [
      {text: 'اپلیکیشن موبایل '},
      {text: 'SIMATIC LAD Studio Mobile', ltr: true},
      {text: ' برای آموزش، تمرین و شبیه‌سازی مدار لدر '},
      {text: 'PLC', ltr: true},
      {text: ' زیمنس بدون نیاز به سخت‌افزار طراحی شده است و شامل ۶۵ قطعه '},
      {text: 'S7', ltr: true},
      {text: '، کنترل قوانین لاجیک زیمنس و اجرای زنده مدار لدر روی گوشی اندرویدی است.'},
    ],
  },
];

export interface AppFeatureItem {
  id: string;
  iconName: 'blocks' | 'play' | 'check' | 'smartphone';
  title: string;
  description: string;
}

export interface AppScreenshotSlot {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: 'object-center' | 'object-top';
}

export const VARA_LETTERS: VaraLetterItem[] = [
  {
    letter: 'V',
    index: '۰۱',
    english: 'Voltage',
    persian: 'برق و توان الکتریکی',
    description: 'طراحی و اجرای تابلوهای برق قدرت، توزیع و تغذیه پایدار تجهیزات صنعتی.',
  },
  {
    letter: 'A',
    index: '۰۲',
    english: 'Automation',
    persian: 'اتوماسیون صنعتی',
    description: 'برنامه‌نویسی PLC زیمنس و پیاده‌سازی نمایشگرهای صنعتی برای کنترل خط و ماشین.',
  },
  {
    letter: 'R',
    index: '۰۳',
    english: 'Relay & Control',
    persian: 'مدار فرمان و کنترل',
    description: 'مهندسی مدارهای فرمان، کنترل موتور، درایو و حفاظت تجهیزات در شرایط کاری واقعی.',
  },
  {
    letter: 'A',
    index: '۰۴',
    english: 'Assembly',
    persian: 'مونتاژ و ساخت تابلو',
    description: 'ساخت منظم، سیم‌کشی استاندارد، شماره‌گذاری دقیق و تست پیش از تحویل.',
  },
];

export const ACTIVITY_AREAS: ActivityArea[] = [
  {
    id: 'panel-building',
    index: '۰۱',
    title: 'تابلوسازی برق قدرت و فرمان',
    segments: [
      {
        text: 'طراحی و ساخت تابلوهای برق قدرت، توزیع، کنترل موتور (',
      },
      {text: 'MCC', ltr: true},
      {text: ') و فرمان ماشین‌آلات؛ شامل مونتاژ، سیم‌کشی و تست پیش از تحویل.'},
    ],
    details: [
      {
        text: 'اجرای نقشه‌های تک‌خطی و سه‌خطی، چیدمان استاندارد تجهیزات، شماره‌گذاری سیم‌ها و انجام تست‌های عملکردی و ایمنی تابلو پیش از تحویل.',
      },
    ],
    tags: [
      {label: 'تابلو توزیع'},
      {label: 'MCC', ltr: true},
      {label: 'فرمان ماشین‌آلات'},
      {label: 'سیم‌کشی و تست'},
    ],
  },
  {
    id: 'siemens-plc',
    index: '۰۲',
    title: 'برنامه‌نویسی PLC زیمنس',
    segments: [
      {text: 'برنامه‌نویسی کنترلرهای زیمنس '},
      {text: 'S7-300', ltr: true},
      {text: '، '},
      {text: 'S7-1200', ltr: true},
      {text: ' و '},
      {text: 'S7-1500', ltr: true},
      {text: ' با نرم‌افزارهای '},
      {text: 'STEP 7', ltr: true},
      {text: ' و '},
      {text: 'TIA Portal', ltr: true},
      {text: ' به زبان لدر برای ماشین و خط تولید.'},
    ],
    details: [
      {text: 'پیاده‌سازی منطق کنترل ترتیبی، اینترلاک‌ها و ساختار شبکه برنامه در '},
      {text: 'STEP 7', ltr: true},
      {text: ' و '},
      {text: 'TIA Portal', ltr: true},
      {text: '، همراه با عیب‌یابی و توسعه برنامه‌های موجود.'},
    ],
    tags: [
      {label: 'S7-300 / 1200 / 1500', ltr: true},
      {label: 'STEP 7', ltr: true},
      {label: 'TIA Portal', ltr: true},
      {label: 'زبان لدر · LAD'},
    ],
  },
  {
    id: 'drives-motor-control',
    index: '۰۳',
    title: 'درایو و کنترل موتور',
    segments: [
      {
        text: 'انتخاب، راه‌اندازی و تنظیم پارامترهای اینورتر برای کنترل دور موتور، اجرای سیستم سافت‌استارتر و پیاده‌سازی مدارهای حفاظت موتور.',
      },
    ],
    details: [
      {
        text: 'تنظیم دقیق پارامترهای راه‌اندازی نرم (',
      },
      {text: 'Soft Starter', ltr: true},
      {text: ') و اینورتر (درایو کنترل دور) متناسب با مشخصات موتور و بار مکانیکی، همراه با حفاظت‌های حرارتی و اضافه‌جریان.'},
    ],
    tags: [
      {label: 'اینورتر · کنترل دور'},
      {label: 'سافت‌استارتر'},
      {label: 'راه‌اندازی نرم'},
      {label: 'حفاظت موتور'},
    ],
  },
  {
    id: 'commissioning-support',
    index: '۰۴',
    title: 'راه‌اندازی و پشتیبانی',
    segments: [
      {
        text: 'نصب و تست نهایی تابلو و سیستم کنترل در محل، عیب‌یابی مدارهای قدرت و فرمان، همراه با آموزش اپراتور و پشتیبانی نگهداری.',
      },
    ],
    details: [
      {text: 'اجرای تست گام‌به‌گام ورودی‌ها و خروجی‌ها ('},
      {text: 'I/O', ltr: true},
      {text: ') در محل، بررسی عملکرد مدار تحت بار، رفع عیوب سیستم کنترل و آموزش کاربری و نگهداری.'},
    ],
    tags: [
      {label: 'نصب و تست در محل'},
      {label: 'عیب‌یابی مدار'},
      {label: 'آموزش اپراتور'},
      {label: 'پشتیبانی نگهداری'},
    ],
  },
  {
    id: 'software-product',
    index: '۰۵',
    title: 'محصول نرم‌افزاری',
    segments: [
      {text: 'اپلیکیشن موبایل '},
      {text: 'SIMATIC LAD Studio Mobile', ltr: true},
      {text: ' برای آموزش، تمرین و شبیه‌سازی مدار لدر '},
      {text: 'PLC', ltr: true},
      {text: ' زیمنس بدون نیاز به سخت‌افزار.'},
    ],
    details: [
      {text: 'نرم‌افزار اندرویدی شامل ۶۵ قطعه کاربردی '},
      {text: 'S7', ltr: true},
      {text: '، کنترل قوانین لاجیک زیمنس و اجرای زنده مدار لدر برای تمرین و یادگیری در هر زمان و مکان.'},
    ],
    tags: [
      {label: 'SIMATIC LAD Studio Mobile', ltr: true},
      {label: '۶۵ قطعه S7'},
      {label: 'اجرای زنده لدر'},
      {label: 'بدون نیاز به سخت‌افزار'},
    ],
    linkToProduct: true,
  },
];

export const APP_FEATURES: AppFeatureItem[] = [
  {
    id: 's7-elements',
    iconName: 'blocks',
    title: '۶۵ قطعه S7',
    description: 'مجموعه قطعات پرکاربرد منطقی، تایمر و شمارنده زیمنس در محیط لدر.',
  },
  {
    id: 'live-run',
    iconName: 'play',
    title: 'اجرای زنده مدار لدر',
    description: 'شبیه‌سازی لحظه‌ای رانگ‌ها و مشاهده وضعیت ورودی و خروجی‌ها.',
  },
  {
    id: 'siemens-rules',
    iconName: 'check',
    title: 'کنترل قوانین لاجیک زیمنس',
    description: 'بررسی ساختار شبکه و رعایت قواعد استاندارد منطق نردبانی زیمنس.',
  },
  {
    id: 'no-hardware',
    iconName: 'smartphone',
    title: 'آموزش و تمرین بدون نیاز به سخت‌افزار',
    description: 'تمرین برنامه‌نویسی PLC روی گوشی اندرویدی در هر زمان و مکان.',
  },
];

export const SCREENSHOT_SLOTS: AppScreenshotSlot[] = [
  {
    id: 'splash',
    index: '۰۱',
    tabLabel: 'نمای اصلی',
    title: 'صفحه آغازین و معرفی اپ',
    subtitle: 'نشان چیپ و مدار لدر اپلیکیشن SIMATIC LAD Studio Mobile',
    imageSrc:
      '/assets/aistudio/Screenshot_2026-12-12-23-49-44-866_com.navvidreza.simaticlad_e99269d0.jpg',
    alt: 'اسکرین‌شات صفحه آغازین اپلیکیشن موبایل SIMATIC LAD Studio Mobile با نشان چیپ و مدار لدر',
    width: 1080,
    height: 2400,
    objectPosition: 'object-center',
  },
  {
    id: 'ladder-running',
    index: '۰۲',
    tabLabel: 'اجرای لدر',
    title: 'اجرای مدار لدر',
    subtitle: 'اجرای زنده مدار نردبانی و پایش وضعیت ورودی و خروجی‌ها',
    imageSrc: '/assets/aistudio/01-app-ladder-running_52550352.png',
    alt: 'اسکرین‌شات اجرای زنده مدار لدر و پایش وضعیت ورودی‌ها و خروجی‌ها در SIMATIC LAD Studio Mobile',
    width: 752,
    height: 1338,
    objectPosition: 'object-top',
  },
  {
    id: 'instructions',
    index: '۰۳',
    tabLabel: 'دستورها',
    title: 'دستورها و ویرایشگر لدر',
    subtitle: 'درج کنتاکت‌ها، کویل‌ها، تایمرها و ویرایش مدار لدر',
    imageSrc: '/assets/aistudio/03-app-instructions_28e8b22b.png',
    alt: 'اسکرین‌شات صفحه دستورها و ویرایشگر مدار لدر با ابزار درج کنتاکت‌ها و کویل‌ها در SIMATIC LAD Studio Mobile',
    width: 752,
    height: 1338,
    objectPosition: 'object-top',
  },
];
