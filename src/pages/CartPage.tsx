import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPersianPrice } from '../data/storeData';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';

export function CartPage() {
  const { items, subtotal, shippingCost, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [customerName, setCustomerName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [orderRefId, setOrderRefId] = useState<string | null>(null);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    if (!user) {
      navigate('/register');
      return;
    }
    if (customerName.trim().length < 2 || phone.trim().length < 7 || address.trim().length < 5) {
      setErrMsg('لطفاً نام، شماره تماس و نشانی کامل ارسال را وارد کنید.');
      return;
    }

    setSubmitting(true);
    try {
      const itemsCount = items.reduce((s, i) => s + i.quantity, 0);
      const docRef = await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        itemsCount,
        subtotal,
        shippingCost,
        totalAmount,
        status: 'pending_demo_payment',
        customerName: customerName.trim().slice(0, 100),
        phone: phone.trim().slice(0, 25),
        address: address.trim().slice(0, 400),
        createdAt: serverTimestamp(),
      });
      setOrderRefId(docRef.id);
      await clearCart();
      setStep('done');
    } catch (err) {
      console.error('Order creation failed:', err);
      setErrMsg('ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main dir="rtl" className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 pt-3 pb-12">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h1 className="amp-font-display text-3xl sm:text-4xl text-[#1D3251] flex items-center gap-2.5">
            <ShoppingCart className="w-8 h-8 text-[#982522]" />
            <span>سبد خرید</span>
          </h1>
          <Link
            to="/aquarium"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#355D82] hover:text-[#982522]"
          >
            <ArrowRight className="w-4 h-4" />
            <span>ادامه خرید</span>
          </Link>
        </div>

        {step === 'done' ? (
          <div className="amp-card-border rounded-[30px] p-8 text-center space-y-4 max-w-xl mx-auto">
            <CheckCircle2 className="w-14 h-14 text-[#1A5932] mx-auto" />
            <h2 className="amp-font-display text-3xl text-[#1D3251]">سفارش در حالت آزمایشی ثبت شد</h2>
            <p className="text-sm text-[#1D3251] leading-8">
              سفارش شما با کد پیگیری <strong dir="ltr">{orderRefId?.slice(0, 8)}</strong> در حساب کاربری‌تان ذخیره شد.
            </p>
            <div className="p-4 rounded-2xl bg-[#FFF3CD] border border-[#D4A017]/50 text-xs sm:text-sm text-[#5A4200] leading-relaxed flex items-start gap-2 text-right">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>
                توجه: درگاه پرداخت بانکی واقعی هنوز به این وب‌سایت متصل نشده است. این سفارش در وضعیت «در انتظار پرداخت آزمایشی» ثبت شده و هیچ تراکنش مالی واقعی انجام نشده است.
              </span>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Link to="/profile" className="px-6 py-2.5 rounded-full bg-[#1D3251] text-[#FCEED4] font-bold text-sm">
                مشاهده سفارش در پروفایل
              </Link>
              <Link to="/" className="px-6 py-2.5 rounded-full border-2 border-[#982522] text-[#982522] font-bold text-sm">
                بازگشت به خانه
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="amp-card-border rounded-[30px] p-10 text-center space-y-4">
            <p className="text-lg font-bold text-[#1D3251]">سبد خرید شما در حال حاضر خالی است.</p>
            <Link
              to="/aquarium"
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-sm"
            >
              <span>مشاهده تجهیزات آکواریوم</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cart Items List or Checkout Form */}
            <div className="lg:col-span-8 space-y-3">
              {step === 'cart' ? (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="amp-card-border rounded-3xl p-4 flex flex-col sm:flex-row items-center gap-4"
                  >
                    <Link to={`/product/${item.productId}`} className="shrink-0">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-28 h-20 rounded-2xl object-cover border border-[#6F808B]/40"
                      />
                    </Link>
                    <div className="flex-1 text-center sm:text-right min-w-0">
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-extrabold text-[#1D3251] text-base hover:text-[#982522]"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-[#355D82] mt-0.5">رنگ انتخاب‌شده: {item.color}</p>
                      <p className="text-sm font-bold text-[#A2201D] mt-1 tabular-nums">
                        {formatPersianPrice(item.price)} تومان
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-between w-[112px] h-9 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center cursor-pointer"
                          aria-label="افزایش"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold tabular-nums">
                          {item.quantity.toLocaleString('fa-IR')}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center cursor-pointer"
                          aria-label="کاهش"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="حذف از سبد"
                        className="p-2 text-[#982522] hover:bg-[#FBE2DD] rounded-full cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <form
                  id="checkout-form"
                  onSubmit={handleSubmitOrder}
                  className="amp-card-border rounded-3xl p-6 space-y-4"
                >
                  <h2 className="amp-font-display text-2xl text-[#1D3251]">اطلاعات گیرنده و ارسال</h2>
                  {!user && (
                    <div className="p-3 rounded-2xl bg-[#FBE2DD] text-[#8E110F] text-sm font-semibold">
                      برای ثبت نهایی سفارش لطفاً ابتدا <Link to="/register" className="underline">وارد حساب کاربری</Link> شوید.
                    </div>
                  )}
                  {errMsg && (
                    <p className="p-3 rounded-2xl bg-[#FBE2DD] text-[#8E110F] text-sm font-semibold">
                      {errMsg}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-bold block mb-1">نام و نام خانوادگی</span>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm focus:outline-none focus:border-[#982522]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-bold block mb-1">شماره تماس</span>
                      <input
                        type="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm focus:outline-none focus:border-[#982522]"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-xs font-bold block mb-1">نشانی کامل پستی</span>
                    <textarea
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-2xl border border-[#6F808B] bg-[#FDF8EF] p-3 text-sm focus:outline-none focus:border-[#982522]"
                    />
                  </label>
                  <div className="p-3.5 rounded-2xl bg-[#FFF3CD] border border-[#D4A017]/50 text-xs text-[#5A4200] leading-relaxed">
                    <strong>حالت آزمایشی پرداخت:</strong> با زدن دکمه ثبت سفارش، سفارش در سیستم ثبت می‌شود اما هیچ پرداخت بانکی واقعی تا زمان اتصال کلیدهای درگاه انجام نمی‌شود.
                  </div>
                </form>
              )}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 amp-card-border rounded-3xl p-5 space-y-3.5">
              <h2 className="amp-font-display text-2xl text-[#1D3251]">خلاصه سفارش</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#355D82]">مجموع قیمت کالاها:</span>
                  <span className="font-bold tabular-nums">{formatPersianPrice(subtotal)} تومان</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#355D82]">هزینه ارسال:</span>
                  <span className="font-bold tabular-nums">
                    {shippingCost === 0 ? 'رایگان' : `${formatPersianPrice(shippingCost)} تومان`}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#6F808B]/35 flex justify-between text-base font-black text-[#A2201D]">
                  <span>مبلغ نهایی:</span>
                  <span className="tabular-nums">{formatPersianPrice(totalAmount)} تومان</span>
                </div>
              </div>

              {step === 'cart' ? (
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full h-12 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-base hover:bg-[#7A1B18] transition-colors cursor-pointer"
                >
                  ادامه و ثبت سفارش
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    type="submit"
                    form="checkout-form"
                    disabled={submitting}
                    className="w-full h-12 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-base hover:bg-[#7A1B18] cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? 'در حال ثبت...' : 'ثبت سفارش (حالت آزمایشی)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="w-full h-10 rounded-full border border-[#1D3251] text-[#1D3251] text-sm font-bold cursor-pointer"
                  >
                    بازگشت به سبد
                  </button>
                </div>
              )}
            </aside>
          </div>
        )}
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
