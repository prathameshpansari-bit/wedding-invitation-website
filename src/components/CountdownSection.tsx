import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WEDDING_DETAILS } from '../data/wedding';
import type { TranslationBundle } from '../data/translations';
import { LotusDivider, MandalaBackdrop } from './IndianOrnaments';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(targetIso: string): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

export const CountdownSection: React.FC<{ t: TranslationBundle }> = ({ t }) => {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    getTimeRemaining(WEDDING_DETAILS.countdownTargetIso)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(WEDDING_DETAILS.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { key: 'days', value: timeLeft.days, label: t.countdown.days },
    { key: 'hours', value: timeLeft.hours, label: t.countdown.hours },
    { key: 'minutes', value: timeLeft.minutes, label: t.countdown.minutes },
    { key: 'seconds', value: timeLeft.seconds, label: t.countdown.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-[#6E1D2A] via-[#5E1723] to-[#4F121C] text-[#FFFDF8] scroll-mt-28"
    >
      <MandalaBackdrop className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] text-[#E4CC93]/10" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#E4CC93] font-medium">
          {t.countdown.sectionLabel}
        </p>

        <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFFDF8] text-balance">
          {t.countdown.heading}
        </h2>

        <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base italic text-[#F3DFD7]">
          {t.countdown.subtitle}
        </p>

        <LotusDivider className="my-6" />

        {timeLeft.completed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-2xl rounded-2xl border border-[#E4CC93]/45 bg-[#FFFDF8]/10 px-6 py-10 backdrop-blur-sm"
          >
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#F4D992]">
              {t.countdown.celebrationMessage}
            </p>
            <p className="mt-3 text-base sm:text-lg text-[#FBEFE8]">
              {t.countdown.celebrationSubtext}
            </p>
          </motion.div>
        ) : (
          <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-3xl mx-auto">
            {units.map((unit) => {
              const formatted = String(unit.value).padStart(2, '0');
              return (
                <div
                  key={unit.key}
                  className="rounded-xl sm:rounded-2xl border border-[#E4CC93]/35 bg-[#3D0D15]/55 px-1.5 py-3.5 sm:px-4 sm:py-6 md:py-8 shadow-[inset_0_1px_0_rgba(255,253,248,0.12)] min-w-0"
                >
                  <div className="relative h-9 sm:h-14 md:h-16 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="font-display text-2xl sm:text-5xl lg:text-6xl font-semibold tabular-nums text-[#F4D992]"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs md:text-sm tracking-[0.06em] sm:tracking-[0.14em] uppercase text-[#F5E6DC] whitespace-nowrap truncate">
                    {unit.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-7 text-xs sm:text-sm tracking-wider text-[#E4CC93]">
          {t.countdown.istNote}
        </p>
      </div>
    </section>
  );
};
