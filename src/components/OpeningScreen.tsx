import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/wedding';
import type { Language, TranslationBundle } from '../data/translations';
import {
  CornerFiligree,
  CoupleMonogramCrest,
  LotusDivider,
  MandalaBackdrop,
} from './IndianOrnaments';
import { FallingPetals } from './FallingPetals';

import type { CoverFrameMode } from '../types/media';

interface OpeningScreenProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  coverPhoto: string | null;
  coverFrameMode?: CoverFrameMode;
  onEnter: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];

function getCoverObjectPosition(coverPhoto: string, mode: CoverFrameMode): string {
  if (mode === 'top') return '50% 10%';
  if (coverPhoto.includes('1__3__')) return '50% 62%';
  if (coverPhoto.includes('couple-main')) return '50% 24%';
  return '50% 28%';
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  t,
  language,
  onLanguageChange,
  coverPhoto,
  coverFrameMode = 'balanced',
  onEnter,
}) => {
  const isFullFit = coverFrameMode === 'full';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#FDF9F1] via-[#F9F1E2] to-[#F4E8D4] flex flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-6"
    >
      <FallingPetals density="normal" />

      {/* Subtle mandala behind the card */}
      <MandalaBackdrop className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] text-[#C59B43]/15" />

      {/* Main Royal Ivory Invitation Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-4xl bg-[#FFFDF8]/95 royal-double-border rounded-2xl px-5 py-6 sm:px-10 sm:py-7 shadow-[0_24px_60px_rgba(74,42,24,0.12)]"
      >
        {/* Four ornamental filigree corners */}
        <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80" />
        <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 rotate-180" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Royal Typography & Sacred Shloka */}
          <div className="lg:col-span-7 text-center flex flex-col items-center">
            <img
              src="/assets/wedding/ganesh-emblem.png"
              alt="Lord Ganesha sacred emblem"
              referrerPolicy="no-referrer"
              className="w-9 h-10 sm:w-10 sm:h-12 object-contain mb-1 drop-shadow-[0_2px_4px_rgba(197,155,67,0.15)]"
            />
            <p className="font-shloka text-sm sm:text-[15px] font-bold tracking-wide text-[#6E1D2A] mb-1.5">
              {WEDDING_DETAILS.shloka}
            </p>

            <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#8B6216] font-medium mb-1">
              {t.welcome.invitationLabel}
            </p>

            <p className="text-xs sm:text-sm italic text-[#5C4438] mb-1.5">
              {t.welcome.togetherWithFamilies}
            </p>

            <CoupleMonogramCrest className="my-0.5 mb-1.5" />

            <LotusDivider className="my-1 w-full" />

            <p className="mt-1.5 max-w-md text-xs sm:text-sm italic leading-relaxed text-[#4E382E]">
              {t.welcome.requestPleasure}
            </p>

            <div className="mt-3 py-2 px-5 border-y border-[#C59B43]/40">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#6E1D2A]">
                {WEDDING_DETAILS.mainDate}
              </p>
              <p className="text-xs text-[#685046] mt-0.5">
                {WEDDING_DETAILS.venueName}, Khandosan, Gujarat
              </p>
            </div>

            <motion.button
              type="button"
              onClick={onEnter}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 inline-flex items-center justify-center gap-3 min-h-[44px] px-7 py-2.5 rounded-lg bg-[#6E1D2A] hover:bg-[#57141F] text-[#FFFDF8] text-sm sm:text-base font-medium tracking-wider shadow-[0_10px_25px_rgba(110,29,42,0.28)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.welcome.openButton}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>
          </div>

          {/* Right: Arched Mandap Couple Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[235px] sm:max-w-[265px]">
              {/* Outer scalloped gold arch */}
              <div
                className={`relative p-2 bg-gradient-to-b from-[#DFC17B] via-[#C59B43] to-[#9C7422] shadow-lg ${
                  isFullFit ? 'rounded-2xl' : 'rounded-t-[118px] rounded-b-2xl'
                }`}
              >
                <div
                  className={`relative overflow-hidden aspect-[9/15] ${
                    isFullFit
                      ? 'rounded-xl bg-[#FAF3E6]'
                      : 'rounded-t-[110px] rounded-b-xl bg-[#F6EFE2]'
                  }`}
                >
                  {coverPhoto ? (
                    <img
                      src={coverPhoto}
                      alt="Nirmal and Dhariya"
                      referrerPolicy="no-referrer"
                      style={
                        isFullFit
                          ? undefined
                          : { objectPosition: getCoverObjectPosition(coverPhoto, coverFrameMode) }
                      }
                      className={`w-full h-full ${
                        isFullFit ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#FAF3E6] to-[#F2E3CA]">
                      <Sparkles className="w-8 h-8 text-[#C59B43] mb-3" />
                      <p className="font-display text-2xl font-semibold text-[#6E1D2A]">
                        N &amp; D
                      </p>
                      <p className="text-xs text-[#685046] mt-2">
                        {WEDDING_DETAILS.mainDate}
                      </p>
                    </div>
                  )}
                  <div
                    className={`pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/40 ${
                      isFullFit ? 'rounded-xl' : 'rounded-t-[110px] rounded-b-xl'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle understated language switcher below the card */}
      <div
        role="group"
        aria-label="Language selector"
        className="relative z-20 mt-3.5 flex items-center justify-center gap-3 text-xs sm:text-sm"
      >
        {LANGUAGES.map((item, idx) => {
          const active = language === item.code;
          return (
            <React.Fragment key={item.code}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#C59B43]">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => onLanguageChange(item.code)}
                className={`min-h-[32px] px-1.5 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'font-semibold text-[#6E1D2A] underline decoration-[#C59B43] underline-offset-4'
                    : 'text-[#685046] hover:text-[#6E1D2A]'
                }`}
              >
                {item.label}
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </motion.div>
  );
};
