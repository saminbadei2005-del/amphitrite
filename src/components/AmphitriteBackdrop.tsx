import React from 'react';

interface BackdropProps {
  variant?: 'home' | 'inner';
  showCoral?: boolean;
  showStarfish?: boolean;
  children: React.ReactNode;
}

const BUBBLES = [
  { left: '4%', size: 16, delay: '0s', duration: '17s' },
  { left: '9%', size: 10, delay: '4s', duration: '14s' },
  { left: '14%', size: 13, delay: '8s', duration: '19s' },
  { left: '28%', size: 18, delay: '2s', duration: '21s' },
  { left: '46%', size: 15, delay: '6s', duration: '18s' },
  { left: '50%', size: 11, delay: '11s', duration: '16s' },
  { left: '66%', size: 14, delay: '1s', duration: '20s' },
  { left: '78%', size: 12, delay: '9s', duration: '15s' },
  { left: '89%', size: 19, delay: '3s', duration: '22s' },
  { left: '95%', size: 13, delay: '7s', duration: '17s' },
  { left: '97%', size: 9, delay: '12s', duration: '14s' },
  { left: '36%', size: 10, delay: '13s', duration: '19s' },
];

export function AmphitriteBackdrop({
  variant = 'inner',
  showCoral = true,
  showStarfish = true,
  children,
}: BackdropProps) {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip flex flex-col"
      style={{ backgroundColor: variant === 'home' ? '#FFEED2' : '#FCEED4' }}
    >
      {/* Top-Left Navy Organic Wave Corner (Fixed aesthetic from all 6 references) */}
      <div className="pointer-events-none select-none absolute top-0 left-0 z-0 w-[260px] sm:w-[340px] lg:w-[420px] h-[140px] sm:h-[185px] lg:h-[210px] overflow-hidden">
        <svg
          viewBox="0 0 420 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H390C345 12 315 58 265 78C205 102 180 96 142 128C105 160 68 188 0 185V0Z"
            fill="#6E9BB9"
            opacity="0.72"
          />
          <path
            d="M0 0H352C305 18 262 62 210 88C162 112 140 120 98 150C68 172 34 176 0 162V0Z"
            fill="#355D82"
            opacity="0.88"
          />
          <path
            d="M0 0H310C260 22 225 60 175 84C128 106 112 140 60 144C32 146 14 134 0 120V0Z"
            fill="#1D3251"
          />
        </svg>
      </div>

      {/* Continuous Rising Background Bubbles */}
      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
        {BUBBLES.map((b, idx) => (
          <span
            key={idx}
            className="amp-bubble absolute bottom-0"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          />
        ))}
      </div>

      {/* Left Coral & Seaweed Botanical Illustration */}
      {showCoral && (
        <img
          src="/amphitrite/assets/extracted/coral-seaweed-left.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none fixed sm:absolute left-0 bottom-[62px] sm:bottom-[86px] z-[2] w-[90px] sm:w-[140px] lg:w-[165px] h-auto object-contain opacity-95"
        />
      )}

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col w-full">
        {children}
      </div>

      {/* Bottom Layered Animated Ocean Waves */}
      <div
        className="pointer-events-none select-none relative w-full h-[118px] sm:h-[145px] lg:h-[168px] mt-auto overflow-hidden z-[3]"
        aria-hidden="true"
      >
        {/* Wave Layer 1 (Lightest ocean blue) */}
        <svg
          viewBox="0 0 1600 180"
          preserveAspectRatio="none"
          className="amp-wave-1 absolute bottom-0 -left-[4%] w-[108%] h-[115%]"
        >
          <path
            d="M0 78C140 30 270 120 430 92C600 62 720 18 900 58C1080 98 1220 112 1380 62C1470 34 1545 45 1600 62V180H0V78Z"
            fill="#6E9BB9"
            opacity="0.72"
          />
        </svg>

        {/* Wave Layer 2 (Mid steel blue) */}
        <svg
          viewBox="0 0 1600 180"
          preserveAspectRatio="none"
          className="amp-wave-2 absolute bottom-0 -left-[5%] w-[110%] h-[96%]"
        >
          <path
            d="M0 58C180 18 330 118 520 82C720 44 860 30 1050 76C1240 122 1400 32 1600 52V180H0V58Z"
            fill="#355D82"
            opacity="0.88"
          />
        </svg>

        {/* Wave Layer 3 (Deep Amphitrite Navy) */}
        <svg
          viewBox="0 0 1600 180"
          preserveAspectRatio="none"
          className="amp-wave-3 absolute bottom-0 -left-[4%] w-[108%] h-[80%]"
        >
          <path
            d="M0 48C140 16 280 96 470 76C670 54 830 82 1030 62C1230 42 1380 86 1600 44V180H0V48Z"
            fill="#1D3251"
          />
        </svg>

        {/* Solid Deep Navy Base */}
        <div className="absolute inset-x-0 bottom-0 h-[36px] bg-[#152842]" />

        {/* Right Starfish sitting on the ocean wave */}
        {showStarfish && (
          <img
            src="/amphitrite/assets/extracted/starfish-right.png"
            alt=""
            className="hidden sm:block absolute right-3 lg:right-6 bottom-2 lg:bottom-4 w-[68px] lg:w-[92px] h-auto object-contain drop-shadow-md z-10"
          />
        )}
      </div>
    </div>
  );
}
