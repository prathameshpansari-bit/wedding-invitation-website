import React, { useEffect, useState } from 'react';
import { Menu, Music, Pause, Play, X } from 'lucide-react';
import type { Language, TranslationBundle } from '../data/translations';

interface NavbarProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isMusicPlaying: boolean;
  hasMusic: boolean;
  onToggleMusic: () => void;
  onOpenStudio: () => void;
}

const LANGUAGES: { code: Language; short: string; full: string }[] = [
  { code: 'en', short: 'EN', full: 'English' },
  { code: 'hi', short: 'हिं', full: 'हिन्दी' },
  { code: 'mr', short: 'मर', full: 'मराठी' },
];

const SECTION_IDS = [
  'home',
  'invitation',
  'couple',
  'story',
  'countdown',
  'events',
  'venue',
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  t,
  language,
  onLanguageChange,
  isMusicPlaying,
  hasMusic,
  onToggleMusic,
  onOpenStudio,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  const navLinks = [
    { id: 'home', href: '#home', label: t.nav.home },
    { id: 'invitation', href: '#invitation', label: t.nav.invitation },
    { id: 'couple', href: '#couple', label: t.nav.couple },
    { id: 'story', href: '#story', label: t.nav.story },
    { id: 'countdown', href: '#countdown', label: t.nav.countdown },
    { id: 'events', href: '#events', label: t.nav.events },
    { id: 'venue', href: '#venue', label: t.nav.venue },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C59B43]/30 bg-[#FBF7EF]/94 backdrop-blur-md">
      <div className="mx-auto flex h-15 sm:h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#6E1D2A] whitespace-nowrap shrink-0"
        >
          Nirmal &amp; Dhariya
        </a>

        {/* Zone 2: Single-line Section Navigation Tabs (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#4E382E]"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#C59B43] after:transition-all ${
                  isActive
                    ? 'text-[#6E1D2A] font-semibold after:w-full'
                    : 'hover:text-[#6E1D2A] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Music Toggle + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center rounded-lg border border-[#C59B43]/35 bg-[#FFFDF8] p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  title={lang.full}
                  className={`min-h-[32px] px-2 sm:px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#6E1D2A] text-[#FFFDF8]'
                      : 'text-[#5C4438] hover:text-[#2C1810]'
                  }`}
                >
                  <span className="hidden sm:inline">{lang.full}</span>
                  <span className="sm:hidden">{lang.short}</span>
                </button>
              );
            })}
          </div>

          {/* Music Quick Access Button */}
          <button
            type="button"
            onClick={hasMusic ? onToggleMusic : onOpenStudio}
            aria-label={isMusicPlaying ? t.music.pause : t.music.play}
            title={hasMusic ? (isMusicPlaying ? t.music.pause : t.music.play) : t.music.uploadSong}
            className="inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#C59B43]/45 bg-[#FFFDF8] text-[#6E1D2A] hover:bg-[#F3E7D4]/70 transition-colors text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasMusic ? (
              isMusicPlaying ? (
                <Pause className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Play className="w-3.5 h-3.5 shrink-0" />
              )
            ) : (
              <Music className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="hidden xl:inline">{t.nav.musicAccess}</span>
          </button>

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-lg border border-[#C59B43]/35 bg-[#FFFDF8] text-[#2C1810] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Visible Horizontal Section Tab Strip on Mobile & Tablet */}
      <nav
        aria-label="Section tabs"
        className="lg:hidden border-t border-[#C59B43]/20 bg-[#FFFDF8]/75"
      >
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto px-3 py-1.5 sm:justify-center">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#6E1D2A] text-[#FFFDF8]'
                    : 'text-[#4E382E] hover:bg-[#F3E7D4]/70 hover:text-[#6E1D2A]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#C59B43]/35 bg-[#FFFDF8] px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#2C1810] hover:bg-[#F6EFE2] hover:text-[#6E1D2A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#C59B43]/25 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenStudio();
              }}
              className="min-h-[44px] w-full rounded-lg border border-[#C59B43]/50 bg-[#FBF7EF] px-4 py-2 text-sm font-medium text-[#6E1D2A] cursor-pointer"
            >
              {t.studio.openStudio}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
