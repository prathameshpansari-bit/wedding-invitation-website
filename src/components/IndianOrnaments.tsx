import React from 'react';

export const MandalaBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g stroke="currentColor" strokeWidth="0.8">
      <circle cx="100" cy="100" r="92" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="78" />
      <circle cx="100" cy="100" r="62" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="42" />
      <circle cx="100" cy="100" r="20" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = idx * 30;
        return (
          <g key={idx} transform={`rotate(${angle} 100 100)`}>
            <path d="M100 8 C108 26 108 38 100 48 C92 38 92 26 100 8 Z" />
            <path d="M100 22 C104 34 104 42 100 50 C96 42 96 34 100 22 Z" opacity="0.65" />
            <circle cx="100" cy="15" r="2.2" fill="currentColor" opacity="0.5" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = idx * 45 + 22.5;
        return (
          <g key={`inner-${idx}`} transform={`rotate(${angle} 100 100)`}>
            <path d="M100 52 C106 64 106 74 100 82 C94 74 94 64 100 52 Z" />
          </g>
        );
      })}
    </g>
  </svg>
);

export const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M6 90 V22 C6 13.163 13.163 6 22 6 H90"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M14 82 V24 C14 18.477 18.477 14 24 14 H82"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.7"
    />
    <path
      d="M22 22 C32 22 40 16 44 10 M22 22 C22 32 16 40 10 44"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M22 22 C28 28 36 28 40 22 C34 18 28 18 22 22 Z"
      fill="currentColor"
      opacity="0.22"
    />
    <path
      d="M22 22 C28 28 28 36 22 40 C18 34 18 28 22 22 Z"
      fill="currentColor"
      opacity="0.22"
    />
    <circle cx="22" cy="22" r="3" fill="currentColor" />
    <circle cx="52" cy="10" r="1.8" fill="currentColor" opacity="0.7" />
    <circle cx="10" cy="52" r="1.8" fill="currentColor" opacity="0.7" />
  </svg>
);

export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#C59B43]/60 to-[#C59B43]" />
    <svg viewBox="0 0 64 32" className="w-12 h-6 text-[#C59B43]" fill="none">
      <path
        d="M32 4 C36 12 37 19 32 25 C27 19 28 12 32 4 Z"
        fill="#6E1D2A"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M32 25 C25 22 20 16 21 9 C26 12 30 18 32 25 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M32 25 C39 22 44 16 43 9 C38 12 34 18 32 25 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M32 25 C21 25 14 21 12 15 C19 16 26 20 32 25 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M32 25 C43 25 50 21 52 15 C45 16 38 20 32 25 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="8" cy="22" r="1.5" fill="currentColor" />
      <circle cx="56" cy="22" r="1.5" fill="currentColor" />
    </svg>
    <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#C59B43]/60 to-[#C59B43]" />
  </div>
);

export const CoupleMonogramCrest: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`relative inline-flex items-center justify-center select-none ${className}`}
  >
    <h1 className="sr-only">Nirmal &amp; Dhariya</h1>
    <img
      src="/assets/wedding/nd-monogram.png"
      alt="N & D calligraphy wedding monogram"
      referrerPolicy="no-referrer"
      className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_4px_14px_rgba(156,116,34,0.16)]"
    />
  </div>
);

