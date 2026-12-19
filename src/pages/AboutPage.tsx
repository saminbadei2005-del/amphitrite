import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Heart, Compass, ArrowLeft } from 'lucide-react';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks, SUPPORT_CHANNELS } from '../components/SiteFooterLinks';

export function AboutPage() {
  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main dir="rtl" className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 pt-4 pb-12 space-y-6">
        <div className="text-center space-y-2">
          <img
            src="/amphitrite/assets/extracted/logo-amphitrite.png"
            alt="Amphitrite"
            className="w-20 h-auto mx-auto object-contain"
          />
          <h1 className="amp-font-display text-4xl sm:text-5xl text-[#1D3251]">
            درباره ما
          </h1>
          <p className="text-base sm:text-lg text-[#355D82] font-medium">
            آشنایی با داستان، سازنده و رسالت وب‌سایت Amphitrite
          </p>
          <div className="amp-divider-wave w-[240px] mx-auto" />
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Story */}
          <article className="amp-card-border rounded-[28px] p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#1D3251] text-[#FCEED4] flex items-center justify-center">
              <Waves className="w-6 h-6" />
            </div>
            <h2 className="amp-font-display text-2xl text-[#1D3251]">داستان Amphitrite</h2>
            <p className="text-sm text-[#1D3251] leading-8">
              Amphitrite نام الهه دریا در اساطیر یونان است. انتخاب این نام نمادی از پیوند ما با دنیای زیر آب، موجودات دریایی و اهمیت حفاظت از آن‌هاست.
            </p>
            <p className="text-sm text-[#1D3251] leading-8">
              هدف این وب‌سایت افزایش شناخت درباره ماهی‌ها، آشنایی با زیستگاه‌های آبی، آموزش نگهداری صحیح از ماهی‌ها و تشویق به محافظت از موجودات آبزی است.
            </p>
          </article>

          {/* Creator */}
          <article className="amp-card-border rounded-[28px] p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#982522] text-[#FCEED4] flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="amp-font-display text-2xl text-[#1D3251]">درباره سازنده</h2>
            <p className="text-sm font-bold text-[#982522]">سازنده وب‌سایت: ثمین</p>
            <p className="text-sm text-[#1D3251] leading-8">
              ایده Amphitrite از عشق و کنجکاوی نسبت به دنیای آرام و شگفت‌انگیز زیر آب شکل گرفت. این مجموعه با نگاهی صمیمی و آموزشی ساخته شده تا هر کسی—از علاقه‌مندان به آکواریوم تا دوستداران طبیعت و گونه‌های خاص ایران—جایی امن، زیبا و کاربردی برای یادگیری و تبادل تجربه داشته باشد.
            </p>
          </article>

          {/* Goal */}
          <article className="amp-card-border rounded-[28px] p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#355D82] text-[#FCEED4] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="amp-font-display text-2xl text-[#1D3251]">هدف وب‌سایت</h2>
            <p className="text-sm text-[#1D3251] leading-8">
              معرفی دنیای شگفت‌انگیز ماهی‌ها، ارائه اطلاعات آموزشی، ایجاد فضایی برای تبادل تجربه علاقه‌مندان به آکواریوم و افزایش آگاهی درباره نجات و حفاظت از ماهی‌ها.
            </p>
            <Link
              to="/fish"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#982522] hover:underline pt-2"
            >
              <span>شروع کاوش در دنیای ماهی‌ها</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </article>
        </section>

        {/* Direct Contact Channels */}
        <section className="amp-card-border rounded-[28px] p-6 text-center space-y-4">
          <h2 className="amp-font-display text-2xl text-[#1D3251]">راه‌های ارتباط مستقیم با Amphitrite</h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SUPPORT_CHANNELS.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#982522] bg-[#FDF4E4] text-[#1D3251] font-bold text-sm hover:bg-[#982522] hover:text-[#FCEED4] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span dir="ltr">{ch.handle}</span>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
