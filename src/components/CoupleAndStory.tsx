import React from 'react';
import { motion } from 'motion/react';
import { Upload } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/wedding';
import type { TranslationBundle } from '../data/translations';
import { LotusDivider, MandalaBackdrop } from './IndianOrnaments';

interface CoupleAndStoryProps {
  t: TranslationBundle;
  bridePhoto: string | null;
  groomPhoto: string | null;
  onOpenStudio: () => void;
}

const PortraitPlaceholder: React.FC<{
  initial: string;
  label: string;
  note: string;
  buttonText: string;
  onClick: () => void;
}> = ({ initial, label, note, buttonText, onClick }) => (
  <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FAF3E6] via-[#F6EBDA] to-[#EFE0C7] p-6 text-center">
    <MandalaBackdrop className="pointer-events-none absolute inset-0 m-auto w-56 h-56 text-[#C59B43]/25" />
    <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#C59B43]/60 bg-[#FFFDF8]/90 shadow-sm">
      <span className="font-display text-4xl font-semibold text-[#6E1D2A]">{initial}</span>
    </div>
    <p className="relative z-10 mt-4 font-display text-xl font-medium text-[#6E1D2A]">{label}</p>
    <p className="relative z-10 mt-1 max-w-[200px] text-xs leading-relaxed text-[#685046]">{note}</p>
    <button
      type="button"
      onClick={onClick}
      className="relative z-10 mt-5 inline-flex items-center gap-2 min-h-[40px] rounded-lg border border-[#C59B43] bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] transition-colors cursor-pointer"
    >
      <Upload className="w-3.5 h-3.5" />
      <span>{buttonText}</span>
    </button>
  </div>
);

export const CoupleAndStory: React.FC<CoupleAndStoryProps> = ({
  t,
  bridePhoto,
  groomPhoto,
  onOpenStudio,
}) => {
  const chapters = [
    { num: '01', title: t.story.chapter1Title, text: t.story.chapter1Text },
    { num: '02', title: t.story.chapter2Title, text: t.story.chapter2Text },
    { num: '03', title: t.story.chapter3Title, text: t.story.chapter3Text },
  ];

  return (
    <>
      {/* Separate Bride & Groom Portrait Sections */}
      <section id="couple" className="py-16 sm:py-24 bg-[#F6EFE2]/70 border-y border-[#C59B43]/20 scroll-mt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#6E1D2A] text-balance">
              {t.couple.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base italic text-[#5C4438]">
              {t.couple.sectionSubtitle}
            </p>
            <LotusDivider className="mt-5" />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Bride Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center rounded-2xl border border-[#C59B43]/35 bg-[#FFFDF8] p-6 sm:p-8 text-center shadow-[0_12px_32px_rgba(74,42,24,0.05)]"
            >
              <div className="relative w-full max-w-[290px] rounded-t-[150px] rounded-b-2xl p-2 bg-gradient-to-b from-[#DFC17B] via-[#C59B43] to-[#9C7422]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[142px] rounded-b-xl bg-[#FAF3E6]">
                  {bridePhoto ? (
                    <>
                      <img
                        src={bridePhoto}
                        alt={WEDDING_DETAILS.brideName}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: '50% 18%' }}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={onOpenStudio}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#FFFDF8]/92 px-2.5 py-1.5 text-xs font-medium text-[#6E1D2A] shadow hover:bg-[#FFFDF8] cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{t.couple.replacePhoto}</span>
                      </button>
                    </>
                  ) : (
                    <PortraitPlaceholder
                      initial="N"
                      label={WEDDING_DETAILS.brideName}
                      note={t.couple.placeholderNote}
                      buttonText={t.couple.uploadBride}
                      onClick={onOpenStudio}
                    />
                  )}
                </div>
              </div>

              <p className="mt-6 text-xs tracking-[0.2em] uppercase font-medium text-[#8B6216]">
                {t.couple.theBride}
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A]">
                {WEDDING_DETAILS.brideName}
              </h3>
              <p className="mt-3 text-sm text-[#685046]">{t.couple.daughterOf}</p>
              <div className="mt-1 space-y-0.5 text-base font-medium text-[#2C1810]">
                {WEDDING_DETAILS.brideParents.map((parent) => (
                  <p key={parent}>{parent}</p>
                ))}
              </div>
            </motion.article>

            {/* Groom Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center rounded-2xl border border-[#C59B43]/35 bg-[#FFFDF8] p-6 sm:p-8 text-center shadow-[0_12px_32px_rgba(74,42,24,0.05)]"
            >
              <div className="relative w-full max-w-[290px] rounded-t-[150px] rounded-b-2xl p-2 bg-gradient-to-b from-[#DFC17B] via-[#C59B43] to-[#9C7422]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[142px] rounded-b-xl bg-[#FAF3E6]">
                  {groomPhoto ? (
                    <>
                      <img
                        src={groomPhoto}
                        alt={WEDDING_DETAILS.groomName}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: '50% 18%' }}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={onOpenStudio}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#FFFDF8]/92 px-2.5 py-1.5 text-xs font-medium text-[#6E1D2A] shadow hover:bg-[#FFFDF8] cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{t.couple.replacePhoto}</span>
                      </button>
                    </>
                  ) : (
                    <PortraitPlaceholder
                      initial="D"
                      label={WEDDING_DETAILS.groomName}
                      note={t.couple.placeholderNote}
                      buttonText={t.couple.uploadGroom}
                      onClick={onOpenStudio}
                    />
                  )}
                </div>
              </div>

              <p className="mt-6 text-xs tracking-[0.2em] uppercase font-medium text-[#8B6216]">
                {t.couple.theGroom}
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#6E1D2A]">
                {WEDDING_DETAILS.groomName}
              </h3>
              <p className="mt-3 text-sm text-[#685046]">{t.couple.sonOf}</p>
              <div className="mt-1 space-y-0.5 text-base font-medium text-[#2C1810]">
                {WEDDING_DETAILS.groomParents.map((parent) => (
                  <p key={parent}>{parent}</p>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Our Story Editorial Section */}
      <section id="story" className="py-16 sm:py-24 bg-[#FBF7EF] scroll-mt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#6E1D2A] text-balance">
              {t.story.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base italic text-[#5C4438]">
              {t.story.sectionSubtitle}
            </p>
            <LotusDivider className="mt-5" />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Candid Couple Photo */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="mx-auto max-w-[380px] rounded-2xl p-2.5 bg-gradient-to-b from-[#DFC17B] via-[#C59B43] to-[#9C7422] shadow-[0_18px_40px_rgba(74,42,24,0.1)]">
                <div className="aspect-[9/15] w-full overflow-hidden rounded-xl bg-[#F6EFE2]">
                  <img
                    src="/assets/aistudio/1__2__e04bb841.jpeg"
                    alt="Nirmal and Dhariya together under evening fairy lights"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: '50% 56%' }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right: Three Editorial Chapters */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <div className="divide-y divide-[#C59B43]/30 border-y border-[#C59B43]/30">
                {chapters.map((chapter) => (
                  <div key={chapter.num} className="py-6 flex gap-5 sm:gap-7 items-start">
                    <span className="font-display text-2xl sm:text-3xl font-semibold text-[#C59B43] tabular-nums shrink-0 leading-none pt-1">
                      {chapter.num}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2C1810]">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5C4438]">
                        {chapter.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