export const EventIllustration: React.FC<{
  eventId: 'ganesh' | 'mehendi' | 'sangeet' | 'haldi' | 'vivah';
  className?: string;
}> = ({ eventId, className = 'w-20 h-20' }) => {
  switch (eventId) {
    case 'ganesh':
      return (
        <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="#FDF3DC" stroke="#C59B43" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Mango leaves */}
          <path d="M50 38 C36 28 24 31 20 40 C30 43 40 42 50 38 Z" fill="#4A7C59" opacity="0.85" />
          <path d="M50 38 C64 28 76 31 80 40 C70 43 60 42 50 38 Z" fill="#4A7C59" opacity="0.85" />
          {/* Coconut */}
          <ellipse cx="50" cy="34" rx="11" ry="12" fill="#7A4928" />
          <path d="M44 26 C48 29 52 29 56 26" stroke="#C59B43" strokeWidth="1.2" />
          {/* Sacred Kalash Pot */}
          <path
            d="M35 42 H65 C71 52 70 72 58 80 H42 C30 72 29 52 35 42 Z"
            fill="#D4A449"
            stroke="#8B6216"
            strokeWidth="1.5"
          />
          <rect x="33" y="39" width="34" height="5" rx="2.5" fill="#E8C77B" stroke="#8B6216" strokeWidth="1.2" />
          {/* Swastik / Tilak mark */}
          <path d="M50 54 V66 M44 60 H56" stroke="#6E1D2A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="2" fill="#6E1D2A" />
          {/* Marigold blooms */}
          <circle cx="24" cy="70" r="5" fill="#EA8C1E" />
          <circle cx="76" cy="70" r="5" fill="#EA8C1E" />
          <circle cx="24" cy="70" r="2" fill="#F9C74F" />
          <circle cx="76" cy="70" r="2" fill="#F9C74F" />
        </svg>
      );

    case 'mehendi':
      return (
        <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="#EEF4EC" stroke="#355E3B" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Intricate Henna Mandala */}
          <circle cx="50" cy="50" r="26" stroke="#355E3B" strokeWidth="1.3" />
          <circle cx="50" cy="50" r="16" stroke="#5A8F5E" strokeWidth="1.1" />
          <circle cx="50" cy="50" r="6" fill="#355E3B" opacity="0.8" />
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 45} 50 50)`}>
              <path
                d="M50 16 C55 24 55 30 50 34 C45 30 45 24 50 16 Z"
                fill="#5A8F5E"
                fillOpacity="0.28"
                stroke="#355E3B"
                strokeWidth="1.1"
              />
              <circle cx="50" cy="12" r="2" fill="#C59B43" />
            </g>
          ))}
          {/* Mehendi Cone accent */}
          <path d="M72 78 L86 64 L82 60 L68 74 Z" fill="#355E3B" />
          <circle cx="67" cy="79" r="2" fill="#355E3B" />
        </svg>
      );

    case 'sangeet':
      return (
        <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="#F6EEF4" stroke="#5B2C52" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Hanging Fairy Lights */}
          <path d="M20 26 Q50 38 80 26" stroke="#C59B43" strokeWidth="1.2" />
          <circle cx="30" cy="30" r="2.5" fill="#F4C44E" />
          <circle cx="50" cy="33" r="3" fill="#F4C44E" />
          <circle cx="70" cy="30" r="2.5" fill="#F4C44E" />
          {/* Sitar / Veena Silhouette */}
          <ellipse cx="42" cy="64" rx="14" ry="13" fill="#7D3C6B" stroke="#C59B43" strokeWidth="1.5" />
          <circle cx="42" cy="64" r="5" fill="#F6EEF4" stroke="#C59B43" strokeWidth="1" />
          <path d="M51 56 L72 34" stroke="#5B2C52" strokeWidth="4" strokeLinecap="round" />
          <path d="M51 56 L72 34" stroke="#C59B43" strokeWidth="1" />
          {/* Musical Notes */}
          <path d="M72 52 V38 L82 35 V48" stroke="#6E1D2A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="69.5" cy="52" r="3" fill="#6E1D2A" />
          <circle cx="79.5" cy="48" r="3" fill="#6E1D2A" />
        </svg>
      );

    case 'haldi':
      return (
        <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="#FEF6DA" stroke="#D99B16" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Marigold garlands top */}
          <circle cx="28" cy="28" r="5" fill="#F59E0B" />
          <circle cx="38" cy="23" r="5.5" fill="#FBBF24" />
          <circle cx="50" cy="21" r="6" fill="#F59E0B" />
          <circle cx="62" cy="23" r="5.5" fill="#FBBF24" />
          <circle cx="72" cy="28" r="5" fill="#F59E0B" />
          {/* Brass Haldi Urli Bowl */}
          <path
            d="M24 54 H76 C74 72 64 80 50 80 C36 80 26 72 24 54 Z"
            fill="#C59B43"
            stroke="#8B6216"
            strokeWidth="1.5"
          />
          <ellipse cx="50" cy="54" rx="26" ry="7" fill="#F59E0B" stroke="#8B6216" strokeWidth="1.2" />
          {/* Turmeric glow mound */}
          <path d="M34 54 C40 43 60 43 66 54" fill="#FBBF24" />
          {/* Floating rose petals */}
          <ellipse cx="42" cy="52" rx="3" ry="1.8" fill="#B91C1C" opacity="0.7" />
          <ellipse cx="57" cy="51" rx="3" ry="1.8" fill="#B91C1C" opacity="0.7" />
        </svg>
      );

    case 'vivah':
      return (
        <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="45" fill="#FBF0EC" stroke="#C59B43" strokeWidth="1.4" />
          {/* Mandap Dome & Pillars */}
          <path
            d="M18 38 C28 24 38 18 50 14 C62 18 72 24 82 38 Z"
            fill="#6E1D2A"
            stroke="#C59B43"
            strokeWidth="1.5"
          />
          <line x1="50" y1="9" x2="50" y2="15" stroke="#C59B43" strokeWidth="1.8" />
          <circle cx="50" cy="8" r="2" fill="#C59B43" />
          <rect x="24" y="38" width="5" height="42" fill="#E8C77B" stroke="#8B6216" strokeWidth="1" />
          <rect x="71" y="38" width="5" height="42" fill="#E8C77B" stroke="#8B6216" strokeWidth="1" />
          {/* Floral Toran */}
          <path d="M29 40 Q39 49 50 40 Q61 49 71 40" stroke="#EA8C1E" strokeWidth="3" strokeLinecap="round" />
          {/* Wedding Bells */}
          <path d="M37 44 L34 52 H40 Z" fill="#C59B43" />
          <path d="M63 44 L60 52 H66 Z" fill="#C59B43" />
          {/* Sacred Agni / Havan Kund */}
          <path d="M40 72 H60 L57 80 H43 Z" fill="#9C7422" />
          <path d="M50 56 C55 62 55 69 50 72 C45 69 45 62 50 56 Z" fill="#EA580C" />
          <path d="M50 61 C52.5 64 52.5 68 50 70 C47.5 68 47.5 64 50 61 Z" fill="#FACC15" />
        </svg>
      );
  }
};
