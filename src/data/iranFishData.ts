export interface IranFishSpecies {
  id: string;
  nameFa: string;
  scientificName: string;
  shortDesc: string;
  habitat: string;
  seenIn: string;
  statusFa: string;
  statusTone: 'danger' | 'warning' | 'safe';
  image: string;
  appearance: string;
  threats: string[];
  educationalInfo: string;
}

export interface IranHabitat {
  id: string;
  titleFa: string;
  image: string;
  region: string;
  description: string;
  notableFish: string[];
}

export interface IranSpot {
  id: string;
  titleFa: string;
  regionNote: string;
  coordinatesLabel: string;
  description: string;
  pinTop: string;
  pinLeft: string;
}

export const IRAN_FISH_SPECIES: IranFishSpecies[] = [
  {
    id: 'shirmahi',
    nameFa: 'ماهی شیرماهی',
    scientificName: 'Scomberomorus commerson',
    shortDesc: 'در آب‌های جنوب ایران دیده می‌شود.',
    habitat: 'خلیج فارس',
    seenIn: 'سیستان و بلوچستان',
    statusFa: 'در خطر انقراض',
    statusTone: 'danger',
    image: '/amphitrite/assets/extracted/iran-shirmahi.jpg',
    appearance:
      'بدنی کشیده، دوکی‌شکل و بسیار هیدرودینامیک با پشت خاکستری مایل به آبی و خطوط موج‌دار نقره‌ای روی پهلوها.',
    threats: ['فشار شدید صید تجاری در فصل مهاجرت', 'کاهش ذخایر ماهی‌های کوچک‌تر (غذای اصلی)'],
    educationalInfo:
      'شیرماهی یکی از سریع‌ترین شکارچیان آب‌های جنوبی ایران است و نقش مهمی در تعادل شبکه غذایی خلیج فارس و دریای عمان دارد.',
  },
  {
    id: 'hamoor',
    nameFa: 'ماهی هامور ایرانی',
    scientificName: 'Epinephelus coioides',
    shortDesc: 'در آب‌های گرم خلیج فارس و دریای عمان زندگی می‌کند.',
    habitat: 'خلیج فارس',
    seenIn: 'بوشهر، هرمزگان',
    statusFa: 'آسیب‌پذیر',
    statusTone: 'warning',
    image: '/amphitrite/assets/extracted/iran-hamoor.jpg',
    appearance:
      'بدنی تنومند و سر بزرگ با رنگ قهوه‌ای زیتونی و لکه‌های نارنجی تا قهوه‌ای روشن در سراسر بدن و باله‌ها.',
    threats: ['صید بی‌رویه در سنین پایین', 'تخریب زیستگاه‌های مرجانی و سنگی کف دریا'],
    educationalInfo:
      'هامور از ماهی‌های بومی و بسیار ارزشمند خلیج فارس است که در میان صخره‌ها و خورهای ساحلی پناه می‌گیرد و از بی‌مهرگان و ماهی‌های ریز تغذیه می‌کند.',
  },
  {
    id: 'sefid',
    nameFa: 'ماهی سفیدک',
    scientificName: 'Rutilus kutum',
    shortDesc: 'یکی از ماهی‌های رایج دریای خزر است.',
    habitat: 'دریای خزر',
    seenIn: 'گیلان، مازندران',
    statusFa: 'کم خطر',
    statusTone: 'safe',
    image: '/amphitrite/assets/extracted/iran-sefid.jpg',
    appearance:
      'بدنی دوکی با پولک‌های نقره‌ای درخشان و پشت خاکستری مایل به سبز؛ از شناخته‌شده‌ترین ماهی‌های بومی شمال ایران.',
    threats: ['آلودگی رودخانه‌های تخم‌ریزی', 'سدسازی و کاهش سطح آب خزر'],
    educationalInfo:
      'ماهی سفید خزر در فصل بهار برای تخم‌ریزی وارد رودخانه‌های استان‌های شمالی می‌شود و بخش بزرگی از بقای آن به رهاسازی سالانه بچه‌ماهی وابسته است.',
  },
  {
    id: 'ghezel-ala',
    nameFa: 'ماهی قزل‌آلای رنگین‌کمان',
    scientificName: 'Oncorhynchus mykiss',
    shortDesc: 'در رودخانه‌های سرد کوهستانی ایران یافت می‌شود.',
    habitat: 'رودخانه‌های کوهستانی',
    seenIn: 'البرز، زاگرس',
    statusFa: 'پایدار',
    statusTone: 'safe',
    image: '/amphitrite/assets/extracted/iran-ghezel.jpg',
    appearance:
      'نوار صورتی تا ارغوانی زیبا در امتداد پهلو همراه با خال‌های ریز تیره روی پشت و باله دمی.',
    threats: ['گرمایش تدریجی آب رودخانه‌های کوهستانی', 'ورود پساب و کاهش اکسیژن محلول'],
    educationalInfo:
      'قزل‌آلای رنگین‌کمان تنها در آب‌های سرد، شفاف و سرشار از اکسیژن دوام می‌آورد و نشانه سلامت بوم‌سازگان‌های کوهستانی ایران است.',
  },
  {
    id: 'khalghermez',
    nameFa: 'ماهی خال‌قرمز',
    scientificName: 'Salmo trutta fario',
    shortDesc: 'در رودخانه‌های زاگرس زندگی می‌کند.',
    habitat: 'رودخانه‌های غرب کشور',
    seenIn: 'لرستان، کهگیلویه',
    statusFa: 'کم خطر',
    statusTone: 'safe',
    image: '/amphitrite/assets/extracted/iran-khalghermez.jpg',
    appearance:
      'بدنی طلایی-قهوه‌ای پوشیده از خال‌های قرمز و مشکی با هاله‌ی روشن اطراف هر خال؛ از جواهرات آب‌های سرد ایران.',
    threats: ['صید غیرمجاز با روش‌های مخرب', 'کاهش آبدهی چشمه‌ها در فصول خشک'],
    educationalInfo:
      'قزل‌آلای خال‌قرمز بومی رودخانه‌های پاک و خروشان البرز و زاگرس است و در برخی پارک‌های ملی ایران تحت حفاظت ویژه قرار دارد.',
  },
  {
    id: 'zardpar',
    nameFa: 'ماهی زردپر',
    scientificName: 'Luciobarbus / Barbus spp.',
    shortDesc: 'از گونه‌های بومی خلیج فارس و دریای عمان است.',
    habitat: 'خلیج فارس',
    seenIn: 'بوشهر، هرمزگان',
    statusFa: 'آسیب‌پذیر',
    statusTone: 'warning',
    image: '/amphitrite/assets/extracted/iran-zardpar.jpg',
    appearance:
      'بدنی کشیده با باله‌های زردرنگ تا طلایی و دو جفت سبیلک حسی در اطراف دهان برای جست‌وجوی غذا.',
    threats: ['تغییرات زیست‌محیطی و خشکسالی', 'کاهش کیفیت آب‌های ورودی به خلیج'],
    educationalInfo:
      'این گروه از ماهیان بومی ایران به دلیل رنگ باله‌های درخشان خود شناخته می‌شوند و حفاظت از زیستگاه‌های آبی جنوب و حوضه‌های داخلی برای بقایشان اهمیت دارد.',
  },
];

