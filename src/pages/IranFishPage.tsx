import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  Droplets,
  Ban,
  Leaf,
  Megaphone,
  Map,
  Lightbulb,
  X,
} from 'lucide-react';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { ImageLightbox } from '../components/ImageLightbox';
import {
  IRAN_FISH_SPECIES,
  IRAN_HABITATS,
  IRAN_SPOTS,
  IranFishSpecies,
  IranHabitat,
  IranSpot,
} from '../data/iranFishData';

export function IranFishPage() {
  const [searchParams] = useSearchParams();
  const [selectedFish, setSelectedFish] = useState<IranFishSpecies | null>(null);
  const [selectedHabitat, setSelectedHabitat] = useState<IranHabitat | null>(null);
  const [selectedSpot, setSelectedSpot] = useState<IranSpot | null>(null);
  const [mapModalOpen, setMapModalOpen] = useState(false);

  useEffect(() => {
    const sp = searchParams.get('species');
    const hb = searchParams.get('habitat');
    if (sp) {
      const f = IRAN_FISH_SPECIES.find((item) => item.id === sp);
      if (f) setSelectedFish(f);
    }
    if (hb) {
      const h = IRAN_HABITATS.find((item) => item.id === hb);
      if (h) setSelectedHabitat(h);
    }
  }, [searchParams]);

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10">
        {/* Hero Split matching 5_882cc6d1.png */}
        <section
          dir="ltr"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 mb-5"
        >
          {/* Left: Organic trout photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[540px] aspect-[594/210]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 border-[1.5px] border-[#1D3251]/65 amp-hero-blob-outline pointer-events-none"
              />
              <div className="w-full h-full overflow-hidden amp-hero-blob border border-[#1D3251]/35 shadow-md">
                <img
                  src="/amphitrite/assets/extracted/iran-hero-trout.jpg"
                  alt="ماهی قزل‌آلای ایران"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Center: Heading */}
          <div dir="rtl" className="lg:col-span-5 text-center">
            <h1 className="amp-font-display text-[#1D3251] text-[42px] sm:text-[54px] lg:text-[58px] leading-[1.06]">
              ماهی‌های خاص ایران
            </h1>
            <p className="text-[#1D3251] text-base sm:text-[21px] font-medium mt-1">
              ثروتی پنهان در آب‌های سرزمین‌مان
            </p>
            <div className="amp-divider-wave w-[210px] sm:w-[250px] mx-auto mt-2" />
          </div>

          {/* Right: Interactive Iran Map Graphic */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={() => setMapModalOpen(true)}
              aria-label="باز کردن نقشه تعاملی زیستگاه‌های ماهی‌های ایران"
              className="relative group cursor-pointer"
            >
              <img
                src="/amphitrite/assets/extracted/iran-map-graphic.png"
                alt="نقشه زیستگاه‌های ماهی‌های ایران"
                className="w-[180px] sm:w-[210px] h-auto object-contain transition-transform group-hover:scale-105"
              />
            </button>
          </div>
        </section>

        {/* Pill Section Title */}
        <div className="flex items-center gap-3 my-4">
          <div className="h-[1.5px] flex-1 bg-[#6F808B]/70" />
          <div className="px-7 py-1.5 rounded-full border-[1.5px] border-[#1D3251] bg-[#FDF4E4] text-[#1D3251] font-extrabold text-base sm:text-xl whitespace-nowrap">
            آشنایی با گونه‌های منحصربه‌فرد ایران
          </div>
          <div className="h-[1.5px] flex-1 bg-[#6F808B]/70" />
        </div>

        {/* 6 Iran Fish Cards (RTL order matching 5_882cc6d1.png) */}
        <section
          dir="rtl"
          aria-label="گونه‌های منحصربه‌فرد ایران"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {IRAN_FISH_SPECIES.map((fish) => (
            <article
              key={fish.id}
              onClick={() => setSelectedFish(fish)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedFish(fish)}
              className="group amp-card-border rounded-[24px] p-3 flex flex-col justify-between cursor-pointer hover:border-[#982522] transition-all hover:-translate-y-0.5"
            >
              <div>
                <h2 className="text-center text-[#1D3251] font-extrabold text-[15px] mb-2 leading-tight group-hover:text-[#982522]">
                  {fish.nameFa}
                </h2>
                <div className="w-full aspect-[198/102] overflow-hidden rounded-2xl border border-[#1D3251]/25">
                  <img
                    src={fish.image}
                    alt={fish.nameFa}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-center text-[12px] text-[#1D3251] font-semibold mt-2.5 leading-snug min-h-[34px]">
                  {fish.shortDesc}
                </p>

                <div className="mt-2.5 space-y-1 text-[11px] text-[#1D3251]">
                  <p className="flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1D3251]" />
                    <span>
                      <strong>زیستگاه:</strong> {fish.habitat}
                    </span>
                  </p>
                  <p className="flex items-start gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1D3251]" />
                    <span>
                      <strong>مشاهده در:</strong> {fish.seenIn}
                    </span>
                  </p>
                  <p className="flex items-start gap-1">
                    {fish.statusTone === 'safe' ? (
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#227D3E]" />
                    ) : (
                      <AlertTriangle
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          fish.statusTone === 'danger' ? 'text-[#982522]' : 'text-[#C26A18]'
                        }`}
                      />
                    )}
                    <span
                      className={
                        fish.statusTone === 'danger' ? 'text-[#982522] font-bold' : ''
                      }
                    >
                      <strong>وضعیت:</strong> {fish.statusFa}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-3 w-full h-8 rounded-full bg-[#173960] text-[#FCEED4] text-[12px] font-bold flex items-center justify-center gap-1.5 group-hover:bg-[#982522] transition-colors cursor-pointer"
              >
                <span>مشاهده جزئیات</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </section>

        {/* Bottom 3 Panels matching 5_882cc6d1.png */}
        <section dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-5 items-stretch">
          {/* Left Panel: Spots to see Iranian fish */}
          <div className="lg:col-span-4 amp-card-border rounded-[24px] p-4 flex flex-col justify-between">
            <h2 dir="rtl" className="text-center font-extrabold text-[#1D3251] text-lg mb-3">
              مکان‌های دیدن ماهی‌های ایرانی
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center flex-1">
              <img
                src="/amphitrite/assets/extracted/iran-spots-photo.jpg"
                alt="مکان‌های دیدن ماهی‌های ایرانی"
                className="w-full h-[145px] object-cover rounded-2xl border border-[#1D3251]/25"
              />
              <ul dir="rtl" className="space-y-1.5 text-sm font-semibold text-[#1D3251]">
                {IRAN_SPOTS.map((spot) => (
                  <li key={spot.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSpot(spot);
                        setMapModalOpen(true);
                      }}
                      className="flex items-center gap-1.5 hover:text-[#982522] transition-colors text-right cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-[#1D3251] shrink-0" />
                      <span>{spot.titleFa}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => setMapModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#173960] text-[#FCEED4] text-xs font-bold hover:bg-[#982522] transition-colors cursor-pointer"
              >
                <Map className="w-4 h-4" />
                <span>مشاهده نقشه کامل ایران</span>
              </button>
            </div>
          </div>

          {/* Center Panel: Important Habitats */}
          <div className="lg:col-span-5 amp-card-border rounded-[24px] p-4 flex flex-col">
            <h2 dir="rtl" className="text-center font-extrabold text-[#1D3251] text-lg mb-3">
              زیستگاه‌های مهم
            </h2>
            <div dir="rtl" className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
              {IRAN_HABITATS.map((hab) => (
                <button
                  key={hab.id}
                  type="button"
                  onClick={() => setSelectedHabitat(hab)}
                  className="group flex flex-col items-center text-center cursor-pointer"
                >
                  <div className="w-full aspect-square overflow-hidden rounded-2xl border border-[#1D3251]/30">
                    <img
                      src={hab.image}
                      alt={hab.titleFa}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[12px] font-bold text-[#1D3251] mt-1.5 leading-snug group-hover:text-[#982522]">
                    {hab.titleFa}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel: How to protect Iran's fish */}
          <div dir="rtl" className="lg:col-span-3 amp-card-border rounded-[24px] p-4 flex flex-col justify-between">
            <h2 className="text-center font-extrabold text-[#1D3251] text-lg mb-3">
              چطور از ماهی‌های ایران محافظت کنیم؟
            </h2>
            <ul className="space-y-3 text-sm font-bold text-[#1D3251] flex-1 flex flex-col justify-center">
              <li className="flex items-center gap-2.5">
                <Droplets className="w-5 h-5 text-[#1D3251] shrink-0" />
                <span>از آلودگی آب‌ها جلوگیری کنیم.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Ban className="w-5 h-5 text-[#982522] shrink-0" />
                <span>ماهیگیری بی‌رویه را متوقف کنیم.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Leaf className="w-5 h-5 text-[#1D3251] shrink-0" />
                <span>زیستگاه‌های طبیعی را حفظ کنیم.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Megaphone className="w-5 h-5 text-[#1D3251] shrink-0" />
                <span>با آگاهی‌رسانی، دیگران را آگاه کنیم.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Bottom Navy Quote Pill */}
        <div className="flex justify-center mt-5">
          <div
            dir="rtl"
            className="inline-flex items-center gap-2.5 px-7 py-2.5 rounded-full bg-[#173960] text-[#FCEED4] font-bold text-sm sm:text-base shadow-md"
          >
            <Lightbulb className="w-5 h-5 text-[#F4B400] shrink-0" />
            <span>بیایید با هم، برای زندگی دوباره‌ی ماهی‌ها در آب‌های ایران تلاش کنیم...</span>
          </div>
        </div>
      </main>

      <SiteFooterLinks />

      {/* Fish Species Detail Lightbox */}
      <ImageLightbox
        open={Boolean(selectedFish)}
        onClose={() => setSelectedFish(null)}
        imageSrc={selectedFish?.image || ''}
        title={selectedFish?.nameFa || ''}
        subtitle={
          selectedFish
            ? `${selectedFish.scientificName} · ${selectedFish.habitat} · وضعیت: ${selectedFish.statusFa}`
            : ''
        }
      >
        {selectedFish && (
          <div className="space-y-3 text-sm text-[#1D3251] leading-relaxed">
            <p>
              <strong>ویژگی‌های ظاهری:</strong> {selectedFish.appearance}
            </p>
            <p>
              <strong>پراکندگی در ایران:</strong> {selectedFish.seenIn} ({selectedFish.habitat})
            </p>
            <p>
              <strong>اطلاعات علمی و آموزشی:</strong> {selectedFish.educationalInfo}
            </p>
            <div className="p-3.5 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40">
              <h4 className="font-extrabold text-[#982522] mb-1">تهدیدهای زیست‌محیطی</h4>
              <ul className="list-disc pr-4 space-y-1">
                {selectedFish.threats.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </ImageLightbox>

      {/* Habitat Lightbox */}
      <ImageLightbox
        open={Boolean(selectedHabitat)}
        onClose={() => setSelectedHabitat(null)}
        imageSrc={selectedHabitat?.image || ''}
        title={selectedHabitat?.titleFa || ''}
        subtitle={selectedHabitat?.region || ''}
      >
        {selectedHabitat && (
          <div className="space-y-3 text-sm text-[#1D3251] leading-relaxed">
            <p>{selectedHabitat.description}</p>
            <div className="p-3 rounded-2xl bg-[#FDF4E4] border border-[#6F808B]/40">
              <p className="font-bold mb-1">گونه‌های شاخص این زیستگاه:</p>
              <p>{selectedHabitat.notableFish.join(' · ')}</p>
            </div>
          </div>
        )}
      </ImageLightbox>

      {/* Interactive Iran Map Modal */}
      {mapModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152842]/70 backdrop-blur-sm"
          dir="rtl"
          onClick={() => setMapModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="نقشه زیستگاه‌های ماهی‌های ایران"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FCEED4] border-2 border-[#1D3251] rounded-3xl p-5 sm:p-6 shadow-2xl text-[#1D3251]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#6F808B]/35">
              <h3 className="amp-font-display text-2xl">نقشه زیستگاه‌های ماهی‌های خاص ایران</h3>
              <button
                type="button"
                onClick={() => setMapModalOpen(false)}
                className="w-8 h-8 rounded-full border border-[#982522] text-[#982522] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 mt-4 items-center">
              <div className="sm:col-span-6 relative mx-auto w-full max-w-[280px]">
                <img
                  src="/amphitrite/assets/extracted/iran-map-graphic.png"
                  alt="نقشه ایران"
                  className="w-full h-auto object-contain"
                />
                {IRAN_SPOTS.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedSpot(spot)}
                    title={spot.titleFa}
                    style={{ top: spot.pinTop, left: spot.pinLeft }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-transform ${
                      selectedSpot?.id === spot.id
                        ? 'bg-[#982522] text-[#FCEED4] scale-125'
                        : 'bg-[#1D3251] text-[#FCEED4] hover:scale-110'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
              <div className="sm:col-span-6 space-y-2.5">
                {selectedSpot ? (
                  <div className="p-4 rounded-2xl bg-[#FDF4E4] border border-[#982522]/50 space-y-1.5">
                    <h4 className="font-extrabold text-lg text-[#982522]">{selectedSpot.titleFa}</h4>
                    <p className="text-xs font-semibold text-[#355D82]">
                      {selectedSpot.regionNote} · {selectedSpot.coordinatesLabel}
                    </p>
                    <p className="text-sm leading-relaxed">{selectedSpot.description}</p>
                  </div>
                ) : (
                  <p className="text-sm text-[#355D82]">
                    روی هرکدام از نشانگرهای نقشه یا فهرست مکان‌ها کلیک کنید تا اطلاعات زیستگاه نمایش داده شود.
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {IRAN_SPOTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSpot(s)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                        selectedSpot?.id === s.id
                          ? 'bg-[#1D3251] text-[#FCEED4] border-[#1D3251]'
                          : 'bg-[#FDF4E4] text-[#1D3251] border-[#6F808B]'
                      }`}
                    >
                      {s.titleFa}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AmphitriteBackdrop>
  );
}
