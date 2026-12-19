export interface ProductColorOption {
  id: string;
  labelFa: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  titleFa: string;
  subtitleFa: string;
  breadcrumbCategory: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  image: string;
  gallery: string[];
  applicationFa: string;
  colors: ProductColorOption[];
  inStock: boolean;
  stockCount: number;
  rating: number;
  highlights: string[];
  descriptionFa: string;
  quickSpecs: { label: string; value: string; iconKey: 'power' | 'capacity' | 'size' }[];
  technicalSpecs: { label: string; value: string }[];
  defaultReviews: {
    id: string;
    authorName: string;
    authorAvatar: string;
    rating: number;
    text: string;
    dateFa: string;
  }[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'canister-filter-703',
    titleFa: 'فیلتر سطلی آکواریوم مدل ۷۰۳',
    subtitleFa: 'قدرت بالا، صدای کم، مناسب برای انواع آکواریوم‌های آب شیرین و شور',
    breadcrumbCategory: 'فیلتر آکواریوم',
    price: 4990000,
    oldPrice: 5990000,
    discountPercent: 17,
    image: '/amphitrite/assets/extracted/product-filter-main.jpg',
    gallery: [
      '/amphitrite/assets/extracted/product-filter-main.jpg',
      '/amphitrite/assets/extracted/product-filter-thumb1.jpg',
      '/amphitrite/assets/extracted/product-filter-thumb2.jpg',
      '/amphitrite/assets/extracted/product-filter-thumb3.jpg',
    ],
    applicationFa: 'مناسب برای آکواریوم‌های آب شیرین و شور',
    colors: [
      { id: 'blue', labelFa: 'آبی', hex: '#2D72D2' },
      { id: 'black', labelFa: 'مشکی', hex: '#1B1F23' },
    ],
    inStock: true,
    stockCount: 14,
    rating: 5,
    highlights: [
      'قدرت تصفیه بالا',
      'مناسب برای آکواریوم‌های بزرگ',
      'صدای کم و مصرف انرژی بهینه',
    ],
    descriptionFa:
      'فیلتر سطلی ۷۰۳ یکی از بهترین گزینه‌ها برای حفظ کیفیت آب آکواریوم شماست. این فیلتر با قدرت مکش بالا و چند لایه فیلتراسیون، آب را به طور کامل تصفیه کرده و محیطی سالم و شفاف برای ماهی‌های شما فراهم می‌کند.',
    quickSpecs: [
      { label: 'توان مصرفی', value: '۲۰ وات', iconKey: 'power' },
      { label: 'ظرفیت مناسب', value: 'تا ۴۰۰ لیتر', iconKey: 'capacity' },
      { label: 'ابعاد', value: '۲۸ × ۱۸ × ۱۸ سانتی‌متر', iconKey: 'size' },
    ],
    technicalSpecs: [
      { label: 'مدل دستگاه', value: 'Amphitrite Series 703' },
      { label: 'حداکثر دبی خروجی', value: '۱۴۰۰ لیتر بر ساعت' },
      { label: 'توان مصرفی موتور', value: '۲۰ وات کم‌مصرف' },
      { label: 'تعداد سبد فیلتراسیون', value: '۳ طبقه مدیای مکانیکی و بیولوژیکی' },
      { label: 'ولتاژ کاری', value: '۲۲۰ تا ۲۴۰ ولت / ۵۰ هرتز' },
      { label: 'سطح صدا', value: 'کمتر از ۳۵ دسی‌بل (فوق‌العاده کم‌صدا)' },
      { label: 'نوع آب قابل استفاده', value: 'آب شیرین و آب شور' },
      { label: 'اقلام همراه', value: 'شیلنگ، شیر تنظیم جریان، مکش سطحی، پد و سرامیک' },
    ],
    defaultReviews: [
      {
        id: 'rev-1',
        authorName: 'BlueDream',
        authorAvatar: '/amphitrite/assets/extracted/avatar-bluedream.jpg',
        rating: 5,
        text: 'عالیه! خیلی بی‌صداست و آب رو فوق‌العاده تمیز نگه می‌داره.',
        dateFa: '۲ هفته پیش',
      },
      {
        id: 'rev-2',
        authorName: 'SeaLover',
        authorAvatar: '/amphitrite/assets/extracted/avatar-sealover.jpg',
        rating: 5,
        text: 'نصبش خیلی راحت بود و جریان خروجی کاملاً قابل تنظیمه. برای تانک ۲۵۰ لیتری عالی جواب داد.',
        dateFa: '۱ ماه پیش',
      },
      {
        id: 'rev-3',
        authorName: 'FishGamer',
        authorAvatar: '/amphitrite/assets/extracted/avatar-fishgamer.jpg',
        rating: 4,
        text: 'کیفیت بدنه و سبدهای داخلی خوبه، بسته‌بندی هم خیلی تمیز و مطمئن به دستم رسید.',
        dateFa: '۱ ماه پیش',
      },
    ],
  },
  {
    id: 'colorful-stones',
    titleFa: 'سنگ تزئینی رنگی',
    subtitleFa: 'بستر طبیعی و صیقلی، ایمن برای انواع ماهی‌های زینتی آب شیرین',
    breadcrumbCategory: 'دکور و بستر',
    price: 299000,
    image: '/amphitrite/assets/extracted/product-stones.jpg',
    gallery: ['/amphitrite/assets/extracted/product-stones.jpg'],
    applicationFa: 'مناسب برای تزئین کف آکواریوم‌های آب شیرین و تراریوم',
    colors: [
      { id: 'mixed', labelFa: 'چندرنگ طبیعی', hex: '#D87D4A' },
      { id: 'ocean', labelFa: 'آبی اقیانوسی', hex: '#3B7EA1' },
    ],
    inStock: true,
    stockCount: 38,
    rating: 4.8,
    highlights: [
      'فاقد رنگ مصنوعی و مواد سمی',
      'لبه‌های صیقلی و بی‌خطر برای ماهی‌های کف‌زی',
      'قابل شست‌وشو و استفاده طولانی‌مدت',
    ],
    descriptionFa:
      'سنگ‌های تزئینی رنگی Amphitrite با بافت کاملاً صیقلی و بدون تغییر دادن pH آب، ظاهری زنده و طبیعی به کف آکواریوم شما می‌بخشند.',
    quickSpecs: [
      { label: 'وزن بسته', value: '۲ کیلوگرم', iconKey: 'capacity' },
      { label: 'ابعاد دانه', value: '۱ تا ۳ سانتی‌متر', iconKey: 'size' },
      { label: 'ایمنی آب', value: 'خنثی (بدون تغییر pH)', iconKey: 'power' },
    ],
    technicalSpecs: [
      { label: 'جنس', value: 'سنگ رودخانه‌ای طبیعی صیقلی' },
      { label: 'وزن خالص', value: '۲۰۰۰ گرم' },
      { label: 'تأثیر روی سختی آب', value: 'ندارد (خنثی)' },
      { label: 'نیاز به شست‌وشو قبل از مصرف', value: 'بله، با آب ولرم' },
    ],
    defaultReviews: [
      {
        id: 'rev-s1',
        authorName: 'SeaLover',
        authorAvatar: '/amphitrite/assets/extracted/avatar-sealover.jpg',
        rating: 5,
        text: 'رنگ‌هاش زیر نور LED فوق‌العاده قشنگ می‌شه و هیچ گرد و غباری توی آب نمی‌ندازه.',
        dateFa: '۱۰ روز پیش',
      },
    ],
  },
  {
    id: 'quiet-air-pump',
    titleFa: 'پمپ هوا کم‌صدا',
    subtitleFa: 'اکسیژن‌رسانی پیوسته با لرزشگیر سیلیکونی و مصرف برق بسیار پایین',
    breadcrumbCategory: 'پمپ هوا',
    price: 1200000,
    image: '/amphitrite/assets/extracted/product-airpump.jpg',
    gallery: ['/amphitrite/assets/extracted/product-airpump.jpg'],
    applicationFa: 'مناسب برای آکواریوم‌های ۲۰ تا ۲۵۰ لیتری',
    colors: [
      { id: 'black', labelFa: 'مشکی مات', hex: '#1B1F23' },
      { id: 'navy', labelFa: 'سرمه‌ای', hex: '#1D3251' },
    ],
    inStock: true,
    stockCount: 22,
    rating: 4.9,
    highlights: [
      'طراحی ضدلرزش با پایه‌های لاستیکی',
      'دو خروجی هوا با قابلیت تنظیم فشار',
      'مصرف انرژی بسیار کم و عمر طولانی',
    ],
    descriptionFa:
      'این پمپ هوای کم‌صدا با دیافراگم مقاوم و بدنه عایق صدا، اکسیژن مورد نیاز ماهی‌ها را بدون ایجاد مزاحمت صوتی در اتاق تامین می‌کند.',
    quickSpecs: [
      { label: 'توان مصرفی', value: '۴ وات', iconKey: 'power' },
      { label: 'حجم مناسب', value: 'تا ۲۵۰ لیتر', iconKey: 'capacity' },
      { label: 'ابعاد', value: '۱۲ × ۷ × ۶ سانتی‌متر', iconKey: 'size' },
    ],
    technicalSpecs: [
      { label: 'تعداد خروجی', value: '۲ خروجی هم‌زمان' },
      { label: 'دبی هوا', value: '۲ × ۲.۵ لیتر بر دقیقه' },
      { label: 'توان مصرفی', value: '۴ وات' },
      { label: 'سطح صدا', value: 'کمتر از ۳۰ دسی‌بل' },
    ],
    defaultReviews: [
      {
        id: 'rev-a1',
        authorName: 'FishGamer',
        authorAvatar: '/amphitrite/assets/extracted/avatar-fishgamer.jpg',
        rating: 5,
        text: 'واقعاً بی‌صداست و حباب‌هاش خیلی یکنواخت پخش می‌شه.',
        dateFa: '۳ هفته پیش',
      },
    ],
  },
  {
    id: 'aquarium-led-light',
    titleFa: 'نور LED آکواریوم',
    subtitleFa: 'طیف نوری کامل مناسب رشد گیاهان آبی و جلوه طبیعی رنگ ماهی‌ها',
    breadcrumbCategory: 'روشنایی',
    price: 2100000,
    image: '/amphitrite/assets/extracted/product-led.jpg',
    gallery: ['/amphitrite/assets/extracted/product-led.jpg'],
    applicationFa: 'مناسب برای آکواریوم‌های گیاهی و آب شیرین ۵۰ تا ۹۰ سانتی‌متری',
    colors: [
      { id: 'black', labelFa: 'آلومینیوم مشکی', hex: '#22262A' },
      { id: 'blue', labelFa: 'طیف آبی-سفید', hex: '#3B7EA1' },
    ],
    inStock: true,
    stockCount: 11,
    rating: 4.9,
    highlights: [
      'چراغ‌های LED کم‌مصرف با طیف کامل',
      'پایه کشویی قابل تنظیم روی لبه شیشه',
      'بدنه آلومینیومی با دفع حرارت عالی',
    ],
    descriptionFa:
      'نور LED حرفه‌ای آکواریوم با ترکیب نور سفید، آبی و طیف رشد، هم به شادابی گیاهان آبزی کمک می‌کند و هم رنگ‌های قرمز و آبی ماهی‌ها را درخشان‌تر نشان می‌دهد.',
    quickSpecs: [
      { label: 'توان مصرفی', value: '۲۴ وات', iconKey: 'power' },
      { label: 'طول قابل نصب', value: '۵۰ تا ۸۵ سانتی‌متر', iconKey: 'size' },
      { label: 'مناسب حجم', value: 'تا ۱۸۰ لیتر', iconKey: 'capacity' },
    ],
    technicalSpecs: [
      { label: 'تعداد چیپ LED', value: '۷۲ عدد پرنور' },
      { label: 'دمای رنگ', value: '۶۵۰۰ تا ۸۰۰۰ کلوین' },
      { label: 'درجه حفاظت', value: 'IP65 مقاوم در برابر رطوبت' },
      { label: 'طول عمر مفید', value: 'حدود ۳۰,۰۰۰ ساعت' },
    ],
    defaultReviews: [
      {
        id: 'rev-l1',
        authorName: 'BlueDream',
        authorAvatar: '/amphitrite/assets/extracted/avatar-bluedream.jpg',
        rating: 5,
        text: 'رنگ تترا نئون‌ها و گوپی‌هام با این نور دو برابر زیباتر شده!',
        dateFa: '۲ هفته پیش',
      },
    ],
  },
  {
    id: 'aquarium-heater-200w',
    titleFa: 'گرمکن آکواریوم ۲۰۰ وات',
    subtitleFa: 'بخاری اتوماتیک با شیشه کوارتز ضدشوک و کنترل دقیق دما',
    breadcrumbCategory: 'تنظیم دما',
    price: 3290000,
    image: '/amphitrite/assets/extracted/product-heater.jpg',
    gallery: ['/amphitrite/assets/extracted/product-heater.jpg'],
    applicationFa: 'مناسب برای آکواریوم‌های ۱۰۰ تا ۲۵۰ لیتری آب شیرین و شور',
    colors: [
      { id: 'steel', labelFa: 'استیل و مشکی', hex: '#4A5158' },
    ],
    inStock: true,
    stockCount: 9,
    rating: 4.7,
    highlights: [
      'ترموستات دقیق با خطای کمتر از ۰.۵ درجه',
      'بدنه مقاوم در برابر ضربه و نوسان دما',
      'خاموش شدن خودکار هنگام رسیدن به دمای تنظیم‌شده',
    ],
    descriptionFa:
      'گرمکن ۲۰۰ وات آکواریوم با حفظ دمای پایدار بین ۲۰ تا ۳۴ درجه سانتی‌گراد، محیطی ایمن و بدون استرس دمایی برای ماهی‌های گرمسیری مانند دیسکس و بتا ایجاد می‌کند.',
    quickSpecs: [
      { label: 'توان گرمایشی', value: '۲۰۰ وات', iconKey: 'power' },
      { label: 'ظرفیت مناسب', value: '۱۰۰ تا ۲۵۰ لیتر', iconKey: 'capacity' },
      { label: 'طول لوله', value: '۳۰ سانتی‌متر', iconKey: 'size' },
    ],
    technicalSpecs: [
      { label: 'بازه تنظیم دما', value: '۲۰ تا ۳۴ درجه سانتی‌گراد' },
      { label: 'جنس محافظ', value: 'شیشه کوارتز ضخیم ضدحرارت' },
      { label: 'درجه ضدآب', value: 'IP68 کاملاً غوطه‌ور' },
      { label: 'لوازم جانبی', value: '۲ عدد بادکش نصب مقاوم' },
    ],
    defaultReviews: [
      {
        id: 'rev-h1',
        authorName: 'SeaLover',
        authorAvatar: '/amphitrite/assets/extracted/avatar-sealover.jpg',
        rating: 5,
        text: 'دما رو خیلی دقیق روی ۲۶ درجه نگه می‌داره و خیال آدم رو از بابت ماهی‌ها راحت می‌کنه.',
        dateFa: '۱ ماه پیش',
      },
    ],
  },
];

export function formatPersianPrice(num: number): string {
  return num.toLocaleString('fa-IR');
}
