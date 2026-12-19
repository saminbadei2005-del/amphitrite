import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { searchSite } from '../lib/search';

const HOME_NAV_ITEMS = [
  {
    label: 'ماهی ها و زندگیشون',
    path: '/fish',
    icon: '/amphitrite/assets/extracted/home-icon-fish.png',
    iconClass: '-left-10 sm:-left-12 w-[96px] sm:w-[116px]',
  },
  {
    label: 'ماهی وبلاگ',
    path: '/blog',
    icon: '/amphitrite/assets/extracted/home-icon-blog.png',
    iconClass: '-left-10 sm:-left-12 w-[96px] sm:w-[116px]',
  },
  {
    label: 'تجهیزات آکواریوم',
    path: '/aquarium',
    icon: '/amphitrite/assets/extracted/home-icon-aquarium.png',
    iconClass: '-left-10 sm:-left-12 w-[98px] sm:w-[118px]',
  },
  {
    label: 'نجات ماهی‌ها',
    path: '/rescue',
    icon: '/amphitrite/assets/extracted/home-icon-rescue.png',
    iconClass: '-left-10 sm:-left-12 w-[96px] sm:w-[116px]',
  },
  {
    label: 'ماهی‌های خاص ایران',
    path: '/iran-fish',
    icon: '/amphitrite/assets/extracted/home-icon-iran.png',
    iconClass: '-left-10 sm:-left-12 w-[98px] sm:w-[118px]',
  },
];

export function HomePage() {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchSite(query), [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      setDropdownOpen(false);
      navigate(results[0].path);
    } else if (query.trim()) {
      setDropdownOpen(true);
    }
  };

  return (
    <AmphitriteBackdrop variant="home">
      <TopNav isHome />

      <main
        dir="ltr"
        className="flex-1 w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10"
      >
        {/* Left Column: Main Headline + DIVE IN?... Search Bar */}
        <section className="w-full lg:w-[46%] flex flex-col items-center lg:items-center text-center pt-4 lg:pt-0">
          <h1
            dir="rtl"
            className="amp-font-display text-[#1D3251] text-[56px] sm:text-[72px] lg:text-[84px] leading-[1.08] tracking-tight select-none"
          >
            <span className="block">آن سوی آبیِ</span>
            <span className="block mt-1">بی‌انتها</span>
          </h1>

          {/* Exact Maroon Search Pill: DIVE IN?... */}
          <div ref={searchBoxRef} className="relative w-full max-w-[460px] mt-10 sm:mt-14 z-30">
            <form
              onSubmit={handleSubmit}
              className="relative flex items-center bg-[#FDF4E4] border-2 border-[#982522] rounded-full h-[54px] pl-5 pr-1 shadow-sm focus-within:ring-2 focus-within:ring-[#982522]/30"
            >
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="DIVE IN?..."
                aria-label="جست‌وجو در تمام بخش‌های Amphitrite"
                className="w-full bg-transparent text-[#1D3251] placeholder:text-[#8E655B] text-base sm:text-lg font-medium focus:outline-none pr-2"
                dir="auto"
              />
              <button
                type="submit"
                aria-label="جستجو"
                className="w-[46px] h-[46px] rounded-full bg-[#982522] text-[#FCEED4] flex items-center justify-center shrink-0 hover:bg-[#7A1B18] transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {dropdownOpen && query.trim().length > 0 && (
              <div
                dir="rtl"
                className="absolute top-full mt-2 inset-x-0 bg-[#FCEED4] border-2 border-[#982522] rounded-2xl shadow-xl max-h-[340px] overflow-y-auto z-40"
              >
                {results.length === 0 ? (
                  <p className="p-4 text-sm text-[#1D3251]/75 text-center">
                    نتیجه‌ای برای «{query}» پیدا نشد. نام ماهی، محصول یا موضوع دیگری را جست‌وجو کنید.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#6F808B]/25">
                    {results.map((r) => (
                      <li key={r.id}>
                        <Link
                          to={r.path}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-[#FFE4BD] transition-colors"
                        >
                          {r.image ? (
                            <img
                              src={r.image}
                              alt={r.title}
                              className="w-11 h-9 rounded-lg object-cover border border-[#6F808B]/40 shrink-0"
                            />
                          ) : (
                            <div className="w-11 h-9 rounded-lg bg-[#1D3251]/10 flex items-center justify-center shrink-0">
                              <Search className="w-4 h-4 text-[#1D3251]" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1 text-right">
                            <p className="text-sm font-bold text-[#1D3251] truncate">{r.title}</p>
                            <p className="text-xs text-[#355D82] truncate">
                              {r.sectionLabel} · {r.subtitle}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Mobile Quick Links for About / Register / Cart */}
          <div
            dir="rtl"
            className="flex md:hidden items-center justify-center gap-5 mt-6 text-sm font-semibold text-[#1D3251]"
          >
            <Link to="/about" className="hover:text-[#982522]">درباره ما</Link>
            <span className="opacity-35">·</span>
            <Link to="/register" className="hover:text-[#982522]">ثبت نام</Link>
            <span className="opacity-35">·</span>
            <Link to="/cart" className="hover:text-[#982522]">سبد خرید</Link>
          </div>
        </section>

        {/* Right Column: 5 Stacked Cartoon Fish Navigation Pills */}
        <section
          aria-label="دسترسی به پنج بخش اصلی"
          className="w-full lg:w-[46%] flex flex-col items-center lg:items-end gap-8 sm:gap-9 pl-10 sm:pl-14 pr-2"
        >
          {HOME_NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="amp-home-item relative w-full max-w-[390px] h-[64px] sm:h-[72px] rounded-full border-2 border-[#982522] bg-[#FDF1DC] flex items-center justify-center pl-14 pr-6 shadow-sm cursor-pointer group"
            >
              {/* Overlapping Starburst Cartoon Fish Icon */}
              <img
                src={item.icon}
                alt={item.label}
                className={`pointer-events-none select-none absolute top-1/2 -translate-y-1/2 h-auto object-contain z-20 drop-shadow-sm ${item.iconClass}`}
              />
              <span
                dir="rtl"
                className="text-[#1D3251] group-hover:text-[#982522] transition-colors text-[20px] sm:text-[23px] font-bold tracking-tight whitespace-nowrap"
              >
                {item.label}
              </span>
            </Link>
          ))}
        </section>
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
