import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  AlertTriangle,
  Recycle,
  Anchor,
  Trees,
  Users,
  Waves,
  Fish,
  ZoomIn,
} from 'lucide-react';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { ImageLightbox } from '../components/ImageLightbox';
import { ENDANGERED_SPECIES, RESCUE_TIPS, EndangeredSpecies, RescueTip } from '../data/rescueData';

function TipIcon({ type }: { type: RescueTip['iconKey'] }) {
  switch (type) {
    case 'recycle':
      return <Recycle className="w-10 h-10 text-[#1D3251]" strokeWidth={1.8} />;
    case 'hook':
      return <Anchor className="w-10 h-10 text-[#1D3251]" strokeWidth={1.8} />;
    case 'coral':
      return <Trees className="w-10 h-10 text-[#1D3251]" strokeWidth={1.8} />;
    default:
      return <Users className="w-10 h-10 text-[#1D3251]" strokeWidth={1.8} />;
  }
}

export function RescuePage() {
  const [searchParams] = useSearchParams();
  const [selectedSpecies, setSelectedSpecies] = useState<EndangeredSpecies | null>(null);
  const [selectedTip, setSelectedTip] = useState<RescueTip | null>(null);

  useEffect(() => {
    const id = searchParams.get('species');
    if (id) {
      const found = ENDANGERED_SPECIES.find((s) => s.id === id);
      if (found) setSelectedSpecies(found);
    }
  }, [searchParams]);

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-10">
        {/* Hero Split matching 4_92581389.png */}
        <section
          dir="ltr"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 mb-6"
        >
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[600px] aspect-[658/224]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 border-[1.5px] border-[#1D3251]/65 amp-hero-blob-outline pointer-events-none"
              />
              <div className="w-full h-full overflow-hidden amp-hero-blob border border-[#1D3251]/35 shadow-md">
                <img
                  src="/amphitrite/assets/extracted/rescue-hero-whaleshark.jpg"
                  alt="کوسه‌نهنگ در اقیانوس"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            dir="rtl"
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-right"
          >
            <h1 className="amp-font-display text-[#1D3251] text-[48px] sm:text-[58px] lg:text-[64px] leading-[1.05]">
              نجات ماهی‌ها
            </h1>
            <p className="text-[#1D3251] text-lg sm:text-[22px] font-medium mt-1">
              هر قطره آب سالم، فرصتی دوباره برای زندگی
            </p>
            <div className="amp-divider-wave w-[220px] sm:w-[270px] my-2.5 self-center lg:self-end" />

            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border-2 border-[#982522] bg-[#FDF4E4] text-[#1D3251] font-bold text-lg shadow-sm mt-1">
              <Waves className="w-6 h-6 text-[#2B6E99]" />
              <span>اقیانوس خانه‌ی ماست</span>
            </div>
          </div>
        </section>

        {/* Section Divider Heading */}
        <div className="flex items-center gap-4 my-4">
          <div className="h-[1.5px] flex-1 bg-[#6F808B]/70" />
          <h2 className="amp-font-display text-2xl sm:text-[30px] text-[#1D3251] whitespace-nowrap">
            گونه‌هایی که به کمک ما نیاز دارند
          </h2>
          <div className="h-[1.5px] flex-1 bg-[#6F808B]/70" />
        </div>

        {/* 4 Endangered Species Cards */}
        <section
          dir="rtl"
          aria-label="گونه‌های در معرض خطر"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {ENDANGERED_SPECIES.map((sp) => (
            <article
              key={sp.id}
              onClick={() => setSelectedSpecies(sp)}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedSpecies(sp)}
              role="button"
              tabIndex={0}
              className="group amp-card-border rounded-[26px] p-3.5 flex flex-col justify-between cursor-pointer hover:border-[#982522] transition-all hover:-translate-y-0.5"
            >
              <div>
                <h3 className="text-center text-[#1D3251] font-extrabold text-[19px] mb-2 group-hover:text-[#982522] transition-colors">
                  {sp.nameFa}
                </h3>
                <div className="relative w-full aspect-[300/134] overflow-hidden rounded-2xl border border-[#1D3251]/25">
                  <img
                    src={sp.image}
                    alt={sp.nameFa}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-2 w-7 h-7 rounded-full bg-[#1D3251]/75 text-[#FCEED4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <p className="mt-2.5 text-center text-[13px] font-semibold text-[#1D3251] leading-snug flex items-start justify-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1D3251] shrink-0 mt-0.5" />
                  <span>{sp.habitatShort}</span>
                </p>
              </div>

              <div className="mt-3 flex justify-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#F1C9B9] text-[#8E110F] font-bold text-xs">
                  <AlertTriangle className="w-3.5 h-3.5 fill-[#8E110F] text-[#F1C9B9]" />
                  <span>{sp.statusLabelFa}</span>
                </span>
              </div>
            </article>
          ))}
        </section>

        {/* IUCN Note */}
        <div className="flex items-center gap-3 my-4 text-center">
          <div className="h-[1px] flex-1 bg-[#6F808B]/60 hidden sm:block" />
          <p className="text-[12px] sm:text-[13px] text-[#1D3251]/85 font-medium mx-auto">
            رده‌بندی‌ها بر پایه ارزیابی‌های IUCN: وضعیت گونه‌ها ممکن است با ارزیابی‌های تازه تغییر کند.
          </p>
          <div className="h-[1px] flex-1 bg-[#6F808B]/60 hidden sm:block" />
        </div>

        {/* Bottom Row: 4 Conservation Tip Cards + Clean Water Photo Card */}
        <section dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 8 cols: How to protect fish */}
          <div className="lg:col-span-8 amp-card-border rounded-[26px] p-4 sm:p-5 flex flex-col">
            <h2
              dir="rtl"
              className="amp-font-display text-2xl text-[#1D3251] text-center mb-3"
            >
              چطور از ماهی‌ها محافظت کنیم؟
            </h2>
            <div dir="rtl" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
              {RESCUE_TIPS.map((tip) => (
                <button
                  key={tip.id}
                  type="button"
                  onClick={() => setSelectedTip(tip)}
                  className="text-center amp-card-border rounded-2xl p-3 flex flex-col items-center justify-start gap-2 hover:border-[#982522] transition-colors cursor-pointer bg-[#FDF4E4]/70"
                >
                  <TipIcon type={tip.iconKey} />
                  <h3 className="text-sm font-extrabold text-[#1D3251] leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-[12px] text-[#1D3251]/85 leading-relaxed">
                    {tip.text}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Right 4 cols: Clean Water Sustainable Life */}
          <div className="lg:col-span-4 relative rounded-[26px] overflow-hidden border-[1.5px] border-[#6F808B] bg-[#DCE9F1] min-h-[210px] flex">
            <img
              src="/amphitrite/assets/extracted/rescue-clean-water.jpg"
              alt="آب پاک، زندگی پایدار"
              className="w-[62%] h-full object-cover"
            />
            <div
              dir="rtl"
              className="w-[54%] -mr-[16%] relative z-10 flex flex-col justify-center p-4 sm:p-5 text-right bg-gradient-to-l from-[#E8F0F3] via-[#E8F0F3]/95 to-transparent"
            >
              <h3 className="amp-font-display text-[22px] text-[#1D3251] leading-snug">
                آب پاک، زندگی پایدار
              </h3>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#1D3251] mt-2 leading-relaxed">
                با کاهش مصرف پلاستیک یک‌بارمصرف و دفع صحیح زباله‌ها، به حفظ خانه‌ی ماهی‌ها کمک کنیم.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Highlight Pill */}
        <div className="flex justify-center mt-5">
          <div className="inline-flex items-center gap-3 px-7 py-2.5 rounded-full border-2 border-[#982522] bg-[#FDF4E4] text-[#1D3251] font-bold text-base sm:text-lg shadow-sm">
            <Fish className="w-6 h-6 text-[#1D3251] fill-[#1D3251]" />
            <span>نجات دریا از کارهای کوچک ما آغاز می‌شود</span>
          </div>
        </div>
      </main>

      <SiteFooterLinks />

      {/* Species Lightbox */}
      <ImageLightbox
        open={Boolean(selectedSpecies)}
        onClose={() => setSelectedSpecies(null)}
        imageSrc={selectedSpecies?.image || ''}
        title={selectedSpecies?.nameFa || ''}
        subtitle={
          selectedSpecies
            ? `${selectedSpecies.nameEn} · ${selectedSpecies.scientificName} · ${selectedSpecies.statusLabelFa}`
            : ''
        }
      >
        {selectedSpecies && (
          <div className="space-y-4 text-sm text-[#1D3251] leading-relaxed">
            <p>{selectedSpecies.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/50">
                <h4 className="font-extrabold text-[#982522] mb-1.5">تهدیدهای اصلی</h4>
                <ul className="list-disc pr-4 space-y-1">
                  {selectedSpecies.threats.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/50">
                <h4 className="font-extrabold text-[#1D3251] mb-1.5">راه‌های حفاظت و کمک</h4>
                <ul className="list-disc pr-4 space-y-1">
                  {selectedSpecies.conservationActions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </ImageLightbox>

      {/* Tip Detail Modal */}
      {selectedTip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152842]/65 backdrop-blur-[2px]"
          dir="rtl"
          onClick={() => setSelectedTip(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FCEED4] border-2 border-[#982522] rounded-3xl p-6 text-[#1D3251] shadow-2xl space-y-3"
          >
            <div className="flex items-center gap-3">
              <TipIcon type={selectedTip.iconKey} />
              <h3 className="amp-font-display text-2xl">{selectedTip.title}</h3>
            </div>
            <p className="text-sm font-semibold text-[#355D82]">{selectedTip.text}</p>
            <p className="text-sm leading-relaxed">{selectedTip.details}</p>
            <button
              type="button"
              onClick={() => setSelectedTip(null)}
              className="mt-2 px-6 py-2 rounded-full bg-[#1D3251] text-[#FCEED4] text-sm font-bold cursor-pointer"
            >
              بستن
            </button>
          </div>
        </div>
      )}
    </AmphitriteBackdrop>
  );
}
