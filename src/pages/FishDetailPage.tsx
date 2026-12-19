import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Thermometer,
  Droplets,
  Ruler,
  Globe,
  Utensils,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { FISH_SPECIES } from '../data/fishData';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { ImageLightbox } from '../components/ImageLightbox';

export function FishDetailPage() {
  const { id } = useParams();
  const fish = FISH_SPECIES.find((f) => f.id === id) || FISH_SPECIES[0];
  const others = FISH_SPECIES.filter((f) => f.id !== fish.id).slice(0, 4);
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main dir="rtl" className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <Link
            to="/fish"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#982522] text-[#982522] font-bold text-sm hover:bg-[#982522] hover:text-[#FCEED4] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به ماهی‌ها و زندگی‌شون</span>
          </Link>
          <span className="text-xs font-semibold text-[#355D82]">
            {fish.category === 'marine' ? 'ماهی آب شور' : 'ماهی آب شیرین'}
          </span>
        </div>

        {/* Hero Card */}
        <section className="amp-card-border rounded-[30px] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[22/13] w-full overflow-hidden amp-fish-photo-blob border-2 border-[#1D3251]/30 shadow-md group">
              <img src={fish.image} alt={fish.nameFa} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="بزرگنمایی تصویر"
                className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-[#FCEED4]/90 text-[#1D3251] flex items-center justify-center shadow cursor-pointer hover:scale-105 transition-transform"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h1 className="amp-font-display text-4xl sm:text-5xl text-[#1D3251] leading-tight">
              {fish.nameFa}
            </h1>
            <p className="text-sm sm:text-base text-[#355D82] font-semibold" dir="ltr">
              {fish.nameEn} · <em>{fish.scientificName}</em>
            </p>
            <p className="text-sm sm:text-base text-[#1D3251] leading-8">{fish.summary}</p>

            {/* Quick Care Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40 p-3 text-center">
                <Thermometer className="w-5 h-5 text-[#982522] mx-auto mb-1" />
                <p className="text-[11px] text-[#355D82]">دمای آب</p>
                <p className="text-xs font-bold text-[#1D3251] mt-0.5">{fish.waterTemp}</p>
              </div>
              <div className="rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40 p-3 text-center">
                <Droplets className="w-5 h-5 text-[#2B6E99] mx-auto mb-1" />
                <p className="text-[11px] text-[#355D82]">بازه pH</p>
                <p className="text-xs font-bold text-[#1D3251] mt-0.5 tabular-nums">{fish.phRange}</p>
              </div>
              <div className="rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40 p-3 text-center">
                <Ruler className="w-5 h-5 text-[#1D3251] mx-auto mb-1" />
                <p className="text-[11px] text-[#355D82]">حداقل حجم</p>
                <p className="text-xs font-bold text-[#1D3251] mt-0.5">{fish.minTankLiters}</p>
              </div>
              <div className="rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40 p-3 text-center">
                <Globe className="w-5 h-5 text-[#1D3251] mx-auto mb-1" />
                <p className="text-[11px] text-[#355D82]">طول عمر</p>
                <p className="text-xs font-bold text-[#1D3251] mt-0.5">{fish.lifespanShort}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Sections */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 text-sm text-[#1D3251] leading-8">
          <div className="amp-card-border rounded-3xl p-5 space-y-2">
            <h2 className="amp-font-display text-2xl text-[#1D3251]">مشخصات ظاهری</h2>
            <p>{fish.appearance}</p>
          </div>
          <div className="amp-card-border rounded-3xl p-5 space-y-2">
            <h2 className="amp-font-display text-2xl text-[#1D3251]">زیستگاه و پراکندگی جغرافیایی</h2>
            <p>{fish.naturalHabitat}</p>
            <p className="text-xs font-semibold text-[#355D82]">پراکندگی: {fish.distribution}</p>
          </div>
          <div className="amp-card-border rounded-3xl p-5 space-y-2">
            <h2 className="amp-font-display text-2xl text-[#1D3251] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#982522]" />
              <span>تغذیه و رفتار</span>
            </h2>
            <p><strong>رژیم غذایی:</strong> {fish.diet}</p>
            <p><strong>رفتار:</strong> {fish.behavior}</p>
          </div>
          <div className="amp-card-border rounded-3xl p-5 space-y-2">
            <h2 className="amp-font-display text-2xl text-[#1D3251]">شرایط نگهداری در آکواریوم</h2>
            <p>{fish.livingConditions}</p>
            <p>{fish.aquariumCare}</p>
          </div>
        </section>

        {/* Interesting Facts */}
        <section className="mt-6 amp-card-border rounded-3xl p-5 sm:p-6">
          <h2 className="amp-font-display text-2xl text-[#1D3251] flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-[#982522]" />
            <span>نکات جالب درباره {fish.nameFa}</span>
          </h2>
          <ul className="list-disc pr-5 space-y-2 text-sm sm:text-[15px] text-[#1D3251] leading-relaxed">
            {fish.interestingFacts.map((fact, idx) => (
              <li key={idx}>{fact}</li>
            ))}
          </ul>
        </section>

        {/* More Fish */}
        <section className="mt-7">
          <h2 className="amp-font-display text-2xl text-[#1D3251] mb-3">ماهی‌های دیگر</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {others.map((o) => (
              <Link
                key={o.id}
                to={`/fish/${o.id}`}
                className="amp-card-border rounded-2xl p-3 text-center hover:border-[#982522] transition-colors group"
              >
                <div className="w-full aspect-[22/11] overflow-hidden amp-fish-photo-blob mb-2">
                  <img
                    src={o.image}
                    alt={o.nameFa}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-sm font-bold text-[#1D3251] group-hover:text-[#982522]">
                  {o.nameFa}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooterLinks />

      <ImageLightbox
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        imageSrc={fish.image}
        title={fish.nameFa}
        subtitle={`${fish.nameEn} · ${fish.scientificName}`}
      />
    </AmphitriteBackdrop>
  );
}