export const IRAN_HABITATS: IranHabitat[] = [
  {
    id: 'rivers-nw',
    titleFa: 'رودخانه‌ها (شمال و غرب)',
    image: '/amphitrite/assets/extracted/habitat-rivers-nw.jpg',
    region: 'گیلان، مازندران، لرستان',
    description:
      'رودخانه‌های پرآب حوضه خزر و زاگرس مسیر اصلی تخم‌ریزی و زندگی بسیاری از گونه‌های بومی آب شیرین ایران هستند.',
    notableFish: ['ماهی سفیدک', 'ماهی خال‌قرمز', 'تاس‌ماهی ایرانی'],
  },
  {
    id: 'persian-gulf',
    titleFa: 'سواحل جنوبی (خلیج فارس)',
    image: '/amphitrite/assets/extracted/habitat-persiangulf.jpg',
    region: 'بوشهر، هرمزگان، سیستان و بلوچستان',
    description:
      'آب‌های گرم، صخره‌های مرجانی و جنگل‌های حرا در خلیج فارس و دریای عمان یکی از غنی‌ترین تنوع‌های زیستی آبزی را در منطقه دارند.',
    notableFish: ['ماهی هامور ایرانی', 'ماهی شیرماهی', 'ماهی زردپر'],
  },
  {
    id: 'urmia-lake',
    titleFa: 'دریاچه ارومیه',
    image: '/amphitrite/assets/extracted/habitat-urmia.jpg',
    region: 'آذربایجان غربی و شرقی',
    description:
      'یکی از بزرگ‌ترین دریاچه‌های فوق‌شور جهان و زیستگاه آرتمیای ارومیه که غذای حیاتی پرندگان مهاجر و شبکه زیستی شمال‌غرب کشور است.',
    notableFish: ['آرتمیای ارومیه', 'ماهیان حوضه آبریز زرینه‌رود'],
  },
  {
    id: 'mountain-rivers',
    titleFa: 'رودخانه‌های کوهستانی',
    image: '/amphitrite/assets/extracted/habitat-mountain.jpg',
    region: 'رشته‌کوه‌های البرز و زاگرس',
    description:
      'جریان‌های سرد، شفاف و اکسیژن‌دار کوهستانی خانه اصلی گونه‌های حساس به دما مثل قزل‌آلای خال‌قرمز و رنگین‌کمان هستند.',
    notableFish: ['ماهی قزل‌آلای رنگین‌کمان', 'ماهی خال‌قرمز'],
  },
];

