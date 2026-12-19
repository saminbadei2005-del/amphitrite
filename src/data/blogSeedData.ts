export interface LocalBlogPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorVerified?: boolean;
  timeAgoFa: string;
  category: 'question' | 'photo' | 'experience';
  content: string;
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  comments: {
    id: string;
    authorName: string;
    authorAvatar: string;
    text: string;
    timeAgoFa: string;
  }[];
  isReferenceSeed?: boolean;
}

export const INITIAL_BLOG_POSTS: LocalBlogPost[] = [
  {
    id: 'seed-bluedream',
    authorId: 'seed-user-1',
    authorName: 'BlueDream',
    authorAvatar: '/amphitrite/assets/extracted/avatar-bluedream.jpg',
    authorVerified: true,
    timeAgoFa: '۳ ساعت پیش',
    category: 'photo',
    content:
      'سلام به همه! 👋\nاین عکس از گوپی‌هام هست.\nخیلی فعال و رنگارنگن. اگه نکته‌ای برای بهتر نگهداریشون دارید خوشحال می‌شم بگید.',
    imageUrl: '/amphitrite/assets/extracted/blog-post-guppy.jpg',
    likesCount: 87,
    commentsCount: 12,
    isReferenceSeed: true,
    comments: [
      {
        id: 'c1',
        authorName: 'SeaLover',
        authorAvatar: '/amphitrite/assets/extracted/avatar-sealover.jpg',
        text: 'فوق‌العاده زیبا هستند! چندتا گیاه طبیعی مثل جاوا ماس اضافه کن، بچه‌هاشون هم توش قایم می‌شن.',
        timeAgoFa: '۲ ساعت پیش',
      },
      {
        id: 'c2',
        authorName: 'FishGamer',
        authorAvatar: '/amphitrite/assets/extracted/avatar-fishgamer.jpg',
        text: 'رنگ دُم‌هاشون عالیه! چه غذایی براشون استفاده می‌کنی؟',
        timeAgoFa: '۱ ساعت پیش',
      },
    ],
  },
  {
    id: 'seed-sealover',
    authorId: 'seed-user-2',
    authorName: 'SeaLover',
    authorAvatar: '/amphitrite/assets/extracted/avatar-sealover.jpg',
    authorVerified: false,
    timeAgoFa: '۵ ساعت پیش',
    category: 'question',
    content:
      'آیا کسی می‌دونه چرا ماهی بتا من\nهمیشه گوشه آکواریوم می‌مونه؟\nاسترس داره یا چیز دیگه‌ایه؟',
    imageUrl: '/amphitrite/assets/extracted/blog-post-betta.jpg',
    likesCount: 34,
    commentsCount: 20,
    isReferenceSeed: true,
    comments: [
      {
        id: 'c3',
        authorName: 'BlueDream',
        authorAvatar: '/amphitrite/assets/extracted/avatar-bluedream.jpg',
        text: 'شدت جریان فیلتر رو چک کن، بتا از جریان تند آب خوشش نمیاد و گوشه ساکت‌تر رو انتخاب می‌کنه.',
        timeAgoFa: '۴ ساعت پیش',
      },
      {
        id: 'c4',
        authorName: 'FishGamer',
        authorAvatar: '/amphitrite/assets/extracted/avatar-fishgamer.jpg',
        text: 'دمای آب هم خیلی مهمه، بهتره بین ۲۵ تا ۲۷ درجه باشه.',
        timeAgoFa: '۳ ساعت پیش',
      },
    ],
  },
  {
    id: 'seed-fishgamer',
    authorId: 'seed-user-3',
    authorName: 'FishGamer',
    authorAvatar: '/amphitrite/assets/extracted/avatar-fishgamer.jpg',
    authorVerified: true,
    timeAgoFa: '۱۱ روز پیش',
    category: 'experience',
    content:
      'عکس جدید از آکواریومم! 🐟\nراستی کسی تجربه نگهداری\nماهی آنجل داره؟',
    imageUrl: '/amphitrite/assets/extracted/blog-post-angel.jpg',
    likesCount: 52,
    commentsCount: 6,
    isReferenceSeed: true,
    comments: [
      {
        id: 'c5',
        authorName: 'BlueDream',
        authorAvatar: '/amphitrite/assets/extracted/avatar-bluedream.jpg',
        text: 'ماهی آنجل عاشق آب آرام و تانک با ارتفاع بلنده. کنار ماهی‌های خیلی ریز نذارش!',
        timeAgoFa: '۹ روز پیش',
      },
    ],
  },
];

export const LATEST_TOPICS = [
  {
    id: 'topic-guppy-food',
    title: 'بهترین غذای برای گوپی',
    image: '/amphitrite/assets/extracted/fish-guppy.jpg',
    targetPath: '/fish/guppy',
  },
  {
    id: 'topic-angel-care',
    title: 'نگهداری ماهی آنجل',
    image: '/amphitrite/assets/extracted/fish-angelfish.jpg',
    targetPath: '/fish/angelfish',
  },
  {
    id: 'topic-disease-signs',
    title: 'علائم بیماری در ماهی‌ها',
    image: '/amphitrite/assets/extracted/fish-betta.jpg',
    targetPath: '/blog?topic=disease',
  },
];
