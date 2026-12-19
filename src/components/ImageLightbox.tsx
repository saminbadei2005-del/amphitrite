import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function ImageLightbox({
  open,
  onClose,
  imageSrc,
  title,
  subtitle,
  children,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152842]/75 backdrop-blur-sm"
      dir="rtl"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FCEED4] border-2 border-[#6F808B] rounded-3xl shadow-2xl p-4 sm:p-6 text-[#1D3251]"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#6F808B]/35">
          <div>
            <h2 className="amp-font-display text-2xl sm:text-3xl text-[#1D3251]">{title}</h2>
            {subtitle && <p className="text-sm text-[#355D82] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-full border-2 border-[#982522] text-[#982522] flex items-center justify-center hover:bg-[#982522] hover:text-[#FCEED4] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#6F808B]/50 bg-[#152842]/5">
          <img
            src={imageSrc}
            alt={title}
            className="w-full max-h-[340px] object-cover"
          />
        </div>

        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
