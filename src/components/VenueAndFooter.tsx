import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/wedding';
import type { TranslationBundle } from '../data/translations';
import { CornerFiligree, LotusDivider, MandalaBackdrop } from './IndianOrnaments';

interface VenueAndFooterProps {
  t: TranslationBundle;
  onOpenStudio: () => void;
}

export const VenueAndFooter: React.FC<VenueAndFooterProps> = ({ t, onOpenStudio }) => {
  return (
    <>
      {/* Wedding Venue & Google Maps Section */}
      <section id="venue" className="py-16 sm:py-24 bg-[#FBF7EF] scroll-mt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-[#8B6216]">
              {t.venue.sectionLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#6E1D2A] text-balance">
              {t.venue.heading}
            </h2>
            <LotusDivider className="mt-5" />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Royal Venue Illustration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="h-full rounded-2xl p-2.5 bg-gradient-to-br from-[#E6C87E] via-[#C59B43] to-[#987020] shadow-[0_18px_42px_rgba(74,42,24,0.1)]">
                <div className="relative h-full overflow-hidden rounded-xl bg-[#F6EFE2]">
                  <img
                    src={WEDDING_DETAILS.venueIllustrationUrl}
                    alt={`${WEDDING_DETAILS.venueName} wedding pavilion illustration`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full min-h-[280px] object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#24120B]/70 via-[#24120B]/20 to-transparent" />
                  <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm text-[#FFFDF8] font-medium">
                    {t.venue.illustrationCaption}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Venue Details Card & Get Directions CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex"
            >
              <div className="relative flex w-full flex-col justify-between rounded-2xl bg-[#FFFDF8] royal-double-border p-7 sm:p-9 shadow-[0_14px_38px_rgba(74,42,24,0.06)]">
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase font-medium text-[#8B6216]">
                    {t.venue.addressLabel}
                  </p>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A]">
                    {WEDDING_DETAILS.venueName}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm sm:text-base text-[#4E382E]">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#9C7422] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        Khandosan, Tal. Visnagar,
                        <br />
                        Dist. Mehsana, Gujarat, India.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 pt-4 border-t border-[#C59B43]/30">
                      <Calendar className="w-5 h-5 text-[#9C7422] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#8B6216]">
                          {t.venue.dateLabel}
                        </p>
                        <p className="font-medium text-[#2C1810] mt-0.5">
                          {WEDDING_DETAILS.mainDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={WEDDING_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 rounded-lg bg-[#6E1D2A] hover:bg-[#57141F] text-[#FFFDF8] text-sm sm:text-base font-medium tracking-wide shadow-[0_10px_24px_rgba(110,29,42,0.25)] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 shrink-0" />
                    <span>{t.venue.getDirections}</span>
                    <ExternalLink className="w-4 h-4 shrink-0 opacity-85" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Luxury Closing & Footer Section */}
      <footer className="relative overflow-hidden border-t border-[#C59B43]/40 bg-gradient-to-b from-[#F6EFE2] to-[#EFE3CE] py-16 sm:py-20">
        <MandalaBackdrop className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] text-[#C59B43]/15" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl bg-[#FFFDF8]/95 royal-double-border px-6 py-12 sm:px-12 sm:py-14 text-center shadow-[0_14px_38px_rgba(74,42,24,0.06)]"
          >
            <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-11 h-11 text-[#C59B43]/75" />
            <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-11 h-11 text-[#C59B43]/75 rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-11 h-11 text-[#C59B43]/75 -rotate-90" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-11 h-11 text-[#C59B43]/75 rotate-180" />

            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-[#8B6216]">
              {t.footer.withLoveBestWishes}
            </p>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A]">
              {WEDDING_DETAILS.closingFamily}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#5C4438] max-w-md mx-auto">
              {t.footer.presenceComplete}
            </p>

            <LotusDivider className="my-6" />

            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-wider text-[#6E1D2A]">
              NIRMAL ❤️ DHARIYA
            </p>
            <p className="mt-1 font-display text-lg italic text-[#8B6216]">
              {t.footer.togetherForever}
            </p>

            <div className="mt-8 pt-6 border-t border-[#C59B43]/25 flex flex-wrap items-center justify-center gap-4 text-xs text-[#685046]">
              <span>
                {t.footer.withLove}, {WEDDING_DETAILS.closingFamily}
              </span>
              <span aria-hidden="true">·</span>
              <span>{WEDDING_DETAILS.mainDate}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenStudio}
                className="underline decoration-[#C59B43] underline-offset-4 hover:text-[#6E1D2A] transition-colors cursor-pointer"
              >
                {t.footer.manageMediaLink}
              </button>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
};
