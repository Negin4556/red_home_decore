import { CategoryId, Product } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 3_000_000;
export const STANDARD_SHIPPING_COST = 145_000;

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_ghermez_interior_1796021417721.jpg';

export const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: 'all', label: 'همه اشیا' },
  { id: 'ceramics', label: 'سرامیک و گلدان' },
  { id: 'lighting', label: 'نورپردازی' },
  { id: 'tabletop', label: 'دکور رومیزی' },
  { id: 'textiles', label: 'منسوجات و دیوار' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'arch-vase-sorkh',
    sku: 'GH-CR-01',
    name: 'گلدان قوسی سرامیکی «سرخ»',
    subtitle: 'سرامیک لعاب‌خورده ساتن با فرم قوس معمارانه',
    category: 'ceramics',
    categoryLabel: 'سرامیک و گلدان',
    price: 2_480_000,
    availabilityLabel: 'تولید محدود',
    inStock: true,
    isNew: true,
    image: '/src/assets/images/prod_crimson_vase_1796021417471.jpg',
    visualType: 'photo',
    description:
      'گلدان قوسی «سرخ» با الهام از طاق‌های معاصر، به‌صورت دست‌ساز در دمای ۱۲۴۰ درجه پخته شده است. لعاب قرمز مات-ساتن آن نور را به نرمی منعکس می‌کند و هم به‌عنوان گلدان شاخه‌های خشک و هم به‌عنوان تندیس مستقل روی کنسول می‌درخشد.',
    dimensions: '۲۸ × ۲۱ × ۹ سانتی‌متر',
    material: 'سرامیک استون‌ور با لعاب معدنی قرمز مات',
    weight: '۱٬۳۵۰ گرم',
    care: 'شستشو با آب ولرم و دستمال نرم؛ بدون استفاده از شوینده‌های ساینده.',
    variants: [
      { id: 'crimson', name: 'قرمز لاکی', hex: '#A91928' },
      { id: 'obsidian', name: 'مشکی مات', hex: '#141414' },
      { id: 'chalk', name: 'سفید گچی', hex: '#F3F3F1', ringDark: true },
    ],
  },
  {
    id: 'dome-lamp-sayeh',
    sku: 'GH-LT-02',
    name: 'چراغ رومیزی فلزی «سایه»',
    subtitle: 'کلاهک آلومینیوم مشکی مات با سیم بافت قرمز',
    category: 'lighting',
    categoryLabel: 'نورپردازی',
    price: 4_850_000,
    availabilityLabel: 'موجود',
    inStock: true,
    isNew: true,
    image: '/src/assets/images/prod_obsidian_lamp_1796021419979.jpg',
    visualType: 'photo',
    description:
      'چراغ رومیزی «سایه» با بدنه آلومینیومی تراش‌خورده و رنگ پودری مشکی مات، نوری گرم و غیرمستقیم برای میز مطالعه یا پاتختی ایجاد می‌کند. کابل کنفی بافته به رنگ قرمز امضای برند، تضادی ظریف و دقیق به فضا می‌افزاید.',
    dimensions: 'ارتفاع ۳۴ سانتی‌متر · قطر کلاهک ۲۳ سانتی‌متر',
    material: 'آلومینیوم رنگ پودری الکترواستاتیک · کابل بافت کتان قرمز',
    weight: '۱٬۸۲۰ گرم',
    care: 'گردگیری با دستمال میکروفایبر خشک. سازگار با لامپ LED سرپیچ E14 (همراه محصول).',
    variants: [
      { id: 'obsidian-red', name: 'مشکی مات / کابل قرمز', hex: '#141414' },
      { id: 'chalk-red', name: 'سفید مات / کابل قرمز', hex: '#F3F3F1', ringDark: true },
      { id: 'crimson-black', name: 'قرمز عمیق / کابل مشکی', hex: '#C8102E' },
    ],
  },
  {
    id: 'marble-tray-tazad',
    sku: 'GH-TB-03',
    name: 'ست سینی مرمر و گوی «تضاد»',
    subtitle: 'سینی سنگ مرمر مشکی، ظرف سرامیک سفید و گوی شیشه‌ای قرمز',
    category: 'tabletop',
    categoryLabel: 'دکور رومیزی',
    price: 3_620_000,
    availabilityLabel: 'موجود',
    inStock: true,
    image: '/src/assets/images/prod_monochrome_tray_1796021421299.jpg',
    visualType: 'photo',
    description:
      'سه‌گانه‌ای هماهنگ برای میز جلو مبلی یا ورودی منزل: سینی تراش‌خورده از سنگ مرمر مشکی با رگه‌های طبیعی سفید، ظرف سرامیکی شیاردار مات و گوی شیشه‌ای دست‌دم به رنگ یاقوتی قرمز به‌عنوان وزنه کاغذ یا آبجکت تزئینی.',
    dimensions: 'سینی ۳۰ × ۲۰ × ۳ سانتی‌متر · قطر گوی ۷ سانتی‌متر',
    material: 'سنگ مرمر طبیعی مشکی، پرسلن مات و شیشه دست‌دم',
    weight: '۲٬۹۰۰ گرم',
    care: 'سطح سنگ مرمر را بلافاصله پس از تماس با مایعات اسیدی با دستمال مرطوب پاک کنید.',
    variants: [
      { id: 'nero-set', name: 'مرمر مشکی / گوی قرمز', hex: '#141414' },
      { id: 'bianco-set', name: 'مرمر سفید / گوی قرمز', hex: '#F3F3F1', ringDark: true },
    ],
  },
  {
    id: 'travertine-clock-tapesh',
    sku: 'GH-TB-04',
    name: 'ساعت رومیزی سنگی «تپش»',
    subtitle: 'بدنه تراورتن سفید یک‌تکه با عقربه ثانیه‌شمار قرمز',
    category: 'tabletop',
    categoryLabel: 'دکور رومیزی',
    price: 2_940_000,
    availabilityLabel: 'موجود',
    inStock: true,
    image: '/src/assets/images/prod_sculptural_clock_1796021420463.jpg',
    visualType: 'photo',
    description:
      'تراش‌خورده از یک بلوک یکپارچه سنگ تراورتن سفید، با موتور کوارتز کاملاً بی‌صدا (Sweep). تنها عنصر رنگی این ساعت، ثانیه‌شمار خطی قرمز است که ریتم آرام زمان را روی میز کار یا کتابخانه برجسته می‌کند.',
    dimensions: 'قطر ۱۲ × عمق ۸٫۵ سانتی‌متر',
    material: 'سنگ تراورتن طبیعی هوند، عقربه‌های آلومینیومی',
    weight: '۱٬۱۲۰ گرم',
    care: 'کارکرد با یک باتری قلمی AA (همراه محصول). از ضربه مستقیم محافظت شود.',
    variants: [
      { id: 'white-stone', name: 'تراورتن سفید', hex: '#EAE9E5', ringDark: true },
      { id: 'black-basalt', name: 'بازالت مشکی', hex: '#1C1C1C' },
    ],
  },
  {
    id: 'merino-throw-khat',
    sku: 'GH-TX-05',
    name: 'شال مبل بافت مرینو «خط قرمز»',
    subtitle: 'بافت هندسی دوطرفه مشکی و عاجی با حاشیه بافت قرمز',
    category: 'textiles',
    categoryLabel: 'منسوجات و دیوار',
    price: 3_180_000,
    availabilityLabel: 'تولید محدود',
    inStock: true,
    isNew: true,
    image: '/src/assets/images/prod_textile_throw_1796021423054.jpg',
    visualType: 'photo',
    description:
      'بافته‌شده از پشم مرینو لطیف و پنبه ارگانیک با وزن سنگین و ایستایی معمارانه. نقوش هندسی مشکی و سفید استخوانی در لبه با یک نوار بافت قرمز پررنگ قطع می‌شوند تا گرما و نظم بصری را هم‌زمان به نشیمن بیاورند.',
    dimensions: '۱۴۰ × ۱۹۰ سانتی‌متر',
    material: '۶۵٪ پشم مرینو · ۳۵٪ پنبه شانه‌شده طبیعی',
    weight: '۱٬۲۴۰ گرم',
    care: 'خشکشویی تخصصی یا شستشوی دستی با آب سرد و خشک‌کردن روی سطح صاف.',
    variants: [
      { id: 'mono-crimson', name: 'مشکی و سفید / خط قرمز', hex: '#C8102E' },
      { id: 'obsidian-edge', name: 'مشکی عمیق / خط سفید', hex: '#141414' },
    ],
  },
  {
    id: 'fine-art-noghteh-01',
    sku: 'GH-AR-06',
    name: 'تابلو فاين‌آرت «نقطه قرمز ۰۱»',
    subtitle: 'چاپ آرشیوی روی کاغذ کتان ۳۱۰ گرم با قاب آلومینیومی',
    category: 'textiles',
    categoryLabel: 'منسوجات و دیوار',
    price: 1_960_000,
    availabilityLabel: 'ادیشن شماره‌دار',
    inStock: true,
    visualType: 'framed-art',
    description:
      'اثر گرافیکی مینیمال از مجموعه اختصاصی استودیو قرمز، چاپ‌شده با جوهر پیگمنت ماندگار روی کاغذ کتان بدون اسید. همراه با پاسپارتوی ضخیم سفید موزه‌ای، شیشه آنتی‌رفلکس و قاب باریک آلومینیومی.',
    dimensions: '۵۰ × ۷۰ سانتی‌متر (با قاب)',
    material: 'کاغذ کتان فاين‌آرت ۳۱۰ گرم · قاب آلومینیوم آنودایز · شیشه مات',
    weight: '۱٬۶۵۰ گرم',
    care: 'تمیزکاری شیشه با دستمال بدون پرز. آماده نصب با یراق مخفی پشت قاب.',
    variants: [
      { id: 'frame-black', name: 'قاب مشکی مات', hex: '#141414' },
      { id: 'frame-crimson', name: 'ادیشن پس‌زمینه قرمز', hex: '#C8102E' },
      { id: 'frame-white', name: 'قاب سفید گچی', hex: '#F3F3F1', ringDark: true },
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    author: 'سارا کاظمی',
    role: 'معمار داخلی · استودیو فضا، تهران',
    productName: 'گلدان قوسی سرامیکی «سرخ» و چراغ «سایه»',
    quote:
      'برای پروژه بازسازی یک آپارتمان مونوکروم در الهیه به دنبال آبجکت‌هایی بودیم که بدون شلوغی، نقطه کانونی بسازند. کیفیت لعاب گلدان سرخ و سیم بافت قرمز چراغ سایه دقیقاً همان جزئیات حساب‌شده‌ای بود که کارفرما می‌خواست.',
  },
  {
    id: 'rev-2',
    author: 'امیرحسین رضایی',
    role: 'طراح صنعتی · اصفهان',
    productName: 'ساعت رومیزی سنگی «تپش»',
    quote:
      'برخلاف بسیاری از کارهای دکوراتیو که فقط در عکس خوب‌اند، وزن سنگ تراورتن و برش تمیز صفحه ساعت تپش از نزدیک فوق‌العاده دقیق است. بسته‌بندی فومی مشکی و ارسال سریعش هم تجربه خرید را کامل کرد.',
  },
];

export function toPersianDigits(input: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return `${toPersianDigits(formatted.replace(/,/g, '٬'))} تومان`;
}
