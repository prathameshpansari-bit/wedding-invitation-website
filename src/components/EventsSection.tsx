import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_EVENTS } from '../data/wedding';
import type { TranslationBundle } from '../data/translations';
import { CornerFiligree, EventIllustration, LotusDivider } from './IndianOrnaments';

export const EventsSection: React.FC<{ t: TranslationBundle }> = ({ t }) => {
  return (
    <section id="events" className="py-16 sm:py-24 bg-[#FBF7EF] scroll-mt-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#6E1D2A] text-balance">
            {t.events.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base italic text-[#5C4438]">
            {t.events.sectionSubtitle}
          </p>
          <LotusDivider className="mt-5" />
        </div>

        {/* Chronological Timeline of 5 Wedding Celebrations */}
        <div className="mt-12 relative">
          {/* Vertical golden timeline axis on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C59B43]/55 to-transparent"
          />

          <div className="space-y-8 sm:space-y-10">
            {WEDDING_EVENTS.map((event, index) => {
              const eventCopy = t.events.items[event.id];
              const isFeatured = Boolean(event.featured);
              const isEven = index % 2 === 0;

              if (isFeatured) {
                return (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 rounded-2xl border-2 border-[#C59B43] bg-gradient-to-b from-[#FFFDF8] to-[#FBF1E8] p-7 sm:p-10 shadow-[0_20px_50px_rgba(110,29,42,0.1)] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <CornerFiligree className="pointer-events-none absolute top-2.5 left-2.5 w-10 h-10 text-[#C59B43]/80" />
                    <CornerFiligree className="pointer-events-none absolute top-2.5 right-2.5 w-10 h-10 text-[#C59B43]/80 rotate-90" />
                    <CornerFiligree className="pointer-events-none absolute bottom-2.5 left-2.5 w-10 h-10 text-[#C59B43]/80 -rotate-90" />
                    <CornerFiligree className="pointer-events-none absolute bottom-2.5 right-2.5 w-10 h-10 text-[#C59B43]/80 rotate-180" />

                    <div className="flex flex-col md:flex-row items-center gap-7 sm:gap-10 text-center md:text-left">
                      <div className="shrink-0">
                        <EventIllustration
                          eventId={event.id}
                          className="w-28 h-28 sm:w-32 sm:h-32"
                        />
                      </div>

                      <div className="flex-1">
                        <p className="text-xs tracking-[0.2em] uppercase font-semibold text-[#6E1D2A]">
                          {t.events.featuredLabel}
                        </p>
                        <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A]">
                          {eventCopy.name}
                        </h3>
                        <p className="mt-1 font-display text-lg italic text-[#8B6216]">
                          {eventCopy.tagline}
                        </p>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E382E]">
                          {eventCopy.description}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#C59B43]/35 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm font-medium text-[#2C1810]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-[#6E1D2A]" />
                            <span>{event.date}</span>
                          </span>
                          <span aria-hidden="true" className="text-[#C59B43]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-[#6E1D2A]" />
                            <span>{event.time}</span>
                          </span>
                        </div>
                        <div className="mt-2 flex items-start justify-center md:justify-start gap-1.5 text-sm text-[#5C4438]">
                          <MapPin className="w-4 h-4 text-[#6E1D2A] shrink-0 mt-0.5" />
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 items-center`}
                >
                  {/* Center timeline diamond on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-3.5 h-3.5 rotate-45 border border-[#C59B43] bg-[#FFFDF8]"
                  />

                  <article
                    style={{
                      backgroundColor: event.surfaceHex,
                      borderColor: event.borderHex,
                    }}
                    className={`rounded-2xl border p-6 sm:p-7 shadow-[0_8px_26px_rgba(74,42,24,0.05)] transition-transform duration-300 hover:-translate-y-1 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-2'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                      <EventIllustration
                        eventId={event.id}
                        className="w-20 h-20 sm:w-22 sm:h-22 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h3
                          style={{ color: event.accentHex }}
                          className="font-display text-2xl sm:text-3xl font-semibold"
                        >
                          {eventCopy.name}
                        </h3>
                        <p className="mt-0.5 font-display text-base italic text-[#685046]">
                          {eventCopy.tagline}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4E382E]">
                          {eventCopy.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#C59B43]/25 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#2C1810]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: event.accentHex }} />
                            <span>{event.date}</span>
                          </span>
                          <span aria-hidden="true" className="text-[#C59B43]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: event.accentHex }} />
                            <span>{event.time}</span>
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-start justify-center sm:justify-start gap-1.5 text-xs sm:text-sm text-[#5C4438]">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: event.accentHex }} />
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
