import { FISH_SPECIES } from '../data/fishData';
import { PRODUCTS } from '../data/storeData';
import { ENDANGERED_SPECIES, RESCUE_TIPS } from '../data/rescueData';
import { IRAN_FISH_SPECIES, IRAN_HABITATS } from '../data/iranFishData';
import { INITIAL_BLOG_POSTS } from '../data/blogSeedData';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  sectionLabel: string;
  path: string;
  image?: string;
}

const PAGES_INDEX: SearchResultItem[] = [
  { id: 'page-fish', title: 'ماهی‌ها و زندگی‌شون', subtitle: 'دنیای شگفت‌انگیز ماهی‌ها را کشف کنید', sectionLabel: 'صفحه', path: '/fish', image: '/amphitrite/assets/extracted/hero-clownfish.jpg' },
  { id: 'page-blog', title: 'ماهی وبلاگ', subtitle: 'عکس بگذار، تجربه‌ات را به اشتراک بگذار، سوال بپرس', sectionLabel: 'صفحه', path: '/blog', image: '/amphitrite/assets/extracted/blog-post-guppy.jpg' },
  { id: 'page-aquarium', title: 'تجهیزات آکواریوم و فروشگاه', subtitle: 'فیلتر سطلی، نور LED، پمپ هوا، گرمکن و سنگ تزئینی', sectionLabel: 'صفحه', path: '/aquarium', image: '/amphitrite/assets/extracted/product-filter-main.jpg' },
  { id: 'page-rescue', title: 'نجات ماهی‌ها', subtitle: 'هر قطره آب سالم، فرصتی دوباره برای زندگی', sectionLabel: 'صفحه', path: '/rescue', image: '/amphitrite/assets/extracted/rescue-hero-whaleshark.jpg' },
  { id: 'page-iran', title: 'ماهی‌های خاص ایران', subtitle: 'ثروتی پنهان در آب‌های سرزمین‌مان', sectionLabel: 'صفحه', path: '/iran-fish', image: '/amphitrite/assets/extracted/iran-hero-trout.jpg' },
  { id: 'page-about', title: 'درباره ما (داستان Amphitrite)', subtitle: 'معرفی سازنده وب‌سایت: ثمین و هدف مجموعه', sectionLabel: 'صفحه', path: '/about', image: '/amphitrite/assets/extracted/logo-amphitrite.png' },
  { id: 'page-register', title: 'ثبت‌نام و ورود', subtitle: 'ساخت حساب کاربری و ورود به Amphitrite', sectionLabel: 'حساب کاربری', path: '/register' },
  { id: 'page-cart', title: 'سبد خرید', subtitle: 'مشاهده و ثبت سفارش محصولات انتخاب‌شده', sectionLabel: 'فروشگاه', path: '/cart' },
];

export function normalizeFa(text: string): string {
  return text
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\u200f\u064b-\u0652]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchSite(rawQuery: string, extraBlogPosts: { id: string; content: string; authorName: string; imageUrl?: string }[] = []): SearchResultItem[] {
  const q = normalizeFa(rawQuery);
  if (!q) return [];

  const items: SearchResultItem[] = [];

  for (const p of PAGES_INDEX) {
    if (normalizeFa(`${p.title} ${p.subtitle} ${p.sectionLabel}`).includes(q)) {
      items.push(p);
    }
  }

  for (const f of FISH_SPECIES) {
    const hay = normalizeFa(`${f.nameFa} ${f.nameEn} ${f.scientificName} ${f.habitatShort} ${f.foodShort} ${f.summary} ${f.naturalHabitat}`);
    if (hay.includes(q)) {
      items.push({
        id: `fish-${f.id}`,
        title: f.nameFa,
        subtitle: `${f.nameEn} — ${f.habitatShort}`,
        sectionLabel: 'ماهی‌ها',
        path: `/fish/${f.id}`,
        image: f.image,
      });
    }
  }

  for (const prod of PRODUCTS) {
    const hay = normalizeFa(`${prod.titleFa} ${prod.subtitleFa} ${prod.breadcrumbCategory} ${prod.descriptionFa} ${prod.applicationFa}`);
    if (hay.includes(q)) {
      items.push({
        id: `prod-${prod.id}`,
        title: prod.titleFa,
        subtitle: prod.subtitleFa,
        sectionLabel: 'تجهیزات آکواریوم',
        path: `/product/${prod.id}`,
        image: prod.image,
      });
    }
  }

  for (const r of ENDANGERED_SPECIES) {
    const hay = normalizeFa(`${r.nameFa} ${r.nameEn} ${r.scientificName} ${r.habitatShort} ${r.statusLabelFa} ${r.description}`);
    if (hay.includes(q)) {
      items.push({
        id: `rescue-${r.id}`,
        title: r.nameFa,
        subtitle: `${r.statusLabelFa} — ${r.habitatShort}`,
        sectionLabel: 'نجات ماهی‌ها',
        path: `/rescue?species=${r.id}`,
        image: r.image,
      });
    }
  }

  for (const t of RESCUE_TIPS) {
    if (normalizeFa(`${t.title} ${t.text} ${t.details}`).includes(q)) {
      items.push({
        id: `tip-${t.id}`,
        title: t.title,
        subtitle: t.text,
        sectionLabel: 'آموزش حفاظت',
        path: `/rescue`,
      });
    }
  }

  for (const ir of IRAN_FISH_SPECIES) {
    const hay = normalizeFa(`${ir.nameFa} ${ir.scientificName} ${ir.habitat} ${ir.seenIn} ${ir.shortDesc} ${ir.statusFa}`);
    if (hay.includes(q)) {
      items.push({
        id: `iran-${ir.id}`,
        title: ir.nameFa,
        subtitle: `${ir.habitat} — ${ir.statusFa}`,
        sectionLabel: 'ماهی‌های خاص ایران',
        path: `/iran-fish?species=${ir.id}`,
        image: ir.image,
      });
    }
  }

  for (const h of IRAN_HABITATS) {
    if (normalizeFa(`${h.titleFa} ${h.region} ${h.description}`).includes(q)) {
      items.push({
        id: `hab-${h.id}`,
        title: h.titleFa,
        subtitle: h.region,
        sectionLabel: 'زیستگاه‌های ایران',
        path: `/iran-fish?habitat=${h.id}`,
        image: h.image,
      });
    }
  }

  const allPosts = [
    ...extraBlogPosts,
    ...INITIAL_BLOG_POSTS.map((p) => ({
      id: p.id,
      content: p.content,
      authorName: p.authorName,
      imageUrl: p.imageUrl,
    })),
  ];

  for (const b of allPosts) {
    if (normalizeFa(`${b.authorName} ${b.content}`).includes(q)) {
      items.push({
        id: `blog-${b.id}`,
        title: `پست ${b.authorName}`,
        subtitle: b.content.replace(/\n/g, ' ').slice(0, 75),
        sectionLabel: 'ماهی وبلاگ',
        path: '/blog',
        image: b.imageUrl,
      });
    }
  }

  // Deduplicate by id
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  }).slice(0, 12);
}
