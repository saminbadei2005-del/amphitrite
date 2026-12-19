import React, { useState } from 'react';
import { Phone, MapPin, Globe, Instagram, Send, MessageCircle, X, ExternalLink } from 'lucide-react';

export const SUPPORT_CHANNELS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@samin.bdi',
    url: 'https://www.instagram.com/samin.bdi/',
    icon: Instagram,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@its_saminbtw',
    url: 'https://t.me/its_saminbtw',
    icon: Send,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '@its_saminbtw',
    url: 'https://wa.me/its_saminbtw',
    icon: MessageCircle,
  },
  {
    id: 'website',
    label: 'Website',
    handle: 'amphitrite.ir',
    url: 'https://amphitrite.ir',
    icon: Globe,
  },
];

export function SiteFooterLinks() {
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <>
      <footer
        dir="ltr"
        className="w-full relative z-20 px-5 sm:px-8 lg:px-10 pb-3 pt-2 -mt-[78px] sm:-mt-[88px] flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3 pointer-events-auto"
      >
        {/* Bottom-left: 4 Maroon Support Icons */}
        <div className="flex items-center gap-4">
          {SUPPORT_CHANNELS.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ch.label} ${ch.handle}`}
                title={`${ch.label}: ${ch.handle}`}
                className="text-[#982522] hover:text-[#FCEED4] transition-colors p-1.5"
              >
                <Icon className="w-6 h-6" strokeWidth={2} />
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => setSupportOpen(true)}
            className="text-xs font-semibold text-[#FCEED4]/85 hover:text-[#FCEED4] underline underline-offset-4 cursor-pointer"
          >
            پشتیبانی
          </button>
        </div>

        {/* Bottom-right: Exact Contact Phone & Address from Home Screen reference */}
        <div
          dir="rtl"
          className="flex flex-col items-center sm:items-start gap-1 text-[#982522] sm:pl-16 lg:pl-24"
        >
          <a
            href="tel:09999466306"
            className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#B83B35] hover:text-[#FCEED4] transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 fill-[#982522] text-[#982522]" />
            <span dir="ltr">09999466306</span>
          </a>
          <button
            type="button"
            onClick={() => setSupportOpen(true)}
            className="flex items-start gap-2 text-[11px] sm:text-xs font-medium text-[#C24A43] hover:text-[#FCEED4] transition-colors text-right max-w-[260px] cursor-pointer"
          >
            <MapPin className="w-4 h-4 shrink-0 text-[#982522] mt-0.5" />
            <span>زنجان، بلوار آزادی، ابتدای خیابان خرمشهر، روبروی درب اصلی شهرداری کل</span>
          </button>
        </div>
      </footer>

      {/* Support & Contact Modal */}
      {supportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152842]/60 backdrop-blur-[2px]"
          dir="rtl"
          onClick={() => setSupportOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="ارتباط با ما و پشتیبانی"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FCEED4] border-2 border-[#982522] rounded-3xl p-6 shadow-2xl text-[#1D3251]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#6F808B]/40">
              <h2 className="amp-font-display text-2xl text-[#1D3251]">ارتباط با ما و پشتیبانی</h2>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                aria-label="بستن"
                className="w-8 h-8 rounded-full border border-[#982522] text-[#982522] flex items-center justify-center hover:bg-[#982522] hover:text-[#FCEED4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#1D3251]/85 mt-3 leading-relaxed">
              برای پرسش‌های آموزشی، پشتیبانی سفارش یا همکاری با مجموعه Amphitrite می‌توانید از یکی از راه‌های ارتباطی زیر استفاده کنید:
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {SUPPORT_CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FDF0D9] border border-[#6F808B] hover:border-[#982522] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#982522]" />
                      <span className="font-bold text-sm">{ch.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-[#355D82]" dir="ltr">
                      <span>{ch.handle}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-[#6F808B]/30 text-xs text-[#1D3251]/80 space-y-1">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#982522]" />
                <span dir="ltr">09999466306</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#982522] shrink-0 mt-0.5" />
                <span>زنجان، بلوار آزادی، ابتدای خیابان خرمشهر، روبروی درب اصلی شهرداری کل</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
