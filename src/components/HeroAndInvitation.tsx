import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Camera, ChevronDown, MapPin } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/wedding';
import type { TranslationBundle } from '../data/translations';
import { CornerFiligree, LotusDivider, MandalaBackdrop } from './IndianOrnaments';

interface HeroAndInvitationProps {
  t: TranslationBundle;
  coupleHeroPhoto: string | null;
  onOpenStudio: () => void;
  onViewCover: () => void;
}

export const HeroAndInvitation: React.FC<HeroAndInvitationProps> = ({
  t,
  coupleHeroPhoto,
  onOpenStudio,
  onViewCover,
}) => {
  return (
    <>
      {/* Main Homepage Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-[#FDF9F1] via-[#FBF6EA] to-[#F6EFE2] pt-8 pb-14 sm:pt-12 sm:pb-20 scroll-mt-28"
      >
        <MandalaBackdrop className="pointer-events-none -top-24 -right-24 absolute w-[420px] h-[420px] text-[#C59B43]/12" />
        <MandalaBackdrop className="pointer-events-none -bottom-28 -left-24 absolute w-[360px] h-[360px] text-[#C59B43]/10" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF8]/95 royal-double-border px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-[0_24px_60px_rgba(74,42,24,0.10)]">
            {/* Four ornamental filigree corners */}
            <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80" />
            <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 -rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-11 h-11 sm:w-14 sm:h-14 text-[#C59B43]/80 rotate-180" />

            {/* Subtle top & bottom horizontal gold accent bars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 h-px w-32 sm:w-56 bg-gradient-to-r from-transparent via-[#C59B43]/55 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 h-px w-32 sm:w-56 bg-gradient-to-r from-transparent via-[#C59B43]/55 to-transparent"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Editorial Couple Typographic Lockup */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left"
              >
                <p className="font-shloka text-sm sm:text-[15px] font-bold tracking-wide text-[#6E1D2A] mb-3">
                  || श्री माताजी निर्मला देवी नमो नमः ||
                </p>

                <p className="text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-[#8B6216] mb-3">
                  {t.hero.eyebrow}
                </p>

                <div className="flex justify-center lg:justify-start">
                  <h1 className="inline-flex flex-col items-center font-display text-5xl sm:text-6xl xl:text-[4.25rem] font-semibold tracking-wider leading-[1.02]">
                    <span className="royal-gold-gradient-text">NIRMAL</span>
                    <span className="my-1 text-3xl sm:text-4xl italic font-medium text-[#6E1D2A]">
                      &amp;
                    </span>
                    <span className="royal-gold-gradient-text">DHARIYA</span>
                  </h1>
                </div>

                <LotusDivider className="my-4 w-full max-w-xs mx-auto lg:mx-0" />

                <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg italic leading-relaxed text-[#4E382E]">
                  {t.hero.subtitle}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 rounded-xl border border-[#C59B43]/35 bg-[#FBF7EF]/80 px-4 py-4 text-sm sm:text-base text-[#2C1810] shadow-xs">
                  <div className="flex items-center justify-center lg:justify-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#9C7422] shrink-0" />
                    <span className="font-medium">{WEDDING_DETAILS.mainDate}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2.5 text-[#5C4438]">
                    <MapPin className="w-4 h-4 text-[#9C7422] shrink-0" />
                    <span>
                      {WEDDING_DETAILS.venueName}, Khandosan, Mehsana, Gujarat
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href="#events"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#6E1D2A] hover:bg-[#57141F] text-[#FFFDF8] text-sm font-medium tracking-wide shadow-[0_8px_20px_rgba(110,29,42,0.22)] transition-colors whitespace-nowrap"
                  >
                    <span>{t.hero.exploreEvents}</span>
                    <ChevronDown className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onViewCover}
                    className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-lg border border-[#C59B43]/55 bg-[#FFFDF8] hover:bg-[#F3E7D4]/60 text-[#6E1D2A] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.welcome.viewCoverAgain}
                  </button>
                </div>
              </motion.div>

              {/* Right Column: Grand Couple Portrait in Royal Jharokha Arch Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex items-center justify-center"
              >
                <div className="relative w-full max-w-[330px] sm:max-w-[360px] rounded-t-[160px] rounded-b-2xl p-2.5 bg-gradient-to-b from-[#E6C87E] via-[#C59B43] to-[#987020] shadow-[0_22px_50px_rgba(74,42,24,0.14)]">
                  <div className="relative aspect-[9/15] w-full overflow-hidden rounded-t-[150px] rounded-b-xl bg-[#F6EFE2] ring-1 ring-inset ring-white/40">
                    {coupleHeroPhoto ? (
                      <img
                        src={coupleHeroPhoto}
                        alt="Nirmal and Dhariya together"
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: coupleHeroPhoto.includes('couple-main')
                            ? '50% 24%'
                            : '50% 25%',
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[420px] flex-col items-center justify-center p-8 text-center">
                        <Camera className="w-10 h-10 text-[#C59B43] mb-3" />
                        <p className="font-display text-3xl text-[#6E1D2A]">
                          Nirmal &amp; Dhariya
                        </p>
                        <button
                          type="button"
                          onClick={onOpenStudio}
                          className="mt-4 px-4 py-2 rounded-lg border border-[#C59B43] text-sm font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] cursor-pointer"
                        >
                          {t.hero.uploadHint}
                        </button>
                      </div>
                    )}

                    {/* Subtle bottom scrim with owner photo shortcut */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#24120B]/65 via-[#24120B]/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[#FFFDF8]">
                      <span className="font-display text-lg sm:text-xl tracking-wide">
                        Nirmal &amp; Dhariya
                      </span>
                      <button
                        type="button"
                        onClick={onOpenStudio}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#FFFDF8]/90 px-3 py-1.5 text-xs font-medium text-[#6E1D2A] hover:bg-[#FFFDF8] transition-colors cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>{t.hero.uploadHint}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Invitation Message Inside Golden Ornamental Frame */}
      <section id="invitation" className="py-16 sm:py-20 bg-[#FBF7EF] scroll-mt-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl bg-[#FFFDF8] royal-double-border px-6 py-12 sm:px-14 sm:py-16 text-center shadow-[0_14px_38px_rgba(74,42,24,0.06)]"
          >
            <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-12 h-12 sm:w-16 sm:h-16 text-[#C59B43]/75" />
            <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-12 h-12 sm:w-16 sm:h-16 text-[#C59B43]/75 rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-12 h-12 sm:w-16 sm:h-16 text-[#C59B43]/75 -rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-12 h-12 sm:w-16 sm:h-16 text-[#C59B43]/75 rotate-180" />

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A] text-balance">
              {t.invitation.heading}
            </h2>

            <LotusDivider className="my-6" />

            <div className="mx-auto max-w-2xl space-y-4 text-base sm:text-lg leading-relaxed text-[#422D24]">
              <p className="font-display text-xl sm:text-2xl italic text-[#8B6216]">
                {t.invitation.p1}
              </p>
              <p>{t.invitation.p2}</p>
              <p>{t.invitation.p3}</p>
              <p className="font-medium text-[#6E1D2A] pt-1">{t.invitation.p4}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
