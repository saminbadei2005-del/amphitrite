import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingCart,
  Heart,
  ZoomIn,
  CheckCircle2,
  Zap,
  Droplets,
  Ruler,
  Star,
  Reply,
  Fish,
  Plus,
  Minus,
} from 'lucide-react';
import { collection, addDoc, getDocs, query, where, limit, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { PRODUCTS, formatPersianPrice } from '../data/storeData';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { ImageLightbox } from '../components/ImageLightbox';

type ProductTab = 'desc' | 'specs' | 'reviews';

export function AquariumPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user, profile, toggleFavoriteProduct } = useAuth();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<ProductTab>('desc');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [reviews, setReviews] = useState(product.defaultReviews);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewMsg, setReviewMsg] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColor(product.colors[0].id);
    setQuantity(1);
    setReviewIdx(0);
    setReviews(product.defaultReviews);
    setReviewMsg(null);

    let active = true;
    (async () => {
      try {
        const q = query(
          collection(db, 'productReviews'),
          where('productId', '==', product.id),
          limit(20)
        );
        const snap = await getDocs(q);
        if (!active || snap.empty) return;
        const remote = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorName: String(data.authorName || 'کاربر'),
            authorAvatar: String(data.authorAvatar || '/amphitrite/assets/extracted/avatar-bluedream.jpg'),
            rating: Number(data.rating || 5),
            text: String(data.text || ''),
            dateFa: 'اخیراً',
          };
        });
        setReviews([...remote, ...product.defaultReviews]);
      } catch {
        // fallback to defaultReviews silently
      }
    })();
    return () => {
      active = false;
    };
  }, [product]);

  const isFavorite = profile?.favoriteProductIds.includes(product.id) || false;
  const activeReview = reviews[reviewIdx] || reviews[0];
  const activeImage = product.gallery[activeImageIdx] || product.image;

  const handleAddToCart = async () => {
    const colorObj = product.colors.find((c) => c.id === selectedColor) || product.colors[0];
    await addToCart({
      productId: product.id,
      title: product.titleFa,
      price: product.price,
      color: colorObj.labelFa,
      quantity,
      imageUrl: product.image,
    });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setReviewMsg('برای ثبت نظر لطفاً ابتدا وارد حساب کاربری خود شوید.');
      return;
    }
    if (newReviewText.trim().length < 2) return;
    const authorName = profile?.displayName || user.displayName || 'کاربر';
    const authorAvatar = profile?.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg';
    try {
      await addDoc(collection(db, 'productReviews'), {
        productId: product.id,
        authorId: user.uid,
        authorName: authorName.slice(0, 80),
        authorAvatar: authorAvatar.slice(0, 500),
        rating: newReviewRating,
        text: newReviewText.trim().slice(0, 800),
        createdAt: serverTimestamp(),
      });
      setReviews((prev) => [
        {
          id: `r-${Date.now()}`,
          authorName,
          authorAvatar,
          rating: newReviewRating,
          text: newReviewText.trim(),
          dateFa: 'همین الان',
        },
        ...prev,
      ]);
      setNewReviewText('');
      setReviewMsg('نظر شما با موفقیت ثبت شد.');
    } catch {
      setReviewMsg('در ثبت نظر خطایی رخ داد.');
    }
  };

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-1 pb-10">
        {/* Breadcrumb */}
        <nav dir="rtl" aria-label="مسیر صفحه" className="text-xs sm:text-[13px] text-[#355D82] mb-3 flex items-center gap-1.5">
          <Link to="/" className="hover:text-[#982522]">خانه</Link>
          <span>‹</span>
          <Link to="/aquarium" className="hover:text-[#982522]">تجهیزات آکواریوم</Link>
          <span>‹</span>
          <span className="font-bold text-[#1D3251]">{product.breadcrumbCategory}</span>
        </nav>

        {/* Top 3-Column Product Layout matching 3_273a0d3b.png */}
        <section dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT 6 cols: Main Gallery + Vertical Thumbnails */}
          <div className="lg:col-span-6 flex gap-3 items-start">
            <div className="flex-1">
              <div className="relative aspect-[490/354] w-full rounded-3xl overflow-hidden border-[1.5px] border-[#6F808B] bg-[#FDF8EF] shadow-sm group">
                <img
                  src={activeImage}
                  alt={product.titleFa}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="بزرگنمایی تصویر محصول"
                  className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#FCEED4]/95 border border-[#1D3251]/30 text-[#1D3251] flex items-center justify-center shadow hover:scale-105 transition-transform cursor-pointer"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
              {product.gallery.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-2.5">
                  {product.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`تصویر ${idx + 1}`}
                      className={`w-3 h-3 rounded-full border transition-colors cursor-pointer ${
                        idx === activeImageIdx
                          ? 'bg-[#982522] border-[#982522]'
                          : 'bg-transparent border-[#1D3251]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className="hidden sm:flex flex-col gap-3 w-[88px] shrink-0">
                {product.gallery.slice(1, 4).map((img, i) => {
                  const realIdx = i + 1;
                  return (
                    <button
                      key={realIdx}
                      type="button"
                      onClick={() => setActiveImageIdx(realIdx)}
                      className={`aspect-square rounded-2xl overflow-hidden border-2 bg-[#FDF8EF] cursor-pointer transition-colors ${
                        activeImageIdx === realIdx
                          ? 'border-[#982522]'
                          : 'border-[#6F808B]/70 hover:border-[#1D3251]'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* CENTER 4 cols: Product Title, Price, Color, Quantity, Add to Cart */}
          <div dir="rtl" className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div>
              <h1 className="amp-font-display text-[#1D3251] text-[34px] sm:text-[40px] leading-[1.12]">
                {product.titleFa}
              </h1>
              <p className="text-sm sm:text-[15px] text-[#1D3251] font-medium mt-1.5 leading-relaxed">
                {product.subtitleFa}
              </p>

              {/* Price & Discount Row */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {product.discountPercent && (
                  <div className="w-16 h-12 rounded-2xl bg-[#982522] text-[#FCEED4] flex flex-col items-center justify-center leading-tight shrink-0">
                    <span className="text-base font-extrabold tabular-nums">
                      ٪{product.discountPercent.toLocaleString('fa-IR')}
                    </span>
                    <span className="text-[11px] font-medium">تخفیف</span>
                  </div>
                )}
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {product.oldPrice && (
                    <span className="text-base text-[#7B6B5F] line-through tabular-nums">
                      {formatPersianPrice(product.oldPrice)} تومان
                    </span>
                  )}
                  <span className="text-[28px] font-black text-[#A2201D] tabular-nums">
                    {formatPersianPrice(product.price)}{' '}
                    <span className="text-base font-bold">تومان</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#6F808B]/35 pt-3.5 space-y-4">
              {/* Color Swatches */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-[#1D3251]">رنگ بندی:</span>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColor(c.id)}
                      title={c.labelFa}
                      aria-label={`رنگ ${c.labelFa}`}
                      className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                        selectedColor === c.id
                          ? 'ring-2 ring-offset-2 ring-[#1D3251] scale-110'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-[#1D3251]">تعداد:</span>
                <div className="flex items-center justify-between w-[140px] h-10 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-2">
                  <button
                    type="button"
                    aria-label="افزایش تعداد"
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#1D3251] hover:bg-[#FFE4BD] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-base font-bold text-[#1D3251] tabular-nums">
                    {quantity.toLocaleString('fa-IR')}
                  </span>
                  <button
                    type="button"
                    aria-label="کاهش تعداد"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#1D3251] hover:bg-[#FFE4BD] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-[#1A5932] font-semibold">
                  موجود ({product.stockCount.toLocaleString('fa-IR')})
                </span>
              </div>

              {/* CTA & Favorite */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-[48px] rounded-full bg-[#982522] text-[#FCEED4] font-bold text-base flex items-center justify-center gap-2 hover:bg-[#7A1B18] shadow-sm transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>افزودن به سبد خرید</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!user) return navigate('/register');
                    void toggleFavoriteProduct(product.id);
                  }}
                  aria-label="افزودن به علاقه‌مندی‌ها"
                  title="علاقه‌مندی‌ها"
                  className={`w-[48px] h-[48px] rounded-full border-2 flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                    isFavorite
                      ? 'bg-[#982522] border-[#982522] text-[#FCEED4]'
                      : 'border-[#982522] text-[#982522] hover:bg-[#982522] hover:text-[#FCEED4]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 2 cols: Trust Badges + Application Card */}
          <div dir="rtl" className="lg:col-span-2 flex flex-col gap-3.5">
            <div className="amp-card-border rounded-3xl p-4 space-y-4">
              <div className="flex items-center gap-2.5 text-xs">
                <ShieldCheck className="w-6 h-6 text-[#1D3251] shrink-0" />
                <div>
                  <p className="font-extrabold text-[#1D3251]">ضمانت اصالت کالا</p>
                  <p className="text-[#355D82]">تا ۲ سال</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Truck className="w-6 h-6 text-[#1D3251] shrink-0" />
                <div>
                  <p className="font-extrabold text-[#1D3251]">ارسال سریع</p>
                  <p className="text-[#355D82]">به سراسر ایران</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <RotateCcw className="w-6 h-6 text-[#1D3251] shrink-0" />
                <div>
                  <p className="font-extrabold text-[#1D3251]">بازگشت کالا</p>
                  <p className="text-[#355D82]">تا ۷ روز</p>
                </div>
              </div>
            </div>

            <div className="amp-card-border rounded-3xl p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-extrabold text-[#1D3251]">
                <Fish className="w-5 h-5 text-[#1D3251] fill-[#1D3251]" />
                <span>کاربرد:</span>
              </div>
              <p className="text-[#1D3251] leading-relaxed">{product.applicationFa}</p>
              <div className="pt-2 border-t border-[#6F808B]/25">
                <p className="font-extrabold text-[#1D3251] mb-1.5">رنگ‌های موجود:</p>
                <div className="flex items-center gap-2">
                  {product.colors.map((c) => (
                    <span
                      key={c.id}
                      className="w-5 h-5 rounded-full border border-[#1D3251]/20"
                      style={{ backgroundColor: c.hex }}
                      title={c.labelFa}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Middle Tabbed Panel matching 3_273a0d3b.png */}
        <section className="mt-7">
          {/* Tabs header */}
          <div dir="rtl" className="flex items-end gap-1.5 px-2">
            {[
              { key: 'desc' as ProductTab, label: 'توضیحات محصول' },
              { key: 'specs' as ProductTab, label: 'مشخصات فنی' },
              { key: 'reviews' as ProductTab, label: 'نظرات کاربران' },
            ].map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-2.5 rounded-t-2xl text-sm sm:text-base font-bold border border-b-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D3251] text-[#FCEED4] border-[#1D3251]'
                      : 'bg-[#EDE0CC] text-[#1D3251] border-[#6F808B]/70 hover:bg-[#FFE4BD]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div
            dir="rtl"
            className="amp-card-border rounded-3xl rounded-tr-none p-5 sm:p-6 text-[#1D3251]"
          >
            {activeTab === 'desc' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <ul className="md:col-span-3 space-y-2.5 text-sm font-bold">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1D3251] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="md:col-span-6 text-sm sm:text-[15px] leading-8 md:border-x md:border-[#6F808B]/30 md:px-6">
                  {product.descriptionFa}
                </div>
                <div className="md:col-span-3 space-y-2 text-sm">
                  <h3 className="font-extrabold text-base mb-2">مشخصات کلی</h3>
                  {product.quickSpecs.map((qs, i) => (
                    <p key={i} className="flex items-center gap-2">
                      {qs.iconKey === 'power' && <Zap className="w-4 h-4 text-[#1D3251]" />}
                      {qs.iconKey === 'capacity' && <Droplets className="w-4 h-4 text-[#1D3251]" />}
                      {qs.iconKey === 'size' && <Ruler className="w-4 h-4 text-[#1D3251]" />}
                      <span>
                        <strong>{qs.label}:</strong> {qs.value}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {product.technicalSpecs.map((sp, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FDF4E4] border border-[#6F808B]/30"
                  >
                    <span className="font-bold text-[#355D82]">{sp.label}</span>
                    <span className="font-semibold text-[#1D3251]">{sp.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <form onSubmit={handleSubmitReview} className="space-y-2.5 max-w-xl">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span>امتیاز شما:</span>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNewReviewRating(n)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            n <= newReviewRating ? 'fill-[#F4B400] text-[#D19300]' : 'text-[#6F808B]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="تجربه خود درباره این محصول را بنویسید..."
                      className="flex-1 h-10 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm focus:outline-none focus:border-[#982522]"
                    />
                    <button
                      type="submit"
                      className="px-5 h-10 rounded-full bg-[#982522] text-[#FCEED4] text-sm font-bold cursor-pointer"
                    >
                      ثبت نظر
                    </button>
                  </div>
                  {reviewMsg && <p className="text-xs font-semibold text-[#982522]">{reviewMsg}</p>}
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3.5 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/30 flex gap-3"
                    >
                      <img
                        src={rev.authorAvatar}
                        alt={rev.authorName}
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{rev.authorName}</span>
                          <span className="text-xs text-[#355D82]">· {rev.dateFa}</span>
                        </div>
                        <div className="flex items-center gap-0.5 my-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= rev.rating ? 'fill-[#F4B400] text-[#D19300]' : 'text-[#6F808B]'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="leading-relaxed">{rev.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bottom Row: User Reviews Carousel + Related Products */}
        <section dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-6">
          {/* Left 4 cols: Reviews Slider */}
          <div dir="rtl" className="lg:col-span-4 amp-card-border rounded-3xl p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <h2 className="flex items-center gap-2 font-extrabold text-[#1D3251] text-lg mb-3">
                <Star className="w-5 h-5 fill-[#1D3251] text-[#1D3251]" />
                <span>نظرات کاربران</span>
              </h2>
              {activeReview && (
                <div className="flex items-start gap-3">
                  <img
                    src={activeReview.authorAvatar}
                    alt={activeReview.authorName}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#355D82]/50 shrink-0"
                  />
                  <div>
                    <p className="font-bold text-[#1D3251]">{activeReview.authorName}</p>
                    <div className="flex items-center gap-0.5 my-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= activeReview.rating ? 'fill-[#F4B400] text-[#D19300]' : 'text-[#6F808B]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#1D3251] leading-relaxed mt-1">
                      {activeReview.text}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#6F808B]/20">
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="flex items-center gap-1 text-xs font-bold text-[#1D3251] hover:text-[#982522] cursor-pointer"
              >
                <Reply className="w-3.5 h-3.5" />
                <span>پاسخ</span>
              </button>
              <div className="flex items-center gap-1.5">
                {reviews.slice(0, 3).map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReviewIdx(i)}
                    aria-label={`نظر ${i + 1}`}
                    className={`w-2.5 h-2.5 rounded-full border cursor-pointer ${
                      i === reviewIdx
                        ? 'bg-[#982522] border-[#982522]'
                        : 'bg-transparent border-[#1D3251]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right 8 cols: Related Products */}
          <div dir="rtl" className="lg:col-span-8 amp-card-border rounded-3xl p-4 sm:p-5">
            <h2 className="flex items-center gap-2 font-extrabold text-[#1D3251] text-lg mb-3">
              <Star className="w-5 h-5 fill-[#1D3251] text-[#1D3251]" />
              <span>محصولات مرتبط</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedProducts.map((rp) => (
                <div
                  key={rp.id}
                  className="rounded-2xl border border-[#6F808B]/60 bg-[#FDF4E4]/80 p-2.5 flex flex-col justify-between hover:border-[#982522] transition-colors"
                >
                  <Link to={`/product/${rp.id}`} className="block group">
                    <div className="aspect-[156/86] w-full overflow-hidden rounded-xl bg-[#FDF8EF] border border-[#6F808B]/30">
                      <img
                        src={rp.image}
                        alt={rp.titleFa}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h3 className="text-center text-xs sm:text-[13px] font-bold text-[#1D3251] mt-2 leading-snug group-hover:text-[#982522]">
                      {rp.titleFa}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between gap-1 mt-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          productId: rp.id,
                          title: rp.titleFa,
                          price: rp.price,
                          color: rp.colors[0].labelFa,
                          quantity: 1,
                          imageUrl: rp.image,
                        })
                      }
                      aria-label={`افزودن ${rp.titleFa} به سبد`}
                      className="w-7 h-7 rounded-full bg-[#982522] text-[#FCEED4] flex items-center justify-center hover:bg-[#7A1B18] shrink-0 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-extrabold text-[#A2201D] tabular-nums">
                      {formatPersianPrice(rp.price)} تومان
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooterLinks />

      <ImageLightbox
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        imageSrc={activeImage}
        title={product.titleFa}
        subtitle={product.subtitleFa}
      />
    </AmphitriteBackdrop>
  );
}