export const IRAN_SPOTS: IranSpot[] = [
  {
    id: 'spot-caspian',
    titleFa: 'دریای خزر',
    regionNote: 'شمال ایران',
    coordinatesLabel: '۳۸.۵°N, ۵۱.۰°E',
    description: 'بزرگ‌ترین دریاچه جهان و زیستگاه انحصاری ماهیان خاویاری و ماهی سفیدک.',
    pinTop: '24%',
    pinLeft: '44%',
  },
  {
    id: 'spot-gulf',
    titleFa: 'خلیج فارس و دریای عمان',
    regionNote: 'جنوب ایران',
    coordinatesLabel: '۲۶.۵°N, ۵۵.۲°E',
    description: 'آب‌های مرجانی گرم و محل زندگی هامور ایرانی، شیرماهی و کوسه‌نهنگ.',
    pinTop: '78%',
    pinLeft: '54%',
  },
  {
    id: 'spot-zagros',
    titleFa: 'رودخانه‌های زاگرس',
    regionNote: 'غرب ایران',
    coordinatesLabel: '۳۳.۴°N, ۴۸.۳°E',
    description: 'رودخانه‌های زلال کارون، دز و سیمره؛ پناهگاه ماهی خال‌قرمز بومی.',
    pinTop: '54%',
    pinLeft: '36%',
  },
  {
    id: 'spot-urmia',
    titleFa: 'دریاچه ارومیه',
    regionNote: 'شمال‌غرب ایران',
    coordinatesLabel: '۳۷.۷°N, ۴۵.۳°E',
    description: 'تالاب بین‌المللی و زیستگاه آرتمیای ارزشمند بومی ایران.',
    pinTop: '26%',
    pinLeft: '24%',
  },
  {
    id: 'spot-alborz',
    titleFa: 'رودخانه‌های البرز',
    regionNote: 'دامنه‌های البرز',
    coordinatesLabel: '۳۶.۰°N, ۵۱.۹°E',
    description: 'رودخانه‌های سردسیر لار، هراز و چالوس مناسب زیست قزل‌آلا.',
    pinTop: '34%',
    pinLeft: '48%',
  },
];
