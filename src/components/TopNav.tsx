import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Home,
  User,
  X,
  ChevronDown,
  ShoppingCart,
  LogOut,
  Info,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const MAIN_SECTIONS = [
  { label: 'ماهی‌ها و زندگیشون', path: '/fish' },
  { label: 'وبلاگ', fullLabel: 'ماهی وبلاگ', path: '/blog' },
  { label: 'تجهیزات آکواریوم', path: '/aquarium' },
  { label: 'نجات ماهی‌ها', path: '/rescue' },
  { label: 'ماهی‌های خاص ایران', path: '/iran-fish' },
];

export function TopNav({ isHome = false }: { isHome?: boolean }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();
  const { totalCount } = useCart();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (path: string) => {
    if (path === '/fish' && location.pathname.startsWith('/fish')) return true;
    if (path === '/aquarium' && (location.pathname === '/aquarium' || location.pathname.startsWith('/product'))) return true;
    return location.pathname === path;
  };

  return (
    <>
      <header
        dir="ltr"
        className="relative z-30 w-full flex items-center justify-between px-4 sm:px-7 lg:px-10 pt-3 sm:pt-4 pb-2"
      >
        {/* Left: Amphitrite Seal Logo */}
        <Link
          to="/"
          aria-label="صفحه اصلی Amphitrite"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D3251] rounded"
        >
          <img
            src="/amphitrite/assets/extracted/logo-amphitrite.png"
            alt="Amphitrite"
            className="w-[54px] sm:w-[68px] lg:w-[82px] h-auto object-contain drop-shadow-sm hover:scale-105 transition-transform"
          />
        </Link>

        {/* Center Navigation Links */}
        <nav
          dir="rtl"
          aria-label="منوی اصلی"
          className="hidden md:flex items-center justify-center gap-5 lg:gap-7 text-[#1D3251]"
        >
          {isHome ? (
            <>
              <Link
                to="/about"
                className="flex items-center gap-1 text-base lg:text-[18px] font-medium hover:text-[#982522] transition-colors whitespace-nowrap shrink-0"
              >
                <span>درباره ما</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1 text-base lg:text-[18px] font-medium hover:text-[#982522] transition-colors whitespace-nowrap shrink-0"
              >
                <span>ثبت نام</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </Link>
              <Link
                to="/cart"
                className="flex items-center gap-1 text-base lg:text-[18px] font-medium hover:text-[#982522] transition-colors whitespace-nowrap shrink-0 relative"
              >
                <span>سبد خرید</span>
                {totalCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-bold bg-[#982522] text-[#FCEED4] rounded-full tabular-nums">
                    {totalCount.toLocaleString('fa-IR')}
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </Link>
            </>
          ) : (
            MAIN_SECTIONS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1 text-sm lg:text-[16px] font-semibold whitespace-nowrap shrink-0 pb-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#1D3251] border-[#982522]'
                      : 'text-[#1D3251]/90 border-transparent hover:text-[#982522]'
                  }`}
                >
                  <span>{item.label}</span>
                  {!active && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                </Link>
              );
            })
          )}
        </nav>

        {/* Right: 3 Fixed Maroon Circular Action Icons (Profile, Home, Menu) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Profile Icon */}
          <Link
            to={user ? '/profile' : '/register'}
            aria-label="حساب کاربری"
            title={user ? profile?.displayName || 'پروفایل' : 'ورود / ثبت نام'}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#982522] flex items-center justify-center text-[#982522] bg-[#FCEED4]/80 hover:bg-[#982522] hover:text-[#FCEED4] transition-colors shrink-0 relative overflow-hidden"
          >
            {user && profile?.photoURL ? (
              <img
                src={profile.photoURL}
                alt={profile.displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5" strokeWidth={2.2} />
            )}
          </Link>

          {/* Home Icon */}
          <Link
            to="/"
            aria-label="بازگشت به خانه"
            title="صفحه اصلی"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#982522] flex items-center justify-center text-[#982522] bg-[#FCEED4]/80 hover:bg-[#982522] hover:text-[#FCEED4] transition-colors shrink-0"
          >
            <Home className="w-5 h-5" strokeWidth={2.2} />
          </Link>

          {/* Hamburger Menu Icon */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="باز کردن منو"
            aria-expanded={drawerOpen}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#982522] flex items-center justify-center text-[#982522] bg-[#FCEED4]/80 hover:bg-[#982522] hover:text-[#FCEED4] transition-colors shrink-0 cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={2.2} />
          </button>
        </div>
      </header>

      {/* Slide-out Navigation Drawer from Right */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-start" dir="rtl">
          <div
            className="fixed inset-0 bg-[#152842]/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="منوی صفحات Amphitrite"
            className="amp-drawer-enter relative z-10 w-[300px] sm:w-[330px] max-w-[85vw] h-full bg-[#FCEED4] border-l-2 border-[#982522] shadow-2xl flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#6F808B]/40">
              <div className="flex items-center gap-3">
                <img
                  src="/amphitrite/assets/extracted/logo-amphitrite.png"
                  alt="Amphitrite"
                  className="w-11 h-auto object-contain"
                />
                <span className="amp-font-display text-2xl text-[#1D3251]">Amphitrite</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="بستن منو"
                className="w-9 h-9 rounded-full border border-[#982522] text-[#982522] flex items-center justify-center hover:bg-[#982522] hover:text-[#FCEED4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <p className="text-xs font-semibold text-[#355D82] px-2 mb-1">بخش‌های اصلی سایت</p>
              {MAIN_SECTIONS.map((sec) => {
                const active = isActive(sec.path);
                return (
                  <Link
                    key={sec.path}
                    to={sec.path}
                    onClick={() => setDrawerOpen(false)}
                    className={`w-full text-right px-4 py-3 rounded-2xl border transition-all font-semibold text-[15px] ${
                      active
                        ? 'bg-[#1D3251] text-[#FCEED4] border-[#1D3251]'
                        : 'bg-[#FDF0D9] text-[#1D3251] border-[#982522]/45 hover:border-[#982522] hover:bg-[#FFE4BD]'
                    }`}
                  >
                    {sec.fullLabel || sec.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#6F808B]/35 flex flex-col gap-2">
              <p className="text-xs font-semibold text-[#355D82] px-2 mb-1">دسترسی سریع</p>
              <Link
                to="/about"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#1D3251] hover:bg-[#FFE4BD] transition-colors font-medium"
              >
                <Info className="w-4 h-4 text-[#982522]" />
                <span>درباره ما</span>
              </Link>
              <Link
                to="/cart"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-[#1D3251] hover:bg-[#FFE4BD] transition-colors font-medium"
              >
                <span className="flex items-center gap-3">
                  <ShoppingCart className="w-4 h-4 text-[#982522]" />
                  <span>سبد خرید</span>
                </span>
                {totalCount > 0 && (
                  <span className="text-xs font-bold bg-[#982522] text-[#FCEED4] px-2 py-0.5 rounded-full tabular-nums">
                    {totalCount.toLocaleString('fa-IR')}
                  </span>
                )}
              </Link>
              <Link
                to={user ? '/profile' : '/register'}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#1D3251] hover:bg-[#FFE4BD] transition-colors font-medium"
              >
                {user ? (
                  <>
                    <User className="w-4 h-4 text-[#982522]" />
                    <span>حساب کاربری ({profile?.displayName || 'پروفایل'})</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 text-[#982522]" />
                    <span>ثبت نام / ورود</span>
                  </>
                )}
              </Link>
            </div>

            {user && (
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  setDrawerOpen(false);
                  navigate('/');
                }}
                className="mt-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#982522] text-[#982522] hover:bg-[#982522] hover:text-[#FCEED4] transition-colors font-semibold text-sm cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج از حساب کاربری</span>
              </button>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
