import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Globe, Utensils, Clock, ArrowLeft, Lightbulb } from 'lucide-react';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { FISH_SPECIES, FUN_FACTS } from '../data/fishData';
import { normalizeFa } from '../lib/search';

export function FishPage() {
  const [query, setQuery] = useState('');
  const [factIndex, setFactIndex] = useState(0);

  const filteredFish = useMemo(() => {
    const q = normalizeFa(query);
    if (!q) return FISH_SPECIES;
    return FISH_SPECIES.filter((f) =>
      normalizeFa(`${f.nameFa} ${f.nameEn} ${f.scientificName} ${f.habitatShort} ${f.foodShort}`).includes(q)
    );
  }, [query]);

  const activeFact = FUN_FACTS[factIndex];

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-10">
        {/* Hero Split matching 1_01abb347.png */}
        <section
          dir="ltr"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 mb-7"
        >
          {/* Left: Organic Blob Clownfish Hero Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[520px] aspect-[514/224]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-3 border-[1.5px] border-[#1D3251]/70 amp-hero-blob-outline pointer-events-none"
              />
              <div className="w-full h-full overflow-hidden amp-hero-blob border border-[#1D3251]/40 shadow-md">
                <img
                  src="/amphitrite/assets/extracted/hero-clownfish.jpg"
                  alt="ماهی کلاون‌فیش در میان شقایق دریایی"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Title, Subtitle, Divider & Search */}
          <div
            dir="rtl"
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-right"
          >
            <h1 className="amp-font-display text-[#1D3251] text-[44px] sm:text-[54px] lg:text-[60px] leading-[1.08]">
              ماهی ها و زندگی‌شون
            </h1>
            <p className="text-[#1D3251] text-lg sm:text-[22px] font-medium mt-1">
              دنیای شگفت‌انگیز ماهی‌ها را کشف کنید...
            </p>
            <div className="amp-divider-wave w-[220px] sm:w-[270px] my-3 self-center lg:self-end" />

            <div className="w-full max-w-[500px] mt-1">
              <div className="flex items-center bg-[#FDF4E4] border-2 border-[#982522] rounded-full h-[48px] pl-1 pr-4 shadow-sm focus-within:ring-2 focus-within:ring-[#982522]/30">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجو در میان ماهی‌ها..."
                  aria-label="جستجو در میان ماهی‌ها"
                  className="w-full bg-transparent text-[#1D3251] placeholder:text-[#7B6B5F] text-sm sm:text-base focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="جستجو"
                  onClick={() => {}}
                  className="w-[40px] h-[40px] rounded-full bg-[#982522] text-[#FCEED4] flex items-center justify-center shrink-0 hover:bg-[#7A1B18] transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5x2 Fish Cards Grid (RTL order matches reference image pixel-for-pixel) */}
        <section
          dir="rtl"
          aria-label="فهرست ماهی‌ها"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {filteredFish.length === 0 ? (
            <div className="col-span-full text-center py-12 amp-card-border rounded-3xl">
              <p className="text-[#1D3251] font-semibold">ماهی با این نام پیدا نشد.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-sm font-bold text-[#982522] underline cursor-pointer"
              >
                نمایش همه ماهی‌ها
              </button>
            </div>
          ) : (
            filteredFish.map((fish) => (
              <Link
                key={fish.id}
                to={`/fish/${fish.id}`}
                className="group amp-card-border rounded-[26px] p-3 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#982522] shadow-[0_1px_0_rgba(29,50,81,0.06)]"
              >
                <div>
                  <h2 className="text-center text-[#1D3251] font-extrabold text-[17px] leading-snug mb-2 group-hover:text-[#982522] transition-colors">
                    {fish.nameFa}
                  </h2>

                  <div className="w-full aspect-[22/11] overflow-hidden amp-fish-photo-blob border border-[#1D3251]/25 bg-[#1D3251]/10">
                    <img
                      src={fish.image}
                      alt={fish.nameFa}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-3 space-y-1.5 text-[12px] text-[#1D3251] leading-snug px-0.5">
                    <p className="flex items-start gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#1D3251] shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">محل زندگی:</strong> {fish.habitatShort}
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#1D3251] shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">غذا:</strong> {fish.foodShort}
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#1D3251] shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">طول عمر:</strong> {fish.lifespanShort}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-[#982522] font-bold text-[13px]">
                  <span className="w-4 h-4 rounded-full bg-[#982522] text-[#FCEED4] flex items-center justify-center shrink-0">
                    <ArrowLeft className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                  <span>بیشتر بخوانید</span>
                </div>
              </Link>
            ))
          )}
        </section>

        {/* Bottom Fun Fact Banner matching reference */}
        <section
          dir="ltr"
          className="mt-6 max-w-[1000px] mx-auto"
          aria-label="یک نکته جالب"
        >
          <div className="relative amp-card-border rounded-[28px] px-4 sm:px-7 py-3.5 flex flex-col md:flex-row items-center gap-4 sm:gap-6 overflow-hidden">
            {/* Lightbulb icon left */}
            <div className="hidden sm:flex items-center justify-center shrink-0 text-[#982522]">
              <Lightbulb className="w-10 h-10" strokeWidth={1.8} />
            </div>

            {/* Organic mudskipper photo */}
            <div className="relative w-full md:w-[340px] lg:w-[380px] aspect-[466/120] shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-1 border border-[#1D3251]/40 amp-fact-blob pointer-events-none"
              />
              <div className="w-full h-full overflow-hidden amp-fact-blob border border-[#1D3251]/30">
                <img
                  src={activeFact.image}
                  alt={activeFact.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Fun fact Persian copy */}
            <div dir="rtl" className="flex-1 text-center md:text-right">
              <h3 className="amp-font-display text-2xl sm:text-[26px] text-[#1D3251] leading-tight">
                {activeFact.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#1D3251] font-medium mt-1 leading-relaxed">
                {activeFact.text}
              </p>
            </div>
          </div>

          {/* 5 Carousel Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-3">
            {FUN_FACTS.map((fact, idx) => (
              <button
                key={fact.id}
                type="button"
                aria-label={`نکته شماره ${idx + 1}`}
                onClick={() => setFactIndex(idx)}
                className={`w-3.5 h-3.5 rounded-full border-2 transition-colors cursor-pointer ${
                  idx === factIndex
                    ? 'bg-[#982522] border-[#982522]'
                    : 'bg-transparent border-[#1D3251] hover:border-[#982522]'
                }`}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
