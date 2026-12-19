import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  LogOut,
  Save,
  Bookmark,
  Heart,
  FileText,
  Package,
  Calendar,
  Mail,
  Phone,
} from 'lucide-react';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { PRODUCTS, formatPersianPrice } from '../data/storeData';
import { INITIAL_BLOG_POSTS } from '../data/blogSeedData';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';

interface UserOrder {
  id: string;
  itemsCount: number;
  totalAmount: number;
  status: string;
  customerName: string;
}

export function ProfilePage() {
  const { user, profile, authReady, logout, updateUserProfileData, uploadAvatarImage } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [myPosts, setMyPosts] = useState<{ id: string; content: string; likesCount: number }[]>([]);
  const [myOrders, setMyOrders] = useState<UserOrder[]>([]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setPhone(profile.phone);
      setBio(profile.bio);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      try {
        const pq = query(
          collection(db, 'blogPosts'),
          where('authorId', '==', user.uid),
          limit(20)
        );
        const psnap = await getDocs(pq);
        if (active) {
          setMyPosts(
            psnap.docs.map((d) => ({
              id: d.id,
              content: String(d.data().content || ''),
              likesCount: Number(d.data().likesCount || 0),
            }))
          );
        }
        const oq = query(collection(db, 'orders'), where('userId', '==', user.uid), limit(15));
        const osnap = await getDocs(oq);
        if (active) {
          setMyOrders(
            osnap.docs.map((d) => ({
              id: d.id,
              itemsCount: Number(d.data().itemsCount || 0),
              totalAmount: Number(d.data().totalAmount || 0),
              status: String(d.data().status || ''),
              customerName: String(d.data().customerName || ''),
            }))
          );
        }
      } catch (err) {
        console.error('Profile activity fetch error:', err);
      }
    })();
    return () => {
      active = false;
    };
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await updateUserProfileData({ displayName, phone, bio });
      setMsg('اطلاعات پروفایل با موفقیت ذخیره شد.');
    } catch {
      setMsg('ذخیره اطلاعات با خطا مواجه شد.');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMsg(null);
    try {
      await uploadAvatarImage(file);
      setMsg('تصویر پروفایل با موفقیت به‌روزرسانی شد.');
    } catch {
      setMsg('آپلود تصویر انجام نشد (ممکن است Firebase Storage هنوز فعال نباشد).');
    }
  };

  if (!authReady) {
    return (
      <AmphitriteBackdrop>
        <TopNav />
        <main className="flex-1 flex items-center justify-center p-8 text-[#1D3251] font-bold">
          در حال بارگذاری اطلاعات حساب...
        </main>
        <SiteFooterLinks />
      </AmphitriteBackdrop>
    );
  }

  if (!user || !profile) {
    return (
      <AmphitriteBackdrop>
        <TopNav />
        <main dir="rtl" className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full amp-card-border rounded-[30px] p-8 text-center space-y-4">
            <h1 className="amp-font-display text-3xl text-[#1D3251]">حساب کاربری</h1>
            <p className="text-sm text-[#1D3251]/85 leading-relaxed">
              برای مشاهده پروفایل، مدیریت پست‌های ذخیره‌شده، علاقه‌مندی‌ها و سبد خرید وارد حساب کاربری شوید.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link
                to="/register"
                className="px-7 py-2.5 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-sm"
              >
                ورود یا ثبت‌نام
              </Link>
              <Link
                to="/"
                className="px-7 py-2.5 rounded-full border-2 border-[#1D3251] text-[#1D3251] font-bold text-sm"
              >
                بازگشت به خانه
              </Link>
            </div>
          </div>
        </main>
        <SiteFooterLinks />
      </AmphitriteBackdrop>
    );
  }

  const favoriteProducts = PRODUCTS.filter((p) => profile.favoriteProductIds.includes(p.id));
  const savedSeedPosts = INITIAL_BLOG_POSTS.filter((p) => profile.savedPostIds.includes(p.id));

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main dir="rtl" className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 pt-3 pb-12 space-y-6">
        {/* Profile Header + Edit Card */}
        <section className="amp-card-border rounded-[30px] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col items-center text-center gap-3">
            <div className="relative">
              <img
                src={profile.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg'}
                alt={profile.displayName}
                className="w-28 h-28 rounded-full object-cover border-4 border-[#982522] shadow-md"
              />
              <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="تغییر تصویر پروفایل"
                className="absolute bottom-0 left-0 w-9 h-9 rounded-full bg-[#1D3251] text-[#FCEED4] flex items-center justify-center border-2 border-[#FCEED4] cursor-pointer hover:bg-[#982522]"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h1 className="amp-font-display text-3xl text-[#1D3251]">{profile.displayName}</h1>
            <div className="space-y-1 text-xs text-[#355D82]">
              {profile.email && (
                <p className="flex items-center justify-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span dir="ltr">{profile.email}</span>
                </p>
              )}
              {profile.phone && (
                <p className="flex items-center justify-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span dir="ltr">{profile.phone}</span>
                </p>
              )}
              <p className="flex items-center justify-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>تاریخ عضویت: {profile.createdAt || 'امروز'}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#982522] text-[#982522] text-xs font-bold hover:bg-[#982522] hover:text-[#FCEED4] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج از حساب کاربری</span>
            </button>
          </div>

          <form onSubmit={handleSave} className="lg:col-span-8 space-y-3">
            <h2 className="amp-font-display text-2xl text-[#1D3251]">ویرایش اطلاعات شخصی</h2>
            {msg && (
              <p className="text-xs font-semibold text-[#1A5932] bg-[#E1F3E6] px-4 py-2 rounded-xl">
                {msg}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold block mb-1">نام نمایشی</span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full h-10 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm focus:outline-none focus:border-[#982522]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold block mb-1">شماره تلفن</span>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-10 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm focus:outline-none focus:border-[#982522]"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-bold block mb-1">درباره من</span>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="کوتاه درباره علاقه خود به ماهی‌ها و آکواریوم بنویسید..."
                className="w-full rounded-2xl border border-[#6F808B] bg-[#FDF8EF] p-3 text-sm focus:outline-none focus:border-[#982522]"
              />
            </label>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1D3251] text-[#FCEED4] font-bold text-sm hover:bg-[#152842] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</span>
            </button>
          </form>
        </section>

        {/* Activity Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Published Posts */}
          <div className="amp-card-border rounded-3xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-lg text-[#1D3251]">
              <FileText className="w-5 h-5 text-[#982522]" />
              <span>پست‌های منتشرشده من ({myPosts.length.toLocaleString('fa-IR')})</span>
            </h2>
            {myPosts.length === 0 ? (
              <p className="text-sm text-[#355D82]">
                هنوز پستی منتشر نکرده‌اید. <Link to="/blog" className="text-[#982522] font-bold underline">اولین پست خود را بسازید</Link>.
              </p>
            ) : (
              <ul className="space-y-2">
                {myPosts.map((p) => (
                  <li key={p.id} className="p-3 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/30 text-sm">
                    <p className="line-clamp-2">{p.content}</p>
                    <p className="text-xs text-[#355D82] mt-1 tabular-nums">
                      لایک: {p.likesCount.toLocaleString('fa-IR')}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Saved Posts */}
          <div className="amp-card-border rounded-3xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-lg text-[#1D3251]">
              <Bookmark className="w-5 h-5 text-[#982522]" />
              <span>پست‌های ذخیره‌شده ({profile.savedPostIds.length.toLocaleString('fa-IR')})</span>
            </h2>
            {savedSeedPosts.length === 0 && profile.savedPostIds.length === 0 ? (
              <p className="text-sm text-[#355D82]">هنوز پستی را ذخیره نکرده‌اید.</p>
            ) : (
              <ul className="space-y-2">
                {savedSeedPosts.map((p) => (
                  <li key={p.id} className="p-3 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/30 text-sm">
                    <p className="font-bold">{p.authorName}</p>
                    <p className="text-xs text-[#1D3251]/80 line-clamp-2 mt-0.5">{p.content}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Favorite Products */}
          <div className="amp-card-border rounded-3xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-lg text-[#1D3251]">
              <Heart className="w-5 h-5 text-[#982522]" />
              <span>محصولات موردعلاقه ({favoriteProducts.length.toLocaleString('fa-IR')})</span>
            </h2>
            {favoriteProducts.length === 0 ? (
              <p className="text-sm text-[#355D82]">
                محصولی در علاقه‌مندی‌ها نیست. <Link to="/aquarium" className="text-[#982522] font-bold underline">مشاهده فروشگاه</Link>.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {favoriteProducts.map((fp) => (
                  <Link
                    key={fp.id}
                    to={`/product/${fp.id}`}
                    className="flex items-center gap-2.5 p-2 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/30 hover:border-[#982522]"
                  >
                    <img src={fp.image} alt={fp.titleFa} className="w-12 h-10 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{fp.titleFa}</p>
                      <p className="text-[11px] text-[#A2201D] tabular-nums">{formatPersianPrice(fp.price)} تومان</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Order History */}
          <div className="amp-card-border rounded-3xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-lg text-[#1D3251]">
              <Package className="w-5 h-5 text-[#982522]" />
              <span>سفارش‌های ثبت‌شده ({myOrders.length.toLocaleString('fa-IR')})</span>
            </h2>
            {myOrders.length === 0 ? (
              <p className="text-sm text-[#355D82]">هنوز سفارشی ثبت نشده است.</p>
            ) : (
              <ul className="space-y-2">
                {myOrders.map((ord) => (
                  <li key={ord.id} className="p-3 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/30 text-sm flex items-center justify-between">
                    <div>
                      <p className="font-bold">سفارش ({ord.itemsCount.toLocaleString('fa-IR')} قلم)</p>
                      <p className="text-xs text-[#355D82]">
                        وضعیت: {ord.status === 'pending_demo_payment' ? 'در انتظار اتصال درگاه (حالت آزمایشی)' : ord.status}
                      </p>
                    </div>
                    <span className="font-bold text-[#A2201D] tabular-nums">
                      {formatPersianPrice(ord.totalAmount)} تومان
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
